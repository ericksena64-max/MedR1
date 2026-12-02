#!/usr/bin/env python3
"""
Atomic 6-layer builder for the 10 MedR1 batch exams.
Joins validated.json + extracted.json + enriched.jsonl and atomically writes:
  1. data/provas/<exam-id>.jsonl
  2. src/data/<camelCase>Questions.ts
  3. data/classification/classification_v1.json
  4. data/classification/difficulty_v1.json
  5. data/classification/examiner_v1.json
  6. src/data/examCatalog.ts (upserting strictly inside MEDR1_AUTO_CATALOG_START..END)

Zero external LLM API calls.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import sys
import tempfile
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_EXTRACTED_DIR = ROOT / "tmp" / "medr1-batch-10" / "extracted"
DEFAULT_ENRICHED_DIR = ROOT / "tmp" / "medr1-batch-10" / "enriched"
DEFAULT_VALIDATED_DIR = ROOT / "tmp" / "medr1-batch-10" / "validated"

PROTECTED_EXISTING_EXAMS = {
    "uepa-2026",
    "uepa-2025",
    "uepa-2024",
    "uepa-2023",
    "uepa-2022",
    "usp-rp-2023",
    "usp-sp-2023",
    "sus-sp-2023",
    "unifesp-2023",
    "enamed-2025",
    "enare-2024",
    "ieppa-2026",
}

BATCH_10_SPECS: List[Dict[str, str]] = [
    {"id": "uepa-2021", "tsFile": "uepa2021Questions.ts", "constName": "UEPA_2021_QUESTIONS"},
    {"id": "enare-2020-2021", "tsFile": "enare20202021Questions.ts", "constName": "ENARE_2020_2021_QUESTIONS"},
    {"id": "enare-2021-2022", "tsFile": "enare20212022Questions.ts", "constName": "ENARE_2021_2022_QUESTIONS"},
    {"id": "enare-2022-2023", "tsFile": "enare20222023Questions.ts", "constName": "ENARE_2022_2023_QUESTIONS"},
    {"id": "enare-2023-2024", "tsFile": "enare20232024Questions.ts", "constName": "ENARE_2023_2024_QUESTIONS"},
    {"id": "usp-sp-2021", "tsFile": "uspSp2021Questions.ts", "constName": "USP_SP_2021_QUESTIONS"},
    {"id": "usp-sp-2022", "tsFile": "uspSp2022Questions.ts", "constName": "USP_SP_2022_QUESTIONS"},
    {"id": "usp-sp-2024", "tsFile": "uspSp2024Questions.ts", "constName": "USP_SP_2024_QUESTIONS"},
    {"id": "usp-sp-2025", "tsFile": "uspSp2025Questions.ts", "constName": "USP_SP_2025_QUESTIONS"},
    {"id": "usp-sp-2026", "tsFile": "uspSp2026Questions.ts", "constName": "USP_SP_2026_QUESTIONS"},
]

SPECS_BY_ID: Dict[str, Dict[str, str]] = {s["id"]: s for s in BATCH_10_SPECS}

AREA_SLUG_TO_ID = {
    "cm": "clinica_medica",
    "cg": "cirurgia_geral",
    "go": "ginecologia_obstetricia",
    "ped": "pediatria",
    "mp": "medicina_preventiva",
}

FORBIDDEN_PLACEHOLDERS = {62.0, 64.0}
VALID_PRIOR_VALUES = {76.5, 58.4, 36.8}
VALID_ASPECT_RATIOS = {"16:9", "4:3", "1:1"}
REQUIRED_CLINICAL_IMAGE_KEYS = {"url", "modality", "caption", "aspectRatio"}
REQUIRED_LAB_ROW_KEYS = {"exame", "resultado", "referencia"}
ALLOWED_LAB_ROW_KEYS = REQUIRED_LAB_ROW_KEYS | {"alterado"}
VALID_LAB_ALTERADO = {"alto", "baixo", "normal"}
PNG_MAGIC = b"\x89PNG\r\n\x1a\n"
KEBAB_TAG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
BLOCKING_REVIEW_FLAG_PREFIXES = (
    "CONTRADICAO_",
    "EXPLICACAO_AUSENTE",
    "ORDEM_ALTERNATIVAS_INVALIDA",
    "SEM_REFERENCIAS",
    "SEM_GABARITO_OFICIAL",
    "GABARITO_FORA_DAS_ALTERNATIVAS",
    "FALHA_ENRIQUECIMENTO_API",
    "DIVERGENCIA_GABARITO",
    "TAXONOMIA_",
)


def load_taxonomy_v1(tax_path: Path) -> Dict[str, Dict[str, str]]:
    data = json.loads(tax_path.read_text(encoding="utf-8"))
    by_slug: Dict[str, Dict[str, str]] = {}
    for ga in data.get("grandeAreas", []):
        ga_id = AREA_SLUG_TO_ID[ga["slug"]]
        for t in ga.get("temas", []):
            for s in t.get("subtemas", []):
                by_slug[s["slug"]] = {
                    "grandeAreaId": ga_id,
                    "grandeArea": ga["label"],
                    "temaSlug": t["slug"],
                    "tema": t["label"],
                    "subtemaSlug": s["slug"],
                    "subtema": s["label"],
                }
    if len(by_slug) != 262:
        raise RuntimeError(f"Expected 262 subtemas in {tax_path}, found {len(by_slug)}")
    return by_slug


def atomic_write_text(dest: Path, content: str) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_path = tempfile.mkstemp(prefix=f".{dest.name}.", dir=str(dest.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(content)
        os.replace(tmp_path, dest)
    except Exception:
        try:
            os.unlink(tmp_path)
        except OSError:
            pass
        raise


def load_enriched_jsonl(path: Path) -> Dict[int, Dict[str, Any]]:
    by_num: Dict[int, Dict[str, Any]] = {}
    for line_no, raw in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
        s = raw.strip()
        if not s:
            continue
        obj = json.loads(s)
        num = obj.get("numeroOriginal")
        if num is None:
            raise ValueError(f"{path}:{line_no}: missing numeroOriginal")
        by_num[int(num)] = obj
    return by_num


def compute_difficulty_label(taxa_base: float, anulada: bool) -> str:
    if anulada:
        return "Anulada"
    if taxa_base > 70.0:
        return "Fácil"
    if taxa_base >= 40.0:
        return "Médio"
    return "Difícil"


def compute_community_pcts(
    letters: List[str], correct_letter: str, taxa_base: float, anulada: bool
) -> Dict[str, float]:
    n = len(letters)
    if n == 0:
        return {}
    if anulada or correct_letter not in letters:
        eq = round(100.0 / n, 1)
        return {l: eq for l in letters}
    correct_pct = round(taxa_base, 1)
    rem = round((100.0 - correct_pct) / max(n - 1, 1), 1)
    return {l: (correct_pct if l == correct_letter else rem) for l in letters}


def resolve_clinical_image_path(url: str, output_root: Optional[Path]) -> Optional[Path]:
    rel = url.lstrip("/")
    if not rel or ".." in Path(rel).parts:
        return None
    if output_root is not None:
        cand = output_root / "public" / rel
        if cand.exists():
            return cand
    repo_cand = ROOT / "public" / rel
    if repo_cand.exists():
        return repo_cand
    return None


def validate_and_join_exam(
    exam_id: str,
    spec: Dict[str, str],
    extracted_dir: Path,
    enriched_dir: Path,
    validated_dir: Path,
    taxonomy: Dict[str, Dict[str, str]],
    imported_at: str,
    output_root: Optional[Path] = None,
) -> Tuple[Dict[str, Any], List[str]]:
    ext_path = extracted_dir / f"{exam_id}.json"
    enr_path = enriched_dir / f"{exam_id}.jsonl"
    val_path = validated_dir / f"{exam_id}.json"

    for p in (ext_path, enr_path, val_path):
        if not p.exists():
            raise FileNotFoundError(f"Missing required stage file for {exam_id}: {p}")

    ext_data = json.loads(ext_path.read_text(encoding="utf-8"))
    enr_map = load_enriched_jsonl(enr_path)
    val_data = json.loads(val_path.read_text(encoding="utf-8"))

    errors: List[str] = []

    val_summary = val_data.get("auditSummary") or {}
    if val_summary.get("errosTaxonomia", 0) > 0:
        errors.append(f"{exam_id}: validated.json reports errosTaxonomia={val_summary['errosTaxonomia']}")
    if val_summary.get("falhasApi", 0) > 0:
        errors.append(f"{exam_id}: validated.json reports falhasApi={val_summary['falhasApi']}")
    if val_summary.get("divergenciasGabarito", 0) > 0:
        errors.append(f"{exam_id}: validated.json reports divergenciasGabarito={val_summary['divergenciasGabarito']}")
    contagem_flags = val_summary.get("contagemFlags") or {}
    if isinstance(contagem_flags, dict):
        blocking_summary = {
            k: v
            for k, v in contagem_flags.items()
            if v and any(str(k).startswith(prefix) for prefix in BLOCKING_REVIEW_FLAG_PREFIXES)
        }
        if blocking_summary:
            errors.append(f"{exam_id}: validated.json reports blocking auditSummary flags={blocking_summary}")

    val_by_num = {int(q["numeroOriginal"]): q for q in (val_data.get("questoes") or [])}
    ext_questions = ext_data.get("questions") or ext_data.get("questoes") or []
    meta = ext_data.get("meta") or {}

    if not ext_questions:
        errors.append(f"{exam_id}: 0 questions in extracted.json")
        return {}, errors

    jsonl_records: List[Dict[str, Any]] = []
    ts_records: List[Dict[str, Any]] = []
    cls_entries: Dict[str, Dict[str, Any]] = {}
    diff_entries: Dict[str, Dict[str, Any]] = {}
    examiner_entries: Dict[str, Dict[str, Any]] = {}
    area_counts: Counter[str] = Counter({k: 0 for k in AREA_SLUG_TO_ID.values()})
    seen_ids: set[str] = set()
    seen_nums: set[int] = set()

    for raw_q in ext_questions:
        qnum = int(raw_q["numeroOriginal"])
        qid = str(raw_q.get("id") or f"q-{exam_id}-{qnum:03d}")
        qcode = str(raw_q.get("code") or f"{meta.get('codePrefix', exam_id.upper())}-{qnum:04d}")

        if qnum in seen_nums or qid in seen_ids:
            errors.append(f"{exam_id}: duplicate Q{qnum} / {qid}")
            continue
        seen_nums.add(qnum)
        seen_ids.add(qid)

        enr = enr_map.get(qnum)
        val_q = val_by_num.get(qnum)
        if enr is None:
            errors.append(f"{qid}: missing in {enr_path.name}")
            continue
        if val_q is None:
            errors.append(f"{qid}: missing in {val_path.name}")
            continue
        if val_q.get("_meta", {}).get("status", enr.get("_meta", {}).get("status")) != "ok":
            errors.append(f"{qid}: _meta.status != 'ok'")
        val_flags = val_q.get("flagsRevisao")
        if val_flags is not None:
            if not isinstance(val_flags, list):
                errors.append(f"{qid}: invalid flagsRevisao={val_flags!r} in {val_path.name}")
            else:
                blocking_flags = [
                    str(flag)
                    for flag in val_flags
                    if any(str(flag).startswith(prefix) for prefix in BLOCKING_REVIEW_FLAG_PREFIXES)
                ]
                if blocking_flags:
                    errors.append(f"{qid}: blocking flagsRevisao in {val_path.name}: {blocking_flags}")

        # 1. Taxonomy validation
        sslug = str(enr.get("subtemaSlug") or "").strip()
        tax_entry = taxonomy.get(sslug)
        if not tax_entry:
            errors.append(f"{qid}: invalid subtemaSlug={sslug!r}")
            continue
        for fld in ("grandeAreaId", "grandeArea", "temaSlug", "tema", "subtema"):
            if enr.get(fld) != tax_entry[fld]:
                errors.append(f"{qid}: taxonomy mismatch {fld}={enr.get(fld)!r} != {tax_entry[fld]!r}")
        if enr.get("taxonomyVersion") != "medr1_taxonomy_v1":
            errors.append(f"{qid}: taxonomyVersion != 'medr1_taxonomy_v1'")

        tags = enr.get("tags")
        if (
            not isinstance(tags, list)
            or not (1 <= len(tags) <= 6)
            or not all(isinstance(t, str) and 2 <= len(t) <= 40 and KEBAB_TAG_RE.match(t) for t in tags)
        ):
            errors.append(f"{qid}: invalid tags={tags!r} (expected 1..6 lowercase-kebab-case tags)")

        area_counts[tax_entry["grandeAreaId"]] += 1

        # 2. Alternatives & gabarito validation
        anulada = bool(raw_q.get("anulada"))
        gab = str(raw_q.get("gabaritoOficial") or "").strip().upper()
        raw_alts = raw_q.get("alternativas") or []
        if isinstance(raw_alts, dict):
            raw_alts = [{"letter": k, "text": v} for k, v in raw_alts.items()]
        if not isinstance(raw_alts, list) or not all(isinstance(a, dict) for a in raw_alts):
            errors.append(f"{qid}: invalid alternativas structure")
            continue
        letters = [str(a.get("letter") or "").strip().upper() for a in raw_alts]
        expected_letters = ["A", "B", "C", "D", "E"][: len(letters)]
        min_alts = 2 if anulada else 4
        if len(letters) < min_alts or len(letters) > 5 or letters != expected_letters:
            errors.append(f"{qid}: invalid alternative order {letters}")
            continue
        for idx, a in enumerate(raw_alts):
            alt_txt = a.get("text")
            if not isinstance(alt_txt, str) or not alt_txt.strip():
                errors.append(f"{qid}: empty alternative text at index {idx} ({a.get('letter')!r})")
        if not anulada and gab not in letters:
            errors.append(f"{qid}: gabarito {gab} not in {letters}")
            continue

        # 3. Bayesian difficulty & placeholders validation
        t_base = enr.get("taxaAcertoBase")
        t_glob = enr.get("taxaAcertoGlobal")
        diff_label = enr.get("difficulty")
        if t_base is None or t_glob is None or isinstance(t_base, bool) or isinstance(t_glob, bool):
            errors.append(f"{qid}: missing or non-numeric taxaAcertoBase or taxaAcertoGlobal")
            continue
        try:
            t_base_f = float(t_base)
            t_glob_f = float(t_glob)
        except (TypeError, ValueError):
            errors.append(f"{qid}: non-numeric taxaAcertoBase={t_base!r} or taxaAcertoGlobal={t_glob!r}")
            continue
        if t_base_f in FORBIDDEN_PLACEHOLDERS or t_glob_f in FORBIDDEN_PLACEHOLDERS:
            errors.append(f"{qid}: forbidden placeholder accuracy base={t_base_f} global={t_glob_f}")
        if anulada:
            if t_base_f != 0.0 or t_glob_f != 0.0 or diff_label != "Anulada":
                errors.append(f"{qid}: annulled must have base=0.0, global=0.0, difficulty='Anulada'")
        else:
            if t_base_f <= 0.0 or t_glob_f <= 0.0:
                errors.append(f"{qid}: active question must have positive accuracy")
            if t_base_f not in VALID_PRIOR_VALUES or t_glob_f != t_base_f:
                errors.append(
                    f"{qid}: active question must use valid Bayesian prior in {sorted(VALID_PRIOR_VALUES)} "
                    f"with taxaAcertoGlobal == taxaAcertoBase (got base={t_base_f}, global={t_glob_f})"
                )
            expected_diff = compute_difficulty_label(t_base_f, False)
            if diff_label != expected_diff:
                errors.append(f"{qid}: difficulty={diff_label!r} inconsistent with taxaAcertoBase={t_base_f}")

        # 4. Explanations & examiner fields validation
        exps = enr.get("explicacoesPorAlternativa") or {}
        if not anulada:
            for l in letters:
                if not str(exps.get(l) or "").strip():
                    errors.append(f"{qid}: missing explanation for option {l}")
            analise = enr.get("analiseBanca")
            mapa = enr.get("mapaDistratores")
            if not isinstance(analise, dict) or not str(analise.get("conceitoCentral", "")).strip() or not str(analise.get("raciocinioChave", "")).strip():
                errors.append(f"{qid}: invalid analiseBanca")
            expected_wrong = sorted(l for l in letters if l != gab)
            if not isinstance(mapa, dict) or sorted(str(k).upper() for k in mapa.keys()) != expected_wrong:
                errors.append(f"{qid}: invalid mapaDistratores keys vs {expected_wrong}")
            elif not all(isinstance(v, str) and v.strip() for v in mapa.values()):
                errors.append(f"{qid}: empty or non-string value in mapaDistratores")
        else:
            if enr.get("analiseBanca") is not None:
                errors.append(f"{qid}: annulled question must omit analiseBanca (or set null)")
            if enr.get("mapaDistratores") is not None:
                errors.append(f"{qid}: annulled question must omit mapaDistratores (or set null)")
            analise = None
            mapa = None

        refs = [str(r).strip() for r in (enr.get("referencias") or []) if str(r).strip()]
        if not refs:
            errors.append(f"{qid}: empty referencias")

        comentario = str(enr.get("comentarioGeral") or "").strip()
        perola = str(enr.get("perolaClinica") or "").strip()
        if not comentario:
            errors.append(f"{qid}: empty comentarioGeral")
        if not perola:
            errors.append(f"{qid}: empty perolaClinica")

        pcts = compute_community_pcts(letters, gab, t_base_f, anulada)

        alts_jsonl = [
            {
                "letter": str(a["letter"]).upper(),
                "text": str(a["text"]),
                "explanation": str(exps.get(str(a["letter"]).upper()) or "").strip(),
            }
            for a in raw_alts
        ]
        alts_ts = [
            {
                **alt_j,
                "communityPct": pcts[alt_j["letter"]],
            }
            for alt_j in alts_jsonl
        ]

        # Clinical image (preserve URL/aspectRatio from extracted, allow refined modality/caption from enriched)
        raw_ci = raw_q.get("clinicalImage")
        enr_ci = enr.get("clinicalImage")
        clinical_img: Optional[Dict[str, Any]] = None
        if enr_ci is not None and not isinstance(enr_ci, dict):
            errors.append(f"{qid}: enriched clinicalImage must be an object")
        if raw_ci is not None:
            if not isinstance(raw_ci, dict):
                errors.append(f"{qid}: clinicalImage must be an object")
            else:
                if isinstance(enr_ci, dict):
                    if "aspectRatio" in enr_ci and enr_ci["aspectRatio"] not in VALID_ASPECT_RATIOS:
                        errors.append(
                            f"{qid}: invalid enriched clinicalImage.aspectRatio={enr_ci['aspectRatio']!r}"
                        )
                    clinical_img = {
                        "url": raw_ci.get("url"),
                        "modality": str(enr_ci.get("modality") or raw_ci.get("modality") or "").strip(),
                        "caption": str(enr_ci.get("caption") or raw_ci.get("caption") or "").strip(),
                        "aspectRatio": raw_ci.get("aspectRatio"),
                    }
                else:
                    clinical_img = dict(raw_ci)

                if set(clinical_img.keys()) != REQUIRED_CLINICAL_IMAGE_KEYS:
                    errors.append(
                        f"{qid}: invalid clinicalImage keys {sorted(clinical_img.keys())} "
                        f"(expected {sorted(REQUIRED_CLINICAL_IMAGE_KEYS)})"
                    )
                ci_url = clinical_img.get("url")
                ci_mod = clinical_img.get("modality")
                ci_cap = clinical_img.get("caption")
                ci_ar = clinical_img.get("aspectRatio")
                if not isinstance(ci_url, str) or not ci_url.strip().startswith("/"):
                    errors.append(f"{qid}: invalid clinicalImage.url={ci_url!r}")
                else:
                    disk_png = resolve_clinical_image_path(ci_url.strip(), output_root)
                    if disk_png is None or not disk_png.is_file():
                        errors.append(f"{qid}: missing clinicalImage PNG on disk for url={ci_url!r}")
                    else:
                        raw_bytes = disk_png.read_bytes()
                        if len(raw_bytes) <= 8 or not raw_bytes.startswith(PNG_MAGIC):
                            errors.append(f"{qid}: invalid or empty clinicalImage PNG at {disk_png}")
                if not isinstance(ci_mod, str) or not ci_mod.strip():
                    errors.append(f"{qid}: empty clinicalImage.modality")
                if not isinstance(ci_cap, str) or not ci_cap.strip():
                    errors.append(f"{qid}: empty clinicalImage.caption")
                if ci_ar not in VALID_ASPECT_RATIOS:
                    errors.append(
                        f"{qid}: invalid clinicalImage.aspectRatio={ci_ar!r} "
                        f"(expected one of {sorted(VALID_ASPECT_RATIOS)})"
                    )

        # Lab table strict LabRow validation
        raw_lab = raw_q.get("labTable")
        if raw_lab is not None:
            if not isinstance(raw_lab, list):
                errors.append(f"{qid}: labTable must be a list")
            else:
                for r_idx, row in enumerate(raw_lab):
                    if not isinstance(row, dict):
                        errors.append(f"{qid}: labTable[{r_idx}] must be an object")
                        continue
                    extra_keys = set(row.keys()) - ALLOWED_LAB_ROW_KEYS
                    if extra_keys:
                        errors.append(f"{qid}: labTable[{r_idx}] contains unknown keys {sorted(extra_keys)}")
                    for req_k in sorted(REQUIRED_LAB_ROW_KEYS):
                        val = row.get(req_k)
                        if not isinstance(val, str) or not val.strip():
                            errors.append(f"{qid}: labTable[{r_idx}] missing/empty required field {req_k!r}")
                    if "alterado" in row and row["alterado"] not in VALID_LAB_ALTERADO:
                        errors.append(
                            f"{qid}: labTable[{r_idx}] invalid alterado={row['alterado']!r} "
                            f"(expected one of {sorted(VALID_LAB_ALTERADO)})"
                        )

        base_rec: Dict[str, Any] = {
            "id": qid,
            "code": qcode,
            "numeroOriginal": qnum,
            "instituicao": raw_q["instituicao"],
            "banca": raw_q["banca"],
            "estado": raw_q["estado"],
            "regiao": raw_q["regiao"],
            "ano": int(raw_q["ano"]),
            "tipoProva": raw_q["tipoProva"],
            "provaId": str(raw_q.get("provaId") or exam_id),
            "grandeAreaId": tax_entry["grandeAreaId"],
            "grandeArea": tax_entry["grandeArea"],
            "tema": tax_entry["tema"],
            "subtema": tax_entry["subtema"],
            "temaSlug": tax_entry["temaSlug"],
            "subtemaSlug": tax_entry["subtemaSlug"],
            "tags": tags,
            "taxonomyVersion": "medr1_taxonomy_v1",
            "anulada": anulada,
            "desatualizada": False,
            "enunciado": str(raw_q["enunciado"]),
            "gabaritoOficial": "A" if anulada else gab,
            "comentarioGeral": comentario,
            "perolaClinica": perola,
            "referencias": refs,
            "sourceBatch": str(raw_q.get("sourceBatch") or f"batch-10-2026:{exam_id}"),
            "importedAt": imported_at,
            "sourcePdfPage": int(raw_q["sourcePdfPage"]),
            "hasPdfFigure": bool(raw_q.get("hasPdfFigure")),
            "taxaAcertoBase": t_base_f,
            "taxaAcertoGlobal": t_glob_f,
        }
        if raw_q.get("labTable"):
            base_rec["labTable"] = raw_q["labTable"]
        if clinical_img:
            base_rec["clinicalImage"] = clinical_img

        jsonl_rec = {**base_rec, "needsAiEnrichment": False, "alternativas": alts_jsonl}
        ts_rec = {
            **base_rec,
            "alternativas": alts_ts,
            "totalRespostasComunidade": 0,
        }
        if not anulada:
            jsonl_rec["analiseBanca"] = analise
            jsonl_rec["mapaDistratores"] = mapa
            ts_rec["analiseBanca"] = analise
            ts_rec["mapaDistratores"] = mapa

        jsonl_records.append(jsonl_rec)
        ts_records.append(ts_rec)

        cls_entries[qid] = {
            "grandeAreaId": tax_entry["grandeAreaId"],
            "tema": tax_entry["tema"],
            "temaSlug": tax_entry["temaSlug"],
            "subtema": tax_entry["subtema"],
            "subtemaSlug": tax_entry["subtemaSlug"],
            "tags": tags,
            "needsTaxonomyReview": bool(enr.get("needsTaxonomyReview", False)),
            "model": str(enr.get("_meta", {}).get("model") or "agent-offline"),
            "confidence": "alta",
        }
        diff_entries[qid] = {
            "difficulty": diff_label,
            "taxaAcertoBase": t_base_f,
            "taxaAcertoGlobal": t_glob_f,
            "version": "difficulty_v1",
        }
        if not anulada:
            examiner_entries[qid] = {
                "id": qid,
                "analiseBanca": analise,
                "mapaDistratores": mapa,
            }

    if errors:
        return {}, errors

    active_count = sum(1 for r in ts_records if not r["anulada"])
    annulled_count = len(ts_records) - active_count
    first_q = ts_records[0]

    bundle = {
        "examId": exam_id,
        "label": str(meta.get("label") or exam_id),
        "idPrefix": str(meta.get("idPrefix") or f"q-{exam_id}-"),
        "instituicao": first_q["instituicao"],
        "banca": first_q["banca"],
        "estado": first_q["estado"],
        "regiao": first_q["regiao"],
        "ano": first_q["ano"],
        "tipoProva": first_q["tipoProva"],
        "tsFile": spec["tsFile"],
        "constName": spec["constName"],
        "questionCount": len(ts_records),
        "activeCount": active_count,
        "annulledCount": annulled_count,
        "areaCounts": dict(area_counts),
        "jsonlRecords": jsonl_records,
        "tsRecords": ts_records,
        "clsEntries": cls_entries,
        "diffEntries": diff_entries,
        "examinerEntries": examiner_entries,
    }
    return bundle, []


def format_catalog_entry(b: Dict[str, Any]) -> str:
    ac = b["areaCounts"]
    mod_stem = b["tsFile"].replace(".ts", "")
    return (
        f"  {{\n"
        f"    id: '{b['examId']}',\n"
        f"    label: '{b['label']}',\n"
        f"    idPrefix: '{b['idPrefix']}',\n"
        f"    instituicao: '{b['instituicao']}',\n"
        f"    banca: '{b['banca']}',\n"
        f"    estado: '{b['estado']}',\n"
        f"    regiao: '{b['regiao']}',\n"
        f"    ano: {b['ano']},\n"
        f"    tipoProva: '{b['tipoProva']}',\n"
        f"    questionCount: {b['questionCount']},\n"
        f"    activeCount: {b['activeCount']},\n"
        f"    areaCounts: {{\n"
        f"      clinica_medica: {ac['clinica_medica']},\n"
        f"      cirurgia_geral: {ac['cirurgia_geral']},\n"
        f"      ginecologia_obstetricia: {ac['ginecologia_obstetricia']},\n"
        f"      pediatria: {ac['pediatria']},\n"
        f"      medicina_preventiva: {ac['medicina_preventiva']},\n"
        f"    }},\n"
        f"    loader: () =>\n"
        f"      import('./{mod_stem}').then((m) => m.{b['constName']}),\n"
        f"  }},"
    )


def upsert_exam_catalog(catalog_txt: str, bundles: List[Dict[str, Any]]) -> str:
    start_marker = "  // [MEDR1_AUTO_CATALOG_START]"
    end_marker = "  // [MEDR1_AUTO_CATALOG_END]"
    if start_marker not in catalog_txt or end_marker not in catalog_txt:
        raise RuntimeError("Missing MEDR1_AUTO_CATALOG markers in examCatalog.ts")

    s_idx = catalog_txt.index(start_marker)
    e_idx = catalog_txt.index(end_marker)
    head = catalog_txt[: s_idx + len(start_marker)]
    region = catalog_txt[s_idx + len(start_marker) : e_idx]
    tail = catalog_txt[e_idx:]

    # Split existing entry blocks inside START..END preserving untouched blocks byte-for-byte
    block_re = re.compile(r"\n  \{\n    id: '([^']+)',[\s\S]*?\n  \},", re.M)
    existing_blocks: List[Tuple[str, str]] = []
    for m in block_re.finditer(region):
        existing_blocks.append((m.group(1), m.group(0)))

    new_by_id = {b["examId"]: "\n" + format_catalog_entry(b) for b in bundles}
    seen_ids: set[str] = set()
    final_blocks: List[str] = []

    for eid, raw_block in existing_blocks:
        if eid in new_by_id:
            final_blocks.append(new_by_id[eid])
        else:
            final_blocks.append(raw_block)
        seen_ids.add(eid)

    for b in bundles:
        eid = b["examId"]
        if eid not in seen_ids:
            final_blocks.append(new_by_id[eid])
            seen_ids.add(eid)

    return head + "".join(final_blocks) + "\n" + tail


def seed_output_root(target_root: Path) -> None:
    """Copy baseline production data into temp --output-root without modifying repo."""
    target_root.mkdir(parents=True, exist_ok=True)
    for rel_dir in ["data/provas", "data/classification", "src/data/taxonomy"]:
        src = ROOT / rel_dir
        dst = target_root / rel_dir
        dst.mkdir(parents=True, exist_ok=True)
        for f in src.iterdir():
            if f.is_file():
                shutil.copy2(f, dst / f.name)
    (target_root / "src" / "data").mkdir(parents=True, exist_ok=True)
    for f in (ROOT / "src" / "data").iterdir():
        if f.is_file() and (f.name.endswith("Questions.ts") or f.name in ("examCatalog.ts", "questions.ts")):
            shutil.copy2(f, target_root / "src" / "data" / f.name)


def main() -> int:
    parser = argparse.ArgumentParser(description="Atomic 6-layer builder for MedR1 batch-10 exams")
    parser.add_argument("--dry-run", action="store_true", help="Validate & join without writing any files")
    parser.add_argument("--output-root", type=Path, default=None, help="Write to an isolated directory instead of repo root")
    parser.add_argument("--extracted-dir", type=Path, default=DEFAULT_EXTRACTED_DIR)
    parser.add_argument("--enriched-dir", type=Path, default=DEFAULT_ENRICHED_DIR)
    parser.add_argument("--validated-dir", type=Path, default=DEFAULT_VALIDATED_DIR)
    parser.add_argument("--exams", type=str, default=None, help="Comma-separated exam IDs (default: all 10)")
    parser.add_argument("--allow-existing", action="store_true", help="Allow overwriting pre-existing exam IDs")
    args = parser.parse_args()

    if args.exams:
        exam_ids = [x.strip() for x in args.exams.split(",") if x.strip()]
        for eid in exam_ids:
            if eid not in SPECS_BY_ID:
                sys.exit(f"Unknown exam ID {eid!r}. Valid: {list(SPECS_BY_ID.keys())}")
    else:
        exam_ids = [s["id"] for s in BATCH_10_SPECS]

    blocked = [eid for eid in exam_ids if eid in PROTECTED_EXISTING_EXAMS]
    if blocked and not args.allow_existing:
        sys.exit(f"Refusing to overwrite protected existing exams without --allow-existing: {blocked}")

    taxonomy = load_taxonomy_v1(ROOT / "src" / "data" / "taxonomy" / "medr1_taxonomy_v1.json")
    imported_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    output_root_resolved = args.output_root.resolve() if args.output_root else None

    bundles: List[Dict[str, Any]] = []
    all_errors: List[str] = []

    for eid in exam_ids:
        bundle, errs = validate_and_join_exam(
            eid,
            SPECS_BY_ID[eid],
            extracted_dir=args.extracted_dir,
            enriched_dir=args.enriched_dir,
            validated_dir=args.validated_dir,
            taxonomy=taxonomy,
            imported_at=imported_at,
            output_root=output_root_resolved,
        )
        all_errors.extend(errs)
        if bundle:
            bundles.append(bundle)

    if all_errors:
        print(f"VALIDATION FAILED ({len(all_errors)} errors):", file=sys.stderr)
        for err in all_errors[:40]:
            print(f"  [ERROR] {err}", file=sys.stderr)
        return 1

    for b in bundles:
        ac = b["areaCounts"]
        print(
            f"  [OK] {b['label']:16s} | {b['questionCount']:3d}q "
            f"(active={b['activeCount']:3d}, annulled={b['annulledCount']:2d}) "
            f"| CM={ac['clinica_medica']:2d} CG={ac['cirurgia_geral']:2d} "
            f"GO={ac['ginecologia_obstetricia']:2d} PED={ac['pediatria']:2d} PREV={ac['medicina_preventiva']:2d}"
        )

    if args.dry_run:
        print(f"[DRY-RUN] Validated {len(bundles)} exams ({sum(b['questionCount'] for b in bundles)} questions). 0 files written.")
        return 0

    target_root = args.output_root.resolve() if args.output_root else ROOT
    if args.output_root:
        seed_output_root(target_root)

    cls_path = target_root / "data" / "classification" / "classification_v1.json"
    diff_path = target_root / "data" / "classification" / "difficulty_v1.json"
    examiner_path = target_root / "data" / "classification" / "examiner_v1.json"
    catalog_path = target_root / "src" / "data" / "examCatalog.ts"

    cls_map = json.loads(cls_path.read_text(encoding="utf-8"))
    diff_map = json.loads(diff_path.read_text(encoding="utf-8"))
    examiner_doc = json.loads(examiner_path.read_text(encoding="utf-8"))
    examiner_items = examiner_doc.get("items") or {}

    for b in bundles:
        eid = b["examId"]
        # Layer 1: data/provas/<exam-id>.jsonl
        jsonl_out = "\n".join(json.dumps(r, ensure_ascii=False) for r in b["jsonlRecords"]) + "\n"
        atomic_write_text(target_root / "data" / "provas" / f"{eid}.jsonl", jsonl_out)

        # Layer 2: src/data/<camelCase>Questions.ts
        ts_header = (
            "import type { MedicalQuestion } from '../types/medical';\n\n"
            f"/**\n"
            f" * Prova completa {b['label']} — {b['tipoProva']} "
            f"({b['questionCount']} questões: {b['activeCount']} válidas + {b['annulledCount']} anuladas).\n"
            f" * Extraída deterministicamente com gabarito oficial e enriquecimento offline MedR1.\n"
            f" */\n"
            f"export const {b['constName']}: MedicalQuestion[] = "
        )
        ts_body = json.dumps(b["tsRecords"], ensure_ascii=False, indent=2)
        atomic_write_text(target_root / "src" / "data" / b["tsFile"], ts_header + ts_body + ";\n")

        # Layer 3-5 accumulations
        cls_map.update(b["clsEntries"])
        diff_map.update(b["diffEntries"])
        for qid in b["diffEntries"]:
            examiner_items.pop(qid, None)
        examiner_items.update(b["examinerEntries"])

    # Layer 3: classification_v1.json
    cls_sorted = dict(sorted(cls_map.items(), key=lambda kv: kv[0]))
    atomic_write_text(cls_path, json.dumps(cls_sorted, ensure_ascii=False, indent=1) + "\n")

    # Layer 4: difficulty_v1.json
    diff_sorted = dict(sorted(diff_map.items(), key=lambda kv: kv[0]))
    atomic_write_text(diff_path, json.dumps(diff_sorted, ensure_ascii=False, indent=2) + "\n")

    # Layer 5: examiner_v1.json
    examiner_sorted = dict(sorted(examiner_items.items(), key=lambda kv: kv[0]))
    examiner_out = {
        "version": examiner_doc.get("version", "examiner_v1"),
        "totalProcessed": len(examiner_sorted),
        "items": examiner_sorted,
    }
    atomic_write_text(examiner_path, json.dumps(examiner_out, ensure_ascii=False, indent=2) + "\n")

    # Layer 6: examCatalog.ts
    new_catalog = upsert_exam_catalog(catalog_path.read_text(encoding="utf-8"), bundles)
    atomic_write_text(catalog_path, new_catalog)

    print(
        f"[BUILT] {len(bundles)} exams ({sum(b['questionCount'] for b in bundles)} questions) -> {target_root}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
