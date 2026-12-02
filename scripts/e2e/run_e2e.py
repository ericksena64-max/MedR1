#!/usr/bin/env python3
"""
MedR1 Opaque-Box 4-Tier E2E Verification Suite.

Tiers:
  1: Scope (10 target editions / ENARE overlap policy), 12-exam baseline SHA-256
     + checkpoint immutability, and zero external LLM/Gemini API guard.
  2: Boundary & corner cases (A-E official order, gabaritoOficial, annulled
     invariants, zero 62.0/64.0 placeholders, closed prior whitelist, PNG assets).
  3: Closed Taxonomy v1 (5/44/262), complete 6-layer parity, TypeScript runtime
     probe (verify_ts_runtime.ts), and optional 5-command repo Quality Gate.
  4: Clinical completeness & anti-contradiction across new editions, deterministic
     stratified clinical review sampler, and USP-SP 2025 originality check.
"""

from __future__ import annotations

import argparse
import ast
import difflib
import hashlib
import json
import os
import random
import re
import shutil
import struct
import subprocess
import sys
import unicodedata
import zlib
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Set, Tuple

AREA_IDS = (
    "clinica_medica",
    "cirurgia_geral",
    "ginecologia_obstetricia",
    "pediatria",
    "medicina_preventiva",
)

AREA_SLUG_TO_ID = {
    "cm": "clinica_medica",
    "cg": "cirurgia_geral",
    "go": "ginecologia_obstetricia",
    "ped": "pediatria",
    "mp": "medicina_preventiva",
}

PNG_MAGIC = b"\x89PNG\r\n\x1a\n"
KEBAB_TAG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
INCORRETA_START_RE = re.compile(
    r"^\s*(?:alternativa\s+)?(?:incorret[ao]|errad[ao]|fals[ao])\b", re.IGNORECASE
)
CORRETA_START_RE = re.compile(
    r"^\s*(?:alternativa\s+)?(?:corret[ao]|gabarito|verdadeir[ao])\b", re.IGNORECASE
)

PED_BOUNDARY_RE = re.compile(
    r"\b(lactent\w*|pre-?escolar\w*|escolares?|idade escolar|adolescent\w*|crianc\w*|"
    r"menino\w*|menina\w*|recem-?nascid\w*|neonato\w*|neonatal|pediatr\w*|\brn\b)\b"
)
PED_AGE_RE = re.compile(
    r"(?<!\bha\s)(?<!\bpor\s)(?<!\bdurante\s)(?<!\bfaz\s)"
    r"(?<!\bha mais de\s)(?<!\bha menos de\s)(?<!\bha cerca de\s)"
    r"(?<!\bdesde os\s)(?<!\bdesde as\s)(?<!\baos\s)"
    r"\b(?:[1-9]|1[0-7])\s+(?:anos|ano|meses|mes|dias de vida)"
    r"(?!-maco\b)(?!\s+de\s+(?:evolucao|historia|duracao|seguimento|tratamento|diagnostico|doenca|sintomas)\b)\b"
)
EXPLICIT_PED_PATIENT_RE = re.compile(
    r"\bpaciente(?:,\s*|\s+(?:de|com)\s+)(?:[1-9]|1[0-7])\s+(?:anos?|mes(?:es)?|dias(?:\s+de\s+vida)?)\b"
)
ADULT_PATIENT_RE = re.compile(
    r"\b(?:homem|mulher|adult[oa]|idos[oa]|gestante|puerpera)\b|\b(?:1[89]|[2-9]\d|10\d)\s+anos\b"
)
OBS_BOUNDARY_RE = re.compile(
    r"\b(gestant\w*|gravida\w*|puerper\w*|idade gestacional|semanas de gesta\w*)\b"
)
SURG_BOUNDARY_RE = re.compile(
    r"\b(transfusao macica|protocolo de transfusao|hemocomponent\w*|"
    r"concentrado de hemacias|plasma fresco|pre-?operatori\w*|pos-?operatori\w*|"
    r"perioperatori\w*|politraumatizad\w*|laparotomi\w*|choque hemorragico)\b"
)


def _has_pediatric_signal(norm_en: str) -> bool:
    if PED_BOUNDARY_RE.search(norm_en):
        return True
    if EXPLICIT_PED_PATIENT_RE.search(norm_en):
        return True
    if ADULT_PATIENT_RE.search(norm_en):
        return False
    return bool(PED_AGE_RE.search(norm_en))

BANNED_NPM_LLM_PACKAGES = {
    "@google/genai",
    "@google/generative-ai",
    "openai",
    "@anthropic-ai/sdk",
    "langchain",
    "@langchain/core",
    "llamaindex",
}

BANNED_PY_IMPORT_PREFIXES = (
    "google.genai",
    "google.generativeai",
    "openai",
    "anthropic",
)

BANNED_LLM_ENDPOINTS = (
    "generativelanguage.googleapis.com",
    "api.openai.com",
    "api.anthropic.com",
    "aiplatform.googleapis.com",
)

BANNED_LLM_KEY_NAMES = (
    "GEMINI_API_KEY",
    "GOOGLE_API_KEY",
    "OPENAI_API_KEY",
    "ANTHROPIC_API_KEY",
)

FORBIDDEN_LLM_PATTERNS: List[Tuple[str, re.Pattern[str]]] = [
    ("LLM_SDK_IMPORT_TS", re.compile(r"""['"`](?:@google/genai|@google/generative-ai|openai|@anthropic-ai/sdk)['"`]""")),
    ("LLM_SDK_IMPORT_PY", re.compile(r"\b(?:from\s+google\s+import\s+genai|import\s+google\.generativeai|from\s+openai\s+import|import\s+openai|from\s+anthropic\s+import|import\s+anthropic)\b")),
    ("LLM_API_ENDPOINT", re.compile(r"generativelanguage\.googleapis\.com|api\.openai\.com|api\.anthropic\.com|aiplatform\.googleapis\.com")),
    ("LLM_CLIENT_CTOR", re.compile(r"\b(?:GoogleGenAI|genai\.Client|OpenAI|Anthropic)\s*\(")),
    ("LLM_API_KEY_USAGE", re.compile(r"\b(?:GEMINI_API_KEY|GOOGLE_API_KEY|OPENAI_API_KEY|ANTHROPIC_API_KEY)\b")),
]

LEGACY_LLM_SUBPROCESS_RE = re.compile(
    r"(?:batch_gemini\.py|enrich_r1_2023_pack\.py|classify_bank\.ts(?:\s+|['\",\s\[\]()]+)(?:classify|all)\b)"
)

FORBIDDEN_PROVENANCE_MODEL_RE = re.compile(r"(gemini|gpt-|claude|openai|anthropic)", re.IGNORECASE)

PT_STOPWORDS: Set[str] = {
    "a", "o", "as", "os", "um", "uma", "uns", "umas",
    "de", "do", "da", "dos", "das", "dum", "duma", "duns", "dumas",
    "em", "no", "na", "nos", "nas", "num", "numa", "nuns", "numas",
    "por", "pelo", "pela", "pelos", "pelas", "para", "pra",
    "com", "sem", "sob", "sobre", "entre", "ate", "apos", "ante", "contra", "desde", "perante",
    "ao", "aos", "e", "ou", "mas", "porem", "contudo", "todavia", "entretanto", "nem",
    "que", "se", "como", "quando", "onde", "qual", "quais", "quem", "cujo", "cuja",
    "ja", "mais", "menos", "muito", "muita", "muitos", "muitas", "pouco", "pouca",
    "bem", "mal", "nao", "sim", "so", "apenas", "tambem", "ainda", "sempre", "nunca",
    "cada", "todo", "toda", "todos", "todas", "outro", "outra", "outros", "outras",
    "mesmo", "mesma", "esse", "essa", "esses", "essas", "este", "esta", "estes", "estas",
    "aquele", "aquela", "aqueles", "aquelas", "isso", "isto", "aquilo",
    "seu", "sua", "seus", "suas", "ele", "ela", "eles", "elas", "lhe", "lhes",
    "ser", "sao", "foi", "era", "eram", "seja", "estar", "esta", "estao", "estava",
    "ter", "tem", "tinha", "teve", "haver", "ha", "houve",
    "pode", "podem", "deve", "devem", "faz", "fazer", "durante", "mediante", "atraves",
}


def strip_accents(value: str) -> str:
    return "".join(
        ch
        for ch in unicodedata.normalize("NFD", value or "")
        if unicodedata.category(ch) != "Mn"
    ).lower()


def normalize_words(text: str) -> List[str]:
    return re.findall(r"[a-z0-9]+", strip_accents(text))


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sha256_file(path: Path) -> str:
    return sha256_bytes(path.read_bytes())


def sha256_obj(obj: Any) -> str:
    return sha256_bytes(json.dumps(obj, sort_keys=True, ensure_ascii=False).encode("utf-8"))


def compute_difficulty(global_acc: float, anulada: bool = False) -> str:
    if anulada:
        return "Anulada"
    if global_acc > 70:
        return "Fácil"
    if global_acc >= 40:
        return "Médio"
    return "Difícil"


def _coerce_num(val: Any) -> Optional[float]:
    if val is None or isinstance(val, bool):
        return None
    if isinstance(val, (int, float)):
        return float(val)
    if isinstance(val, str):
        s = val.strip()
        if not s:
            return None
        try:
            return float(s)
        except ValueError:
            return None
    return None


def _is_zero_or_none(val: Any) -> bool:
    if val is None:
        return True
    num = _coerce_num(val)
    return num is not None and num == 0.0


def _validate_png_bytes(raw: bytes) -> Optional[str]:
    if len(raw) == 0:
        return "ARQUIVO_VAZIO"
    if not raw.startswith(PNG_MAGIC):
        return "PNG_MAGIC_INVALIDO"
    if len(raw) < 33:
        return "PNG_ESTRUTURA_TRUNCADA"
    pos = 8
    saw_ihdr = False
    saw_idat = False
    saw_iend = False
    while pos + 8 <= len(raw):
        clen, ctype = struct.unpack(">I4s", raw[pos : pos + 8])
        pos += 8
        if pos + clen + 4 > len(raw):
            return "PNG_ESTRUTURA_TRUNCADA"
        cdata = raw[pos : pos + clen]
        crc_actual = struct.unpack(">I", raw[pos + clen : pos + clen + 4])[0]
        crc_expected = zlib.crc32(ctype + cdata) & 0xFFFFFFFF
        if crc_actual != crc_expected:
            return "PNG_CRC_INVALIDO"
        pos += clen + 4
        if ctype == b"IHDR":
            if len(cdata) != 13:
                return "PNG_IHDR_INVALIDO"
            width, height = struct.unpack(">II", cdata[:8])
            if width <= 0 or height <= 0:
                return "PNG_DIMENSOES_INVALIDAS"
            saw_ihdr = True
        elif ctype == b"IDAT":
            saw_idat = True
        elif ctype == b"IEND":
            saw_iend = True
            break
    if not (saw_ihdr and saw_idat and saw_iend):
        return "PNG_ESTRUTURA_INCOMPLETA"
    return None


def parse_ts_json_array(ts_path: Path) -> List[dict]:
    txt = ts_path.read_text(encoding="utf-8")
    m = re.search(r"=\s*\[", txt)
    if not m:
        raise ValueError(f"{ts_path} missing '= [' JSON array export")
    arr_start = m.end() - 1
    data, _ = json.JSONDecoder().raw_decode(txt, arr_start)
    if not isinstance(data, list):
        raise ValueError(f"{ts_path} does not export a JSON array")
    return data


def extract_ts_export_symbol(ts_path: Path) -> Optional[str]:
    txt = ts_path.read_text(encoding="utf-8")
    m = re.search(r"export\s+const\s+([A-Z0-9_]+)\s*:", txt)
    return m.group(1) if m else None


def parse_exam_catalog(catalog_path: Path) -> Tuple[bool, List[dict]]:
    txt = catalog_path.read_text(encoding="utf-8")
    has_markers = (
        "// [MEDR1_AUTO_CATALOG_START]" in txt
        and "// [MEDR1_AUTO_CATALOG_END]" in txt
    )

    # Isolate OFFICIAL_EXAM_CATALOG = [ ... ];
    m_arr = re.search(r"export\s+const\s+OFFICIAL_EXAM_CATALOG\b[^=]*=\s*\[", txt)
    if not m_arr:
        return has_markers, []

    start_idx = m_arr.end()
    # Extract top-level object literals inside the array
    objs: List[str] = []
    depth = 0
    in_str: Optional[str] = None
    escape = False
    in_line_comment = False
    in_block_comment = False
    obj_start = -1

    i = start_idx
    n = len(txt)
    while i < n:
        ch = txt[i]
        nxt = txt[i + 1] if i + 1 < n else ""
        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue
        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
                continue
            i += 1
            continue
        if in_str is not None:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == in_str:
                in_str = None
            i += 1
            continue

        if ch == "/" and nxt == "/":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
            i += 1
            continue
        if ch == "{":
            if depth == 0:
                obj_start = i
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0 and obj_start >= 0:
                objs.append(txt[obj_start : i + 1])
                obj_start = -1
        elif ch == "]" and depth == 0:
            break
        i += 1

    entries: List[dict] = []
    for block in objs:
        def _str_field(name: str) -> Optional[str]:
            m = re.search(rf"\b{name}\s*:\s*['\"]([^'\"]+)['\"]", block)
            return m.group(1) if m else None

        def _int_field(name: str) -> Optional[int]:
            m = re.search(rf"\b{name}\s*:\s*(\d+)", block)
            return int(m.group(1)) if m else None

        areas_m = re.search(r"\bareaCounts\s*:\s*\{([^}]+)\}", block)
        area_counts: Dict[str, int] = {}
        if areas_m:
            for am in re.finditer(r"([a-z_]+)\s*:\s*(\d+)", areas_m.group(1)):
                area_counts[am.group(1)] = int(am.group(2))

        loader_module: Optional[str] = None
        loader_symbol: Optional[str] = None
        loader_sec_m = re.search(r"\bloader\s*:\s*([\s\S]*)$", block)
        loader_src = loader_sec_m.group(1) if loader_sec_m else block
        mod_m = re.search(r"import\s*\(\s*['\"]\.\/([^'\"]+?)(?:\.ts)?['\"]\s*\)", loader_src)
        if mod_m:
            loader_module = mod_m.group(1)
            sym_pats: List[Tuple[str, int]] = [
                (r"\.then\s*\(\s*\(?\s*([a-zA-Z0-9_]+)\s*\)?\s*=>\s*\1\.([A-Z0-9_]+)", 2),
                (r"\.then\s*\(\s*\(?\s*([a-zA-Z0-9_]+)\s*\)?\s*=>\s*\{\s*return\s+\1\.([A-Z0-9_]+)\s*;?\s*\}", 2),
                (r"\.then\s*\(\s*function\s*\(\s*([a-zA-Z0-9_]+)\s*\)\s*\{\s*return\s+\1\.([A-Z0-9_]+)\s*;?\s*\}", 2),
                (r"\.then\s*\(\s*\(\s*\{\s*([A-Z0-9_]+)\s*\}\s*\)\s*=>\s*\1\b", 1),
                (r"\.then\s*\(\s*\(\s*\{\s*([A-Z0-9_]+)\s*\}\s*\)\s*=>\s*\{\s*return\s+\1\s*;?\s*\}", 1),
                (r"\.then\s*\(\s*\(\s*\{\s*([A-Z0-9_]+)\s*:\s*([a-zA-Z0-9_]+)\s*\}\s*\)\s*=>\s*\2\b", 1),
                (r"\.then\s*\(\s*\(\s*\{\s*([A-Z0-9_]+)\s*:\s*([a-zA-Z0-9_]+)\s*\}\s*\)\s*=>\s*\{\s*return\s+\2\s*;?\s*\}", 1),
                (r"await\s+import\s*\([^)]+\)\s*\)\s*\.([A-Z0-9_]+)", 1),
                (r"\{\s*([A-Z0-9_]+)\s*\}\s*=\s*await\s+import\s*\([^)]+\)", 1),
                (r"\{\s*([A-Z0-9_]+)\s*:\s*([a-zA-Z0-9_]+)\s*\}\s*=\s*await\s+import\s*\([^)]+\)[\s\S]*?return\s+\2\b", 1),
                (r"([a-zA-Z0-9_]+)\s*=\s*await\s+import\s*\([^)]+\)[\s\S]*?return\s+\1\.([A-Z0-9_]+)", 2),
            ]
            for sp, gidx in sym_pats:
                sm = re.search(sp, loader_src)
                if sm:
                    loader_symbol = sm.group(gidx)
                    break

        entries.append(
            {
                "id": _str_field("id"),
                "label": _str_field("label"),
                "idPrefix": _str_field("idPrefix"),
                "instituicao": _str_field("instituicao"),
                "banca": _str_field("banca"),
                "estado": _str_field("estado"),
                "regiao": _str_field("regiao"),
                "ano": _int_field("ano"),
                "tipoProva": _str_field("tipoProva"),
                "questionCount": _int_field("questionCount"),
                "activeCount": _int_field("activeCount"),
                "areaCounts": area_counts,
                "loaderModule": loader_module,
                "loaderSymbol": loader_symbol,
            }
        )
    return has_markers, entries


