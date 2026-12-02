#!/usr/bin/env python3
"""
Self-test suite for MedR1's standalone 4-tier E2E verification suite.
Exercises Tiers 1-4 on isolated synthetic temp-dir fixture repositories
plus a live pre-M6 baseline-only verification against the real repository.
"""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
import zlib
from pathlib import Path
from typing import Dict, List, Optional

SUITE_DIR = Path(__file__).resolve().parent
REPO_ROOT = SUITE_DIR.parents[1]
if str(SUITE_DIR) not in sys.path:
    sys.path.insert(0, str(SUITE_DIR))

import run_e2e  # noqa: E402


def make_minimal_png() -> bytes:
    """Create a valid 1x1 RGBA PNG byte sequence using stdlib zlib/struct."""
    def _chunk(ctype: bytes, data: bytes) -> bytes:
        body = ctype + data
        return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body) & 0xFFFFFFFF)

    ihdr = struct.pack(">IIBBBBB", 1, 1, 8, 6, 0, 0, 0)
    idat = zlib.compress(b"\x00\x00\x00\x00\xff")
    return b"\x89PNG\r\n\x1a\n" + _chunk(b"IHDR", ihdr) + _chunk(b"IDAT", idat) + _chunk(b"IEND", b"")


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sha256_obj(obj: object) -> str:
    return sha256_bytes(json.dumps(obj, sort_keys=True, ensure_ascii=False).encode("utf-8"))


def _build_question(
    qid: str,
    code: str,
    numero: int,
    exam_id: str,
    instituicao: str,
    ano: int,
    enunciado: str,
    subtema_info: dict,
    prior: float,
    anulada: bool = False,
    gabarito: str = "B",
    alt_letters: Optional[List[str]] = None,
    clinical_image: Optional[dict] = None,
    community_pct_a: float = 15.0,
) -> dict:
    letters = alt_letters or ["A", "B", "C", "D"]
    alts = []
    for idx, letter in enumerate(letters):
        is_correct = letter == gabarito
        if anulada:
            exp = f"Questão anulada oficialmente pela banca na versão definitiva para a opção {letter}."
        elif is_correct:
            exp = f"Correta: a conduta descrita na opção {letter} atende diretamente ao protocolo clínico vigente."
        else:
            exp = f"Incorreta: a alternativa {letter} diverge da conduta recomendada e apresenta erro conceitual."
        alts.append(
            {
                "letter": letter,
                "text": f"Conduta clínica específica número {idx + 1} para o caso apresentado ({letter}).",
                "explanation": exp,
                "communityPct": community_pct_a if idx == 0 else 20.0,
            }
        )

    q: dict = {
        "id": qid,
        "code": code,
        "numeroOriginal": numero,
        "grandeAreaId": subtema_info["grandeAreaId"],
        "grandeArea": subtema_info["grandeArea"],
        "tema": subtema_info["tema"],
        "subtema": subtema_info["subtema"],
        "temaSlug": subtema_info["temaSlug"],
        "subtemaSlug": subtema_info["subtemaSlug"],
        "tags": ["residencia-medica", "conduta-clinica"],
        "taxonomyVersion": "medr1_taxonomy_v1",
        "banca": instituicao,
        "instituicao": instituicao,
        "estado": "SP" if instituicao == "USP-SP" else "BR",
        "regiao": "Sudeste" if instituicao == "USP-SP" else "Nacional",
        "ano": ano,
        "tipoProva": "Acesso Direto",
        "provaId": exam_id,
        "anulada": anulada,
        "desatualizada": False,
        "enunciado": enunciado,
        "alternativas": alts,
        "gabaritoOficial": gabarito,
        "totalRespostasComunidade": 0,
        "taxaAcertoGlobal": 0.0 if anulada else prior,
        "taxaAcertoBase": 0.0 if anulada else prior,
        "comentarioGeral": (
            "Comentário clínico original no padrão MedR1 explicando a fisiopatologia, "
            "diagnóstico diferencial e manejo terapêutico baseado em diretrizes."
        ),
        "perolaClinica": "Pérola clínica sintética de alta fixação para provas de residência médica.",
        "referencias": ["Diretriz Brasileira de Clínica Médica, 2025."],
    }
    if not anulada:
        q["analiseBanca"] = {
            "conceitoCentral": "Aplicação da conduta padrão-ouro baseada em estratificação de risco.",
            "raciocinioChave": "Correlacionar o achado clínico principal com a terapia de primeira linha.",
            "armadilhaBanca": "Induzir escolha de intervenção secundária antes da estabilização inicial.",
        }
        q["mapaDistratores"] = {
            letter: f"Distrator {letter}: abordagem inadequada para o estágio clínico descrito no enunciado."
            for letter in letters
            if letter != gabarito
        }
    if clinical_image is not None:
        q["clinicalImage"] = clinical_image
        q["hasPdfFigure"] = True
    return q