def parse_curated_questions_ts(path: Path) -> List[dict]:
    txt = path.read_text(encoding="utf-8")
    blocks = re.split(r"(?=\n  \{\n    id:)", txt)[1:]
    out: List[dict] = []
    for block in blocks:
        qid_m = re.search(r"id:\s*'([^']+)'", block)
        ga_m = re.search(r"grandeAreaId:\s*'([^']+)'", block)
        ann_m = re.search(r"anulada:\s*(true|false)", block)
        gab_m = re.search(r"gabaritoOficial:\s*'([A-E])'", block)
        tg_m = re.search(r"taxaAcertoGlobal:\s*(['\"]?[0-9]+(?:\.[0-9]+)?['\"]?)", block)
        tb_m = re.search(r"taxaAcertoBase:\s*(['\"]?[0-9]+(?:\.[0-9]+)?['\"]?)", block)
        sub_m = re.search(r"subtemaSlug:\s*'([^']+)'", block)
        letters = re.findall(r"letter:\s*'([A-E])'", block)
        if not qid_m:
            continue
        out.append(
            {
                "id": qid_m.group(1),
                "grandeAreaId": ga_m.group(1) if ga_m else None,
                "anulada": (ann_m.group(1) == "true") if ann_m else False,
                "gabaritoOficial": gab_m.group(1) if gab_m else None,
                "taxaAcertoGlobal": _coerce_num(tg_m.group(1).strip("'\"")) if tg_m else None,
                "taxaAcertoBase": _coerce_num(tb_m.group(1).strip("'\"")) if tb_m else None,
                "subtemaSlug": sub_m.group(1) if sub_m else None,
                "letters": letters,
            }
        )
    return out


def load_taxonomy(tax_path: Path) -> Tuple[Dict[str, dict], int, int]:
    data = json.loads(tax_path.read_text(encoding="utf-8"))
    by_slug: Dict[str, dict] = {}
    tema_count = 0
    areas = data.get("grandeAreas", [])
    for ga in areas:
        ga_id = AREA_SLUG_TO_ID.get(ga.get("slug", ""), "")
        for tema in ga.get("temas", []):
            tema_count += 1
            for sub in tema.get("subtemas", []):
                by_slug[sub["slug"]] = {
                    "grandeAreaId": ga_id,
                    "grandeArea": ga["label"],
                    "temaSlug": tema["slug"],
                    "tema": tema["label"],
                    "subtemaSlug": sub["slug"],
                    "subtema": sub["label"],
                }
    return by_slug, len(areas), tema_count


def load_jsonl_exams(root: Path) -> Tuple[Dict[str, List[dict]], Dict[str, dict], List[str]]:
    by_exam: Dict[str, List[dict]] = {}
    by_id: Dict[str, dict] = {}
    errors: List[str] = []
    provas_dir = root / "data" / "provas"
    if not provas_dir.exists():
        return by_exam, by_id, [f"Missing directory: {provas_dir}"]
    for jf in sorted(provas_dir.glob("*.jsonl")):
        exam_id = jf.stem
        rows: List[dict] = []
        for line_no, raw in enumerate(jf.read_text(encoding="utf-8").splitlines(), start=1):
            if not raw.strip():
                continue
            try:
                q = json.loads(raw)
            except json.JSONDecodeError as exc:
                errors.append(f"JSONL_PARSE_ERROR: {jf.name}#L{line_no}: {exc}")
                continue
            qid = q.get("id")
            if not qid or not isinstance(qid, str):
                errors.append(f"JSONL_MISSING_ID: {jf.name}#L{line_no}")
                continue
            if qid in by_id:
                errors.append(f"JSONL_DUPLICATE_ID: {jf.name}#L{line_no} ({qid})")
                continue
            by_id[qid] = q
            rows.append(q)
        by_exam[exam_id] = rows
    return by_exam, by_id, errors


def load_ts_exams(root: Path) -> Tuple[Dict[str, List[dict]], Dict[str, dict], List[str]]:
    by_file: Dict[str, List[dict]] = {}
    by_id: Dict[str, dict] = {}
    errors: List[str] = []
    data_dir = root / "src" / "data"
    if not data_dir.exists():
        return by_file, by_id, [f"Missing directory: {data_dir}"]
    for tf in sorted(data_dir.glob("*Questions.ts")):
        try:
            rows = parse_ts_json_array(tf)
        except Exception as exc:
            errors.append(f"TS_PARSE_ERROR: {tf.name}: {exc}")
            continue
        by_file[tf.name] = rows
        for q in rows:
            qid = q.get("id")
            if not qid or not isinstance(qid, str):
                errors.append(f"TS_MISSING_ID: {tf.name}")
                continue
            if qid in by_id:
                errors.append(f"TS_DUPLICATE_ID: {tf.name} ({qid})")
                continue
            by_id[qid] = q
    return by_file, by_id, errors


def resolve_effective_targets(manifest: dict, policy_override: Optional[str]) -> Tuple[str, List[dict]]:
    policy = policy_override or manifest.get("enareOverlapResolution", "superseded_by_enare_2023_2024")
    targets: List[dict] = []
    for raw_t in manifest.get("target_editions", []):
        t = dict(raw_t)
        if t.get("enareOverlapSlot"):
            if policy == "deduped_existing":
                continue
            if policy == "superseded_by_enare_2023_2024":
                t["id"] = "enare-2023-2024"
                t["examIdAliases"] = ["enare-2023-2024"]
            elif policy == "distinct_edition":
                aliases = list(t.get("examIdAliases") or [t["id"]])
                for a in ("enare-2024-2025", "enare-2023-2024", "enare-2025"):
                    if a not in aliases:
                        aliases.append(a)
                t["examIdAliases"] = aliases
        targets.append(t)
    return policy, targets


def exam_id_from_question(q: dict) -> str:
    if isinstance(q.get("provaId"), str) and q["provaId"].strip():
        return q["provaId"].strip()
    qid = str(q.get("id") or "")
    if qid.startswith("q-") and "-" in qid[2:]:
        return qid[2:].rsplit("-", 1)[0]
    return ""


def make_check(check_id: str, tier: int, status: str, message: str, details: Optional[List[str]] = None) -> dict:
    return {
        "id": check_id,
        "tier": tier,
        "status": status,
        "message": message,
        "details": details or [],
    }


def _fold_py_str(
    node: ast.AST,
    str_vars: Dict[str, str],
    list_vars: Optional[Dict[str, List[str]]] = None,
) -> Optional[str]:
    if isinstance(node, ast.Constant) and isinstance(node.value, str):
        return node.value
    if isinstance(node, ast.Name):
        return str_vars.get(node.id)
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        left = _fold_py_str(node.left, str_vars, list_vars)
        right = _fold_py_str(node.right, str_vars, list_vars)
        if left is not None and right is not None:
            return left + right
    if isinstance(node, ast.JoinedStr):
        parts: List[str] = []
        for val in node.values:
            if isinstance(val, ast.Constant) and isinstance(val.value, str):
                parts.append(val.value)
            elif isinstance(val, ast.FormattedValue):
                folded = _fold_py_str(val.value, str_vars, list_vars)
                if folded is None:
                    return None
                parts.append(folded)
            else:
                return None
        return "".join(parts)
    if (
        isinstance(node, ast.Call)
        and isinstance(node.func, ast.Attribute)
        and node.func.attr == "join"
        and len(node.args) == 1
    ):
        sep = _fold_py_str(node.func.value, str_vars, list_vars)
        if sep is not None:
            arg0 = node.args[0]
            if isinstance(arg0, (ast.List, ast.Tuple)):
                items: List[str] = []
                for elt in arg0.elts:
                    s = _fold_py_str(elt, str_vars, list_vars)
                    if s is None:
                        return None
                    items.append(s)
                return sep.join(items)
            if isinstance(arg0, ast.Name) and list_vars is not None and arg0.id in list_vars:
                return sep.join(list_vars[arg0.id])
    return None


def _is_dynamic_import_callee(
    fn: ast.AST,
    str_vars: Dict[str, str],
    imp_aliases: Set[str],
    list_vars: Optional[Dict[str, List[str]]] = None,
) -> bool:
    if isinstance(fn, ast.Name) and fn.id in imp_aliases:
        return True
    if isinstance(fn, ast.Attribute) and fn.attr == "import_module":
        return True
    if isinstance(fn, ast.Call) and isinstance(fn.func, ast.Name) and fn.func.id == "getattr" and len(fn.args) >= 2:
        attr_name = _fold_py_str(fn.args[1], str_vars, list_vars)
        if attr_name in ("import_module", "__import__"):
            return True
    return False


def _scan_py_ast_imports(path: Path) -> List[str]:
    hits: List[str] = []
    try:
        tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
    except SyntaxError:
        return hits

    # Collect docstring Constant nodes to avoid false positives on documentation
    docstring_nodes: Set[int] = set()
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)):
            if node.body and isinstance(node.body[0], ast.Expr) and isinstance(node.body[0].value, ast.Constant):
                docstring_nodes.add(id(node.body[0].value))

    str_vars: Dict[str, str] = {}
    list_vars: Dict[str, List[str]] = {}
    imp_aliases: Set[str] = {"__import__", "import_module"}
    # Two passes over assignments so chained top-level/sequential string & list variables fold cleanly
    for _ in range(2):
        for node in ast.walk(tree):
            if isinstance(node, ast.ImportFrom) and node.module == "importlib":
                for a in node.names:
                    if a.name == "import_module":
                        imp_aliases.add(a.asname or a.name)
            elif isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
                tname = node.targets[0].id
                val = _fold_py_str(node.value, str_vars, list_vars)
                if val is not None:
                    str_vars[tname] = val
                elif isinstance(node.value, (ast.List, ast.Tuple)):
                    items: List[str] = []
                    all_str = True
                    for elt in node.value.elts:
                        s = _fold_py_str(elt, str_vars, list_vars)
                        if s is None:
                            all_str = False
                            break
                        items.append(s)
                    if all_str:
                        list_vars[tname] = items
                elif _is_dynamic_import_callee(node.value, str_vars, imp_aliases, list_vars):
                    imp_aliases.add(tname)
            elif isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name) and node.value is not None:
                val = _fold_py_str(node.value, str_vars, list_vars)
                if val is not None:
                    str_vars[node.target.id] = val
                elif isinstance(node.value, (ast.List, ast.Tuple)):
                    items = []
                    all_str = True
                    for elt in node.value.elts:
                        s = _fold_py_str(elt, str_vars, list_vars)
                        if s is None:
                            all_str = False
                            break
                        items.append(s)
                    if all_str:
                        list_vars[node.target.id] = items

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                name = alias.name
                if any(name == p or name.startswith(p + ".") for p in BANNED_PY_IMPORT_PREFIXES):
                    hits.append(f"{path.as_posix()}:L{node.lineno} import {name}")
        elif isinstance(node, ast.ImportFrom):
            mod = node.module or ""
            if mod == "google" and any(a.name in ("genai", "generativeai") for a in node.names):
                hits.append(f"{path.as_posix()}:L{node.lineno} from google import ...")
            elif any(mod == p or mod.startswith(p + ".") for p in BANNED_PY_IMPORT_PREFIXES):
                hits.append(f"{path.as_posix()}:L{node.lineno} from {mod} import ...")
        elif isinstance(node, ast.Call):
            if _is_dynamic_import_callee(node.func, str_vars, imp_aliases, list_vars) and node.args:
                mod_val = _fold_py_str(node.args[0], str_vars, list_vars)
                if mod_val and any(mod_val == p or mod_val.startswith(p + ".") for p in BANNED_PY_IMPORT_PREFIXES):
                    hits.append(f"{path.as_posix()}:L{node.lineno} dynamic_import({mod_val!r})")
        if isinstance(node, (ast.Constant, ast.BinOp, ast.JoinedStr, ast.Call)) and id(node) not in docstring_nodes:
            folded = _fold_py_str(node, str_vars, list_vars)
            if folded:
                low = folded.lower()
                matched_ep = False
                for ep in BANNED_LLM_ENDPOINTS:
                    if ep in low:
                        hits.append(f"{path.as_posix()}:L{getattr(node, 'lineno', 0)} endpoint({ep})")
                        matched_ep = True
                        break
                if not matched_ep:
                    for kname in BANNED_LLM_KEY_NAMES:
                        if kname in folded:
                            hits.append(f"{path.as_posix()}:L{getattr(node, 'lineno', 0)} key_name({kname})")
                            break
    return hits


def _strip_comments_preserve_lines(text: str, suffix: str) -> str:
    """Strip # (Python) or // and /*...*/ (JS/TS) comments outside string literals, preserving newlines."""
    is_py = suffix == ".py"
    out: List[str] = []
    i = 0
    n = len(text)
    in_str: Optional[str] = None
    triple = False
    escape = False
    while i < n:
        ch = text[i]
        nxt = text[i + 1] if i + 1 < n else ""
        if in_str is not None:
            out.append(ch)
            if triple:
                if text[i : i + 3] == in_str * 3 and not escape:
                    out.append(text[i + 1 : i + 3])
                    i += 3
                    in_str = None
                    triple = False
                    continue
                escape = (ch == "\\" and not escape)
                i += 1
                continue
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == in_str:
                in_str = None
            i += 1
            continue

        if is_py and ch == "#":
            while i < n and text[i] != "\n":
                i += 1
            continue
        if not is_py and ch == "/" and nxt == "/":
            while i < n and text[i] != "\n":
                i += 1
            continue
        if not is_py and ch == "/" and nxt == "*":
            i += 2
            while i < n and not (text[i] == "*" and (i + 1 < n and text[i + 1] == "/")):
                if text[i] == "\n":
                    out.append("\n")
                i += 1
            i += 2
            continue

        if ch in ("'", '"') or (not is_py and ch == "`"):
            if is_py and text[i : i + 3] == ch * 3:
                in_str = ch
                triple = True
                out.append(text[i : i + 3])
                i += 3
                continue
            in_str = ch
            triple = False
            out.append(ch)
            i += 1
            continue

        out.append(ch)
        i += 1
    return "".join(out)


def _fold_string_concats(text: str) -> str:
    """Fold adjacent string literal concatenations and simple template interpolations."""
    prev = None
    cur = text
    # Fold ${'literal'} inside template literals
    cur = re.sub(r"""\$\{\s*(['"])([^'"\\]*)\1\s*\}""", r"\2", cur)
    # Repeatedly fold 'a' + 'b' or "a" + "b" or `a` + `b`
    pat = re.compile(r"""(['"`])\s*\+\s*(['"`])""")
    while prev != cur:
        prev = cur
        cur = pat.sub("", cur)
    return cur


def _eval_js_str_expr(expr: str, vars_map: Dict[str, str]) -> Optional[str]:
    s = expr.strip()
    if not s:
        return None
    if re.fullmatch(r"[A-Za-z_$][A-Za-z0-9_$]*", s):
        return vars_map.get(s)
    # Template literal with ${...} interpolations
    if len(s) >= 2 and s[0] == "`" and s[-1] == "`":
        inner = s[1:-1]
        def _sub_interp(match: re.Match[str]) -> str:
            val = _eval_js_str_expr(match.group(1), vars_map)
            return val if val is not None else match.group(0)
        resolved_tpl = re.sub(r"\$\{([^}]+)\}", _sub_interp, inner)
        if "${" not in resolved_tpl:
            return resolved_tpl
        return None
    # Single quoted literal
    if len(s) >= 2 and s[0] == s[-1] and s[0] in ("'", '"') and s[0] not in s[1:-1]:
        return s[1:-1]
    # Concatenation with +
    if "+" in s:
        parts = [p.strip() for p in s.split("+")]
        built: List[str] = []
        for p in parts:
            val = _eval_js_str_expr(p, vars_map)
            if val is None:
                return None
            built.append(val)
        return "".join(built)
    return None


def _scan_js_ts_dynamic_imports(stripped_text: str) -> List[str]:
    """Detect dynamic import(...) / require(...) / fetch(...) and split-var endpoints or keys."""
    folded = _fold_string_concats(stripped_text)
    vars_map: Dict[str, str] = {}
    hits: List[str] = []
    for m in re.finditer(
        r"""\b(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*(?::[^=;]+)?=\s*([^;\n]+)""",
        folded,
    ):
        val = _eval_js_str_expr(m.group(2), vars_map)
        if val is not None:
            vars_map[m.group(1)] = val
            line_no = folded[: m.start()].count("\n") + 1
            low = val.lower()
            matched_ep = False
            for ep in BANNED_LLM_ENDPOINTS:
                if ep in low:
                    hits.append(f"L{line_no} split-var endpoint({ep})")
                    matched_ep = True
                    break
            if not matched_ep:
                for kname in BANNED_LLM_KEY_NAMES:
                    if kname in val:
                        hits.append(f"L{line_no} split-var key_name({kname})")
                        break

    banned_targets = ("@google/genai", "@google/generative-ai", "openai", "@anthropic-ai/sdk", "google.generativeai")
    for m in re.finditer(r"""\b(?:import|require)\s*\(([^)]+)\)""", folded):
        expr = m.group(1).strip()
        resolved_val = _eval_js_str_expr(expr, vars_map)
        candidate = resolved_val if resolved_val is not None else expr
        line_no = folded[: m.start()].count("\n") + 1
        for bt in banned_targets:
            if bt in candidate:
                hits.append(f"L{line_no} dynamic import/require({bt})")
                break
    for m in re.finditer(r"""\bfetch\s*\(([^,)]+)""", folded):
        expr = m.group(1).strip()
        resolved_val = _eval_js_str_expr(expr, vars_map)
        candidate = (resolved_val if resolved_val is not None else expr).lower()
        line_no = folded[: m.start()].count("\n") + 1
        for ep in BANNED_LLM_ENDPOINTS:
            if ep in candidate:
                hits.append(f"L{line_no} fetch({ep})")
                break
    return hits


def _find_npx_cmd() -> Optional[List[str]]:
    if shutil.which("npx"):
        return ["npx"]
    return None


def _run_ts_runtime_probe(root: Path, suite_dir: Path) -> Tuple[bool, str, dict]:
    probe_ts = suite_dir / "verify_ts_runtime.ts"
    if not probe_ts.exists():
        return False, f"Missing verify_ts_runtime.ts at {probe_ts}", {}
    npx = _find_npx_cmd()
    if not npx:
        return False, "npx not found in PATH", {}

    env = dict(os.environ)
    for k in ("GEMINI_API_KEY", "GOOGLE_API_KEY", "OPENAI_API_KEY", "ANTHROPIC_API_KEY"):
        env[k] = ""
    repo_node_modules = suite_dir.parents[1] / "node_modules"
    if repo_node_modules.exists() and not (root / "node_modules").exists():
        prev_np = env.get("NODE_PATH", "")
        env["NODE_PATH"] = f"{repo_node_modules}{os.pathsep}{prev_np}" if prev_np else str(repo_node_modules)

    cmd = [*npx, "tsx", str(probe_ts), "--root", str(root), "--check-zero-api"]
    proc = subprocess.run(
        cmd,
        cwd=str(suite_dir.parents[1] if (suite_dir.parents[1] / "node_modules").exists() else root),
        env=env,
        capture_output=True,
        text=True,
        timeout=120,
    )
    parsed: dict = {}
    if proc.stdout.strip():
        try:
            parsed = json.loads(proc.stdout.strip())
        except json.JSONDecodeError:
            pass
    if proc.returncode != 0:
        err_msg = proc.stderr.strip() or proc.stdout.strip() or f"exit code {proc.returncode}"
        return False, f"verify_ts_runtime failed ({proc.returncode}): {err_msg[:500]}", parsed
    return True, "TypeScript runtime probe passed with outbound fetch blocked", parsed