def build_synthetic_repo(
    root: Path,
    *,
    target_exam_specs: Optional[List[dict]] = None,
    enare_policy: str = "superseded_by_enare_2023_2024",
) -> Path:
    """Create a complete valid synthetic MedR1 repo in `root` and return its manifest path."""
    real_tax_path = REPO_ROOT / "src" / "data" / "taxonomy" / "medr1_taxonomy_v1.json"
    tax_dest = root / "src" / "data" / "taxonomy" / "medr1_taxonomy_v1.json"
    tax_dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(real_tax_path, tax_dest)

    # Copy pure taxonomyClassifier.ts & medical.ts types so verify_ts_runtime.ts works on fixture
    (root / "src" / "types").mkdir(parents=True, exist_ok=True)
    shutil.copy2(REPO_ROOT / "src" / "types" / "medical.ts", root / "src" / "types" / "medical.ts")
    (root / "src" / "lib").mkdir(parents=True, exist_ok=True)
    shutil.copy2(REPO_ROOT / "src" / "lib" / "taxonomyClassifier.ts", root / "src" / "lib" / "taxonomyClassifier.ts")

    tax_by_slug, _, _ = run_e2e.load_taxonomy(tax_dest)
    cm_sub = next(v for v in tax_by_slug.values() if v["grandeAreaId"] == "clinica_medica")
    ped_sub = next(v for v in tax_by_slug.values() if v["grandeAreaId"] == "pediatria")
    cg_sub = next(v for v in tax_by_slug.values() if v["grandeAreaId"] == "cirurgia_geral")
    go_sub = next(v for v in tax_by_slug.values() if v["grandeAreaId"] == "ginecologia_obstetricia")
    mp_sub = next(v for v in tax_by_slug.values() if v["grandeAreaId"] == "medicina_preventiva")

    # Curated src/data/questions.ts (1 active + 1 annulled)
    curated_ts = root / "src" / "data" / "questions.ts"
    curated_ts.write_text(
        """import type { MedicalQuestion } from '../types/medical';
export const MEDICAL_QUESTIONS: MedicalQuestion[] = [
  {
    id: 'q-curated-001',
    code: 'Q-CUR-0001',
    grandeAreaId: 'clinica_medica',
    anulada: false,
    gabaritoOficial: 'A',
    taxaAcertoGlobal: 76.5,
    taxaAcertoBase: 76.5,
    subtemaSlug: '""" + cm_sub["subtemaSlug"] + """',
    alternativas: [
      { letter: 'A', text: 'Opt A', explanation: 'Correta', communityPct: 70 },
      { letter: 'B', text: 'Opt B', explanation: 'Incorreta', communityPct: 10 },
      { letter: 'C', text: 'Opt C', explanation: 'Incorreta', communityPct: 10 },
      { letter: 'D', text: 'Opt D', explanation: 'Incorreta', communityPct: 10 },
    ],
  },
  {
    id: 'q-curated-002',
    code: 'Q-CUR-0002',
    grandeAreaId: 'pediatria',
    anulada: true,
    gabaritoOficial: 'A',
    taxaAcertoGlobal: 0,
    taxaAcertoBase: 0,
    subtemaSlug: '""" + ped_sub["subtemaSlug"] + """',
    alternativas: [
      { letter: 'A', text: 'Opt A', explanation: 'Anulada', communityPct: 25 },
      { letter: 'B', text: 'Opt B', explanation: 'Anulada', communityPct: 25 },
      { letter: 'C', text: 'Opt C', explanation: 'Anulada', communityPct: 25 },
      { letter: 'D', text: 'Opt D', explanation: 'Anulada', communityPct: 25 },
    ],
  }
];
""",
        encoding="utf-8",
    )

    # 1 Baseline exam: enare-2024 (2 questions)
    baseline_qs = [
        _build_question(
            "q-enare-2024-001", "Q-ENARE24-0001", 1, "enare-2024", "ENARE", 2024,
            "Homem de 58 anos com hipertensão arterial sistêmica e dor torácica típica.",
            cm_sub, 76.5, anulada=False, gabarito="A", community_pct_a=62.0,
        ),
        _build_question(
            "q-enare-2024-002", "Q-ENARE24-0002", 2, "enare-2024", "ENARE", 2024,
            "Questão anulada no gabarito oficial definitivo de clínica médica.",
            cm_sub, 0.0, anulada=True, gabarito="A",
        ),
    ]

    if target_exam_specs is None:
        target_exam_specs = [
            {"id": "usp-sp-2025", "label": "USP-SP 2025", "inst": "USP-SP", "ano": 2025, "count": 6, "tsMod": "uspSp2025Questions", "tsConst": "USP_SP_2025_QUESTIONS", "enareOverlapSlot": False},
            {"id": "enare-2023-2024", "label": "ENARE 2023-2024", "inst": "ENARE", "ano": 2024, "count": 5, "tsMod": "enare20232024Questions", "tsConst": "ENARE_2023_2024_QUESTIONS", "enareOverlapSlot": True},
        ]

    provas_dir = root / "data" / "provas"
    provas_dir.mkdir(parents=True, exist_ok=True)
    cls_dir = root / "data" / "classification"
    cls_dir.mkdir(parents=True, exist_ok=True)

    # Write baseline files
    base_jsonl = provas_dir / "enare-2024.jsonl"
    base_jsonl.write_text("\n".join(json.dumps(q, ensure_ascii=False) for q in baseline_qs) + "\n", encoding="utf-8")
    base_ts = root / "src" / "data" / "enare2024Questions.ts"
    base_ts.write_text(
        "import type { MedicalQuestion } from '../types/medical';\n"
        f"export const ENARE_2024_QUESTIONS: MedicalQuestion[] = {json.dumps(baseline_qs, indent=2, ensure_ascii=False)};\n",
        encoding="utf-8",
    )
    base_md = provas_dir / "enare-2024.md"
    base_md.write_text("# ENARE 2024\n", encoding="utf-8")

    all_official_qs: List[dict] = list(baseline_qs)
    catalog_entries_ts: List[str] = []

    def _catalog_block(eid: str, label: str, inst: str, ano: int, qs: List[dict], ts_mod: str, ts_const: str) -> str:
        areas = {a: sum(1 for q in qs if q["grandeAreaId"] == a) for a in run_e2e.AREA_IDS}
        active_cnt = sum(1 for q in qs if not q["anulada"])
        return (
            "  {\n"
            f"    id: '{eid}',\n"
            f"    label: '{label}',\n"
            f"    idPrefix: 'q-{eid}-',\n"
            f"    instituicao: '{inst}',\n"
            f"    banca: '{inst}',\n"
            f"    estado: '{'SP' if inst == 'USP-SP' else 'BR'}',\n"
            f"    regiao: '{'Sudeste' if inst == 'USP-SP' else 'Nacional'}',\n"
            f"    ano: {ano},\n"
            "    tipoProva: 'Acesso Direto',\n"
            f"    questionCount: {len(qs)},\n"
            f"    activeCount: {active_cnt},\n"
            "    areaCounts: {\n"
            f"      clinica_medica: {areas['clinica_medica']},\n"
            f"      cirurgia_geral: {areas['cirurgia_geral']},\n"
            f"      ginecologia_obstetricia: {areas['ginecologia_obstetricia']},\n"
            f"      pediatria: {areas['pediatria']},\n"
            f"      medicina_preventiva: {areas['medicina_preventiva']},\n"
            "    },\n"
            f"    loader: () => import('./{ts_mod}').then((m) => m.{ts_const}),\n"
            "  },"
        )

    catalog_entries_ts.append(
        _catalog_block("enare-2024", "ENARE 2024", "ENARE", 2024, baseline_qs, "enare2024Questions", "ENARE_2024_QUESTIONS")
    )
    catalog_entries_ts.append("  // [MEDR1_AUTO_CATALOG_START]")

    manifest_targets: List[dict] = []
    for spec in target_exam_specs:
        eid = spec["id"]
        inst = spec["inst"]
        ano = spec["ano"]
        cnt = spec["count"]
        ts_mod = spec["tsMod"]
        ts_const = spec["tsConst"]

        exam_qs: List[dict] = []
        # Create diverse strata across questions:
        # 1: Pediatric boundary, 2: Surgery transfusion/periop boundary, 3: GO boundary,
        # 4: Imaged question with valid PNG, 5: Annulled question, 6+: Preventive/CM
        templates = [
            ("Lactente de 8 meses com cetoacidose diabética e desidratação grave na emergência pediátrica.", ped_sub, 36.8, False, None),
            ("Politraumatizado em choque hemorrágico recebendo protocolo de transfusão maciça no perioperatório.", cg_sub, 58.4, False, None),
            ("Gestante com 32 semanas de idade gestacional apresentando pré-eclâmpsia grave.", go_sub, 58.4, False, None),
            ("Homem de 64 anos com dispneia súbita; radiografia de tórax evidenciando pneumotórax.", cm_sub, 76.5, False, "img"),
            ("Questão oficialmente anulada pela banca organizadora após recursos.", mp_sub, 0.0, True, None),
            ("Inquérito epidemiológico transversal sobre incidência de hipertensão na atenção básica.", mp_sub, 76.5, False, None),
        ]
        for idx in range(cnt):
            enun, sub_info, prior, ann, img_flag = templates[idx % len(templates)]
            num = idx + 1
            qid = f"q-{eid}-{num:03d}"
            code = f"Q-{eid.upper().replace('-', '')}-{num:04d}"
            ci = None
            if img_flag == "img":
                img_rel = f"/assets/exams/{eid}/q{num:03d}.png"
                img_disk = root / "public" / img_rel.lstrip("/")
                img_disk.parent.mkdir(parents=True, exist_ok=True)
                img_disk.write_bytes(make_minimal_png())
                ci = {
                    "url": img_rel,
                    "modality": "Radiografia de tórax",
                    "caption": "Radiografia torácica em incidência PA.",
                    "aspectRatio": "4:3",
                }
            q = _build_question(
                qid, code, num, eid, inst, ano, enun, sub_info, prior,
                anulada=ann, gabarito="A" if ann else "B", clinical_image=ci,
            )
            exam_qs.append(q)

        (provas_dir / f"{eid}.jsonl").write_text(
            "\n".join(json.dumps(q, ensure_ascii=False) for q in exam_qs) + "\n", encoding="utf-8"
        )
        (root / "src" / "data" / f"{ts_mod}.ts").write_text(
            "import type { MedicalQuestion } from '../types/medical';\n"
            f"export const {ts_const}: MedicalQuestion[] = {json.dumps(exam_qs, indent=2, ensure_ascii=False)};\n",
            encoding="utf-8",
        )
        all_official_qs.extend(exam_qs)
        catalog_entries_ts.append(_catalog_block(eid, spec["label"], inst, ano, exam_qs, ts_mod, ts_const))
        manifest_targets.append({
            "id": eid,
            "examIdAliases": spec.get("aliases", [eid]),
            "expectedCount": cnt,
            "instituicao": inst,
            "banca": inst,
            "estado": "SP" if inst == "USP-SP" else "BR",
            "regiao": "Sudeste" if inst == "USP-SP" else "Nacional",
            "tipoProva": "Acesso Direto",
            "enareOverlapSlot": bool(spec.get("enareOverlapSlot", False)),
        })

    catalog_entries_ts.append("  // [MEDR1_AUTO_CATALOG_END]")
    (root / "src" / "data" / "examCatalog.ts").write_text(
        "import type { ExamType, GrandeAreaId, MedicalQuestion } from '../types/medical';\n"
        "export interface ExamCatalogEntry {\n"
        "  id: string; label: string; idPrefix: string; instituicao: string; banca: string;\n"
        "  estado: string; regiao: string; ano: number; tipoProva: ExamType;\n"
        "  questionCount: number; activeCount: number; areaCounts: Record<GrandeAreaId, number>;\n"
        "  loader: () => Promise<MedicalQuestion[]>;\n"
        "}\n"
        "export const OFFICIAL_EXAM_CATALOG: ExamCatalogEntry[] = [\n"
        + "\n".join(catalog_entries_ts)
        + "\n];\n",
        encoding="utf-8",
    )

    cls_map = {
        q["id"]: {
            "grandeAreaId": q["grandeAreaId"],
            "tema": q["tema"],
            "temaSlug": q["temaSlug"],
            "subtema": q["subtema"],
            "subtemaSlug": q["subtemaSlug"],
            "tags": q["tags"],
            "needsTaxonomyReview": False,
            "model": "agent-manual",
            "confidence": "alta",
        }
        for q in all_official_qs
    }
    diff_map = {
        q["id"]: {
            "taxaAcertoBase": q["taxaAcertoBase"],
            "taxaAcertoGlobal": q["taxaAcertoGlobal"],
            "difficulty": run_e2e.compute_difficulty(q["taxaAcertoGlobal"], q["anulada"]),
            "version": "difficulty_v1",
        }
        for q in all_official_qs
    }
    examiner_items: Dict[str, dict] = {
        q["id"]: {
            "id": q["id"],
            "analiseBanca": q["analiseBanca"],
            "mapaDistratores": q["mapaDistratores"],
        }
        for q in all_official_qs
        if not q["anulada"]
    }
    # Add active curated question from questions.ts
    examiner_items["q-curated-001"] = {
        "id": "q-curated-001",
        "analiseBanca": {"conceitoCentral": "C", "raciocinioChave": "R", "armadilhaBanca": "A"},
        "mapaDistratores": {"B": "D1", "C": "D2", "D": "D3"},
    }
    examiner_obj = {
        "version": "examiner_v1",
        "totalProcessed": len(examiner_items),
        "items": examiner_items,
    }

    (cls_dir / "classification_v1.json").write_text(json.dumps(cls_map, indent=2, ensure_ascii=False), encoding="utf-8")
    (cls_dir / "difficulty_v1.json").write_text(json.dumps(diff_map, indent=2, ensure_ascii=False), encoding="utf-8")
    (cls_dir / "examiner_v1.json").write_text(json.dumps(examiner_obj, indent=2, ensure_ascii=False), encoding="utf-8")
    (root / "package.json").write_text(json.dumps({"name": "medr1-fixture", "dependencies": {"react": "^19.0.0"}}), encoding="utf-8")

    # Baseline manifest covering enare-2024 + curated + taxonomy + md
    base_cls_hashes = {q["id"]: sha256_obj(cls_map[q["id"]]) for q in baseline_qs}
    base_diff_hashes = {q["id"]: sha256_obj(diff_map[q["id"]]) for q in baseline_qs}
    base_exam_hashes = {
        "q-enare-2024-001": sha256_obj(examiner_items["q-enare-2024-001"]),
        "q-curated-001": sha256_obj(examiner_items["q-curated-001"]),
    }

    manifest = {
        "schemaVersion": "1.0.0",
        "enareOverlapResolution": enare_policy,
        "valid_active_priors": [76.5, 58.4, 36.8],
        "annulled_prior": 0.0,
        "forbidden_placeholders": [62.0, 64.0],
        "legacy_llm_allowlist": ["scripts/classify_bank.ts"],
        "taxonomy": {
            "path": "src/data/taxonomy/medr1_taxonomy_v1.json",
            "sha256": sha256_bytes(tax_dest.read_bytes()),
            "version": "medr1_taxonomy_v1",
            "grandeAreas": 5,
            "temas": 44,
            "subtemas": 262,
        },
        "curated_questions": {
            "path": "src/data/questions.ts",
            "sha256": sha256_bytes(curated_ts.read_bytes()),
        },
        "baseline_md_files": {
            "data/provas/enare-2024.md": sha256_bytes(base_md.read_bytes()),
        },
        "baseline_exams": [
            {
                "id": "enare-2024",
                "label": "ENARE 2024",
                "idPrefix": "q-enare-2024-",
                "instituicao": "ENARE",
                "banca": "ENARE",
                "estado": "BR",
                "regiao": "Nacional",
                "ano": 2024,
                "tipoProva": "Acesso Direto",
                "questionCount": 2,
                "activeCount": 1,
                "areaCounts": {
                    "clinica_medica": 2,
                    "cirurgia_geral": 0,
                    "ginecologia_obstetricia": 0,
                    "pediatria": 0,
                    "medicina_preventiva": 0,
                },
                "jsonlPath": "data/provas/enare-2024.jsonl",
                "jsonlSha256": sha256_bytes(base_jsonl.read_bytes()),
                "tsPath": "src/data/enare2024Questions.ts",
                "tsConstName": "ENARE_2024_QUESTIONS",
                "tsSha256": sha256_bytes(base_ts.read_bytes()),
            }
        ],
        "baseline_checkpoint_hashes": {
            "classification_v1": base_cls_hashes,
            "difficulty_v1": base_diff_hashes,
            "examiner_v1": base_exam_hashes,
        },
        "target_editions": manifest_targets,
    }
    manifest_path = root / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    return manifest_path