# ---------------------------------------------------------------------------
# TIER 1
# ---------------------------------------------------------------------------
def run_tier1(
    root: Path,
    manifest: dict,
    suite_dir: Path,
    baseline_only: bool,
    skip_ts_runtime: bool,
    enare_policy: Optional[str],
    jsonl_by_exam: Dict[str, List[dict]],
    ts_by_file: Dict[str, List[dict]],
    ts_by_id: Dict[str, dict],
    cls_map: dict,
    diff_map: dict,
    examiner_obj: dict,
    catalog_entries: List[dict],
) -> List[dict]:
    checks: List[dict] = []

    # T1.1: Baseline byte SHA-256 immutability
    byte_mismatches: List[str] = []
    for exam in manifest.get("baseline_exams", []):
        for path_key, hash_key in (("jsonlPath", "jsonlSha256"), ("tsPath", "tsSha256")):
            rel = exam[path_key]
            fp = root / rel
            if not fp.exists():
                byte_mismatches.append(f"MISSING: {rel}")
            else:
                actual = sha256_file(fp)
                if actual != exam[hash_key]:
                    byte_mismatches.append(f"SHA256_DRIFT: {rel} expected={exam[hash_key][:12]} actual={actual[:12]}")

    for ref_key in ("taxonomy", "curated_questions"):
        ref = manifest.get(ref_key)
        if ref:
            fp = root / ref["path"]
            if not fp.exists():
                byte_mismatches.append(f"MISSING: {ref['path']}")
            else:
                actual = sha256_file(fp)
                if actual != ref["sha256"]:
                    byte_mismatches.append(f"SHA256_DRIFT: {ref['path']} expected={ref['sha256'][:12]} actual={actual[:12]}")

    for rel, expected_sha in (manifest.get("baseline_md_files") or {}).items():
        fp = root / rel
        if not fp.exists():
            byte_mismatches.append(f"MISSING: {rel}")
        else:
            actual = sha256_file(fp)
            if actual != expected_sha:
                byte_mismatches.append(f"SHA256_DRIFT: {rel} expected={expected_sha[:12]} actual={actual[:12]}")

    if byte_mismatches:
        checks.append(make_check(
            "T1.1_BASELINE_BYTES_IMMUTABLE",
            1,
            "FAIL",
            f"{len(byte_mismatches)} baseline file(s) missing or modified",
            byte_mismatches[:25],
        ))
    else:
        checks.append(make_check(
            "T1.1_BASELINE_BYTES_IMMUTABLE",
            1,
            "PASS",
            f"All {len(manifest.get('baseline_exams', []))} baseline exams + taxonomy + curated + .md files are byte-identical",
        ))

    # T1.2: Field-level immutability of baseline entries in examCatalog.ts & checkpoints
    cp_drifts: List[str] = []
    cat_by_id = {e["id"]: e for e in catalog_entries if e.get("id")}
    for exam in manifest.get("baseline_exams", []):
        eid = exam["id"]
        ce = cat_by_id.get(eid)
        if not ce:
            cp_drifts.append(f"CATALOG_MISSING_BASELINE: {eid}")
            continue
        for field in ("label", "idPrefix", "instituicao", "banca", "estado", "regiao", "ano", "tipoProva", "questionCount", "activeCount", "areaCounts"):
            if ce.get(field) != exam.get(field):
                cp_drifts.append(f"CATALOG_BASELINE_DRIFT: {eid}.{field} expected={exam.get(field)!r} actual={ce.get(field)!r}")
        expected_mod = Path(exam["tsPath"]).stem
        if ce.get("loaderModule") != expected_mod or ce.get("loaderSymbol") != exam.get("tsConstName"):
            cp_drifts.append(f"CATALOG_BASELINE_LOADER_DRIFT: {eid}")

    cp_hashes = manifest.get("baseline_checkpoint_hashes") or {}
    for qid, expected_h in (cp_hashes.get("classification_v1") or {}).items():
        if qid not in cls_map:
            cp_drifts.append(f"CLS_MISSING_BASELINE_ID: {qid}")
        elif sha256_obj(cls_map[qid]) != expected_h:
            cp_drifts.append(f"CLS_BASELINE_DRIFT: {qid}")

    for qid, expected_h in (cp_hashes.get("difficulty_v1") or {}).items():
        if qid not in diff_map:
            cp_drifts.append(f"DIFF_MISSING_BASELINE_ID: {qid}")
        elif sha256_obj(diff_map[qid]) != expected_h:
            cp_drifts.append(f"DIFF_BASELINE_DRIFT: {qid}")

    examiner_items = examiner_obj.get("items") or {}
    for qid, expected_h in (cp_hashes.get("examiner_v1") or {}).items():
        if qid not in examiner_items:
            cp_drifts.append(f"EXAMINER_MISSING_BASELINE_ID: {qid}")
        elif sha256_obj(examiner_items[qid]) != expected_h:
            cp_drifts.append(f"EXAMINER_BASELINE_DRIFT: {qid}")

    if cp_drifts:
        checks.append(make_check(
            "T1.2_BASELINE_CHECKPOINTS_IMMUTABLE",
            1,
            "FAIL",
            f"{len(cp_drifts)} baseline catalog/checkpoint immutability violation(s)",
            cp_drifts[:25],
        ))
    else:
        checks.append(make_check(
            "T1.2_BASELINE_CHECKPOINTS_IMMUTABLE",
            1,
            "PASS",
            "All baseline examCatalog entries and classification/difficulty/examiner records preserved intact",
        ))

    # T1.3: Target editions presence & exact counts
    policy, effective_targets = resolve_effective_targets(manifest, enare_policy)
    if baseline_only:
        checks.append(make_check(
            "T1.3_TARGET_EDITIONS_SCOPE",
            1,
            "SKIPPED_BASELINE_ONLY",
            f"Skipped 10-edition target presence check in --baseline-only mode (policy={policy})",
        ))
    else:
        baseline_ids = {e["id"] for e in manifest.get("baseline_exams", [])}
        scope_errors: List[str] = []
        matched_exam_ids: Set[str] = set()
        total_new_questions = 0

        for target in effective_targets:
            aliases = [a for a in target.get("examIdAliases", [target["id"]]) if a not in baseline_ids]
            found_ids = [a for a in aliases if a in cat_by_id or a in jsonl_by_exam]
            if not found_ids:
                scope_errors.append(
                    f"TARGET_EDITION_MISSING: {target['id']} (aliases={aliases})"
                )
                continue
            if len(found_ids) > 1:
                scope_errors.append(
                    f"TARGET_EDITION_AMBIGUOUS: {target['id']} matched multiple aliases {found_ids}"
                )
                continue

            eid = found_ids[0]
            matched_exam_ids.add(eid)
            expected_count = int(target["expectedCount"])
            total_new_questions += expected_count

            # Check JSONL
            if eid not in jsonl_by_exam:
                scope_errors.append(f"TARGET_JSONL_MISSING: data/provas/{eid}.jsonl")
            elif len(jsonl_by_exam[eid]) != expected_count:
                scope_errors.append(
                    f"TARGET_JSONL_COUNT: {eid} expected={expected_count} actual={len(jsonl_by_exam[eid])}"
                )

            # Check examCatalog.ts + TS module
            ce = cat_by_id.get(eid)
            if not ce:
                scope_errors.append(f"TARGET_CATALOG_MISSING: {eid}")
            else:
                if ce.get("questionCount") != expected_count:
                    scope_errors.append(
                        f"TARGET_CATALOG_COUNT: {eid} expected={expected_count} actual={ce.get('questionCount')}"
                    )
                for meta_field in ("instituicao", "banca", "estado", "regiao", "tipoProva"):
                    if meta_field == "banca" and target.get("allowedBancas"):
                        allowed_bancas = list(target["allowedBancas"])
                        if ce.get("banca") not in allowed_bancas:
                            scope_errors.append(
                                f"TARGET_CATALOG_META: {eid}.banca expected_in={allowed_bancas!r} actual={ce.get('banca')!r}"
                            )
                    elif target.get(meta_field) and ce.get(meta_field) != target.get(meta_field):
                        scope_errors.append(
                            f"TARGET_CATALOG_META: {eid}.{meta_field} expected={target.get(meta_field)!r} actual={ce.get(meta_field)!r}"
                        )
                mod = ce.get("loaderModule")
                ts_fname = f"{mod}.ts" if mod else None
                if not ts_fname or ts_fname not in ts_by_file:
                    scope_errors.append(f"TARGET_TS_MODULE_MISSING: {eid} -> {ts_fname}")
                elif len(ts_by_file[ts_fname]) != expected_count:
                    scope_errors.append(
                        f"TARGET_TS_COUNT: {ts_fname} expected={expected_count} actual={len(ts_by_file[ts_fname])}"
                    )

        # Ensure no unexpected non-baseline, non-target exam files exist
        allowed_exam_ids = baseline_ids | matched_exam_ids
        extra_jsonl = sorted(set(jsonl_by_exam.keys()) - allowed_exam_ids)
        if extra_jsonl:
            scope_errors.append(f"UNEXPECTED_EXTRA_JSONL_EXAMS: {extra_jsonl}")
        extra_cat = sorted(set(cat_by_id.keys()) - allowed_exam_ids)
        if extra_cat:
            scope_errors.append(f"UNEXPECTED_EXTRA_CATALOG_EXAMS: {extra_cat}")

        if scope_errors:
            checks.append(make_check(
                "T1.3_TARGET_EDITIONS_SCOPE",
                1,
                "FAIL",
                f"{len(scope_errors)} target edition scope/count violation(s) (policy={policy})",
                scope_errors[:30],
            ))
        else:
            checks.append(make_check(
                "T1.3_TARGET_EDITIONS_SCOPE",
                1,
                "PASS",
                f"All {len(effective_targets)} target editions present with exact counts ({total_new_questions} new questions, policy={policy})",
            ))

    # T1.4: Static Zero-External-LLM-API guard
    allowlist = set(manifest.get("legacy_llm_allowlist") or [])
    allowlist_hashes = manifest.get("legacy_llm_allowlist_hashes") or {}
    llm_violations: List[str] = []

    pkg_path = root / "package.json"
    if pkg_path.exists():
        pkg = json.loads(pkg_path.read_text(encoding="utf-8"))
        for dep_section in ("dependencies", "devDependencies", "optionalDependencies"):
            deps = pkg.get(dep_section) or {}
            for bad_pkg in sorted(BANNED_NPM_LLM_PACKAGES & set(deps.keys())):
                llm_violations.append(f"PACKAGE_JSON_BANNED_DEP: {dep_section}.{bad_pkg}")

    # Verify allowlisted legacy files via pinned SHA-256 digests (catches committed tampering)
    # and git status (fallback when hashes are not pinned for a given fixture entry)
    for rel, expected_sha in sorted(allowlist_hashes.items()):
        fp = root / rel
        if fp.exists():
            actual_sha = sha256_file(fp)
            if actual_sha != expected_sha:
                llm_violations.append(
                    f"ALLOWLIST_HASH_MISMATCH: {rel} expected={expected_sha[:12]} actual={actual_sha[:12]}"
                )

    if (root / ".git").exists() and shutil.which("git"):
        for rel in sorted(allowlist):
            if (root / rel).exists():
                proc = subprocess.run(
                    ["git", "status", "--porcelain", "--", rel],
                    cwd=str(root),
                    capture_output=True,
                    text=True,
                )
                if proc.returncode == 0 and proc.stdout.strip():
                    llm_violations.append(f"ALLOWLIST_FILE_MODIFIED: {rel} ({proc.stdout.strip()})")

    # Scan root-level code files + scripts/, src/, server/, .agents/ (excluding .agents/teamwork/, allowlist, node_modules, dist, .git, scripts/e2e/)
    scan_files: List[Path] = []
    seen_rel: Set[str] = set()
    code_suffixes = (".py", ".ts", ".tsx", ".js", ".mjs", ".cjs")
    for p in sorted(root.iterdir()):
        if p.is_file() and p.suffix in code_suffixes:
            rel = p.relative_to(root).as_posix()
            if rel not in seen_rel:
                seen_rel.add(rel)
                scan_files.append(p)
    for sub in ("scripts", "src", "server", ".agents"):
        sub_dir = root / sub
        if sub_dir.exists():
            for p in sorted(sub_dir.rglob("*")):
                if any(part in ("node_modules", "dist", ".git", "tmp") for part in p.parts):
                    continue
                rel = p.relative_to(root).as_posix()
                if rel == ".agents/teamwork" or rel.startswith(".agents/teamwork/"):
                    continue
                if p.is_file() and p.suffix in code_suffixes:
                    if rel not in seen_rel:
                        seen_rel.add(rel)
                        scan_files.append(p)

    for fp in scan_files:
        rel = fp.relative_to(root).as_posix()
        if rel in allowlist or rel.startswith("scripts/e2e/"):
            continue
        if fp.suffix == ".py":
            for hit in _scan_py_ast_imports(fp):
                llm_violations.append(f"AST_LLM_IMPORT: {hit}")
        try:
            text = fp.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue

        stripped_text = _strip_comments_preserve_lines(text, fp.suffix)
        folded_text = _fold_string_concats(stripped_text)

        if fp.suffix in (".ts", ".tsx", ".js", ".mjs", ".cjs"):
            for dhit in _scan_js_ts_dynamic_imports(stripped_text):
                llm_violations.append(f"LLM_DYNAMIC_IMPORT_TS: {rel}:{dhit}")

        for line_no, (s_line, f_line) in enumerate(
            zip(stripped_text.splitlines(), folded_text.splitlines()), start=1
        ):
            for tag, pat in FORBIDDEN_LLM_PATTERNS:
                if pat.search(s_line) or pat.search(f_line):
                    llm_violations.append(f"{tag}: {rel}:L{line_no}")
            if LEGACY_LLM_SUBPROCESS_RE.search(s_line) or LEGACY_LLM_SUBPROCESS_RE.search(f_line):
                llm_violations.append(f"LEGACY_LLM_SUBPROCESS: {rel}:L{line_no}")

        # Also catch multiline subprocess argument lists like ["npx", "tsx", "scripts/classify_bank.ts", "classify"]
        collapsed = re.sub(r"\s+", " ", folded_text)
        if LEGACY_LLM_SUBPROCESS_RE.search(collapsed) and not any(
            v.startswith(f"LEGACY_LLM_SUBPROCESS: {rel}:") for v in llm_violations
        ):
            llm_violations.append(f"LEGACY_LLM_SUBPROCESS: {rel}:multiline")

    # Check provenance model on new-edition questions in classification_v1.json
    baseline_qids = set((cp_hashes.get("classification_v1") or {}).keys())
    for qid, ce in cls_map.items():
        if qid in baseline_qids:
            continue
        model_val = str(ce.get("model") or "")
        if FORBIDDEN_PROVENANCE_MODEL_RE.search(model_val):
            llm_violations.append(f"NEW_QUESTION_LLM_MODEL_PROVENANCE: {qid} model={model_val!r}")

    if llm_violations:
        checks.append(make_check(
            "T1.4_ZERO_EXTERNAL_LLM_API_STATIC",
            1,
            "FAIL",
            f"{len(llm_violations)} static zero-LLM-API violation(s) detected",
            llm_violations[:30],
        ))
    else:
        checks.append(make_check(
            "T1.4_ZERO_EXTERNAL_LLM_API_STATIC",
            1,
            "PASS",
            "Zero external LLM SDKs, endpoints, modified allowlist files, or LLM provenance detected",
        ))

    # T1.5: Dynamic Zero-API TS runtime probe
    if skip_ts_runtime:
        checks.append(make_check(
            "T1.5_ZERO_EXTERNAL_LLM_API_DYNAMIC",
            1,
            "SKIPPED",
            "Skipped verify_ts_runtime.ts (--skip-ts-runtime)",
        ))
    else:
        ok, msg, _ = _run_ts_runtime_probe(root, suite_dir)
        checks.append(make_check(
            "T1.5_ZERO_EXTERNAL_LLM_API_DYNAMIC",
            1,
            "PASS" if ok else "FAIL",
            msg,
        ))

    return checks


# ---------------------------------------------------------------------------
# TIER 2
# ---------------------------------------------------------------------------
def run_tier2(
    root: Path,
    manifest: dict,
    baseline_only: bool,
    jsonl_by_id: Dict[str, dict],
    ts_by_id: Dict[str, dict],
    diff_map: dict,
    examiner_obj: dict,
) -> List[dict]:
    checks: List[dict] = []
    baseline_exam_ids = {e["id"] for e in manifest.get("baseline_exams", [])}
    forbidden_placeholders = set(float(x) for x in manifest.get("forbidden_placeholders", [62.0, 64.0]))
    valid_active_priors = set(float(x) for x in manifest.get("valid_active_priors", [76.5, 58.4, 36.8]))
    annulled_prior = float(manifest.get("annulled_prior", 0.0))

    examiner_items = examiner_obj.get("items") or {}

    alt_errors: List[str] = []
    alt_warnings: List[str] = []
    gab_errors: List[str] = []
    ann_errors: List[str] = []
    prior_errors: List[str] = []
    img_errors: List[str] = []
    img_warnings: List[str] = []

    referenced_new_assets: Dict[str, Set[str]] = {}
    new_exam_ids: Set[str] = set()

    for qid in sorted(ts_by_id.keys()):
        tq = ts_by_id[qid]
        jq = jsonl_by_id.get(qid)
        eid = exam_id_from_question(tq)
        is_new = eid not in baseline_exam_ids
        if is_new and eid:
            new_exam_ids.add(eid)

        anulada = bool(tq.get("anulada"))

        # T2.1: Alternative order & option text
        alts = tq.get("alternativas")
        if not isinstance(alts, list) or not alts:
            alt_errors.append(f"ALTERNATIVAS_VAZIAS: {qid}")
            letters: List[str] = []
        else:
            letters = [str(a.get("letter", "")).strip().upper() for a in alts if isinstance(a, dict)]
            expected = ["A", "B", "C", "D", "E"][: len(letters)]
            min_len = 2 if anulada else 4
            if len(letters) < min_len or len(letters) > 5 or letters != expected:
                alt_errors.append(f"ORDEM_ALTERNATIVAS_INVALIDA: {qid} letters={letters} anulada={anulada}")

            norm_texts: List[str] = []
            for idx, a in enumerate(alts):
                txt = str(a.get("text", "") if isinstance(a, dict) else "").strip()
                if not txt:
                    alt_errors.append(f"TEXTO_ALTERNATIVA_VAZIO: {qid}[{idx}]")
                norm_texts.append(re.sub(r"\s+", " ", txt).lower())
            if len(norm_texts) != len(set(norm_texts)):
                alt_warnings.append(f"ALTERNATIVA_TEXTO_DUPLICADO: {qid}")

        if jq is not None:
            j_alts = jq.get("alternativas") or []
            j_letters = [str(a.get("letter", "")).strip().upper() for a in j_alts if isinstance(a, dict)]
            if j_letters != letters:
                alt_errors.append(f"ORDEM_ALTERNATIVAS_JSONL_TS_DIVERGENTE: {qid} ts={letters} jsonl={j_letters}")

        # T2.2: gabaritoOficial
        gab = str(tq.get("gabaritoOficial") or "").strip().upper()
        if gab not in {"A", "B", "C", "D", "E"}:
            gab_errors.append(f"GABARITO_INVALIDO: {qid} gab={gab!r}")
        elif not anulada and gab not in letters:
            gab_errors.append(f"GABARITO_FORA_DAS_ALTERNATIVAS: {qid} gab={gab} letters={letters}")

        # T2.3 & T2.4: Placeholders, priors, and annulled invariants
        for src_label, rec in (("TS", tq), ("JSONL", jq)):
            if rec is None:
                continue
            raw_tb = rec.get("taxaAcertoBase")
            raw_tg = rec.get("taxaAcertoGlobal")
            if raw_tb is None or raw_tg is None:
                prior_errors.append(f"TAXA_ACERTO_AUSENTE: {qid} [{src_label}]")
                continue
            tb_f = _coerce_num(raw_tb)
            tg_f = _coerce_num(raw_tg)
            if tb_f is None or tg_f is None:
                prior_errors.append(f"TAXA_ACERTO_INVALIDA: {qid} [{src_label}] base={raw_tb!r} global={raw_tg!r}")
                continue
            if tb_f in forbidden_placeholders or tg_f in forbidden_placeholders:
                prior_errors.append(f"PLACEHOLDER_PROIBIDO: {qid} [{src_label}] base={raw_tb!r} global={raw_tg!r}")
            if is_new and (
                not _is_zero_or_none(rec.get("tentativasGlobais"))
                or not _is_zero_or_none(rec.get("totalRespostasComunidade"))
            ):
                prior_errors.append(
                    f"NEW_QUESTION_NONZERO_ATTEMPTS: {qid} [{src_label}] "
                    f"tentativasGlobais={rec.get('tentativasGlobais')!r} "
                    f"totalRespostasComunidade={rec.get('totalRespostasComunidade')!r}"
                )
            if anulada:
                if tb_f != annulled_prior or tg_f != annulled_prior:
                    ann_errors.append(f"ANULADA_TAXA_NAO_ZERO: {qid} [{src_label}] base={tb_f} global={tg_f}")
            else:
                if tb_f <= 0.0 or tg_f <= 0.0:
                    prior_errors.append(f"VALIDA_TAXA_NAO_POSITIVA: {qid} [{src_label}] base={tb_f} global={tg_f}")
                if is_new:
                    if tb_f not in valid_active_priors:
                        prior_errors.append(f"PRIOR_FORA_WHITELIST: {qid} [{src_label}] base={tb_f}")
                    if tg_f != tb_f:
                        prior_errors.append(f"GLOBAL_DIFFERS_FROM_BASE_PRE_ATTEMPTS: {qid} [{src_label}] base={tb_f} global={tg_f}")

        if qid in diff_map:
            de = diff_map[qid]
            raw_d_tb = de.get("taxaAcertoBase")
            raw_d_tg = de.get("taxaAcertoGlobal")
            d_tb_f = _coerce_num(raw_d_tb)
            d_tg_f = _coerce_num(raw_d_tg)
            if (d_tb_f is not None and d_tb_f in forbidden_placeholders) or (d_tg_f is not None and d_tg_f in forbidden_placeholders):
                prior_errors.append(f"PLACEHOLDER_PROIBIDO_DIFFICULTY_V1: {qid} base={raw_d_tb!r} global={raw_d_tg!r}")
            if anulada and (
                d_tb_f is None
                or d_tg_f is None
                or d_tb_f != 0.0
                or d_tg_f != 0.0
                or de.get("difficulty") != "Anulada"
            ):
                ann_errors.append(f"ANULADA_DIFFICULTY_V1_INVALIDA: {qid} {de}")

        if anulada:
            if compute_difficulty(_coerce_num(tq.get("taxaAcertoGlobal")) or 0.0, True) != "Anulada":
                ann_errors.append(f"COMPUTE_DIFFICULTY_ANULADA_MISMATCH: {qid}")
            if tq.get("analiseBanca") is not None or (jq is not None and jq.get("analiseBanca") is not None):
                ann_errors.append(f"ANULADA_COM_ANALISE_BANCA: {qid}")
            if tq.get("mapaDistratores") is not None or (jq is not None and jq.get("mapaDistratores") is not None):
                ann_errors.append(f"ANULADA_COM_MAPA_DISTRATORES: {qid}")
            if qid in examiner_items:
                ann_errors.append(f"ANULADA_PRESENTE_NO_EXAMINER_V1: {qid}")

        # T2.5: Visual assets
        ci = tq.get("clinicalImage")
        if ci is not None:
            if not isinstance(ci, dict):
                img_errors.append(f"CLINICAL_IMAGE_TIPO_INVALIDO: {qid}")
            else:
                url = str(ci.get("url") or "")
                url_pat = rf"^/assets/exams/{re.escape(eid)}/q\d{{3}}(?:_\d+)?\.png$"
                if not re.match(url_pat, url):
                    img_errors.append(f"CLINICAL_IMAGE_URL_INVALIDA: {qid} url={url!r} exam={eid!r}")
                if ci.get("aspectRatio") not in {"16:9", "4:3", "1:1"}:
                    img_errors.append(f"CLINICAL_IMAGE_ASPECT_RATIO_INVALIDO: {qid} aspectRatio={ci.get('aspectRatio')!r}")
                if not str(ci.get("modality") or "").strip():
                    img_errors.append(f"CLINICAL_IMAGE_MODALITY_VAZIO: {qid}")
                if not str(ci.get("caption") or "").strip():
                    img_errors.append(f"CLINICAL_IMAGE_CAPTION_VAZIO: {qid}")

                disk_path = root / "public" / url.lstrip("/")
                if not disk_path.is_file():
                    img_errors.append(f"CLINICAL_IMAGE_AUSENTE_DISCO: {qid} -> {disk_path}")
                else:
                    png_err = _validate_png_bytes(disk_path.read_bytes())
                    if png_err is not None:
                        img_errors.append(f"CLINICAL_IMAGE_{png_err}: {qid} -> {disk_path}")
                if is_new and eid:
                    referenced_new_assets.setdefault(eid, set()).add(url)
        elif is_new and tq.get("hasPdfFigure") is True and not tq.get("labTable"):
            img_errors.append(f"HAS_PDF_FIGURE_SEM_CLINICAL_IMAGE: {qid}")

    # Check curated questions.ts for placeholders & annulled invariants
    curated_path = root / "src" / "data" / "questions.ts"
    if curated_path.exists():
        for cq in parse_curated_questions_ts(curated_path):
            qid = cq["id"]
            tg = cq["taxaAcertoGlobal"]
            tb = cq["taxaAcertoBase"]
            if tg in forbidden_placeholders or (tb is not None and tb in forbidden_placeholders):
                prior_errors.append(f"PLACEHOLDER_PROIBIDO_CURATED: {qid} base={tb} global={tg}")
            if cq["anulada"] and tg != 0.0:
                ann_errors.append(f"ANULADA_CURATED_TAXA_NAO_ZERO: {qid} global={tg}")
            if cq["anulada"] and qid in examiner_items:
                ann_errors.append(f"ANULADA_CURATED_NO_EXAMINER_V1: {qid}")

    # Check orphan PNGs in new exam asset dirs (fail cleanly for new editions)
    for eid in sorted(new_exam_ids):
        asset_dir = root / "public" / "assets" / "exams" / eid
        if asset_dir.is_dir():
            refs = referenced_new_assets.get(eid, set())
            for png in sorted(asset_dir.glob("*.png")):
                url = f"/assets/exams/{eid}/{png.name}"
                if url not in refs:
                    img_errors.append(f"ORPHAN_PNG_IN_NEW_EXAM_DIR: {url}")

    checks.append(make_check(
        "T2.1_ALTERNATIVE_ORDER",
        2,
        "FAIL" if alt_errors else ("WARN" if alt_warnings else "PASS"),
        f"{len(alt_errors)} error(s), {len(alt_warnings)} warning(s) across {len(ts_by_id)} questions",
        (alt_errors + alt_warnings)[:25],
    ))
    checks.append(make_check(
        "T2.2_GABARITO_OFICIAL",
        2,
        "FAIL" if gab_errors else "PASS",
        f"{len(gab_errors)} invalid gabaritoOficial error(s)",
        gab_errors[:25],
    ))
    checks.append(make_check(
        "T2.3_ANNULLED_INVARIANTS",
        2,
        "FAIL" if ann_errors else "PASS",
        f"{len(ann_errors)} annulled invariant violation(s)",
        ann_errors[:25],
    ))
    checks.append(make_check(
        "T2.4_PLACEHOLDERS_AND_PRIORS",
        2,
        "FAIL" if prior_errors else "PASS",
        f"{len(prior_errors)} placeholder/prior violation(s)",
        prior_errors[:25],
    ))
    checks.append(make_check(
        "T2.5_VISUAL_ASSETS",
        2,
        "FAIL" if img_errors else ("WARN" if img_warnings else "PASS"),
        f"{len(img_errors)} visual asset error(s), {len(img_warnings)} orphan warning(s)",
        (img_errors + img_warnings)[:25],
    ))

    return checks


# ---------------------------------------------------------------------------
# TIER 3
# ---------------------------------------------------------------------------
CORE_SHARED_FIELDS = (
    "id",
    "enunciado",
    "gabaritoOficial",
    "anulada",
    "grandeAreaId",
    "grandeArea",
    "tema",
    "subtema",
    "temaSlug",
    "subtemaSlug",
    "taxaAcertoBase",
    "taxaAcertoGlobal",
    "analiseBanca",
    "mapaDistratores",
)

NEW_EDITION_EXTRA_PARITY_FIELDS = (
    "comentarioGeral",
    "perolaClinica",
    "referencias",
    "clinicalImage",
    "tags",
    "taxonomyVersion",
)


def run_tier3(
    root: Path,
    manifest: dict,
    suite_dir: Path,
    skip_ts_runtime: bool,
    strict_quality_gate: bool,
    jsonl_by_id: Dict[str, dict],
    ts_by_file: Dict[str, List[dict]],
    ts_by_id: Dict[str, dict],
    cls_map: dict,
    diff_map: dict,
    examiner_obj: dict,
    has_catalog_markers: bool,
    catalog_entries: List[dict],
) -> List[dict]:
    checks: List[dict] = []
    baseline_exam_ids = {e["id"] for e in manifest.get("baseline_exams", [])}

    # T3.1: Closed taxonomy v1
    tax_path = root / "src" / "data" / "taxonomy" / "medr1_taxonomy_v1.json"
    tax_errors: List[str] = []
    tax_by_slug: Dict[str, dict] = {}
    if not tax_path.exists():
        tax_errors.append(f"MISSING_TAXONOMY: {tax_path}")
    else:
        tax_by_slug, ga_cnt, tema_cnt = load_taxonomy(tax_path)
        exp_tax = manifest.get("taxonomy") or {}
        if (
            ga_cnt != exp_tax.get("grandeAreas", 5)
            or tema_cnt != exp_tax.get("temas", 44)
            or len(tax_by_slug) != exp_tax.get("subtemas", 262)
        ):
            tax_errors.append(
                f"TAXONOMY_STRUCTURE_MISMATCH: areas={ga_cnt} temas={tema_cnt} subtemas={len(tax_by_slug)}"
            )

        for qid, tq in sorted(ts_by_id.items()):
            eid = exam_id_from_question(tq)
            is_new = eid not in baseline_exam_ids
            sslug = tq.get("subtemaSlug")
            canon = tax_by_slug.get(sslug) if isinstance(sslug, str) else None
            if not canon:
                tax_errors.append(f"SUBTEMA_SLUG_INVALIDO: {qid} ({sslug!r})")
            else:
                for f in ("grandeAreaId", "grandeArea", "temaSlug", "tema", "subtema"):
                    if tq.get(f) != canon[f]:
                        tax_errors.append(f"TAXONOMY_FIELD_MISMATCH: {qid}.{f}={tq.get(f)!r} != {canon[f]!r}")
            if tq.get("taxonomyVersion") != "medr1_taxonomy_v1":
                tax_errors.append(f"TAXONOMY_VERSION_INVALIDA: {qid} ({tq.get('taxonomyVersion')!r})")

            tags = tq.get("tags")
            if not isinstance(tags, list):
                tax_errors.append(f"TAGS_NOT_LIST: {qid}")
            else:
                if is_new and not (1 <= len(tags) <= 6):
                    tax_errors.append(f"TAGS_COUNT_OUT_OF_RANGE: {qid} len={len(tags)}")
                for tag in tags:
                    if not isinstance(tag, str) or not (2 <= len(tag) <= 40) or not KEBAB_TAG_RE.match(tag):
                        tax_errors.append(f"TAG_INVALID_KEBAB: {qid} tag={tag!r}")

    checks.append(make_check(
        "T3.1_CLOSED_TAXONOMY_V1",
        3,
        "FAIL" if tax_errors else "PASS",
        f"{len(tax_errors)} taxonomy v1 violation(s)",
        tax_errors[:25],
    ))

    # T3.2: 6-Layer Parity
    parity_errors: List[str] = []
    j_ids = set(jsonl_by_id.keys())
    t_ids = set(ts_by_id.keys())
    c_ids = set(cls_map.keys())
    d_ids = set(diff_map.keys())

    if not (j_ids == t_ids == c_ids == d_ids):
        parity_errors.append(
            f"ID_SET_MISMATCH: jsonl={len(j_ids)} ts={len(t_ids)} cls={len(c_ids)} diff={len(d_ids)} "
            f"diff_jt={sorted(j_ids ^ t_ids)[:5]} diff_tc={sorted(t_ids ^ c_ids)[:5]} diff_td={sorted(t_ids ^ d_ids)[:5]}"
        )

    for qid in sorted(j_ids & t_ids):
        jq = jsonl_by_id[qid]
        tq = ts_by_id[qid]
        eid = exam_id_from_question(tq)
        is_new = eid not in baseline_exam_ids

        for field in CORE_SHARED_FIELDS:
            if jq.get(field) != tq.get(field):
                parity_errors.append(f"JSONL_TS_DRIFT: {qid}.{field}")

        j_alts = [(a.get("letter"), a.get("text")) for a in (jq.get("alternativas") or []) if isinstance(a, dict)]
        t_alts = [(a.get("letter"), a.get("text")) for a in (tq.get("alternativas") or []) if isinstance(a, dict)]
        if j_alts != t_alts:
            parity_errors.append(f"JSONL_TS_ALTERNATIVAS_DRIFT: {qid}")

        if is_new:
            j_alts_full = [(a.get("letter"), a.get("text"), a.get("explanation")) for a in (jq.get("alternativas") or []) if isinstance(a, dict)]
            t_alts_full = [(a.get("letter"), a.get("text"), a.get("explanation")) for a in (tq.get("alternativas") or []) if isinstance(a, dict)]
            if j_alts_full != t_alts_full:
                parity_errors.append(f"JSONL_TS_ALT_EXPLANATION_DRIFT: {qid}")
            for field in NEW_EDITION_EXTRA_PARITY_FIELDS:
                if jq.get(field) != tq.get(field):
                    parity_errors.append(f"JSONL_TS_NEW_FIELD_DRIFT: {qid}.{field}")

        # TS <-> classification_v1
        if qid in cls_map:
            ce = cls_map[qid]
            for cf in ("grandeAreaId", "tema", "temaSlug", "subtema", "subtemaSlug", "tags"):
                if ce.get(cf) != tq.get(cf):
                    parity_errors.append(f"TS_CLASSIFICATION_V1_DRIFT: {qid}.{cf}")
            if bool(ce.get("needsTaxonomyReview")) != bool(tq.get("needsTaxonomyReview")):
                parity_errors.append(f"TS_CLASSIFICATION_V1_DRIFT: {qid}.needsTaxonomyReview")

        # TS <-> difficulty_v1
        if qid in diff_map:
            de = diff_map[qid]
            if de.get("version") != "difficulty_v1":
                parity_errors.append(f"DIFFICULTY_V1_VERSION_INVALID: {qid} {de.get('version')!r}")
            d_tb_val = de.get("taxaAcertoBase")
            t_tb_val = tq.get("taxaAcertoBase")
            d_tg_val = de.get("taxaAcertoGlobal")
            t_tg_val = tq.get("taxaAcertoGlobal")
            d_tb_num = _coerce_num(d_tb_val)
            t_tb_num = _coerce_num(t_tb_val)
            d_tg_num = _coerce_num(d_tg_val)
            t_tg_num = _coerce_num(t_tg_val)
            if d_tb_num is None or t_tb_num is None or d_tb_num != t_tb_num:
                parity_errors.append(f"TS_DIFFICULTY_V1_BASE_DRIFT: {qid} (diff={d_tb_val!r}, ts={t_tb_val!r})")
            if d_tg_num is None or t_tg_num is None or d_tg_num != t_tg_num:
                parity_errors.append(f"TS_DIFFICULTY_V1_GLOBAL_DRIFT: {qid} (diff={d_tg_val!r}, ts={t_tg_val!r})")
            expected_diff = compute_difficulty(0.0 if t_tg_num is None else t_tg_num, bool(tq.get("anulada")))
            if de.get("difficulty") != expected_diff:
                parity_errors.append(
                    f"TS_DIFFICULTY_V1_LABEL_DRIFT: {qid} expected={expected_diff!r} actual={de.get('difficulty')!r}"
                )

    # TS <-> examiner_v1.json
    if examiner_obj.get("version") != "examiner_v1":
        parity_errors.append(f"EXAMINER_V1_VERSION_INVALID: {examiner_obj.get('version')!r}")
    examiner_items = examiner_obj.get("items") or {}
    if examiner_obj.get("totalProcessed") != len(examiner_items):
        parity_errors.append(
            f"EXAMINER_V1_TOTAL_PROCESSED_MISMATCH: totalProcessed={examiner_obj.get('totalProcessed')} len(items)={len(examiner_items)}"
        )

    active_official_ids = {qid for qid, tq in ts_by_id.items() if not tq.get("anulada")}
    annulled_official_ids = {qid for qid, tq in ts_by_id.items() if tq.get("anulada")}

    curated_path = root / "src" / "data" / "questions.ts"
    active_curated_ids: Set[str] = set()
    if curated_path.exists():
        active_curated_ids = {cq["id"] for cq in parse_curated_questions_ts(curated_path) if not cq["anulada"]}

    ex_keys = set(examiner_items.keys())
    if (ex_keys & t_ids) != active_official_ids:
        parity_errors.append(
            f"EXAMINER_V1_OFFICIAL_SET_MISMATCH: diff={sorted((ex_keys & t_ids) ^ active_official_ids)[:10]}"
        )
    if (ex_keys - t_ids) != active_curated_ids:
        parity_errors.append(
            f"EXAMINER_V1_NON_OFFICIAL_SET_MISMATCH: diff={sorted((ex_keys - t_ids) ^ active_curated_ids)[:10]}"
        )
    if not annulled_official_ids.isdisjoint(ex_keys):
        parity_errors.append(
            f"EXAMINER_V1_CONTAINS_ANNULLED: {sorted(annulled_official_ids & ex_keys)[:10]}"
        )

    for qid in sorted(active_official_ids & ex_keys):
        ex = examiner_items[qid]
        tq = ts_by_id[qid]
        if ex.get("id") != qid:
            parity_errors.append(f"EXAMINER_V1_ID_MISMATCH: {qid}")
        if ex.get("analiseBanca") != tq.get("analiseBanca"):
            parity_errors.append(f"EXAMINER_V1_ANALISE_BANCA_DRIFT: {qid}")
        if ex.get("mapaDistratores") != tq.get("mapaDistratores"):
            parity_errors.append(f"EXAMINER_V1_MAPA_DISTRATORES_DRIFT: {qid}")

    # TS <-> examCatalog.ts
    if not has_catalog_markers:
        parity_errors.append("EXAM_CATALOG_MISSING_AUTO_MARKERS")

    catalog_total = 0
    seen_catalog_ids: Set[str] = set()
    for ce in catalog_entries:
        eid = ce.get("id")
        if not eid:
            parity_errors.append("EXAM_CATALOG_ENTRY_MISSING_ID")
            continue
        if eid in seen_catalog_ids:
            parity_errors.append(f"EXAM_CATALOG_DUPLICATE_ID: {eid}")
        seen_catalog_ids.add(eid)

        mod = ce.get("loaderModule")
        sym = ce.get("loaderSymbol")
        ts_fname = f"{mod}.ts" if mod else None
        if not ts_fname or ts_fname not in ts_by_file:
            parity_errors.append(f"EXAM_CATALOG_LOADER_FILE_MISSING: {eid} -> {ts_fname}")
            continue
        actual_sym = extract_ts_export_symbol(root / "src" / "data" / ts_fname)
        if actual_sym != sym:
            parity_errors.append(f"EXAM_CATALOG_LOADER_SYMBOL_MISMATCH: {eid} catalog={sym} file={actual_sym}")

        qs = ts_by_file[ts_fname]
        q_cnt = ce.get("questionCount")
        a_cnt = ce.get("activeCount")
        catalog_total += int(q_cnt or 0)
        if len(qs) != q_cnt:
            parity_errors.append(f"EXAM_CATALOG_QUESTION_COUNT_DRIFT: {eid} catalog={q_cnt} ts={len(qs)}")
        actual_active = sum(1 for q in qs if not q.get("anulada") and not q.get("desatualizada"))
        if actual_active != a_cnt:
            parity_errors.append(f"EXAM_CATALOG_ACTIVE_COUNT_DRIFT: {eid} catalog={a_cnt} ts={actual_active}")

        prefix = str(ce.get("idPrefix") or "")
        bad_prefix = [q["id"] for q in qs if not str(q.get("id", "")).startswith(prefix)]
        if bad_prefix:
            parity_errors.append(f"EXAM_CATALOG_PREFIX_MISMATCH: {eid} prefix={prefix} bad={bad_prefix[:3]}")

        real_areas = Counter(q.get("grandeAreaId") for q in qs)
        cat_areas = ce.get("areaCounts") or {}
        for area in AREA_IDS:
            if int(cat_areas.get(area, -1)) != real_areas.get(area, 0):
                parity_errors.append(
                    f"EXAM_CATALOG_AREA_COUNT_DRIFT: {eid}.{area} catalog={cat_areas.get(area)} ts={real_areas.get(area, 0)}"
                )

    if catalog_total != len(ts_by_id):
        parity_errors.append(
            f"EXAM_CATALOG_SUM_MISMATCH: sum(questionCount)={catalog_total} ts_total={len(ts_by_id)}"
        )

    checks.append(make_check(
        "T3.2_SIX_LAYER_PARITY",
        3,
        "FAIL" if parity_errors else "PASS",
        f"{len(parity_errors)} 6-layer parity error(s)",
        parity_errors[:30],
    ))

    # T3.3: TS Runtime Probe
    if skip_ts_runtime:
        checks.append(make_check(
            "T3.3_TS_RUNTIME_PROBE",
            3,
            "SKIPPED",
            "Skipped verify_ts_runtime.ts (--skip-ts-runtime)",
        ))
    else:
        ok, msg, _ = _run_ts_runtime_probe(root, suite_dir)
        checks.append(make_check(
            "T3.3_TS_RUNTIME_PROBE",
            3,
            "PASS" if ok else "FAIL",
            msg,
        ))

    # T3.4: 5 Mandatory Repo Quality Gate Commands
    if not strict_quality_gate:
        checks.append(make_check(
            "T3.4_QUALITY_GATE_COMMANDS",
            3,
            "SKIPPED",
            "Quality Gate commands not run (pass --strict-quality-gate to execute)",
        ))
    else:
        qg_commands = [
            ("audit_integrity", [sys.executable, ".agents/skills/auditor-integridade-medr1/scripts/audit_integrity.py"]),
            ("merge_and_audit", [sys.executable, ".agents/skills/medr1-batch-pipeline/scripts/merge_and_audit.py", "--audit-jsonl", "data/provas", "--dry-run"]),
            ("classify_bank_audit", ["npx", "tsx", "scripts/classify_bank.ts", "audit"]),
            ("tsc_noEmit", ["npx", "tsc", "--noEmit"]),
            ("npm_test", ["npm", "test"]),
        ]
        qg_failures: List[str] = []
        for label, cmd in qg_commands:
            proc = subprocess.run(cmd, cwd=str(root), capture_output=True, text=True, timeout=300)
            if proc.returncode != 0:
                out = (proc.stderr.strip() or proc.stdout.strip())[-400:]
                qg_failures.append(f"{label} exited {proc.returncode}: {out}")
        checks.append(make_check(
            "T3.4_QUALITY_GATE_COMMANDS",
            3,
            "FAIL" if qg_failures else "PASS",
            f"Executed 5 Quality Gate commands ({len(qg_failures)} failed)",
            qg_failures,
        ))

    return checks