def _check_map(report: dict) -> Dict[str, dict]:
    return {c["id"]: c for c in report["checks"]}


class E2ESuiteTests(unittest.TestCase):
    def test_valid_synthetic_repo_passes_all_4_tiers_including_ts_runtime(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            report = run_e2e.run_suite(
                root=root,
                manifest_path=manifest_path,
                tiers=[1, 2, 3, 4],
                allow_missing_pdf=True,
                skip_ts_runtime=False,
            )
            self.assertEqual(report["status"], "PASS", msg=json.dumps(report, indent=2))
            self.assertEqual(report["failCount"], 0)
            cmap = _check_map(report)
            self.assertEqual(cmap["T1.5_ZERO_EXTERNAL_LLM_API_DYNAMIC"]["status"], "PASS")
            self.assertEqual(cmap["T3.3_TS_RUNTIME_PROBE"]["status"], "PASS")

    def test_t1_baseline_sha256_tamper_fails(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            base_jsonl = root / "data" / "provas" / "enare-2024.jsonl"
            base_jsonl.write_text(base_jsonl.read_text(encoding="utf-8") + " ", encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
            self.assertEqual(report["status"], "FAIL")
            self.assertEqual(_check_map(report)["T1.1_BASELINE_BYTES_IMMUTABLE"]["status"], "FAIL")

    def test_t1_baseline_checkpoint_tamper_fails(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            cls_path = root / "data" / "classification" / "classification_v1.json"
            cls_data = json.loads(cls_path.read_text(encoding="utf-8"))
            cls_data["q-enare-2024-001"]["tags"] = ["tampered"]
            cls_path.write_text(json.dumps(cls_data), encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
            self.assertEqual(report["status"], "FAIL")
            self.assertEqual(_check_map(report)["T1.2_BASELINE_CHECKPOINTS_IMMUTABLE"]["status"], "FAIL")

    def test_t1_target_edition_count_mismatch_fails(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            manifest["target_editions"][0]["expectedCount"] = 99
            manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
            self.assertEqual(report["status"], "FAIL")
            self.assertEqual(_check_map(report)["T1.3_TARGET_EDITIONS_SCOPE"]["status"], "FAIL")

    def test_t1_enare_overlap_policy_modes(self) -> None:
        # Default fixture has enare-2023-2024 -> superseded_by_enare_2023_2024 passes
        with tempfile.TemporaryDirectory() as tmp0:
            root0 = Path(tmp0)
            manifest_path0 = build_synthetic_repo(root0)
            r0 = run_e2e.run_suite(
                root=root0, manifest_path=manifest_path0, tiers=[1],
                skip_ts_runtime=True,
            )
            self.assertEqual(_check_map(r0)["T1.3_TARGET_EDITIONS_SCOPE"]["status"], "PASS")

        # Fixture with enare-2024-2025 fails under default superseded_by_enare_2023_2024 (no duplication),
        # passes only if distinct_edition override is explicitly set
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(
                root,
                target_exam_specs=[
                    {"id": "usp-sp-2025", "label": "USP-SP 2025", "inst": "USP-SP", "ano": 2025, "count": 6, "tsMod": "uspSp2025Questions", "tsConst": "USP_SP_2025_QUESTIONS", "enareOverlapSlot": False},
                    {"id": "enare-2024-2025", "label": "ENARE 2024-2025", "inst": "ENARE", "ano": 2025, "count": 5, "tsMod": "enare20242025Questions", "tsConst": "ENARE_2024_2025_QUESTIONS", "enareOverlapSlot": True},
                ],
            )
            r1 = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[1],
                skip_ts_runtime=True, enare_policy="distinct_edition",
            )
            self.assertEqual(_check_map(r1)["T1.3_TARGET_EDITIONS_SCOPE"]["status"], "PASS")
            r2 = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[1],
                skip_ts_runtime=True, enare_policy="superseded_by_enare_2023_2024",
            )
            self.assertEqual(_check_map(r2)["T1.3_TARGET_EDITIONS_SCOPE"]["status"], "FAIL")
            r3 = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[1],
                skip_ts_runtime=True, enare_policy="deduped_existing",
            )
            self.assertEqual(_check_map(r3)["T1.3_TARGET_EDITIONS_SCOPE"]["status"], "FAIL")

        # Fixture with NO extra ENARE edition passes under deduped_existing
        with tempfile.TemporaryDirectory() as tmp2:
            root2 = Path(tmp2)
            manifest_path2 = build_synthetic_repo(
                root2,
                target_exam_specs=[
                    {"id": "usp-sp-2025", "label": "USP-SP 2025", "inst": "USP-SP", "ano": 2025, "count": 6, "tsMod": "uspSp2025Questions", "tsConst": "USP_SP_2025_QUESTIONS", "enareOverlapSlot": False},
                ],
            )
            r4 = run_e2e.run_suite(
                root=root2, manifest_path=manifest_path2, tiers=[1],
                skip_ts_runtime=True, enare_policy="deduped_existing",
            )
            self.assertEqual(_check_map(r4)["T1.3_TARGET_EDITIONS_SCOPE"]["status"], "PASS")

    def test_t1_static_zero_llm_api_violation_fails(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            bad_py = root / "scripts" / "evil_llm.py"
            bad_py.parent.mkdir(parents=True, exist_ok=True)
            bad_py.write_text("from google import genai\nclient = genai.Client()\n", encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
            self.assertEqual(_check_map(report)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]["status"], "FAIL")

        with tempfile.TemporaryDirectory() as tmp2:
            root2 = Path(tmp2)
            manifest_path2 = build_synthetic_repo(root2)
            cls_path = root2 / "data" / "classification" / "classification_v1.json"
            cls_data = json.loads(cls_path.read_text(encoding="utf-8"))
            cls_data["q-usp-sp-2025-001"]["model"] = "gemini-2.5-flash"
            cls_path.write_text(json.dumps(cls_data), encoding="utf-8")
            report2 = run_e2e.run_suite(root=root2, manifest_path=manifest_path2, tiers=[1], skip_ts_runtime=True)
            self.assertEqual(_check_map(report2)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]["status"], "FAIL")

    def test_t2_alternative_order_out_of_sequence_fails(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["alternativas"][1]["letter"], qs[0]["alternativas"][2]["letter"] = "C", "B"
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            self.assertEqual(_check_map(report)["T2.1_ALTERNATIVE_ORDER"]["status"], "FAIL")

    def test_t2_gabarito_outside_alternatives_fails(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["gabaritoOficial"] = "E"
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            self.assertEqual(_check_map(report)["T2.2_GABARITO_OFICIAL"]["status"], "FAIL")

    def test_t2_annulled_invariants_reject_nonzero_or_examiner(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            ann_q = next(q for q in qs if q["anulada"])
            ann_q["taxaAcertoBase"] = 58.4
            ann_q["analiseBanca"] = {"conceitoCentral": "X", "raciocinioChave": "Y", "armadilhaBanca": "Z"}
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            ex_path = root / "data" / "classification" / "examiner_v1.json"
            ex_obj = json.loads(ex_path.read_text(encoding="utf-8"))
            ex_obj["items"][ann_q["id"]] = {"id": ann_q["id"], "analiseBanca": {}, "mapaDistratores": {}}
            ex_path.write_text(json.dumps(ex_obj), encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            self.assertEqual(_check_map(report)["T2.3_ANNULLED_INVARIANTS"]["status"], "FAIL")

    def test_t2_placeholder_62_64_rejected_but_communityPct_62_allowed(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            # Baseline already has communityPct=62.0 -> passes
            r_ok = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            self.assertEqual(_check_map(r_ok)["T2.4_PLACEHOLDERS_AND_PRIORS"]["status"], "PASS")
            # Now inject taxaAcertoBase=62.0 -> fails
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["taxaAcertoBase"] = 62.0
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            r_bad = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            self.assertEqual(_check_map(r_bad)["T2.4_PLACEHOLDERS_AND_PRIORS"]["status"], "FAIL")

    def test_t2_non_whitelisted_prior_rejected(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["taxaAcertoBase"] = 75.0
            qs[0]["taxaAcertoGlobal"] = 75.0
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            self.assertEqual(_check_map(report)["T2.4_PLACEHOLDERS_AND_PRIORS"]["status"], "FAIL")

    def test_t2_clinical_image_missing_or_corrupt_png_fails(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            img_path = root / "public" / "assets" / "exams" / "usp-sp-2025" / "q004.png"
            # Corrupt bytes
            img_path.write_bytes(b"NOT_A_PNG")
            r_corrupt = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            self.assertEqual(_check_map(r_corrupt)["T2.5_VISUAL_ASSETS"]["status"], "FAIL")
            # Missing file
            img_path.unlink()
            r_missing = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            self.assertEqual(_check_map(r_missing)["T2.5_VISUAL_ASSETS"]["status"], "FAIL")

    def test_t3_closed_taxonomy_rejects_invented_slug_and_bad_tags(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["subtemaSlug"] = "slug-inventado-nao-existe"
            qs[1]["tags"] = ["Tag Com Espaco"]
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[3], skip_ts_runtime=True)
            c = _check_map(report)["T3.1_CLOSED_TAXONOMY_V1"]
            self.assertEqual(c["status"], "FAIL")
            joined = "\n".join(c["details"])
            self.assertIn("SUBTEMA_SLUG_INVALIDO", joined)
            self.assertIn("TAG_INVALID_KEBAB", joined)

    def test_t3_6layer_parity_detects_single_layer_drift(self) -> None:
        # 1. JSONL enunciado drift
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            jl = root / "data" / "provas" / "usp-sp-2025.jsonl"
            lines = [json.loads(x) for x in jl.read_text(encoding="utf-8").splitlines() if x.strip()]
            lines[0]["enunciado"] = "Enunciado alterado no JSONL apenas."
            jl.write_text("\n".join(json.dumps(x) for x in lines) + "\n", encoding="utf-8")
            r = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[3], skip_ts_runtime=True)
            self.assertEqual(_check_map(r)["T3.2_SIX_LAYER_PARITY"]["status"], "FAIL")

        # 2. classification_v1 drift
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            p = root / "data" / "classification" / "classification_v1.json"
            d = json.loads(p.read_text(encoding="utf-8"))
            d["q-usp-sp-2025-001"]["tags"] = ["drift-tag"]
            p.write_text(json.dumps(d), encoding="utf-8")
            r = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[3], skip_ts_runtime=True)
            self.assertEqual(_check_map(r)["T3.2_SIX_LAYER_PARITY"]["status"], "FAIL")

        # 3. difficulty_v1 label drift
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            p = root / "data" / "classification" / "difficulty_v1.json"
            d = json.loads(p.read_text(encoding="utf-8"))
            d["q-usp-sp-2025-001"]["difficulty"] = "Fácil"  # actual is Difícil (36.8)
            p.write_text(json.dumps(d), encoding="utf-8")
            r = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[3], skip_ts_runtime=True)
            self.assertEqual(_check_map(r)["T3.2_SIX_LAYER_PARITY"]["status"], "FAIL")

        # 4. examiner_v1 totalProcessed drift
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            p = root / "data" / "classification" / "examiner_v1.json"
            d = json.loads(p.read_text(encoding="utf-8"))
            d["totalProcessed"] = 999
            p.write_text(json.dumps(d), encoding="utf-8")
            r = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[3], skip_ts_runtime=True)
            self.assertEqual(_check_map(r)["T3.2_SIX_LAYER_PARITY"]["status"], "FAIL")

        # 5. examCatalog areaCounts drift
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            cat = root / "src" / "data" / "examCatalog.ts"
            txt = cat.read_text(encoding="utf-8").replace("pediatria: 1,", "pediatria: 99,", 1)
            cat.write_text(txt, encoding="utf-8")
            r = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[3], skip_ts_runtime=True)
            self.assertEqual(_check_map(r)["T3.2_SIX_LAYER_PARITY"]["status"], "FAIL")

    def test_t3_examiner_curated_plus_official_set_allowed_but_extra_rejected(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            # Curated active ID is already present and passes; adding an unknown/annulled ID fails
            p = root / "data" / "classification" / "examiner_v1.json"
            d = json.loads(p.read_text(encoding="utf-8"))
            d["items"]["q-curated-002"] = {"id": "q-curated-002", "analiseBanca": {}, "mapaDistratores": {}}
            d["totalProcessed"] = len(d["items"])
            p.write_text(json.dumps(d), encoding="utf-8")
            r = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[3], skip_ts_runtime=True)
            self.assertEqual(_check_map(r)["T3.2_SIX_LAYER_PARITY"]["status"], "FAIL")

    def test_t4_contradictory_explanation_prefix_and_missing_distractor_fail(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            # q[0] has gabaritoOficial == "B"
            qs[0]["alternativas"][1]["explanation"] = "Incorreta: esta opção contradiz o gabarito."
            qs[0]["alternativas"][0]["explanation"] = "Correta: esta opção errada finge ser gabarito."
            del qs[0]["mapaDistratores"]["A"]
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            report = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                allow_missing_pdf=True, skip_ts_runtime=True,
            )
            c = _check_map(report)["T4.1_COMPLETENESS_AND_ANTI_CONTRADICTION"]
            self.assertEqual(c["status"], "FAIL")
            joined = "\n".join(c["details"])
            self.assertIn("CONTRADICAO_COMENTARIO_GABARITO", joined)
            self.assertIn("CONTRADICAO_ALTERNATIVA_MARCADA_CORRETA", joined)
            self.assertIn("MAPA_DISTRATORES_COBERTURA_INCOMPLETA", joined)

    def test_t4_stratified_sampler_hits_all_strata_and_writes_outputs(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            out_dir = root / "out_stratified"
            report = run_e2e.run_suite(
                root=root,
                manifest_path=manifest_path,
                tiers=[4],
                allow_missing_pdf=True,
                stratified_out=out_dir,
                seed=42,
                skip_ts_runtime=True,
            )
            self.assertEqual(report["status"], "PASS")
            json_out = out_dir / "stratified_review_manifest.json"
            md_out = out_dir / "stratified_review_manifest.md"
            self.assertTrue(json_out.is_file())
            self.assertTrue(md_out.is_file())
            sdata = json.loads(json_out.read_text(encoding="utf-8"))
            all_strata = {
                st
                for items in sdata["byEdition"].values()
                for item in items
                for st in item["strata"]
            }
            for expected_stratum in ("ped_boundary", "surg_boundary", "go_boundary", "annulled", "imaged", "usp_sp_2025"):
                self.assertIn(expected_stratum, all_strata)

    def test_t4_uspsp_2025_originality_detects_verbatim_copy_and_allows_paraphrase(self) -> None:
        import fitz

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest_path = build_synthetic_repo(root)
            pdf_path = root / "prova_comentada.pdf"
            doc = fitz.open()
            page = doc.new_page()
            verbatim_paragraph = (
                "A cetoacidose diabetica infantil exige hidratacao venosa cuidadosa "
                "com solucao isotonica nas primeiras horas antes da introducao de insulina regular continua"
            )
            page.insert_text((72, 72), f"QUESTAO 1\n{verbatim_paragraph}\n")
            doc.save(str(pdf_path))
            doc.close()

            # Paraphrased original MedR1 commentary passes
            r_ok = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
            )
            self.assertEqual(_check_map(r_ok)["T4.3_USPSP_2025_ORIGINALITY"]["status"], "PASS")

            # Missing PDF without --allow-missing-pdf fails
            r_missing_fail = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=root / "missing.pdf", allow_missing_pdf=False, skip_ts_runtime=True,
            )
            self.assertEqual(_check_map(r_missing_fail)["T4.3_USPSP_2025_ORIGINALITY"]["status"], "FAIL")

            # Verbatim copy >= 12 words into comentarioGeral fails
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["comentarioGeral"] = f"Resumo direto: {verbatim_paragraph}."
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            r_copy = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
            )
            self.assertEqual(_check_map(r_copy)["T4.3_USPSP_2025_ORIGINALITY"]["status"], "FAIL")

    def test_t4_uspsp_2025_stopword_tweaks_short_copies_and_lab_values(self) -> None:
        import fitz

        def _make_pdf(path: Path) -> None:
            doc = fitz.open()
            page = doc.new_page()
            # Single-newline PDF with lab values (45, 120) that must NOT split question blocks
            pdf_text = (
                "QUESTAO 1\n"
                "Lab: glicemia 120 e ureia 45\n"
                "Comentario: A cetoacidose diabetica na infancia exige hidratacao venosa "
                "cuidadosa com solucao isotonica nas primeiras horas antes da introducao "
                "de insulina regular continua.\n"
                "Alternativa A: Hidratacao venosa rapida com soro glicosado nao e recomendada.\n"
            )
            page.insert_text((72, 72), pdf_text)
            doc.save(str(path))
            doc.close()

        # 1. Stopword-tweaked long copy (1 stopword swapped every ~6 words) fails
        with tempfile.TemporaryDirectory() as tmp1:
            root = Path(tmp1)
            manifest_path = build_synthetic_repo(root)
            pdf_path = root / "prova_comentada.pdf"
            _make_pdf(pdf_path)

            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["comentarioGeral"] = (
                "A cetoacidose diabetica em infancia exige hidratacao venosa "
                "cuidadosa mediante solucao isotonica durante primeiras horas antes de introducao "
                "em insulina regular continua."
            )
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            r = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
            )
            self.assertEqual(_check_map(r)["T4.3_USPSP_2025_ORIGINALITY"]["status"], "FAIL")

        # 2. Short (<80 chars) tweaked copy in alternativas[0].explanation fails
        with tempfile.TemporaryDirectory() as tmp2:
            root = Path(tmp2)
            manifest_path = build_synthetic_repo(root)
            pdf_path = root / "prova_comentada.pdf"
            _make_pdf(pdf_path)

            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            # 55 chars, tweaked copy of PDF Alternativa A line
            qs[0]["alternativas"][0]["explanation"] = "Hidratacao venosa rapida em soro glicosado nao recomendada"
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            r = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
            )
            self.assertEqual(_check_map(r)["T4.3_USPSP_2025_ORIGINALITY"]["status"], "FAIL")

        # 3. Genuine original MedR1 explanation on the same medical topic passes
        with tempfile.TemporaryDirectory() as tmp3:
            root = Path(tmp3)
            manifest_path = build_synthetic_repo(root)
            pdf_path = root / "prova_comentada.pdf"
            _make_pdf(pdf_path)

            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["comentarioGeral"] = (
                "Na abordagem inicial do quadro metabolico agudo, prioriza-se expansao "
                "volemica com cristaloide balanceado e monitorizacao seriada de potassio "
                "serico para evitar hipocalemia grave apos inicio da terapia hormonal."
            )
            qs[0]["alternativas"][0]["explanation"] = (
                "Incorreta: administrar glicose hipertônica no início agrava a hiperosmolaridade plasmática."
            )
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            r = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
            )
            self.assertEqual(_check_map(r)["T4.3_USPSP_2025_ORIGINALITY"]["status"], "PASS")

    def test_t1_static_zero_llm_evasions_and_comment_allowances(self) -> None:
        # 1. GOOGLE_API_KEY, importlib.import_module, concat endpoints, list subprocess, root script -> all FAIL
        evasion_files = [
            ("scripts/sneaky_google_key.py", "import os\nk = os.environ.get('GOOGLE_API_KEY')\n"),
            ("scripts/sneaky_importlib.py", "import importlib\nm = importlib.import_module('google.genai')\n"),
            ("scripts/sneaky_dunder_import.py", "p = 'google.' + 'generativeai'\nm = __import__(p)\n"),
            ("scripts/sneaky_concat_ep.py", "url = 'https://' + 'generativelanguage' + '.googleapis.com/v1'\n"),
            ("scripts/sneaky_list_subproc.py", "import subprocess\nsubprocess.run(['npx', 'tsx', 'scripts/classify_bank.ts', 'classify'])\n"),
            ("scripts/sneaky_dyn.ts", "const mod = '@google/' + 'genai';\nexport async function f() { return import(mod); }\n"),
            ("sneaky_root.py", "from google import genai\n"),
        ]
        for rel_path, code in evasion_files:
            with self.subTest(evasion=rel_path):
                with tempfile.TemporaryDirectory() as tmp:
                    root = Path(tmp)
                    manifest_path = build_synthetic_repo(root)
                    fp = root / rel_path
                    fp.parent.mkdir(parents=True, exist_ok=True)
                    fp.write_text(code, encoding="utf-8")
                    report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
                    self.assertEqual(
                        _check_map(report)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]["status"],
                        "FAIL",
                        msg=f"Expected FAIL for {rel_path}",
                    )

        # 2. Comment mentioning batch_gemini.py and subprocess calling classify_bank.ts audit -> PASS
        with tempfile.TemporaryDirectory() as tmp_ok:
            root = Path(tmp_ok)
            manifest_path = build_synthetic_repo(root)
            clean_py = root / "scripts" / "clean_runner.py"
            clean_py.parent.mkdir(parents=True, exist_ok=True)
            clean_py.write_text(
                "# Replaces legacy batch_gemini.py with deterministic offline pipeline\n"
                "import subprocess\n"
                "subprocess.run(['npx', 'tsx', 'scripts/classify_bank.ts', 'audit'])\n",
                encoding="utf-8",
            )
            clean_ts = root / "scripts" / "clean_helper.ts"
            clean_ts.write_text("// No calls to generativelanguage.googleapis.com or GEMINI_API_KEY\nexport const X = 1;\n", encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
            self.assertEqual(_check_map(report)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]["status"], "PASS", msg=json.dumps(report, indent=2))

        # 3. Committed modification to pinned allowlist file fails via legacy_llm_allowlist_hashes
        with tempfile.TemporaryDirectory() as tmp_git:
            root = Path(tmp_git)
            manifest_path = build_synthetic_repo(root)
            allow_fp = root / "scripts" / "classify_bank.ts"
            allow_fp.parent.mkdir(parents=True, exist_ok=True)
            orig_bytes = b"export const VERSION = 1;\n"
            allow_fp.write_bytes(orig_bytes)
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            manifest["legacy_llm_allowlist_hashes"] = {"scripts/classify_bank.ts": sha256_bytes(orig_bytes)}
            manifest_path.write_text(json.dumps(manifest), encoding="utf-8")

            # Tamper and commit so git status --porcelain is clean
            allow_fp.write_bytes(b"export const VERSION = 2; // tampered\n")
            subprocess.run(["git", "init"], cwd=str(root), capture_output=True, check=True)
            subprocess.run(["git", "config", "user.email", "test@example.com"], cwd=str(root), capture_output=True, check=True)
            subprocess.run(["git", "config", "user.name", "Test"], cwd=str(root), capture_output=True, check=True)
            subprocess.run(["git", "add", "."], cwd=str(root), capture_output=True, check=True)
            subprocess.run(["git", "commit", "-m", "tamper"], cwd=str(root), capture_output=True, check=True)

            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
            c = _check_map(report)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]
            self.assertEqual(c["status"], "FAIL")
            self.assertIn("ALLOWLIST_HASH_MISMATCH", "\n".join(c["details"]))

    def test_verify_ts_runtime_isolation_and_https_blocking(self) -> None:
        # 1. Broken root/src/lib/utils.ts without node_modules must be loaded and fail
        with tempfile.TemporaryDirectory() as tmp1:
            root = Path(tmp1)
            manifest_path = build_synthetic_repo(root)
            (root / "src" / "lib" / "utils.ts").write_text(
                "export function computeDifficulty(_acc: number, _anulada = false) { return 'Fácil' as const; }\n",
                encoding="utf-8",
            )
            ok, msg, _ = run_e2e._run_ts_runtime_probe(root, SUITE_DIR)
            self.assertFalse(ok, msg=f"Expected broken root utils.ts to fail: {msg}")

        # 2. Missing taxonomyClassifier.ts + empty root medr1_taxonomy_v1.json must fail (no fallback to repoRoot)
        with tempfile.TemporaryDirectory() as tmp2:
            root = Path(tmp2)
            manifest_path = build_synthetic_repo(root)
            (root / "src" / "lib" / "taxonomyClassifier.ts").unlink()
            (root / "src" / "data" / "taxonomy" / "medr1_taxonomy_v1.json").write_text(
                '{"grandeAreas": []}', encoding="utf-8"
            )
            ok, msg, parsed = run_e2e._run_ts_runtime_probe(root, SUITE_DIR)
            self.assertFalse(ok, msg=f"Expected empty root taxonomy to fail: {msg}")
            self.assertEqual(parsed.get("status"), "FAIL")

        # 3. Caught node:https request AND caught localhost fetch inside loader are recorded and fail --check-zero-api
        with tempfile.TemporaryDirectory() as tmp3:
            root = Path(tmp3)
            build_synthetic_repo(root)
            cat_path = root / "src" / "data" / "examCatalog.ts"
            cat_txt = cat_path.read_text(encoding="utf-8")
            cat_txt = (
                "import https from 'node:https';\n"
                + cat_txt.replace(
                    "import('./uspSp2025Questions').then((m) => m.USP_SP_2025_QUESTIONS)",
                    "Promise.resolve().then(async () => { try { await fetch('http://127.0.0.1:9999/ping'); } catch {} "
                    "try { https.request('https://generativelanguage.googleapis.com/v1beta/models'); } catch {} "
                    "const m = await import('./uspSp2025Questions'); return m.USP_SP_2025_QUESTIONS; })",
                )
            )
            cat_path.write_text(cat_txt, encoding="utf-8")
            ok, msg, parsed = run_e2e._run_ts_runtime_probe(root, SUITE_DIR)
            self.assertFalse(ok, msg=f"Expected node:https + localhost fetch to fail: {msg}")
            attempts = parsed.get("blockedFetchAttempts") or []
            self.assertTrue(any("127.0.0.1" in a for a in attempts), msg=str(attempts))
            self.assertTrue(any("https.request" in a for a in attempts), msg=str(attempts))

    def test_parsers_banca_policy_and_tier2_tier4_edge_cases(self) -> None:
        # 1. Trailing comment with ']', destructured/async loaders, allowedBancas=['ENARE', 'Instituto AOCP'], and adult 'ha 5 anos'
        with tempfile.TemporaryDirectory() as tmp1:
            root = Path(tmp1)
            manifest_path = build_synthetic_repo(root)

            # Trailing comment containing ']' in uspSp2025Questions.ts
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            # Replace Q4 stem (clinica_medica) with adult duration phrases to verify PED_AGE_RE does NOT false-match
            qs[3]["enunciado"] = (
                "Homem de 64 anos com diabetes diagnosticado ha 5 anos, em tratamento por 5 anos, "
                "controlado durante 5 anos, faz 5 anos sem internacao; radiografia com pneumotorax."
            )
            ts_path.write_text(
                "import type { MedicalQuestion } from '../types/medical';\n"
                f"export const USP_SP_2025_QUESTIONS: MedicalQuestion[] = {json.dumps(qs, indent=2, ensure_ascii=False)};\n"
                "// Ref: [Diretriz Brasileira 2025]\n",
                encoding="utf-8",
            )
            jl_path = root / "data" / "provas" / "usp-sp-2025.jsonl"
            jl_path.write_text("\n".join(json.dumps(q, ensure_ascii=False) for q in qs) + "\n", encoding="utf-8")

            # Destructured .then & async/await loaders + Instituto AOCP on enare-2023-2024
            cat_path = root / "src" / "data" / "examCatalog.ts"
            cat_txt = cat_path.read_text(encoding="utf-8")
            cat_txt = cat_txt.replace(
                "import('./uspSp2025Questions').then((m) => m.USP_SP_2025_QUESTIONS)",
                "import('./uspSp2025Questions').then(({ USP_SP_2025_QUESTIONS }) => USP_SP_2025_QUESTIONS)",
            )
            cat_txt = cat_txt.replace(
                "() => import('./enare20232024Questions').then((m) => m.ENARE_2023_2024_QUESTIONS)",
                "async () => { const { ENARE_2023_2024_QUESTIONS } = await import('./enare20232024Questions'); return ENARE_2023_2024_QUESTIONS; }",
            )
            # Set banca: 'Instituto AOCP' for enare-2023-2024
            enare_idx = cat_txt.index("id: 'enare-2023-2024'")
            cat_txt = cat_txt[:enare_idx] + cat_txt[enare_idx:].replace("banca: 'ENARE'", "banca: 'Instituto AOCP'", 1)
            cat_path.write_text(cat_txt, encoding="utf-8")

            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            for t in manifest["target_editions"]:
                if t["id"] == "enare-2023-2024":
                    t["allowedBancas"] = ["ENARE", "Instituto AOCP"]
            manifest_path.write_text(json.dumps(manifest), encoding="utf-8")

            report = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[1, 2, 3, 4],
                allow_missing_pdf=True, skip_ts_runtime=False,
            )
            self.assertEqual(report["status"], "PASS", msg=json.dumps(report, indent=2))
            self.assertEqual(report["stratifiedSummary"]["boundaryAlertCount"], 0)

        # 2. String "62.0" placeholder, fake tentativasGlobais=1 with totalRespostasComunidade=0, truncated PNG, orphan PNG -> all FAIL
        with tempfile.TemporaryDirectory() as tmp2:
            root = Path(tmp2)
            manifest_path = build_synthetic_repo(root)

            # String "62.0" in difficulty_v1.json
            diff_path = root / "data" / "classification" / "difficulty_v1.json"
            diff_data = json.loads(diff_path.read_text(encoding="utf-8"))
            diff_data["q-enare-2024-001"]["taxaAcertoBase"] = "62.0"
            diff_path.write_text(json.dumps(diff_data), encoding="utf-8")

            # Fake tentativasGlobais=1 while totalRespostasComunidade=0 and non-prior 50.0
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["tentativasGlobais"] = 1
            qs[0]["totalRespostasComunidade"] = 0
            qs[0]["taxaAcertoGlobal"] = 50.0
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")

            # Truncated 25-byte PNG with valid magic header + orphan PNG
            img_path = root / "public" / "assets" / "exams" / "usp-sp-2025" / "q004.png"
            img_path.write_bytes(b"\x89PNG\r\n\x1a\ncorrupt_truncated")
            orphan_path = root / "public" / "assets" / "exams" / "usp-sp-2025" / "q999.png"
            orphan_path.write_bytes(make_minimal_png())

            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2], skip_ts_runtime=True)
            cmap = _check_map(report)
            self.assertEqual(cmap["T2.4_PLACEHOLDERS_AND_PRIORS"]["status"], "FAIL")
            t24_details = "\n".join(cmap["T2.4_PLACEHOLDERS_AND_PRIORS"]["details"])
            self.assertIn("PLACEHOLDER_PROIBIDO_DIFFICULTY_V1", t24_details)
            self.assertIn("GLOBAL_DIFFERS_FROM_BASE_PRE_ATTEMPTS", t24_details)

            self.assertEqual(cmap["T2.5_VISUAL_ASSETS"]["status"], "FAIL")
            t25_details = "\n".join(cmap["T2.5_VISUAL_ASSETS"]["details"])
            self.assertIn("CLINICAL_IMAGE_PNG_ESTRUTURA_TRUNCADA", t25_details)
            self.assertIn("ORPHAN_PNG_IN_NEW_EXAM_DIR", t25_details)

    def test_t4_uspsp_2025_stem_inflection_short_facts_and_short_copy(self) -> None:
        import fitz

        def _write_cardio_pdf(path: Path, include_short_verbatim: bool = False) -> None:
            doc = fitz.open()
            page = doc.new_page()
            extra = "Trombolise sistemica contraindicada.\n" if include_short_verbatim else ""
            # Real USP-SP 2025 style header ("1 - ...") + Comentários + Referências
            pdf_text = (
                "1 -  Homem, 62 anos, apresenta dor toracica opressiva irradiada para membro superior esquerdo "
                "e sudorese, com sindrome coronariana aguda sem supradesnivelamento do segmento ST.\n"
                "A - Realizar trombolise imediata.\n"
                "B - Estratificacao invasiva precoce.\n"
                "Comentários\n"
                "Discussao do caso em questao:\n"
                "O betabloqueador na fase aguda pode precipitar choque cardiogenico em pacientes congestos.\n"
                "Alternativa A: Hidratacao venosa rapida com soro glicosado nao e recomendada.\n"
                "Alternativa B: A trombolise sistemica e contraindicada na SCA sem supra de ST.\n"
                "A cetoacidose diabetica na infancia exige hidratacao venosa cuidadosa com solucao "
                "isotonica nas primeiras horas antes da introducao de insulina regular continua.\n"
                f"{extra}"
                "Referências:\n"
                "1. Thygesen K, Alpert JS. Fourth Universal Definition of Myocardial Infarction. 2018.\n"
            )
            page.insert_text((72, 72), pdf_text)
            doc.save(str(path))
            doc.close()

        # 1. R2.4c, R2.4f, R2.4g, R2.4h all PASS without false positives
        with tempfile.TemporaryDirectory() as tmp1:
            root = Path(tmp1)
            manifest_path = build_synthetic_repo(root)
            pdf_path = root / "usp-sp-2025_comentada.pdf"
            _write_cardio_pdf(pdf_path)

            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["enunciado"] = (
                "Homem de 62 anos com dor toracica opressiva irradiada para membro superior esquerdo "
                "e sudorese, diagnostico de sindrome coronariana aguda sem supradesnivelamento do segmento ST."
            )
            # R2.4h: inflected preposition ("de segmento ST" vs "do segmento ST")
            # R2.4c: reworded stem echo in perolaClinica
            qs[0]["perolaClinica"] = (
                "Sindrome coronariana aguda sem supradesnivelamento de segmento ST demanda avaliacao invasiva. "
                "Dor toracica opressiva com irradiacao para membro superior esquerdo e sudorese sugere isquemia."
            )
            # R2.4f: standard clinical fact with moderate surface overlap but low content Jaccard
            qs[0]["alternativas"][0]["explanation"] = (
                "Incorreta: betabloqueador na fase aguda precipita choque cardiogenico quando ha congestao pulmonar."
            )
            # R2.4g: short standard clinical contraindication
            qs[0]["alternativas"][1]["explanation"] = (
                "Correta: trombolise sistemica e contraindicada na SCA sem supra de ST."
            )
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            r_ok = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
            )
            c_ok = _check_map(r_ok)["T4.3_USPSP_2025_ORIGINALITY"]
            self.assertEqual(c_ok["status"], "PASS", msg=json.dumps(c_ok, indent=2))

        # 2. P2.5c (stopword-tweaked long copy) and P2.5d (short tweaked copy) STILL FAIL
        with tempfile.TemporaryDirectory() as tmp2:
            root = Path(tmp2)
            manifest_path = build_synthetic_repo(root)
            pdf_path = root / "usp-sp-2025_comentada.pdf"
            _write_cardio_pdf(pdf_path)

            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["comentarioGeral"] = (
                "A cetoacidose diabetica em infancia exige hidratacao venosa cuidadosa "
                "mediante solucao isotonica durante primeiras horas antes de introducao em insulina regular continua."
            )
            qs[0]["alternativas"][0]["explanation"] = "Hidratacao venosa rapida em soro glicosado nao recomendada"
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            r_fail = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
            )
            c_fail = _check_map(r_fail)["T4.3_USPSP_2025_ORIGINALITY"]
            self.assertEqual(c_fail["status"], "FAIL", msg=json.dumps(c_fail, indent=2))
            details_txt = "\n".join(c_fail["details"])
            self.assertIn("q-usp-sp-2025-001.comentarioGeral", details_txt)
            self.assertIn("q-usp-sp-2025-001.alt.A", details_txt)

        # 3. R2.13 (<=35 char verbatim commentary copy) FAILS
        with tempfile.TemporaryDirectory() as tmp3:
            root = Path(tmp3)
            manifest_path = build_synthetic_repo(root)
            pdf_path = root / "usp-sp-2025_comentada.pdf"
            _write_cardio_pdf(pdf_path, include_short_verbatim=True)

            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["alternativas"][0]["explanation"] = "Trombolise sistemica contraindicada."
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
            r_r213 = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[4],
                prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
            )
            c_r213 = _check_map(r_r213)["T4.3_USPSP_2025_ORIGINALITY"]
            self.assertEqual(c_r213["status"], "FAIL", msg=json.dumps(c_r213, indent=2))
            self.assertIn("VERBATIM_SHORT_COPY", "\n".join(c_r213["details"]))

    def test_verify_ts_runtime_http2_and_real_utils_without_node_modules(self) -> None:
        # 1. R2.5c: node:http2 connect() inside loader() is blocked and fails --check-zero-api
        with tempfile.TemporaryDirectory() as tmp1:
            root = Path(tmp1)
            build_synthetic_repo(root)
            cat_path = root / "src" / "data" / "examCatalog.ts"
            cat_txt = cat_path.read_text(encoding="utf-8")
            cat_txt = (
                "import http2 from 'node:http2';\n"
                + cat_txt.replace(
                    "import('./uspSp2025Questions').then((m) => m.USP_SP_2025_QUESTIONS)",
                    "Promise.resolve().then(async () => { "
                    "try { http2.connect('https://generativelanguage.googleapis.com'); } catch {} "
                    "const m = await import('./uspSp2025Questions'); return m.USP_SP_2025_QUESTIONS; })",
                )
            )
            cat_path.write_text(cat_txt, encoding="utf-8")
            ok, msg, parsed = run_e2e._run_ts_runtime_probe(root, SUITE_DIR)
            self.assertFalse(ok, msg=f"Expected node:http2 to fail: {msg}")
            attempts = parsed.get("blockedFetchAttempts") or []
            self.assertTrue(any("http2.connect" in a for a in attempts), msg=str(attempts))

        # 2. R2.6: Real src/lib/utils.ts + difficultyCalibration.ts copied to --root without node_modules passes
        with tempfile.TemporaryDirectory() as tmp2:
            root = Path(tmp2)
            build_synthetic_repo(root)
            shutil.copy2(REPO_ROOT / "src" / "lib" / "utils.ts", root / "src" / "lib" / "utils.ts")
            shutil.copy2(
                REPO_ROOT / "src" / "lib" / "difficultyCalibration.ts",
                root / "src" / "lib" / "difficultyCalibration.ts",
            )
            ok, msg, parsed = run_e2e._run_ts_runtime_probe(root, SUITE_DIR)
            self.assertTrue(ok, msg=f"Expected real utils.ts without node_modules to pass: {msg} | {parsed}")
            self.assertEqual(parsed.get("status"), "PASS")

    def test_t1_static_agents_skills_and_obfuscated_imports(self) -> None:
        # R2.7, R2.8a-d, R2.9 + template interpolation
        evasion_cases = [
            ("R2.7_agents_dir", ".agents/skills/sneaky_llm.py", "from google import genai\n"),
            ("R2.8a_py_join_ep", "scripts/sneaky_join_ep.py", "url = ''.join(['https://', 'generativelanguage', '.googleapis.com'])\n"),
            ("R2.8b_py_join_key", "scripts/sneaky_join_key.py", "import os\nk = os.getenv(''.join(['GEMINI_', 'API_KEY']))\n"),
            ("R2.8c_py_getattr_importlib", "scripts/sneaky_getattr.py", "import importlib\nm = getattr(importlib, 'import_module')('google.' + 'genai')\n"),
            ("R2.8d_py_implicit_concat", "scripts/sneaky_implicit.py", "import os\nk = os.getenv('GEMINI' '_API_KEY')\n"),
            ("R2.9_ts_chained_var", "scripts/sneaky_chain.ts", "const a = '@google/';\nconst b = a + 'genai';\nexport const f = () => import(b);\n"),
            ("R2.9b_ts_template_var", "scripts/sneaky_tpl.ts", "const p = '@google';\nexport const f = () => import(`${p}/genai`);\n"),
        ]
        for label, rel_path, code in evasion_cases:
            with self.subTest(case=label):
                with tempfile.TemporaryDirectory() as tmp:
                    root = Path(tmp)
                    manifest_path = build_synthetic_repo(root)
                    fp = root / rel_path
                    fp.parent.mkdir(parents=True, exist_ok=True)
                    fp.write_text(code, encoding="utf-8")
                    report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
                    self.assertEqual(
                        _check_map(report)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]["status"],
                        "FAIL",
                        msg=f"Expected FAIL for {label} ({rel_path}): {report}",
                    )

        # Allowlisted file under .agents/skills/ with matching SHA-256 passes
        with tempfile.TemporaryDirectory() as tmp_ok:
            root = Path(tmp_ok)
            manifest_path = build_synthetic_repo(root)
            allow_fp = root / ".agents" / "skills" / "medr1-batch-pipeline" / "scripts" / "batch_gemini.py"
            allow_fp.parent.mkdir(parents=True, exist_ok=True)
            content = b"from google import genai\n"
            allow_fp.write_bytes(content)
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            manifest["legacy_llm_allowlist"].append(".agents/skills/medr1-batch-pipeline/scripts/batch_gemini.py")
            manifest["legacy_llm_allowlist_hashes"] = {
                ".agents/skills/medr1-batch-pipeline/scripts/batch_gemini.py": sha256_bytes(content)
            }
            manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
            self.assertEqual(_check_map(report)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]["status"], "PASS", msg=json.dumps(report, indent=2))

    def test_r2_parsers_tier2_tier3_and_ped_age_regressions(self) -> None:
        # R2.10 block-body .then loader + R2.14a-d adult duration/pack-year stems
        with tempfile.TemporaryDirectory() as tmp1:
            root = Path(tmp1)
            manifest_path = build_synthetic_repo(root)

            cat_path = root / "src" / "data" / "examCatalog.ts"
            cat_txt = cat_path.read_text(encoding="utf-8").replace(
                "import('./uspSp2025Questions').then((m) => m.USP_SP_2025_QUESTIONS)",
                "import('./uspSp2025Questions').then((m) => { return m.USP_SP_2025_QUESTIONS; })",
            )
            cat_path.write_text(cat_txt, encoding="utf-8")

            adult_stems = [
                "Homem de 64 anos com lesao cutanea de 5 anos de evolucao.",
                "Mulher de 58 anos, tabagista 10 anos-maco, com tosse cronica.",
                "Homem de 70 anos hipertenso ha mais de 5 anos com cefaleia.",
                "Mulher de 45 anos com epilepsia desde os 12 anos de idade.",
            ]
            for stem in adult_stems:
                norm = " ".join(run_e2e.strip_accents(stem).split())
                self.assertFalse(run_e2e.PED_AGE_RE.search(norm), msg=f"PED_AGE_RE false hit: {stem}")
                self.assertFalse(run_e2e._has_pediatric_signal(norm), msg=f"_has_pediatric_signal false hit: {stem}")

            ped_stems = [
                "Paciente de 7 anos com febre e dor abdominal.",
                "Lactente de 4 meses com bronquiolite.",
                "Recem-nascido com 3 dias de vida e ictericia.",
            ]
            for stem in ped_stems:
                norm = " ".join(run_e2e.strip_accents(stem).split())
                self.assertTrue(run_e2e._has_pediatric_signal(norm), msg=f"Missed pediatric stem: {stem}")

            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[3]["enunciado"] = adult_stems[0]
            ts_path.write_text(
                "import type { MedicalQuestion } from '../types/medical';\n"
                f"export const USP_SP_2025_QUESTIONS: MedicalQuestion[] = {json.dumps(qs)};\n",
                encoding="utf-8",
            )
            jl_path = root / "data" / "provas" / "usp-sp-2025.jsonl"
            jl_path.write_text("\n".join(json.dumps(q) for q in qs) + "\n", encoding="utf-8")

            report = run_e2e.run_suite(
                root=root, manifest_path=manifest_path, tiers=[3, 4],
                allow_missing_pdf=True, skip_ts_runtime=True,
            )
            self.assertEqual(report["status"], "PASS", msg=json.dumps(report, indent=2))
            self.assertEqual(report["stratifiedSummary"]["boundaryAlertCount"], 0)

        # R2.11 non-numeric taxaAcertoBase in difficulty_v1 -> structured FAIL (no ValueError)
        # R2.12 both tentativasGlobais=1 & totalRespostasComunidade=1 faked on new question -> FAIL
        with tempfile.TemporaryDirectory() as tmp2:
            root = Path(tmp2)
            manifest_path = build_synthetic_repo(root)

            diff_path = root / "data" / "classification" / "difficulty_v1.json"
            diff_data = json.loads(diff_path.read_text(encoding="utf-8"))
            diff_data["q-usp-sp-2025-001"]["taxaAcertoBase"] = "abc"
            diff_path.write_text(json.dumps(diff_data), encoding="utf-8")

            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            qs = run_e2e.parse_ts_json_array(ts_path)
            qs[0]["tentativasGlobais"] = 1
            qs[0]["totalRespostasComunidade"] = 1
            qs[0]["taxaAcertoGlobal"] = 50.0
            ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")

            report = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[2, 3], skip_ts_runtime=True)
            cmap = _check_map(report)
            self.assertEqual(cmap["T2.4_PLACEHOLDERS_AND_PRIORS"]["status"], "FAIL")
            t24_details = "\n".join(cmap["T2.4_PLACEHOLDERS_AND_PRIORS"]["details"])
            self.assertIn("NEW_QUESTION_NONZERO_ATTEMPTS", t24_details)
            self.assertIn("GLOBAL_DIFFERS_FROM_BASE_PRE_ATTEMPTS", t24_details)
            self.assertEqual(cmap["T3.2_SIX_LAYER_PARITY"]["status"], "FAIL")
            self.assertIn("TS_DIFFICULTY_V1_BASE_DRIFT", "\n".join(cmap["T3.2_SIX_LAYER_PARITY"]["details"]))

    def test_r3_pdf_running_header_duplicate_115_ped_and_t14_obfuscation(self) -> None:
        import fitz

        # 1. Multi-page "Comentários" running header + late "Comentário: ..." caption + duplicate "115 -" header
        with tempfile.TemporaryDirectory() as tmp1:
            root = Path(tmp1)
            manifest_path = build_synthetic_repo(root)
            pdf_path = root / "usp-sp-2025_comentada.pdf"

            doc = fitz.open()
            p1 = doc.new_page()
            p1.insert_text(
                (72, 72),
                "3 - Paciente com cefaleia intensa subita em trovao e rigidez de nuca na emergencia.\n"
                "A - Solicitar tomografia de cranio sem contraste.\n"
                "B - Iniciar anticoagulacao plena imediata.\n"
                "C - Alta hospitalar com analgesia simples.\n"
                "D - Realizar trombolise venosa.\n"
                "A principal apresentacao clinica da hemorragia subaracnoidea aneurismatica e a cefaleia "
                "em trovao acompanhada frequentemente por nauseas e vomitos persistentes.\n"
                "Comentários\n"
                "A puncao lombar esta indicada quando a tomografia inicial resulta negativa apesar da alta "
                "suspeita diagnostica.\n"
                "Comentário: A tomografia demonstra sangue hiperdenso nas cisternas da base e sulcos corticais.\n"
                "Referências:\n"
                "1. Connolly ES Jr et al. Guidelines for SAH. Stroke. 2012.\n",
            )
            p2 = doc.new_page()
            q115_body = "\n".join(
                f"Linha explicativa numero {i} sobre acidose metabolica hipercloremica em intestino curto."
                for i in range(1, 20)
            )
            p2.insert_text(
                (72, 72),
                "115 - Paciente de um ano com intestino curto e ileostomia em jejum.\n"
                "A -\n"
                "B -\n"
                "C -\n"
                "D -\n"
                "Tal volume de bicarbonato de sodio a oito virgula quatro por cento corrige a acidose "
                "metabolica hipercloremica decorrente das perdas intestinais.\n"
                f"{q115_body}\n"
                "Comentários\n"
                "Manter monitorizacao hidroeletrolitica rigorosa em paciente pediatrico.\n",
            )
            p3 = doc.new_page()
            p3.insert_text(
                (72, 72),
                "115 - Recem-nascido com trinta e seis horas de vida apresentando ictericia em zona dois de Kramer.\n"
                "A - Imaturidade da glicuronil transferase hepatica neonatal.\n"
                "B - Atresia de vias biliares extra-hepatica.\n"
                "C - Incompatibilidade ABO materna grave.\n"
                "D - Sepse neonatal tardia bacteriana.\n"
                "A ictericia neonatal fisiologica ocorre por imaturidade da enzima glicuronil transferase "
                "associada a maior circulacao entero-hepatica de bilirrubina indireta.\n",
            )
            doc.save(str(pdf_path))
            doc.close()

            # Verify segmentation separates Q3, Q115, Q116 cleanly and preserves pre-marker + caption text
            _, _, _, _, per_q_blocks, per_q_words, _, _ = run_e2e._extract_pdf_commentary_index(pdf_path)
            self.assertIn(3, per_q_blocks)
            self.assertIn(115, per_q_blocks)
            self.assertIn(116, per_q_blocks)
            q3_joined = " ".join(per_q_words[3])
            self.assertIn("hemorragia subaracnoidea aneurismatica", q3_joined)
            self.assertIn("sangue hiperdenso nas cisternas", q3_joined)
            q115_joined = " ".join(per_q_words[115])
            q116_joined = " ".join(per_q_words[116])
            self.assertIn("bicarbonato de sodio", q115_joined)
            self.assertNotIn("glicuronil transferase", q115_joined)
            self.assertIn("glicuronil transferase", q116_joined)

            # Verbatim copies from Q3 (pre-marker), Q3 (late caption), Q115, and Q116 all FAIL T4.3
            ts_path = root / "src" / "data" / "uspSp2025Questions.ts"
            base_qs = run_e2e.parse_ts_json_array(ts_path)
            for idx, qnum, copied in [
                (
                    2,
                    3,
                    "A principal apresentacao clinica da hemorragia subaracnoidea aneurismatica e a cefaleia "
                    "em trovao acompanhada frequentemente por nauseas e vomitos persistentes.",
                ),
                (
                    2,
                    3,
                    "A tomografia demonstra sangue hiperdenso nas cisternas da base e sulcos corticais.",
                ),
                (
                    3,
                    115,
                    "Tal volume de bicarbonato de sodio a oito virgula quatro por cento corrige a acidose "
                    "metabolica hipercloremica decorrente das perdas intestinais.",
                ),
                (
                    4,
                    116,
                    "A ictericia neonatal fisiologica ocorre por imaturidade da enzima glicuronil transferase "
                    "associada a maior circulacao entero-hepatica de bilirrubina indireta.",
                ),
            ]:
                with self.subTest(qnum=qnum, copied=copied[:40]):
                    qs = [dict(q) for q in base_qs]
                    qs[idx]["numeroOriginal"] = qnum
                    qs[idx]["comentarioGeral"] = copied
                    ts_path.write_text(f"export const USP_SP_2025_QUESTIONS = {json.dumps(qs)};\n", encoding="utf-8")
                    rep = run_e2e.run_suite(
                        root=root, manifest_path=manifest_path, tiers=[4],
                        prova_comentada_pdf=pdf_path, skip_ts_runtime=True,
                    )
                    c43 = _check_map(rep)["T4.3_USPSP_2025_ORIGINALITY"]
                    self.assertEqual(c43["status"], "FAIL", msg=json.dumps(c43, indent=2))

        # 2. _has_pediatric_signal: "baixa escolaridade" -> False; multi-person pediatric patient -> True
        adult_esc = "Homem de 45 anos com baixa escolaridade procura UBS para check-up."
        self.assertFalse(run_e2e._has_pediatric_signal(" ".join(run_e2e.strip_accents(adult_esc).split())))
        for ped_multi in [
            "Paciente de 5 anos cujo pai de 40 anos teve infarto precoce.",
            "Mae de 25 anos traz paciente de 3 anos com dispneia.",
        ]:
            self.assertTrue(
                run_e2e._has_pediatric_signal(" ".join(run_e2e.strip_accents(ped_multi).split())),
                msg=f"Missed multi-person pediatric signal: {ped_multi}",
            )

        # 3. T1.4 N3.1 (split-var fetch), N3.3 (sep.join(list_var)), N3.4 (.agents/ non-skills) FAIL;
        #    .agents/teamwork/ metadata is excluded from T1.4 scan.
        for label, rel_path, code in [
            (
                "N3.1_ts_split_endpoint_fetch",
                "scripts/sneaky_fetch.ts",
                "const h = 'generativelanguage';\nconst u = `https://${h}.googleapis.com/v1`;\nfetch(u);\n",
            ),
            (
                "N3.3_py_join_var",
                "scripts/sneaky_join_var.py",
                "import importlib\nparts = ['google', 'genai']\nm = importlib.import_module('.'.join(parts))\n",
            ),
            (
                "N3.4_agents_non_skills",
                ".agents/tmp_enrich.py",
                "from google import genai\n",
            ),
        ]:
            with self.subTest(case=label):
                with tempfile.TemporaryDirectory() as tmp2:
                    root = Path(tmp2)
                    manifest_path = build_synthetic_repo(root)
                    fp = root / rel_path
                    fp.parent.mkdir(parents=True, exist_ok=True)
                    fp.write_text(code, encoding="utf-8")
                    rep = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
                    c14 = _check_map(rep)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]
                    self.assertEqual(c14["status"], "FAIL", msg=f"Expected FAIL for {label}: {c14}")

        with tempfile.TemporaryDirectory() as tmp3:
            root = Path(tmp3)
            manifest_path = build_synthetic_repo(root)
            tw = root / ".agents" / "teamwork" / "note.py"
            tw.parent.mkdir(parents=True, exist_ok=True)
            tw.write_text("from google import genai\n", encoding="utf-8")
            rep = run_e2e.run_suite(root=root, manifest_path=manifest_path, tiers=[1], skip_ts_runtime=True)
            c14 = _check_map(rep)["T1.4_ZERO_EXTERNAL_LLM_API_STATIC"]
            self.assertEqual(c14["status"], "PASS", msg=f"Expected .agents/teamwork/ ignored: {c14}")

    def test_live_repo_baseline_only_passes(self) -> None:
        report = run_e2e.run_suite(
            root=REPO_ROOT,
            manifest_path=SUITE_DIR / "baseline_manifest.json",
            tiers=[1, 2, 3, 4],
            baseline_only=True,
            allow_missing_pdf=True,
            skip_ts_runtime=False,
        )
        self.assertEqual(report["status"], "PASS", msg=json.dumps(report, indent=2))
        self.assertEqual(report["failCount"], 0)


if __name__ == "__main__":
    unittest.main()