# ---------------------------------------------------------------------------
# TIER 4
# ---------------------------------------------------------------------------
def _strip_stem_quotes(
    text: str,
    stem_6grams: Set[Tuple[str, ...]],
    stem_c5grams: Optional[Set[Tuple[str, ...]]] = None,
) -> str:
    words = normalize_words(text)
    if not words:
        return ""
    keep = [True] * len(words)
    if len(words) >= 6 and stem_6grams:
        for i in range(len(words) - 5):
            if tuple(words[i : i + 6]) in stem_6grams:
                for j in range(i, i + 6):
                    keep[j] = False
    if stem_c5grams:
        cw_indices = [i for i, w in enumerate(words) if w not in PT_STOPWORDS and len(w) > 1]
        if len(cw_indices) >= 5:
            cw_list = [words[i] for i in cw_indices]
            for k in range(len(cw_list) - 4):
                if tuple(cw_list[k : k + 5]) in stem_c5grams:
                    for j in range(cw_indices[k], cw_indices[k + 4] + 1):
                        keep[j] = False
    return " ".join(w for w, k in zip(words, keep) if k)


def _content_words(words: Sequence[str]) -> List[str]:
    return [w for w in words if w not in PT_STOPWORDS and len(w) > 1]


def _substantive_content_words(words: Sequence[str]) -> List[str]:
    return [w for w in words if w not in PT_STOPWORDS and len(w) >= 4]


_VERDICT_PREFIX_RE = re.compile(
    r"^(?:alternativa\s+[a-e]\s+)?(?:corret[ao]|incorret[ao]|errad[ao]|fals[ao]|gabarito)\b\s*"
)


def _strip_verdict_prefix(norm_text: str) -> str:
    return _VERDICT_PREFIX_RE.sub("", norm_text, count=1).strip()


def _extract_pdf_commentary_index(
    pdf_path: Path,
    stem_grams_by_q: Optional[Dict[int, Tuple[Set[Tuple[str, ...]], Set[Tuple[str, ...]]]]] = None,
) -> Tuple[
    Set[Tuple[str, ...]],
    Set[Tuple[str, ...]],
    Set[Tuple[str, ...]],
    Set[Tuple[str, ...]],
    Dict[int, List[str]],
    Dict[int, List[str]],
    Dict[int, List[str]],
    List[str],
]:
    import fitz  # PyMuPDF

    doc = fitz.open(str(pdf_path))
    full_lines: List[str] = []
    for page in doc:
        full_lines.extend(page.get_text("text").splitlines())
    doc.close()

    # Segment by explicit question headers only (never bare standalone integers like lab values or reference numbers)
    per_q_lines: Dict[int, List[str]] = {}
    cur_q: Optional[int] = None
    in_references = False
    explicit_hdr_re = re.compile(
        r"^\s*(?:(?:QUEST[ÃA]O|Q\.?)\s*0*(\d{1,3})\b(?:\s*[:\.\-\)])?|0*(\d{1,3})\s*-\s+(?=[A-Za-zÀ-ÿ]))",
        re.IGNORECASE,
    )
    paren_dot_hdr_re = re.compile(
        r"^\s*0*(\d{1,3})\s*[\)\.]\s+(?=[A-Za-zÀ-ÿ])",
        re.IGNORECASE,
    )
    ref_hdr_re = re.compile(r"^\s*refer[êe]ncias\s*:?\s*$", re.IGNORECASE)
    option_line_re = re.compile(r"^\s*(?:\([A-E]\)|[A-E]\s*[-\)])(?:\s+|$)")
    comment_start_re = re.compile(r"^\s*coment[áa]rios?\s*(?::\s*(.*))?$", re.IGNORECASE)
    alt_cmt_re = re.compile(r"^\s*alternativa\s+[a-e]\b", re.IGNORECASE)

    for line in full_lines:
        line_s = line.strip()
        m = explicit_hdr_re.match(line_s)
        if not m and not in_references:
            m = paren_dot_hdr_re.match(line_s)
        if m:
            num = int(m.group(1) or m.group(2))
            if 1 <= num <= 120:
                if (
                    num in per_q_lines
                    and len(per_q_lines[num]) > 15
                    and (num + 1) not in per_q_lines
                    and num + 1 <= 120
                ):
                    num += 1
                cur_q = num
                in_references = False
                per_q_lines.setdefault(cur_q, [])
                rem = line_s[m.end() :].strip()
                if rem:
                    per_q_lines[cur_q].append(rem)
                continue
        if cur_q is not None:
            if ref_hdr_re.match(line_s):
                in_references = True
                continue
            if not in_references:
                per_q_lines[cur_q].append(line)

    def _filter_commentary_lines(lines: List[str]) -> List[str]:
        # Anchor stem/option removal on the initial option cluster (e.g. A..D / A..E),
        # because in USP-SP 2025 Prova Comentada commentary begins right after the last option
        # while "Comentários" is a running page header and "Comentário: ..." appears in late captions.
        opt_cluster: List[int] = []
        for idx, raw_l in enumerate(lines):
            ls = raw_l.strip()
            if opt_cluster and (comment_start_re.match(ls) or alt_cmt_re.match(ls)):
                break
            if option_line_re.match(ls):
                if not opt_cluster:
                    opt_cluster.append(idx)
                elif idx - opt_cluster[-1] <= 15 and len(opt_cluster) < 5:
                    opt_cluster.append(idx)
                else:
                    break

        if opt_cluster:
            filtered = list(lines[opt_cluster[-1] + 1 :])
        else:
            # Fallback for fixtures without option lines: slice only up to the FIRST marker.
            first_marker_idx = -1
            first_marker_rem = ""
            for idx, raw_l in enumerate(lines):
                cm = comment_start_re.match(raw_l.strip())
                if cm:
                    first_marker_idx = idx
                    first_marker_rem = (cm.group(1) or "").strip()
                    break
            if first_marker_idx >= 0:
                filtered = ([first_marker_rem] if first_marker_rem else []) + lines[first_marker_idx + 1 :]
            else:
                filtered = list(lines)

        out: List[str] = []
        for raw_l in filtered:
            ls = raw_l.strip()
            # Drop raw option-list lines while preserving "Alternativa A: ..." commentary lines
            if option_line_re.match(ls):
                continue
            # Strip standalone "Comentários" / "Comentário" running page headers,
            # while retaining "Comentário: <body text>" captions/paragraphs.
            cm = comment_start_re.match(ls)
            if cm and not (cm.group(1) or "").strip():
                continue
            out.append(raw_l)
        return out

    def _split_chunks(text_joined: str, s6: Set[Tuple[str, ...]], sc5: Set[Tuple[str, ...]]) -> List[str]:
        raw_chunks: List[str] = []
        raw_chunks.extend(re.split(r"\n\s*\n+", text_joined))
        raw_chunks.extend(re.split(r"(?:\n+|[.!?;]\s+|:\s+)", text_joined))
        seen: Set[str] = set()
        out: List[str] = []
        for chunk in raw_chunks:
            cleaned = _strip_stem_quotes(chunk, s6, sc5) if (s6 or sc5) else " ".join(normalize_words(chunk))
            if not cleaned:
                continue
            if len(cleaned) >= 20 and cleaned not in seen:
                seen.add(cleaned)
                out.append(cleaned)
        return out

    all_s6: Set[Tuple[str, ...]] = set()
    all_sc5: Set[Tuple[str, ...]] = set()
    if stem_grams_by_q:
        for s6, sc5 in stem_grams_by_q.values():
            all_s6.update(s6)
            all_sc5.update(sc5)

    per_q_blocks: Dict[int, List[str]] = {}
    per_q_words: Dict[int, List[str]] = {}
    per_q_content_words: Dict[int, List[str]] = {}
    grams_12: Set[Tuple[str, ...]] = set()
    grams_8: Set[Tuple[str, ...]] = set()
    substantive_c6grams: Set[Tuple[str, ...]] = set()
    content_7grams: Set[Tuple[str, ...]] = set()
    global_blocks: List[str] = []
    seen_global: Set[str] = set()

    if per_q_lines:
        for qnum, lines in per_q_lines.items():
            c_lines = _filter_commentary_lines(lines)
            joined = "\n".join(c_lines)
            s6, sc5 = (stem_grams_by_q or {}).get(qnum, (all_s6, all_sc5))
            blocks = _split_chunks(joined, s6, sc5)
            cleaned_joined = _strip_stem_quotes(joined, s6, sc5) if (s6 or sc5) else " ".join(normalize_words(joined))
            if not blocks and cleaned_joined:
                blocks = [cleaned_joined]
            per_q_blocks[qnum] = blocks
            for b in blocks:
                if b not in seen_global:
                    seen_global.add(b)
                    global_blocks.append(b)
            qwords = cleaned_joined.split()
            per_q_words[qnum] = qwords
            qcwords = _content_words(qwords)
            per_q_content_words[qnum] = qcwords
            qsub = _substantive_content_words(qwords)
            for i in range(max(0, len(qwords) - 11)):
                grams_12.add(tuple(qwords[i : i + 12]))
            for i in range(max(0, len(qwords) - 7)):
                grams_8.add(tuple(qwords[i : i + 8]))
            for i in range(max(0, len(qsub) - 5)):
                substantive_c6grams.add(tuple(qsub[i : i + 6]))
            for i in range(max(0, len(qcwords) - 6)):
                content_7grams.add(tuple(qcwords[i : i + 7]))
    else:
        c_lines = _filter_commentary_lines(full_lines)
        joined = "\n".join(c_lines)
        global_blocks = _split_chunks(joined, all_s6, all_sc5)
        cleaned_all = _strip_stem_quotes(joined, all_s6, all_sc5) if (all_s6 or all_sc5) else " ".join(normalize_words(joined))
        all_words = cleaned_all.split()
        all_content = _content_words(all_words)
        all_sub = _substantive_content_words(all_words)
        grams_12 = {tuple(all_words[i : i + 12]) for i in range(max(0, len(all_words) - 11))}
        grams_8 = {tuple(all_words[i : i + 8]) for i in range(max(0, len(all_words) - 7))}
        substantive_c6grams = {tuple(all_sub[i : i + 6]) for i in range(max(0, len(all_sub) - 5))}
        content_7grams = {tuple(all_content[i : i + 7]) for i in range(max(0, len(all_content) - 6))}

    return (
        grams_12,
        grams_8,
        substantive_c6grams,
        content_7grams,
        per_q_blocks,
        per_q_words,
        per_q_content_words,
        global_blocks,
    )


def _classify_strata(q: dict) -> List[str]:
    strata: List[str] = []
    norm_en = re.sub(r"\s+", " ", strip_accents(str(q.get("enunciado") or ""))).strip()
    if _has_pediatric_signal(norm_en):
        strata.append("ped_boundary")
    if SURG_BOUNDARY_RE.search(norm_en):
        strata.append("surg_boundary")
    if OBS_BOUNDARY_RE.search(norm_en):
        strata.append("go_boundary")
    if q.get("anulada"):
        strata.append("annulled")
    if q.get("clinicalImage"):
        strata.append("imaged")
    eid = exam_id_from_question(q)
    if eid == "usp-sp-2025":
        strata.append("usp_sp_2025")
    return strata


def _write_stratified_outputs(out_arg: Path, manifest_data: dict) -> Tuple[Path, Path]:
    if out_arg.suffix.lower() in (".json", ".md"):
        json_path = out_arg.with_suffix(".json")
        md_path = out_arg.with_suffix(".md")
    else:
        out_arg.mkdir(parents=True, exist_ok=True)
        json_path = out_arg / "stratified_review_manifest.json"
        md_path = out_arg / "stratified_review_manifest.md"

    json_path.parent.mkdir(parents=True, exist_ok=True)
    json_path.write_text(json.dumps(manifest_data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    lines = [
        "# MedR1 Tier 4 — Stratified Clinical Quality Review Manifest",
        "",
        f"- **Seed:** `{manifest_data['seed']}`",
        f"- **Editions Sampled:** `{manifest_data['editionCount']}`",
        f"- **Total Questions Sampled:** `{manifest_data['totalSampled']}`",
        f"- **Boundary Alerts (Clínica Médica w/ boundary signals):** `{len(manifest_data['boundaryAlerts'])}`",
        "",
    ]
    if manifest_data["boundaryAlerts"]:
        lines.append("## Boundary Alerts")
        for alert in manifest_data["boundaryAlerts"]:
            lines.append(f"- `{alert}`")
        lines.append("")

    for eid, items in manifest_data["byEdition"].items():
        lines.append(f"## {eid} ({len(items)} sampled)")
        lines.append("")
        for item in items:
            lines.append(
                f"### `{item['id']}` — {item['grandeAreaId']} > {item['tema']} > {item['subtema']} "
                f"(prior `{item['taxaAcertoBase']}`, gabarito `{item['gabaritoOficial']}`, "
                f"strata: `{', '.join(item['strata']) or 'balanced'}`)"
            )
            lines.append(f"- **Enunciado:** {item['enunciadoSnippet']}")
            if item.get("clinicalImageUrl"):
                lines.append(f"- **Imagem:** `{item['clinicalImageUrl']}`")
            if item.get("analiseBanca"):
                lines.append(f"- **Conceito Central:** {item['analiseBanca'].get('conceitoCentral', '')}")
            lines.append(f"- **Prefixos das Alternativas:** `{item['explanationPrefixes']}`")
            lines.append("")

    md_path.write_text("\n".join(lines), encoding="utf-8")
    return json_path, md_path


def run_tier4(
    root: Path,
    manifest: dict,
    baseline_only: bool,
    seed: int,
    prova_comentada_pdf: Optional[Path],
    allow_missing_pdf: bool,
    stratified_out: Optional[Path],
    ts_by_id: Dict[str, dict],
) -> Tuple[List[dict], Optional[dict]]:
    checks: List[dict] = []
    if baseline_only:
        checks.append(make_check(
            "T4.1_COMPLETENESS_AND_ANTI_CONTRADICTION",
            4,
            "SKIPPED_BASELINE_ONLY",
            "Skipped Tier 4 new-edition clinical audit in --baseline-only mode",
        ))
        checks.append(make_check(
            "T4.2_STRATIFIED_CLINICAL_SAMPLER",
            4,
            "SKIPPED_BASELINE_ONLY",
            "Skipped Tier 4 stratified sampler in --baseline-only mode",
        ))
        checks.append(make_check(
            "T4.3_USPSP_2025_ORIGINALITY",
            4,
            "SKIPPED_BASELINE_ONLY",
            "Skipped Tier 4 USP-SP 2025 originality check in --baseline-only mode",
        ))
        return checks, None

    baseline_exam_ids = {e["id"] for e in manifest.get("baseline_exams", [])}
    new_by_exam: Dict[str, List[dict]] = {}
    for qid in sorted(ts_by_id.keys()):
        tq = ts_by_id[qid]
        eid = exam_id_from_question(tq)
        if eid and eid not in baseline_exam_ids:
            new_by_exam.setdefault(eid, []).append(tq)

    if not new_by_exam:
        checks.append(make_check(
            "T4.1_COMPLETENESS_AND_ANTI_CONTRADICTION",
            4,
            "FAIL",
            "No new-edition questions found for Tier 4 audit",
        ))
        return checks, None

    # T4.1: Completeness & anti-contradiction
    t4_errors: List[str] = []
    for eid, questions in sorted(new_by_exam.items()):
        for q in questions:
            qid = q["id"]
            anulada = bool(q.get("anulada"))
            gab = str(q.get("gabaritoOficial") or "").strip().upper()
            alts = q.get("alternativas") or []

            for a in alts:
                letter = str(a.get("letter") or "").strip().upper()
                exp = str(a.get("explanation") or "").strip()
                if len(exp) < 15:
                    t4_errors.append(f"EXPLANATION_CURTA_OU_AUSENTE: {qid}.{letter} len={len(exp)}")
                elif not anulada:
                    if letter == gab and INCORRETA_START_RE.match(exp):
                        t4_errors.append(f"CONTRADICAO_COMENTARIO_GABARITO: {qid}.{letter}")
                    elif letter != gab and CORRETA_START_RE.match(exp):
                        t4_errors.append(f"CONTRADICAO_ALTERNATIVA_MARCADA_CORRETA: {qid}.{letter}")

            cg_txt = str(q.get("comentarioGeral") or "").strip()
            pc_txt = str(q.get("perolaClinica") or "").strip()
            refs = q.get("referencias")
            if len(cg_txt) < 30:
                t4_errors.append(f"COMENTARIO_GERAL_CURTO: {qid} len={len(cg_txt)}")
            if len(pc_txt) < 15:
                t4_errors.append(f"PEROLA_CLINICA_CURTA: {qid} len={len(pc_txt)}")
            if not isinstance(refs, list) or not refs or any(not str(r).strip() for r in refs):
                t4_errors.append(f"REFERENCIAS_VAZIAS: {qid}")

            if not anulada:
                ab = q.get("analiseBanca")
                if not isinstance(ab, dict):
                    t4_errors.append(f"ANALISE_BANCA_AUSENTE: {qid}")
                else:
                    for key in ("conceitoCentral", "raciocinioChave", "armadilhaBanca"):
                        if not str(ab.get(key) or "").strip():
                            t4_errors.append(f"ANALISE_BANCA_CAMPO_VAZIO: {qid}.{key}")

                md = q.get("mapaDistratores")
                wrong_letters = {str(a.get("letter") or "").strip().upper() for a in alts if str(a.get("letter") or "").strip().upper() != gab}
                if not isinstance(md, dict):
                    t4_errors.append(f"MAPA_DISTRATORES_AUSENTE: {qid}")
                else:
                    if gab in md:
                        t4_errors.append(f"MAPA_DISTRATORES_CONTEM_GABARITO: {qid}.{gab}")
                    if set(md.keys()) != wrong_letters:
                        t4_errors.append(
                            f"MAPA_DISTRATORES_COBERTURA_INCOMPLETA: {qid} expected={sorted(wrong_letters)} actual={sorted(md.keys())}"
                        )
                    for k, v in md.items():
                        if len(str(v or "").strip()) < 15:
                            t4_errors.append(f"MAPA_DISTRATORES_TEXTO_CURTO: {qid}.{k}")

    checks.append(make_check(
        "T4.1_COMPLETENESS_AND_ANTI_CONTRADICTION",
        4,
        "FAIL" if t4_errors else "PASS",
        f"{len(t4_errors)} completeness/anti-contradiction issue(s) across {sum(len(v) for v in new_by_exam.values())} new questions",
        t4_errors[:30],
    ))

    # T4.2: Stratified sampler
    rng = random.Random(seed)
    sampled_by_edition: Dict[str, List[dict]] = {}
    boundary_alerts: List[str] = []
    sampler_errors: List[str] = []

    for eid, questions in sorted(new_by_exam.items()):
        for q in questions:
            if q.get("grandeAreaId") == "clinica_medica":
                norm_en = re.sub(r"\s+", " ", strip_accents(str(q.get("enunciado") or ""))).strip()
                hits = []
                if _has_pediatric_signal(norm_en):
                    hits.append("PED")
                if SURG_BOUNDARY_RE.search(norm_en):
                    hits.append("CG")
                if OBS_BOUNDARY_RE.search(norm_en):
                    hits.append("GO")
                if hits:
                    boundary_alerts.append(f"{q['id']} [{','.join(hits)}] ({q.get('subtemaSlug')})")

        target_n = 10 if eid == "usp-sp-2025" else 5
        selected: List[dict] = []
        selected_ids: Set[str] = set()

        def _pick_one(pred) -> None:
            cands = [q for q in questions if q["id"] not in selected_ids and pred(q)]
            if cands:
                chosen = rng.choice(cands)
                selected.append(chosen)
                selected_ids.add(chosen["id"])

        _pick_one(lambda q: "ped_boundary" in _classify_strata(q))
        _pick_one(lambda q: "surg_boundary" in _classify_strata(q))
        _pick_one(lambda q: "go_boundary" in _classify_strata(q))
        _pick_one(lambda q: bool(q.get("anulada")))
        _pick_one(lambda q: bool(q.get("clinicalImage")))

        # Balance remaining across difficulty buckets
        for diff_label in ("Fácil", "Médio", "Difícil"):
            if len(selected) >= target_n:
                break
            _pick_one(
                lambda q, dl=diff_label: compute_difficulty(
                    _coerce_num(q.get("taxaAcertoGlobal")) or 0.0, bool(q.get("anulada"))
                ) == dl
            )

        remaining = [q for q in questions if q["id"] not in selected_ids]
        rng.shuffle(remaining)
        while len(selected) < min(target_n, len(questions)) and remaining:
            q = remaining.pop()
            selected.append(q)
            selected_ids.add(q["id"])

        if len(questions) >= 5 and len(selected) < 5:
            sampler_errors.append(f"SAMPLER_UNDER_FIVE: {eid} sampled={len(selected)}")

        sampled_by_edition[eid] = [
            {
                "id": q["id"],
                "grandeAreaId": q.get("grandeAreaId"),
                "tema": q.get("tema"),
                "subtema": q.get("subtema"),
                "subtemaSlug": q.get("subtemaSlug"),
                "taxaAcertoBase": q.get("taxaAcertoBase"),
                "gabaritoOficial": q.get("gabaritoOficial"),
                "anulada": bool(q.get("anulada")),
                "clinicalImageUrl": (q.get("clinicalImage") or {}).get("url") if isinstance(q.get("clinicalImage"), dict) else None,
                "strata": _classify_strata(q),
                "enunciadoSnippet": str(q.get("enunciado") or "")[:180],
                "analiseBanca": q.get("analiseBanca"),
                "explanationPrefixes": {
                    a.get("letter"): str(a.get("explanation") or "")[:40]
                    for a in (q.get("alternativas") or [])
                },
            }
            for q in selected
        ]

    stratified_manifest = {
        "seed": seed,
        "editionCount": len(sampled_by_edition),
        "totalSampled": sum(len(v) for v in sampled_by_edition.values()),
        "boundaryAlerts": boundary_alerts,
        "byEdition": sampled_by_edition,
    }

    written_note = ""
    if stratified_out is not None:
        jp, mp = _write_stratified_outputs(stratified_out, stratified_manifest)
        written_note = f" (wrote {jp} & {mp})"

    checks.append(make_check(
        "T4.2_STRATIFIED_CLINICAL_SAMPLER",
        4,
        "FAIL" if sampler_errors else ("WARN" if boundary_alerts else "PASS"),
        f"Sampled {stratified_manifest['totalSampled']} questions across {len(sampled_by_edition)} new editions; "
        f"{len(boundary_alerts)} Clínica Médica boundary alert(s){written_note}",
        sampler_errors + boundary_alerts[:20],
    ))

    # T4.3: USP-SP 2025 originality vs [3-Prova Comentada] PDF
    pdf_path = prova_comentada_pdf
    if pdf_path is None:
        pdfs_dir = root / "tmp" / "medr1-batch-10" / "pdfs"
        if pdfs_dir.is_dir():
            cands = sorted(
                p for p in pdfs_dir.glob("*.pdf")
                if any(tok in p.name.lower() for tok in ("prova comentada", "3-prova", "comentada"))
            )
            if cands:
                cands_2025 = [p for p in cands if "2025" in p.name]
                pdf_path = cands_2025[0] if cands_2025 else cands[0]

    uspsp_2025_qs = new_by_exam.get("usp-sp-2025", [])
    if not uspsp_2025_qs:
        checks.append(make_check(
            "T4.3_USPSP_2025_ORIGINALITY",
            4,
            "SKIPPED",
            "No usp-sp-2025 questions in repository to check originality",
        ))
    elif pdf_path is None or not pdf_path.exists():
        if allow_missing_pdf:
            checks.append(make_check(
                "T4.3_USPSP_2025_ORIGINALITY",
                4,
                "SKIPPED_NO_PDF",
                "USP-SP 2025 [3-Prova Comentada] PDF not present (--allow-missing-pdf)",
            ))
        else:
            checks.append(make_check(
                "T4.3_USPSP_2025_ORIGINALITY",
                4,
                "FAIL",
                f"PROVA_COMENTADA_PDF_AUSENTE: pass --prova-comentada-pdf or --allow-missing-pdf (checked {pdf_path})",
            ))
    else:
        stem_grams_by_q: Dict[int, Tuple[Set[Tuple[str, ...]], Set[Tuple[str, ...]]]] = {}
        for q in uspsp_2025_qs:
            qnum = q.get("numeroOriginal")
            if not isinstance(qnum, int):
                m_num = re.search(r"(\d+)$", q["id"])
                qnum = int(m_num.group(1)) if m_num else 0
            stem_parts = [str(q.get("enunciado") or "")] + [
                str(a.get("text") or "") for a in (q.get("alternativas") or [])
            ]
            s6: Set[Tuple[str, ...]] = set()
            sc5: Set[Tuple[str, ...]] = set()
            for sp in stem_parts:
                sw = normalize_words(sp)
                for i in range(max(0, len(sw) - 5)):
                    s6.add(tuple(sw[i : i + 6]))
                scw = _content_words(sw)
                for i in range(max(0, len(scw) - 4)):
                    sc5.add(tuple(scw[i : i + 5]))
            stem_grams_by_q[qnum] = (s6, sc5)

        (
            grams_12,
            grams_8,
            substantive_c6grams,
            content_7grams,
            per_q_blocks,
            per_q_words,
            per_q_content_words,
            global_blocks,
        ) = _extract_pdf_commentary_index(pdf_path, stem_grams_by_q=stem_grams_by_q)
        global_blocks_set = set(global_blocks)
        orig_failures: List[str] = []
        orig_warnings: List[str] = []

        for q in uspsp_2025_qs:
            qid = q["id"]
            qnum = q.get("numeroOriginal")
            if not isinstance(qnum, int):
                m_num = re.search(r"(\d+)$", qid)
                qnum = int(m_num.group(1)) if m_num else 0

            stem_6grams, stem_c5grams = stem_grams_by_q.get(qnum, (set(), set()))

            fields_to_check: List[Tuple[str, str]] = [
                ("comentarioGeral", str(q.get("comentarioGeral") or "")),
                ("perolaClinica", str(q.get("perolaClinica") or "")),
            ]
            for a in q.get("alternativas") or []:
                fields_to_check.append((f"alt.{a.get('letter')}", str(a.get("explanation") or "")))
            if isinstance(q.get("analiseBanca"), dict):
                for k, v in q["analiseBanca"].items():
                    fields_to_check.append((f"analiseBanca.{k}", str(v or "")))
            if isinstance(q.get("mapaDistratores"), dict):
                for k, v in q["mapaDistratores"].items():
                    fields_to_check.append((f"mapaDistratores.{k}", str(v or "")))

            ref_blocks = per_q_blocks.get(qnum) or []
            ref_blocks_set = set(ref_blocks) | global_blocks_set
            q_ref_words = per_q_words.get(qnum, [])
            q_ref_cwords = per_q_content_words.get(qnum, [])

            for fname, raw_txt in fields_to_check:
                cleaned = _strip_stem_quotes(raw_txt, stem_6grams, stem_c5grams)
                cleaned_body = _strip_verdict_prefix(cleaned)
                words = cleaned.split()
                words_body = cleaned_body.split()
                cwords = _content_words(words_body)
                sub_cwords = _substantive_content_words(words_body)

                if len(words) >= 12:
                    hit12 = any(tuple(words[i : i + 12]) in grams_12 for i in range(len(words) - 11))
                    if hit12:
                        orig_failures.append(f"VERBATIM_COPY_12GRAM: {qid}.{fname}")
                        continue

                hit_sub_c6 = len(sub_cwords) >= 6 and any(
                    tuple(sub_cwords[i : i + 6]) in substantive_c6grams
                    for i in range(len(sub_cwords) - 5)
                )
                hit_c7 = len(cwords) >= 7 and any(
                    tuple(cwords[i : i + 7]) in content_7grams
                    for i in range(len(cwords) - 6)
                )
                if hit_sub_c6 or hit_c7:
                    orig_failures.append(f"VERBATIM_CONTENT_6GRAM: {qid}.{fname}")
                    continue

                if (
                    20 <= len(cleaned_body) <= 45
                    and len(sub_cwords) >= 3
                    and any(cleaned_body in rb for rb in ref_blocks_set)
                ):
                    orig_failures.append(f"VERBATIM_SHORT_COPY: {qid}.{fname}")
                    continue

                if len(words_body) >= 8 and len(sub_cwords) >= 5:
                    hit8 = any(tuple(words_body[i : i + 8]) in grams_8 for i in range(len(words_body) - 7))
                    if hit8:
                        orig_warnings.append(f"OVERLAP_8GRAM: {qid}.{fname}")

                if (
                    len(cleaned_body) >= 35
                    and len(words_body) >= 5
                    and (len(sub_cwords) >= 5 or len(cwords) >= 7)
                ):
                    wset = set(words_body)
                    candidates: List[str] = []
                    if ref_blocks:
                        candidates.extend(ref_blocks)
                    else:
                        min_shared = max(3, int(len(wset) * 0.45))
                        for gb in global_blocks:
                            if len(wset & set(gb.split())) >= min_shared:
                                candidates.append(gb)
                    if q_ref_words:
                        win_sizes = {len(words_body)}
                        if len(words_body) >= 7:
                            win_sizes.add(len(words_body) - 2)
                        for wlen in win_sizes:
                            if len(q_ref_words) >= wlen:
                                for idx in range(len(q_ref_words) - wlen + 1):
                                    win_slice = q_ref_words[idx : idx + wlen]
                                    if len(wset & set(win_slice)) >= max(3, int(len(wset) * 0.45)):
                                        candidates.append(" ".join(win_slice))

                    best_ratio = 0.0
                    if candidates:
                        best_ratio = max(
                            difflib.SequenceMatcher(None, cleaned_body, _strip_verdict_prefix(rb)).ratio()
                            for rb in candidates
                        )

                    max_c_jaccard = 0.0
                    if len(cwords) >= 5 and q_ref_cwords:
                        cset = set(cwords)
                        cwin = min(len(cwords), 14)
                        if len(q_ref_cwords) >= cwin:
                            for idx in range(len(q_ref_cwords) - cwin + 1):
                                cw_slice = set(q_ref_cwords[idx : idx + cwin])
                                inter = len(cset & cw_slice)
                                if inter >= 5:
                                    jacc = inter / len(cset | cw_slice)
                                    if jacc > max_c_jaccard:
                                        max_c_jaccard = jacc

                    if best_ratio >= 0.85 or (best_ratio >= 0.75 and max_c_jaccard >= 0.65):
                        orig_failures.append(f"VERBATIM_SIMILARITY_HIGH: {qid}.{fname} ratio={best_ratio:.2f}")
                    elif max_c_jaccard >= 0.78:
                        orig_failures.append(
                            f"VERBATIM_CONTENT_SIMILARITY_HIGH: {qid}.{fname} jaccard={max_c_jaccard:.2f}"
                        )
                    elif best_ratio >= 0.65 and (max_c_jaccard >= 0.50 or len(cwords) >= 10):
                        orig_warnings.append(f"SIMILARITY_WARN: {qid}.{fname} ratio={best_ratio:.2f}")

        checks.append(make_check(
            "T4.3_USPSP_2025_ORIGINALITY",
            4,
            "FAIL" if orig_failures else ("WARN" if orig_warnings else "PASS"),
            f"Checked {len(uspsp_2025_qs)} usp-sp-2025 questions against {pdf_path.name}: "
            f"{len(orig_failures)} failure(s), {len(orig_warnings)} warning(s)",
            (orig_failures + orig_warnings)[:25],
        ))

    return checks, stratified_manifest


# ---------------------------------------------------------------------------
# CLI Entrypoint
# ---------------------------------------------------------------------------
def run_suite(
    root: Path,
    manifest_path: Path,
    tiers: Sequence[int],
    strict_quality_gate: bool = False,
    skip_ts_runtime: bool = False,
    enare_policy: Optional[str] = None,
    prova_comentada_pdf: Optional[Path] = None,
    allow_missing_pdf: bool = False,
    stratified_out: Optional[Path] = None,
    seed: int = 42,
    baseline_only: bool = False,
) -> dict:
    root = root.resolve()
    suite_dir = Path(__file__).resolve().parent
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    jsonl_by_exam, jsonl_by_id, j_errs = load_jsonl_exams(root)
    ts_by_file, ts_by_id, t_errs = load_ts_exams(root)

    cls_path = root / "data" / "classification" / "classification_v1.json"
    diff_path = root / "data" / "classification" / "difficulty_v1.json"
    examiner_path = root / "data" / "classification" / "examiner_v1.json"
    catalog_path = root / "src" / "data" / "examCatalog.ts"

    cls_map = json.loads(cls_path.read_text(encoding="utf-8")) if cls_path.exists() else {}
    diff_map = json.loads(diff_path.read_text(encoding="utf-8")) if diff_path.exists() else {}
    examiner_obj = json.loads(examiner_path.read_text(encoding="utf-8")) if examiner_path.exists() else {}
    has_markers, catalog_entries = (
        parse_exam_catalog(catalog_path) if catalog_path.exists() else (False, [])
    )

    all_checks: List[dict] = []
    if j_errs or t_errs:
        all_checks.append(make_check(
            "T0_PARSE_INTEGRITY",
            1,
            "FAIL",
            f"Parse errors loading JSONL/TS files ({len(j_errs) + len(t_errs)})",
            (j_errs + t_errs)[:25],
        ))

    if 1 in tiers:
        all_checks.extend(run_tier1(
            root=root,
            manifest=manifest,
            suite_dir=suite_dir,
            baseline_only=baseline_only,
            skip_ts_runtime=skip_ts_runtime,
            enare_policy=enare_policy,
            jsonl_by_exam=jsonl_by_exam,
            ts_by_file=ts_by_file,
            ts_by_id=ts_by_id,
            cls_map=cls_map,
            diff_map=diff_map,
            examiner_obj=examiner_obj,
            catalog_entries=catalog_entries,
        ))

    if 2 in tiers:
        all_checks.extend(run_tier2(
            root=root,
            manifest=manifest,
            baseline_only=baseline_only,
            jsonl_by_id=jsonl_by_id,
            ts_by_id=ts_by_id,
            diff_map=diff_map,
            examiner_obj=examiner_obj,
        ))

    if 3 in tiers:
        all_checks.extend(run_tier3(
            root=root,
            manifest=manifest,
            suite_dir=suite_dir,
            skip_ts_runtime=skip_ts_runtime,
            strict_quality_gate=strict_quality_gate,
            jsonl_by_id=jsonl_by_id,
            ts_by_file=ts_by_file,
            ts_by_id=ts_by_id,
            cls_map=cls_map,
            diff_map=diff_map,
            examiner_obj=examiner_obj,
            has_catalog_markers=has_markers,
            catalog_entries=catalog_entries,
        ))

    stratified_manifest: Optional[dict] = None
    if 4 in tiers:
        t4_checks, stratified_manifest = run_tier4(
            root=root,
            manifest=manifest,
            baseline_only=baseline_only,
            seed=seed,
            prova_comentada_pdf=prova_comentada_pdf,
            allow_missing_pdf=allow_missing_pdf,
            stratified_out=stratified_out,
            ts_by_id=ts_by_id,
        )
        all_checks.extend(t4_checks)

    fail_count = sum(1 for c in all_checks if c["status"] == "FAIL")
    warn_count = sum(1 for c in all_checks if c["status"] == "WARN")
    return {
        "status": "FAIL" if fail_count > 0 else "PASS",
        "root": str(root),
        "tiersRequested": list(tiers),
        "baselineOnly": baseline_only,
        "failCount": fail_count,
        "warnCount": warn_count,
        "checks": all_checks,
        "stratifiedSummary": {
            "editionCount": stratified_manifest["editionCount"],
            "totalSampled": stratified_manifest["totalSampled"],
            "boundaryAlertCount": len(stratified_manifest["boundaryAlerts"]),
        } if stratified_manifest else None,
    }


def main(argv: Optional[Sequence[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="MedR1 Opaque-Box 4-Tier E2E Suite")
    parser.add_argument("--root", type=Path, default=Path("."))
    parser.add_argument("--manifest", type=Path, default=Path("scripts/e2e/baseline_manifest.json"))
    parser.add_argument("--tiers", type=str, default="1,2,3,4")
    parser.add_argument("--strict-quality-gate", action="store_true")
    parser.add_argument("--skip-ts-runtime", action="store_true")
    parser.add_argument(
        "--enare-policy",
        choices=["distinct_edition", "superseded_by_enare_2023_2024", "deduped_existing"],
        default=None,
    )
    parser.add_argument("--prova-comentada-pdf", type=Path, default=None)
    parser.add_argument("--allow-missing-pdf", action="store_true")
    parser.add_argument("--stratified-out", type=Path, default=None)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--json-out", type=Path, default=None)
    parser.add_argument("--baseline-only", action="store_true")
    args = parser.parse_args(argv)

    tiers = [int(t.strip()) for t in args.tiers.split(",") if t.strip()]
    manifest_path = args.manifest if args.manifest.is_absolute() else (args.root.resolve() / args.manifest)
    if not manifest_path.exists():
        manifest_path = Path(__file__).resolve().parent / "baseline_manifest.json"

    report = run_suite(
        root=args.root,
        manifest_path=manifest_path,
        tiers=tiers,
        strict_quality_gate=args.strict_quality_gate,
        skip_ts_runtime=args.skip_ts_runtime,
        enare_policy=args.enare_policy,
        prova_comentada_pdf=args.prova_comentada_pdf,
        allow_missing_pdf=args.allow_missing_pdf,
        stratified_out=args.stratified_out,
        seed=args.seed,
        baseline_only=args.baseline_only,
    )

    if args.json_out:
        args.json_out.parent.mkdir(parents=True, exist_ok=True)
        args.json_out.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"=== MEDR1 E2E VERIFICATION SUITE ({report['status']}) ===")
    for c in report["checks"]:
        print(f"  [{c['status']}] Tier {c['tier']} {c['id']}: {c['message']}")
        if c["status"] == "FAIL":
            for d in c["details"][:10]:
                print(f"      - {d}")

    return 0 if report["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
