#!/usr/bin/env python3
"""
Deterministic PyMuPDF extractor for the 10 MedR1 batch exams:
  - UEPA 2021 (100q)
  - ENARE 2020-2021, 2021-2022, 2022-2023, 2023-2024 (4 x 100q = 400q)
  - USP-SP 2021 (120q), 2022 (100q), 2024 (120q), 2025 (120q), 2026 (120q) (580q)
Total: 1,080 questions.

Zero external LLM API calls.
For PDFs with corrupted Type3 ToUnicode fonts (e.g., usp-sp-2024_prova.pdf),
uses local offline macOS Vision (VNRecognizeTextRequest) with per-page caching.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import fitz  # PyMuPDF

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PDF_DIR = ROOT / "tmp" / "medr1-batch-10" / "pdfs"
DEFAULT_OUT_DIR = ROOT / "tmp" / "medr1-batch-10" / "extracted"
DEFAULT_ASSETS_DIR = ROOT / "public" / "assets" / "exams"
DEFAULT_GAB_IMG_DIR = ROOT / "tmp" / "medr1-batch-10" / "gabaritos"
DEFAULT_OCR_CACHE_DIR = ROOT / "tmp" / "medr1-batch-10" / "ocr_cache"

EXAMS: List[Dict[str, Any]] = [
    {
        "id": "uepa-2021",
        "label": "UEPA 2021",
        "idPrefix": "q-uepa-2021-",
        "codePrefix": "Q-UEPA21",
        "instituicao": "UEPA",
        "banca": "UEPA",
        "estado": "PA",
        "regiao": "Norte",
        "ano": 2021,
        "tipoProva": "Acesso Direto",
        "expectedCount": 100,
        "expectedAlts": 5,
        "board": "UEPA",
        "layoutMode": "auto",
        "headerRatio": 0.06,
        "footerRatio": 0.065,
        "provaFile": "uepa-2021_prova.pdf",
        "gabaritoFile": "uepa-2021_gabarito.pdf",
        "cadernoHint": None,
        "tsFile": "uepa2021Questions.ts",
        "constName": "UEPA_2021_QUESTIONS",
    },
    {
        "id": "enare-2020-2021",
        "label": "ENARE 2020-2021",
        "idPrefix": "q-enare-2020-2021-",
        "codePrefix": "Q-ENARE2021",
        "instituicao": "ENARE",
        "banca": "ENARE",
        "estado": "BR",
        "regiao": "Nacional",
        "ano": 2020,
        "tipoProva": "Acesso Direto",
        "expectedCount": 100,
        "expectedAlts": 5,
        "board": "ENARE",
        "layoutMode": "auto",
        "headerRatio": 0.055,
        "footerRatio": 0.055,
        "provaFile": "enare-2020-2021_prova.pdf",
        "gabaritoFile": "enare-2020-2021_gabarito.pdf",
        "cadernoHint": "Tipo 01",
        "tsFile": "enare20202021Questions.ts",
        "constName": "ENARE_2020_2021_QUESTIONS",
    },
    {
        "id": "enare-2021-2022",
        "label": "ENARE 2021-2022",
        "idPrefix": "q-enare-2021-2022-",
        "codePrefix": "Q-ENARE2122",
        "instituicao": "ENARE",
        "banca": "ENARE",
        "estado": "BR",
        "regiao": "Nacional",
        "ano": 2021,
        "tipoProva": "Acesso Direto",
        "expectedCount": 100,
        "expectedAlts": 5,
        "board": "ENARE",
        "layoutMode": "auto",
        "headerRatio": 0.055,
        "footerRatio": 0.055,
        "provaFile": "enare-2021-2022_prova.pdf",
        "gabaritoFile": "enare-2021-2022_gabarito.pdf",
        "cadernoHint": "Tipo 01",
        "tsFile": "enare20212022Questions.ts",
        "constName": "ENARE_2021_2022_QUESTIONS",
    },
    {
        "id": "enare-2022-2023",
        "label": "ENARE 2022-2023",
        "idPrefix": "q-enare-2022-2023-",
        "codePrefix": "Q-ENARE2223",
        "instituicao": "ENARE",
        "banca": "ENARE",
        "estado": "BR",
        "regiao": "Nacional",
        "ano": 2022,
        "tipoProva": "Acesso Direto",
        "expectedCount": 100,
        "expectedAlts": 5,
        "board": "ENARE",
        "layoutMode": "auto",
        "headerRatio": 0.055,
        "footerRatio": 0.055,
        "provaFile": "enare-2022-2023_prova.pdf",
        "gabaritoFile": "enare-2022-2023_gabarito.pdf",
        "cadernoHint": "Tipo 01",
        "tsFile": "enare20222023Questions.ts",
        "constName": "ENARE_2022_2023_QUESTIONS",
    },
    {
        "id": "enare-2023-2024",
        "label": "ENARE 2023-2024",
        "idPrefix": "q-enare-2023-2024-",
        "codePrefix": "Q-ENARE2324",
        "instituicao": "ENARE",
        "banca": "ENARE",
        "estado": "BR",
        "regiao": "Nacional",
        "ano": 2023,
        "tipoProva": "Acesso Direto",
        "expectedCount": 100,
        "expectedAlts": 5,
        "board": "ENARE",
        "layoutMode": "auto",
        "headerRatio": 0.055,
        "footerRatio": 0.055,
        "provaFile": "enare-2023-2024_prova.pdf",
        "gabaritoFile": "enare-2023-2024_gabarito.pdf",
        "cadernoHint": "Tipo 01",
        "tsFile": "enare20232024Questions.ts",
        "constName": "ENARE_2023_2024_QUESTIONS",
    },
    {
        "id": "usp-sp-2021",
        "label": "USP-SP 2021",
        "idPrefix": "q-usp-sp-2021-",
        "codePrefix": "Q-USPSP21",
        "instituicao": "USP-SP",
        "banca": "USP-SP",
        "estado": "SP",
        "regiao": "Sudeste",
        "ano": 2021,
        "tipoProva": "Acesso Direto",
        "expectedCount": 120,
        "expectedAlts": 4,
        "board": "USP-SP-2021",
        "layoutMode": "1col",
        "headerRatio": 0.055,
        "footerRatio": 0.055,
        "provaFile": "usp-sp-2021_prova.pdf",
        "gabaritoFile": "usp-sp-2021_gabarito.pdf",
        "cadernoHint": None,
        "tsFile": "uspSp2021Questions.ts",
        "constName": "USP_SP_2021_QUESTIONS",
    },
    {
        "id": "usp-sp-2022",
        "label": "USP-SP 2022",
        "idPrefix": "q-usp-sp-2022-",
        "codePrefix": "Q-USPSP22",
        "instituicao": "USP-SP",
        "banca": "USP-SP",
        "estado": "SP",
        "regiao": "Sudeste",
        "ano": 2022,
        "tipoProva": "Acesso Direto",
        "expectedCount": 100,
        "expectedAlts": 4,
        "board": "USP-SP-2022",
        "layoutMode": "auto",
        "headerRatio": 0.055,
        "footerRatio": 0.045,
        "provaFile": "usp-sp-2022_prova.pdf",
        "gabaritoFile": "usp-sp-2022_gabarito.pdf",
        "cadernoHint": None,
        "tsFile": "uspSp2022Questions.ts",
        "constName": "USP_SP_2022_QUESTIONS",
    },
    {
        "id": "usp-sp-2024",
        "label": "USP-SP 2024",
        "idPrefix": "q-usp-sp-2024-",
        "codePrefix": "Q-USPSP24",
        "instituicao": "USP-SP",
        "banca": "USP-SP",
        "estado": "SP",
        "regiao": "Sudeste",
        "ano": 2024,
        "tipoProva": "Acesso Direto",
        "expectedCount": 120,
        "expectedAlts": 4,
        "board": "USP-SP-2024",
        "layoutMode": "auto",
        "headerRatio": 0.045,
        "footerRatio": 0.045,
        "provaFile": "usp-sp-2024_prova.pdf",
        "gabaritoFile": "usp-sp-2024_gabarito.pdf",
        "cadernoHint": "A1",
        "tsFile": "uspSp2024Questions.ts",
        "constName": "USP_SP_2024_QUESTIONS",
    },
    {
        "id": "usp-sp-2025",
        "label": "USP-SP 2025",
        "idPrefix": "q-usp-sp-2025-",
        "codePrefix": "Q-USPSP25",
        "instituicao": "USP-SP",
        "banca": "USP-SP",
        "estado": "SP",
        "regiao": "Sudeste",
        "ano": 2025,
        "tipoProva": "Acesso Direto",
        "expectedCount": 120,
        "expectedAlts": 4,
        "board": "USP-SP-2025",
        "layoutMode": "auto",
        "headerRatio": 0.045,
        "footerRatio": 0.045,
        "provaFile": "usp-sp-2025_prova.pdf",
        "gabaritoFile": "usp-sp-2025_gabarito.pdf",
        "cadernoHint": "A1",
        "tsFile": "uspSp2025Questions.ts",
        "constName": "USP_SP_2025_QUESTIONS",
    },
    {
        "id": "usp-sp-2026",
        "label": "USP-SP 2026",
        "idPrefix": "q-usp-sp-2026-",
        "codePrefix": "Q-USPSP26",
        "instituicao": "USP-SP",
        "banca": "USP-SP",
        "estado": "SP",
        "regiao": "Sudeste",
        "ano": 2026,
        "tipoProva": "Acesso Direto",
        "expectedCount": 120,
        "expectedAlts": 4,
        "board": "USP-SP-2026",
        "layoutMode": "auto",
        "headerRatio": 0.045,
        "footerRatio": 0.045,
        "provaFile": "usp-sp-2026_prova.pdf",
        "gabaritoFile": "usp-sp-2026_gabarito.pdf",
        "cadernoHint": "AD1",
        "tsFile": "uspSp2026Questions.ts",
        "constName": "USP_SP_2026_QUESTIONS",
    },
]

EXAMS_BY_ID: Dict[str, Dict[str, Any]] = {e["id"]: e for e in EXAMS}

WATERMARK_PATTERNS = [
    re.compile(r"Medicina\s+livre,\s+venda\s+proibida\.?.*?@livremedicina", re.I),
    re.compile(r"Twitter\s*@livremedicina", re.I),
    re.compile(r"@casalmedresumos", re.I),
    re.compile(r"^\s*www\.[a-z0-9.-]+\.[a-z]{2,}\s*$", re.I),
    re.compile(r"^\s*P[áa]g(?:ina)?\.?\s*\d+(?:\s*(?:de|/)\s*\d+)?\s*$", re.I),
    re.compile(r"^\s*USP\s*\(FMUSP\)\s*[—–-]\s*Resid[êe]ncia\s+M[ée]dica\s+\d{4}.*$", re.I),
    re.compile(r"^\s*Prova\s*[·•]\s*oscelabs\.com\.br.*$", re.I),
    re.compile(r"^\s*Resid[êe]ncia\s+M[ée]dica\s+\d{4}\s*-\s*Faculdade\s+de\s+Medicina.*$", re.I),
    re.compile(r"^\s*Processo\s+Seletivo\s+aos\s+Programas\s+de\s+Resid[êe]ncia\s+M[ée]dica.*$", re.I),
    re.compile(r"^\s*PAG\s+\d+/\d+\s+A\d+\s*$", re.I),
    re.compile(r"^\s*Caderno\s+Reserva\s*$", re.I),
    re.compile(r"^\s*10000\d+\s*$"),
    re.compile(r"^\s*UNIVERSIDADE\s+DO\s+ESTADO\s+DO\s+PAR[ÁA]\s*$", re.I),
    re.compile(r"^\s*UEPA\s*\|\s*Programa\s+de\s+Resid[êe]ncia.*$", re.I),
    re.compile(r"^\s*Exame\s+Nacional\s+de\s+Resid[êe]ncia(?:\s+EBSERH)?\s*$", re.I),
    re.compile(r"^\s*INSTITUTO\s+AOCP\s*$", re.I),
    re.compile(r"^\s*PRM\s*-\s*ACESSO\s+DIRETO.*$", re.I),
    re.compile(r"^\s*PROGRAMA\s+DE\s+RESID[ÊE]NCIA\s+COM\s+ACESSO\s+DIRETO.*$", re.I),
    re.compile(r"^\s*Tipo\s+\d+\s*[–-]\s*P[áa]gina\s+\d+\s*$", re.I),
    re.compile(r"^\s*(?:MEDCURSO|MEDGRUPO|ESTRAT[ÉE]GIA\s+MED|MEDCOF|SANAR|MEDWAY|ARISTO)\s*$", re.I),
    re.compile(r"\s*RM\s+2024\s+1ª\s+Fase\s*[−–-]\s*Prova\s+Objetiva.*$", re.I),
    re.compile(r"\s*#{3,}\s*$"),
]

# Verified OsceLabs LaTeX-float image ownership for USP-SP 2021 ((1-based page, xref) -> numeroOriginal)
USP_SP_2021_XREF_MAP: Dict[Tuple[int, int], int] = {
    (2, 7): 2, (3, 10): 2, (3, 11): 2, (3, 13): 2,
    (3, 9): 3, (3, 12): 3,
    (6, 17): 10, (7, 19): 11, (7, 20): 12,
    (8, 22): 13, (8, 23): 13, (8, 24): 13, (8, 25): 13,
    (9, 27): 15, (10, 29): 16, (11, 31): 20,
    (12, 33): 22, (12, 35): 23,
    (14, 38): 28, (15, 41): 30, (15, 40): 31,
    (20, 47): 50, (21, 49): 50, (21, 50): 51, (22, 52): 51, (22, 53): 52,
    (23, 55): 55,
    (24, 57): 56, (24, 58): 56, (24, 59): 56,
    (25, 61): 56, (25, 62): 56, (25, 63): 56, (25, 64): 56,
    (26, 66): 58, (27, 69): 58, (26, 67): 59, (27, 70): 60,
    (28, 72): 65, (29, 74): 66, (30, 76): 70,
    (32, 79): 74, (33, 81): 74, (34, 83): 75,
    (35, 85): 77, (35, 86): 77, (35, 87): 78,
    (36, 90): 80, (37, 92): 81, (37, 93): 83,
    (38, 95): 84, (38, 96): 85, (39, 98): 87, (39, 99): 88,
    (40, 101): 89, (41, 103): 91, (41, 104): 91,
    (41, 105): 92, (41, 106): 92, (41, 107): 92, (41, 108): 92,
    (42, 110): 93, (42, 111): 94, (43, 113): 94, (43, 114): 94,
    (44, 116): 97, (45, 119): 99, (45, 118): 100,
    (46, 121): 102, (47, 123): 105, (48, 125): 106, (48, 126): 107, (49, 128): 108,
    (50, 130): 111, (50, 131): 111, (51, 133): 111, (51, 134): 111, (51, 135): 111,
    (51, 136): 113, (52, 138): 113, (52, 139): 113,
    (53, 136): 114, (54, 139): 114,
    (54, 142): 115,
    (55, 144): 116, (55, 145): 116, (55, 146): 116, (56, 149): 116,
    (56, 148): 117, (56, 150): 118, (57, 152): 118,
}

ENARE_SECTION_HEADERS = {
    "cirurgia geral",
    "clínica médica",
    "clinica medica",
    "pediatria",
    "ginecologia e obstetrícia",
    "ginecologia e obstetricia",
    "medicina preventiva e social",
    "medicina preventiva",
}

COMPOUND_PREFIXES = {
    "pos", "pós", "pre", "pré", "anti", "auto", "sub", "inter", "intra", "extra",
    "hiper", "hipo", "micro", "macro", "meta", "multi", "neo", "pan", "para",
    "poli", "pseudo", "semi", "super", "supra", "trans", "ultra", "ex", "recem",
    "recém", "bem", "mal", "nao", "não", "co", "vice", "grao", "grão", "alem",
    "além", "aquem", "aquém", "circum", "gastro", "hepato", "cardio", "neuro",
    "nefro", "pneumo", "osteo", "artro", "socio", "sócio", "psico", "anatomo",
    "imuno", "radio", "quimi", "quimio", "video", "vídeo", "franco", "luso",
    "infra", "retro", "peri", "endo", "meso", "iso", "bi", "tri", "uni",
}

SHARED_VIGNETTE_RE = re.compile(
    r"(?:"
    r"TEXTO\s+PARA\s+AS\s+QUEST[ÕO]ES\s+(?:DE\s+)?0*(?P<p1_start>\d{1,3})\s*(?:E|A|À)\s*0*(?P<p1_end>\d{1,3})"
    r"|(?:ATEN[ÇC][ÃA]O:\s*)?O\s+CASO\s+SEGUINTE\s+SE\s+REFERE\s+[ÀA]S\s+QUEST[ÕO]ES\s+(?:DE\s+)?0*(?P<p2_start>\d{1,3})\s*(?:E|A|À)\s*0*(?P<p2_end>\d{1,3})"
    r"|(?:OBSERVE|LEIA|ANALISE|UTILIZE|CONSIDERE)\s+(?:AS\s+INFORMA[ÇC][ÕO]ES|OS\s+DADOS|O\s+(?:TEXTO|CASO|ENUNCIADO))\s+ABAIXO\s+PARA\s+RESPONDER\s+[ÀA]S\s+QUEST[ÕO]ES\s+(?:DE\s+)?0*(?P<p3_start>\d{1,3})\s*(?:E|A|À)\s*0*(?P<p3_end>\d{1,3})"
    r"|(?:OBSERVE|LEIA|ANALISE|UTILIZE|CONSIDERE)\s+(?:AS\s+INFORMA[ÇC][ÕO]ES|OS\s+DADOS|O\s+(?:TEXTO|CASO|ENUNCIADO))\s+ABAIXO\s+PARA\s+RESPONDER\s+[ÀA]\s+QUEST[ÃA]O\s+0*(?P<s1_num>\d{1,3})\b"
    r"|TEXTO\s+PARA\s+A\s+QUEST[ÃA]O\s+0*(?P<s2_num>\d{1,3})\b"
    r"|(?:ATEN[ÇC][ÃA]O:\s*)?O\s+CASO\s+SEGUINTE\s+SE\s+REFERE\s+[ÀA]\s+QUEST[ÃA]O\s+0*(?P<s3_num>\d{1,3})\b"
    r")",
    re.I,
)


def parse_shared_vignette_banner(text: str) -> Optional[Tuple[int, int]]:
    m = SHARED_VIGNETTE_RE.search(text)
    if not m:
        return None
    if m.group("p1_start"):
        return int(m.group("p1_start")), int(m.group("p1_end"))
    if m.group("p2_start"):
        return int(m.group("p2_start")), int(m.group("p2_end"))
    if m.group("p3_start"):
        return int(m.group("p3_start")), int(m.group("p3_end"))
    s_num = int(m.group("s1_num") or m.group("s2_num") or m.group("s3_num"))
    return s_num, s_num


def clean_line(text: str) -> str:
    s = re.sub(r"\s+", " ", text or "").strip()
    if not s:
        return ""
    for pat in WATERMARK_PATTERNS:
        s = pat.sub("", s).strip()
    if not s:
        return ""
    # Strip trailing standalone page indicators embedded on header lines
    s = re.sub(r"\s*\|\s*P[áa]g\.?\s*\d+\s*$", "", s, flags=re.I).strip()
    return s


def join_lines_portuguese(lines: List[str]) -> str:
    if not lines:
        return ""
    out: List[str] = []
    for raw in lines:
        ln = raw.strip()
        if not ln:
            continue
        if not out:
            out.append(ln)
            continue
        prev = out[-1]
        # Soft-hyphen wrap check
        if prev.endswith("-") and len(prev) >= 2 and prev[-2].isalpha() and ln[0].islower():
            m_word = re.search(r"([A-Za-zÀ-ÖØ-öø-ÿ]+)-$", prev)
            prefix = m_word.group(1).lower() if m_word else ""
            if prefix not in COMPOUND_PREFIXES:
                out[-1] = prev[:-1] + ln
                continue
        out.append(ln)
    return re.sub(r"\s{2,}", " ", " ".join(out)).strip()


# ---------------------------------------------------------------------------
# Offline macOS Vision OCR helper (used ONLY for Type3 broken-ToUnicode PDFs)
# ---------------------------------------------------------------------------

SWIFT_OCR_SOURCE = r"""
import Foundation
import Vision
import ImageIO

let args = CommandLine.arguments
if args.count < 2 {
    fputs("Usage: vision_ocr <image_path>\n", stderr)
    exit(1)
}
let url = URL(fileURLWithPath: args[1])
guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
      let cgImg = CGImageSourceCreateImageAtIndex(src, 0, nil) else {
    fputs("Failed to load image\n", stderr)
    exit(1)
}
let req = VNRecognizeTextRequest()
req.recognitionLevel = .accurate
req.recognitionLanguages = ["pt-BR", "en-US"]
req.usesLanguageCorrection = true
let handler = VNImageRequestHandler(cgImage: cgImg, options: [:])
try handler.perform([req])
var items: [[String: Any]] = []
for obs in req.results ?? [] {
    if let top = obs.topCandidates(1).first {
        let b = obs.boundingBox
        let y0 = 1.0 - b.origin.y - b.height
        let y1 = 1.0 - b.origin.y
        items.append([
            "x0": b.origin.x,
            "y0": y0,
            "x1": b.origin.x + b.width,
            "y1": y1,
            "text": top.string,
        ])
    }
}
let data = try JSONSerialization.data(withJSONObject: items, options: [])
if let s = String(data: data, encoding: .utf8) {
    print(s)
}
"""


def ensure_vision_ocr_binary(cache_dir: Path) -> Path:
    cache_dir.mkdir(parents=True, exist_ok=True)
    bin_path = cache_dir / "vision_ocr"
    src_path = cache_dir / "vision_ocr.swift"
    if bin_path.exists():
        return bin_path
    src_path.write_text(SWIFT_OCR_SOURCE, encoding="utf-8")
    subprocess.run(["swiftc", "-O", str(src_path), "-o", str(bin_path)], check=True)
    return bin_path


def page_has_corrupted_tounicode(page: fitz.Page) -> bool:
    txt = page.get_text("text")
    if not txt:
        return False
    bad = sum(1 for ch in txt if 0x2600 <= ord(ch) <= 0x27BF or ord(ch) == 0)
    return bad > 40 and bad > len(txt) * 0.12


def ocr_page_with_vision(
    page: fitz.Page,
    exam_id: str,
    pno_1: int,
    ocr_cache_dir: Path,
) -> List[Dict[str, Any]]:
    exam_cache = ocr_cache_dir / exam_id
    exam_cache.mkdir(parents=True, exist_ok=True)
    json_cache = exam_cache / f"p{pno_1:03d}.json"
    if json_cache.exists():
        return json.loads(json_cache.read_text(encoding="utf-8"))

    bin_path = ensure_vision_ocr_binary(ocr_cache_dir)
    img_path = exam_cache / f"p{pno_1:03d}.png"
    pix = page.get_pixmap(dpi=250)
    pix.save(str(img_path))

    proc = subprocess.run([str(bin_path), str(img_path)], capture_output=True, text=True, check=True)
    raw_items = json.loads(proc.stdout or "[]")
    pw, ph = page.rect.width, page.rect.height
    lines = []
    for it in raw_items:
        lines.append({
            "x0": float(it["x0"]) * pw,
            "y0": float(it["y0"]) * ph,
            "x1": float(it["x1"]) * pw,
            "y1": float(it["y1"]) * ph,
            "text": str(it["text"]),
            "is_bullet": False,
        })
    json_cache.write_text(json.dumps(lines, ensure_ascii=False), encoding="utf-8")
    try:
        img_path.unlink()
    except OSError:
        pass
    return lines


# ---------------------------------------------------------------------------
# Gabarito Parsing
# ---------------------------------------------------------------------------

def normalize_gab_token(tok: str) -> Optional[str]:
    t = tok.strip().upper().rstrip(").:-")
    if t in ("*", "X", "!", "-", "--", "#") or t.startswith("ANUL") or t == "NULA":
        return "ANULADA"
    if re.fullmatch(r"[A-E]", t):
        return t
    return None


def parse_gabarito_pdf(
    gab_path: Path,
    cfg: Dict[str, Any],
    gab_img_dir: Path,
    overrides: Dict[int, Dict[str, Any]],
) -> Tuple[Dict[int, Dict[str, Any]], List[str]]:
    """
    Returns {qnum: {"anulada": bool, "gabarito": str, "accepted": list[str]}} and warnings.
    """
    if overrides:
        return overrides, []

    doc = fitz.open(str(gab_path))
    warnings: List[str] = []
    total_words = sum(len(p.get_text("words")) for p in doc)

    if total_words < 30:
        gab_img_dir.mkdir(parents=True, exist_ok=True)
        for i, page in enumerate(doc):
            out_png = gab_img_dir / f"{cfg['id']}_gab_p{i+1}.png"
            page.get_pixmap(dpi=200).save(str(out_png))
        warnings.append(f"Scanned gabarito detected ({total_words} words); rendered PNGs to {gab_img_dir}")
        doc.close()
        return {}, warnings

    board = cfg["board"]
    result: Dict[int, Dict[str, Any]] = {}

    if board in ("USP-SP-2024", "USP-SP-2025", "USP-SP-2026"):
        page = doc[0]
        words = page.get_text("words")
        a2_xs = [w[0] for w in words if w[4] in ("A2", "AD2")]
        a2_x = min(a2_xs) if a2_xs else 220.0
        header_ys = [w[3] for w in words if w[4] in ("A1", "AD1") and w[0] < a2_x]
        min_y = (min(header_ys) + 2.0) if header_ys else 180.0
        p1_words = [w for w in words if w[0] < a2_x - 10.0 and w[1] > min_y]

        # 3 sub-columns on left block: 1-40 (x~27..55), 41-80 (x~88..116), 81-120 (x~150..185); PROVA A2 starts at x~219
        col_bounds = [(0.0, 75.0), (75.0, 138.0), (138.0, 205.0)]
        for cmin, cmax in col_bounds:
            cw = sorted([w for w in p1_words if cmin <= w[0] < cmax], key=lambda w: (round(w[1], 1), w[0]))
            rows: List[List[Any]] = []
            for w in cw:
                if not rows or abs(w[1] - rows[-1][0]) > 4.0:
                    rows.append([w[1], [w]])
                else:
                    rows[-1][1].append(w)
            for _, rw in rows:
                rw.sort(key=lambda w: w[0])
                q_tok = rw[0][4].strip()
                if not re.fullmatch(r"\d{1,3}", q_tok):
                    continue
                qnum = int(q_tok)
                if not (1 <= qnum <= cfg["expectedCount"]):
                    continue
                ans_toks = [normalize_gab_token(w[4]) for w in rw[1:]]
                ans_toks = [t for t in ans_toks if t is not None]
                if not ans_toks:
                    continue
                if "ANULADA" in ans_toks:
                    result[qnum] = {"anulada": True, "gabarito": "A", "accepted": []}
                elif len(ans_toks) == 1:
                    result[qnum] = {"anulada": False, "gabarito": ans_toks[0], "accepted": [ans_toks[0]]}
                else:
                    result[qnum] = {"anulada": False, "gabarito": ans_toks[0], "accepted": ans_toks}
                    warnings.append(f"Q{qnum}: dual official answer {ans_toks} -> primary {ans_toks[0]}")

    elif board == "ENARE":
        # Find the page containing ACESSO DIRETO and PROVA 1 (not ANO ADICIONAL)
        target_page: Optional[fitz.Page] = None
        for page in doc:
            txt_u = page.get_text("text").upper()
            if "ACESSO DIRETO" in txt_u and "ANO ADICIONAL" not in txt_u and re.search(r"PROVA\s+1\b", txt_u):
                target_page = page
                break
        if target_page is None:
            warnings.append("ENARE PROVA 1 page not found in gabarito PDF")
        else:
            # Find vertical slice for PROVA 1 (between PROVA 1 header and PROVA 2/3/4 header)
            lines = []
            for b in target_page.get_text("dict").get("blocks", []):
                if b.get("type") != 0:
                    continue
                for ln in b.get("lines", []):
                    t = "".join(sp.get("text", "") for sp in ln.get("spans", [])).strip()
                    if t:
                        lines.append((ln["bbox"][1], t))
            lines.sort()
            y_start = 0.0
            y_end = target_page.rect.height
            for ly, lt in lines:
                if "ACESSO DIRETO" in lt.upper() and re.search(r"PROVA\s+1\b", lt.upper()):
                    y_start = ly
                elif y_start > 0 and ly > y_start + 20 and re.search(r"PROVA\s+[2-9]\b", lt.upper()):
                    y_end = ly
                    break

            words = [w for w in target_page.get_text("words") if y_start <= w[1] <= y_end]
            nums, ans = [], []
            for x0, y0, x1, y1, w, *_ in words:
                wc = w.strip().rstrip(").:-")
                cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
                if re.fullmatch(r"\d{1,3}", wc):
                    n = int(wc)
                    if 1 <= n <= cfg["expectedCount"]:
                        nums.append((n, x0, x1, cx, cy))
                else:
                    nv = normalize_gab_token(wc)
                    if nv is not None:
                        ans.append((nv, x0, x1, cx, cy))

            for n, nx0, nx1, ncx, ncy in nums:
                cands = [
                    (acy - ncy, val)
                    for val, ax0, ax1, acx, acy in ans
                    if abs(acx - ncx) < 14.0 and 0 < (acy - ncy) < 35.0
                ]
                if cands:
                    cands.sort(key=lambda t: t[0])
                    val = cands[0][1]
                    if val == "ANULADA":
                        result[n] = {"anulada": True, "gabarito": "A", "accepted": []}
                    else:
                        result[n] = {"anulada": False, "gabarito": val, "accepted": [val]}

    else:
        # UEPA 2021, USP-SP 2021, USP-SP 2022 — horizontal coordinate pairing
        all_pages = [doc[1]] if board == "USP-SP-2021" and len(doc) > 1 else list(doc)
        for page in all_pages:
            words = page.get_text("words")
            nums, ans = [], []
            for x0, y0, x1, y1, w, *_ in words:
                wc = w.strip().rstrip(").:-")
                cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
                if re.fullmatch(r"\d{1,3}", wc):
                    n = int(wc)
                    if 1 <= n <= cfg["expectedCount"]:
                        nums.append((n, x0, x1, cx, cy))
                else:
                    nv = normalize_gab_token(wc)
                    if nv is not None:
                        ans.append((nv, x0, x1, cx, cy))
            for n, nx0, nx1, ncx, ncy in nums:
                cands = [
                    (ax0 - nx1, val)
                    for val, ax0, ax1, acx, acy in ans
                    if abs(acy - ncy) < 7.0 and ax0 >= nx0 and (ax0 - nx1) < 80.0
                ]
                if cands:
                    cands.sort(key=lambda t: t[0])
                    val = cands[0][1]
                    if val == "ANULADA":
                        result[n] = {"anulada": True, "gabarito": "A", "accepted": []}
                    else:
                        result[n] = {"anulada": False, "gabarito": val, "accepted": [val]}

        # In OsceLabs USP-SP 2021 gabarito, annulled questions (5, 45, 95, 115) are omitted from the table
        if board == "USP-SP-2021" and 110 <= len(result) < cfg["expectedCount"]:
            for qn in range(1, cfg["expectedCount"] + 1):
                if qn not in result:
                    result[qn] = {"anulada": True, "gabarito": "A", "accepted": []}
                    warnings.append(f"Q{qn}: omitted in OsceLabs USP-SP 2021 gabarito -> marked ANULADA")

    doc.close()
    return result, warnings


# ---------------------------------------------------------------------------
# Table & Visual Region Detection + Native fitz.Pixmap Compositing
# ---------------------------------------------------------------------------

def is_lab_table(rows: List[List[Optional[str]]]) -> bool:
    if not rows or len(rows) < 2:
        return False
    col_counts = {len(r) for r in rows}
    if col_counts != {3}:
        return False
    header = " | ".join((c or "").strip().lower() for c in rows[0])
    # Must look like a clinical lab table (Exame / Resultado / Referência), NOT spirometry/nursing
    if ("exame" in header or "parâmetro" in header or "parametro" in header or "analito" in header) and (
        "resultado" in header or "valor" in header
    ):
        return True
    if "referência" in header or "referencia" in header or "valores de referência" in header:
        return True
    return False


def table_rows_to_lab_rows(rows: List[List[Optional[str]]]) -> List[Dict[str, str]]:
    out: List[Dict[str, str]] = []
    start_idx = 0
    header = " ".join((c or "").lower() for c in rows[0])
    if any(k in header for k in ("exame", "resultado", "referência", "referencia", "parâmetro")):
        start_idx = 1
    for r in rows[start_idx:]:
        ex = re.sub(r"\s+", " ", (r[0] or "")).strip()
        res = re.sub(r"\s+", " ", (r[1] or "")).strip()
        ref = re.sub(r"\s+", " ", (r[2] or "")).strip()
        if not ex and not res:
            continue
        item: Dict[str, str] = {"exame": ex, "resultado": res, "referencia": ref}
        if any(tok in res for tok in ("↑", "(alto)", "ALTO")):
            item["alterado"] = "alto"
        elif any(tok in res for tok in ("↓", "(baixo)", "BAIXO")):
            item["alterado"] = "baixo"
        out.append(item)
    return out


def detect_vector_clusters(
    page: fitz.Page,
    min_y: float,
    max_y: float,
    exclude_rects: List[fitz.Rect],
) -> List[fitz.Rect]:
    drawings = page.get_drawings()
    rects: List[Tuple[fitz.Rect, bool]] = []
    pw, ph = page.rect.width, page.rect.height
    for d in drawings:
        r = fitz.Rect(d["rect"])
        if r.y1 < min_y or r.y0 > max_y:
            continue
        if r.width > pw * 0.90 and r.height > ph * 0.85:
            continue
        # Skip thin horizontal/vertical border/divider rules
        if r.width < 2.5 or r.height < 2.5:
            continue
        fill = d.get("fill")
        color = d.get("color")
        # Skip invisible/white background highlight rects behind normal selectable text
        if fill == (1.0, 1.0, 1.0) and color is None:
            continue
        if any(r.intersects(er) for er in exclude_rects):
            continue
        has_visible_box = (fill is not None and fill != (1.0, 1.0, 1.0)) or (color is not None)
        rects.append((r, has_visible_box))

    if len(rects) < 8:
        return []

    # Connected-components clustering within 14pt tolerance
    clusters: List[Tuple[fitz.Rect, int, int]] = []
    for r, vis in rects:
        merged_idx = None
        for idx, (cr, cnt, vcnt) in enumerate(clusters):
            exp = fitz.Rect(cr.x0 - 14, cr.y0 - 14, cr.x1 + 14, cr.y1 + 14)
            if exp.intersects(r):
                clusters[idx] = (cr | r, cnt + 1, vcnt + (1 if vis else 0))
                merged_idx = idx
                break
        if merged_idx is None:
            clusters.append((r, 1, 1 if vis else 0))

    # Second pass merge overlapping clusters
    changed = True
    while changed:
        changed = False
        new_clusters: List[Tuple[fitz.Rect, int, int]] = []
        for cr, cnt, vcnt in clusters:
            hit = False
            for idx, (ncr, ncnt, nvcnt) in enumerate(new_clusters):
                exp = fitz.Rect(ncr.x0 - 10, ncr.y0 - 10, ncr.x1 + 10, ncr.y1 + 10)
                if exp.intersects(cr):
                    new_clusters[idx] = (ncr | cr, ncnt + cnt, nvcnt + vcnt)
                    hit = True
                    changed = True
                    break
            if not hit:
                new_clusters.append((cr, cnt, vcnt))
        clusters = new_clusters

    out: List[fitz.Rect] = []
    for cr, cnt, vcnt in clusters:
        if cr.height > ph * 0.65 or (cr.width > pw * 0.85 and cr.height > ph * 0.50):
            continue
        if cnt >= 10 and vcnt >= 4 and cr.width >= 95 and cr.height >= 55:
            out.append(cr)
    return out


def merge_nearby_visual_rects(rects: List[fitz.Rect], pad: float = 18.0) -> List[fitz.Rect]:
    if not rects:
        return []
    cur = list(rects)
    changed = True
    while changed:
        changed = False
        nxt: List[fitz.Rect] = []
        for r in cur:
            hit = False
            for i, nr in enumerate(nxt):
                exp = fitz.Rect(nr.x0 - pad, nr.y0 - pad, nr.x1 + pad, nr.y1 + pad)
                if exp.intersects(r):
                    nxt[i] = nr | r
                    hit = True
                    changed = True
                    break
            if not hit:
                nxt.append(r)
        cur = nxt
    cur.sort(key=lambda r: (round(r.y0, 1), round(r.x0, 1)))
    return cur


def is_pixmap_blank(pix: fitz.Pixmap) -> bool:
    if pix.width < 10 or pix.height < 10:
        return True
    rgb = fitz.Pixmap(fitz.csRGB, pix) if (pix.colorspace is None or pix.colorspace.n != 3 or pix.alpha) else pix
    samples = rgb.samples
    total_px = rgb.width * rgb.height
    if total_px == 0:
        return True
    # Sample up to ~5000 pixels evenly
    step = max(1, total_px // 5000) * 3
    non_white = 0
    checked = 0
    for i in range(0, len(samples) - 2, step):
        checked += 1
        if samples[i] < 245 or samples[i + 1] < 245 or samples[i + 2] < 245:
            non_white += 1
    return (non_white / max(checked, 1)) < 0.003


def stitch_pixmaps_vertical(pixmaps: List[fitz.Pixmap], gap: int = 12) -> fitz.Pixmap:
    rgb_list: List[fitz.Pixmap] = []
    for p in pixmaps:
        if p.colorspace is None or p.colorspace.n != 3 or p.alpha:
            rgb_list.append(fitz.Pixmap(fitz.csRGB, p))
        else:
            rgb_list.append(p)
    if len(rgb_list) == 1:
        return rgb_list[0]

    max_w = max(p.width for p in rgb_list)
    total_h = sum(p.height for p in rgb_list) + gap * (len(rgb_list) - 1)
    canvas = fitz.Pixmap(fitz.csRGB, (0, 0, max_w, total_h), False)
    canvas.clear_with(255)
    y = 0
    for idx, p in enumerate(rgb_list):
        x_off = (max_w - p.width) // 2
        p.set_origin(x_off, y)
        canvas.copy(p, p.irect)
        y += p.height
        if idx < len(rgb_list) - 1:
            # Draw subtle 1px #E2E8F0 divider in the middle of the gap
            sep_y = y + gap // 2
            sep = fitz.Pixmap(fitz.csRGB, (0, sep_y, max_w, sep_y + 1), False)
            sep.clear_with(232)
            canvas.copy(sep, sep.irect)
            y += gap
    return canvas


def compute_aspect_ratio(w: int, h: int) -> str:
    if h <= 0 or w <= 0:
        return "4:3"
    if (w / h) > 1.45:
        return "16:9"
    if abs(w - h) / max(w, h) < 0.2:
        return "1:1"
    return "4:3"


# ---------------------------------------------------------------------------
# Page Selection & 1-col / 2-col / Mixed Band Text Extraction
# ---------------------------------------------------------------------------

def select_content_pages(doc: fitz.Document, cfg: Dict[str, Any]) -> Tuple[List[int], Dict[int, float]]:
    """
    Returns (list of 0-based page indices, {page_idx: optional max_y cutoff}).
    """
    board = cfg["board"]
    pages: List[int] = []
    cutoffs: Dict[int, float] = {}

    if board == "ENARE":
        for i, p in enumerate(doc):
            txt = p.get_text("text")
            if re.search(r"Tipo\s+01\b", txt):
                pages.append(i)
        return pages, cutoffs

    if board == "UEPA":
        for i, p in enumerate(doc):
            txt = p.get_text("text")
            if i == 0 and re.search(r"BOLETIM DE QUEST[ÕO]ES|LEIA,\s*COM\s+ATEN[ÇC][ÃA]O|GRUPO\s+A", txt, re.I):
                continue
            if re.search(r"GABARITO DO CANDIDATO", txt, re.I):
                continue
            if i == len(doc) - 1 and len(p.get_text("words")) < 60 and re.search(r"BOLETIM|GRUPO\s+A", txt, re.I):
                continue
            pages.append(i)
        return pages, cutoffs

    if board == "USP-SP-2021":
        for i, p in enumerate(doc):
            if i == 0:
                continue
            txt = p.get_text("text")
            if "NOSSA MISSÃO" in txt:
                for b in p.get_text("dict").get("blocks", []):
                    if b.get("type") != 0:
                        continue
                    for ln in b.get("lines", []):
                        lt = "".join(sp.get("text", "") for sp in ln.get("spans", []))
                        if "NOSSA MISSÃO" in lt:
                            cutoffs[i] = ln["bbox"][1] - 2.0
                            break
                pages.append(i)
                break
            pages.append(i)
        return pages, cutoffs

    # USP-SP 2022, 2024, 2025, 2026: skip page 1 (cover), page 2 (abbreviations), and trailing RASCUNHO/barcode pages
    for i, p in enumerate(doc):
        if i in (0, 1):
            continue
        words_cnt = len(p.get_text("words"))
        if words_cnt < 18 and len(p.get_images(full=True)) == 0:
            continue
        if i >= len(doc) - 2 and words_cnt < 25:
            txt_p = p.get_text("text")
            if words_cnt < 10 or re.search(r"Prova\s+Objetiva|Caderno\s+Reserva", txt_p, re.I):
                continue
        pages.append(i)
    return pages, cutoffs


def detect_uepa_bullet_fonts(doc: fitz.Document, page_indices: List[int]) -> set[str]:
    single_cnt: Counter[str] = Counter()
    multi_cnt: Counter[str] = Counter()
    for idx in page_indices:
        for b in doc[idx].get_text("dict").get("blocks", []):
            if b.get("type") != 0:
                continue
            for ln in b.get("lines", []):
                for sp in ln.get("spans", []):
                    t = sp.get("text", "").strip()
                    f = sp.get("font", "")
                    if not t:
                        continue
                    if re.fullmatch(r"[a-e]", t):
                        single_cnt[f] += 1
                    elif len(t) >= 2:
                        multi_cnt[f] += 1
    return {f for f, cnt in single_cnt.items() if cnt >= 30 and multi_cnt[f] < cnt * 0.25}


def extract_page_lines_ordered(
    page: fitz.Page,
    pno_1: int,
    cfg: Dict[str, Any],
    bullet_fonts: set[str],
    skip_rects: List[fitz.Rect],
    ocr_cache_dir: Path,
    max_y_cutoff: Optional[float] = None,
) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """
    Returns (ordered_lines, shared_header_candidates_ignored).
    Each line dict: {page, col, x0, y0, x1, y1, text, is_bullet}
    """
    pw, ph = page.rect.width, page.rect.height
    min_y = ph * cfg["headerRatio"]
    max_y = min(max_y_cutoff, ph * (1.0 - cfg["footerRatio"])) if max_y_cutoff else ph * (1.0 - cfg["footerRatio"])

    raw_items: List[Dict[str, Any]] = []
    if page_has_corrupted_tounicode(page):
        img_boxes = [
            fitz.Rect(info["bbox"])
            for info in page.get_image_info(xrefs=True)
            if info.get("width", 0) >= 80 and info.get("height", 0) >= 60
        ]
        for it in ocr_page_with_vision(page, cfg["id"], pno_1, ocr_cache_dir):
            if it["y1"] < min_y or it["y0"] > max_y:
                continue
            r = fitz.Rect(it["x0"], it["y0"], it["x1"], it["y1"])
            cx, cy = (r.x0 + r.x1) / 2.0, (r.y0 + r.y1) / 2.0
            if any(r.intersects(sr) for sr in skip_rects):
                continue
            # Skip OCR fragments inside clinical figure bitmaps unless it's an option label "(A)".."(D)"
            if any(ib.contains(fitz.Point(cx, cy)) for ib in img_boxes) and not re.match(r"^\([A-E]\)$", it["text"].strip()):
                continue
            cleaned = clean_line(it["text"])
            if not cleaned:
                continue
            raw_items.append({**it, "text": cleaned, "page": pno_1})
    else:
        for b in page.get_text("dict").get("blocks", []):
            if b.get("type") != 0:
                continue
            for ln in b.get("lines", []):
                dx, dy = ln.get("dir", (1.0, 0.0))
                if abs(dx - 1.0) > 0.01 or abs(dy) > 0.01:
                    continue
                x0, y0, x1, y1 = ln["bbox"]
                if y1 < min_y or y0 > max_y:
                    continue
                r = fitz.Rect(x0, y0, x1, y1)
                if any(r.intersects(sr) for sr in skip_rects):
                    continue
                spans = [s for s in ln.get("spans", []) if s.get("text", "").strip()]
                if not spans:
                    continue
                # Split spans within the same PyMuPDF line if there is a wide column gap (>= 8pt)
                spans.sort(key=lambda s: s["bbox"][0])
                groups: List[List[Dict[str, Any]]] = [[spans[0]]]
                for sp in spans[1:]:
                    prev_sp = groups[-1][-1]
                    prev_x1 = prev_sp["bbox"][2]
                    cur_x0 = sp["bbox"][0]
                    if (cur_x0 - prev_x1) >= 8.0 or (prev_x1 <= pw / 2.0 + 2.0 and cur_x0 >= pw / 2.0 + 2.0):
                        groups.append([sp])
                    else:
                        groups[-1].append(sp)
                for grp in groups:
                    gx0 = min(s["bbox"][0] for s in grp)
                    gy0 = min(s["bbox"][1] for s in grp)
                    gx1 = max(s["bbox"][2] for s in grp)
                    gy1 = max(s["bbox"][3] for s in grp)
                    # Trim trailing space width from gx1 if last span has trailing whitespace
                    last_raw = grp[-1].get("text", "")
                    if last_raw and len(last_raw) > len(last_raw.rstrip()):
                        avg_cw = (grp[-1]["bbox"][2] - grp[-1]["bbox"][0]) / max(len(last_raw), 1)
                        gx1 = max(gx0 + 1.0, gx1 - (len(last_raw) - len(last_raw.rstrip())) * avg_cw)
                    first_sp = grp[0]
                    is_bullet = bool(
                        first_sp.get("font", "") in bullet_fonts
                        and re.fullmatch(r"[a-e]", first_sp.get("text", "").strip())
                    )
                    txt = "".join(s.get("text", "") for s in grp)
                    cleaned = clean_line(txt)
                    if not cleaned:
                        continue
                    raw_items.append({
                        "x0": gx0, "y0": gy0, "x1": gx1, "y1": gy1,
                        "text": cleaned, "is_bullet": is_bullet, "page": pno_1,
                    })

    if cfg["layoutMode"] == "1col":
        raw_items.sort(key=lambda t: (round(t["y0"], 1), round(t["x0"], 1)))
        for it in raw_items:
            it["col"] = 0
        return raw_items, []

    # Mixed 1-col / 2-col band sorting (gutter centered at mid_x - 2 .. mid_x + 2)
    mid_x = pw / 2.0
    gutter_left = mid_x - 2.0
    gutter_right = mid_x + 2.0

    # Group items into visual rows by y0 proximity (<= 3.5pt)
    raw_items.sort(key=lambda t: (round(t["y0"], 1), round(t["x0"], 1)))
    rows: List[List[Dict[str, Any]]] = []
    for it in raw_items:
        if not rows or abs(it["y0"] - rows[-1][0]["y0"]) > 3.5:
            rows.append([it])
        else:
            rows[-1].append(it)

    classified_rows = []
    for row in rows:
        row.sort(key=lambda t: t["x0"])
        crosses = any(t["x0"] < gutter_right and t["x1"] > gutter_left for t in row)
        if crosses:
            # Merge spans on same full-width row into one line
            merged_txt = " ".join(t["text"] for t in row)
            classified_rows.append({
                "kind": "full_cross",
                "y0": min(t["y0"] for t in row),
                "line": {
                    "page": pno_1, "col": 0,
                    "x0": min(t["x0"] for t in row), "y0": min(t["y0"] for t in row),
                    "x1": max(t["x1"] for t in row), "y1": max(t["y1"] for t in row),
                    "text": merged_txt, "is_bullet": row[0]["is_bullet"],
                },
                "left": [], "right": [],
            })
            continue

        left = [t for t in row if t["x1"] <= gutter_left]
        right = [t for t in row if t["x0"] >= gutter_right]
        if left and right:
            gap = min(t["x0"] for t in right) - max(t["x1"] for t in left)
            if gap < 14.0:
                merged_txt = " ".join(t["text"] for t in row)
                classified_rows.append({
                    "kind": "full_cross",
                    "y0": min(t["y0"] for t in row),
                    "line": {
                        "page": pno_1, "col": 0,
                        "x0": min(t["x0"] for t in row), "y0": min(t["y0"] for t in row),
                        "x1": max(t["x1"] for t in row), "y1": max(t["y1"] for t in row),
                        "text": merged_txt, "is_bullet": row[0]["is_bullet"],
                    },
                    "left": [], "right": [],
                })
            else:
                classified_rows.append({"kind": "two_col", "y0": min(t["y0"] for t in row), "left": left, "right": right})
        elif left:
            classified_rows.append({"kind": "left_only", "y0": min(t["y0"] for t in row), "left": left, "right": []})
        else:
            classified_rows.append({"kind": "right_only", "y0": min(t["y0"] for t in row), "left": [], "right": right})

    # Merge left/right items on same visual row within same column
    def merge_col_items(items: List[Dict[str, Any]], col: int) -> List[Dict[str, Any]]:
        if not items:
            return []
        items.sort(key=lambda t: (round(t["y0"], 1), round(t["x0"], 1)))
        grouped: List[List[Dict[str, Any]]] = []
        for it in items:
            if not grouped or abs(it["y0"] - grouped[-1][0]["y0"]) > 3.5:
                grouped.append([it])
            else:
                grouped[-1].append(it)
        out: List[Dict[str, Any]] = []
        for g in grouped:
            g.sort(key=lambda t: t["x0"])
            out.append({
                "page": pno_1, "col": col,
                "x0": min(t["x0"] for t in g), "y0": min(t["y0"] for t in g),
                "x1": max(t["x1"] for t in g), "y1": max(t["y1"] for t in g),
                "text": " ".join(t["text"] for t in g),
                "is_bullet": g[0]["is_bullet"],
            })
        return out

    bands: List[Dict[str, Any]] = []
    for i, row in enumerate(classified_rows):
        kind = row["kind"]
        if kind == "full_cross":
            mode = "full"
        elif kind in ("two_col", "right_only"):
            mode = "two_col"
        else:
            prev_mode = bands[-1]["mode"] if bands else None
            next_non_left = None
            for j in range(i + 1, len(classified_rows)):
                if classified_rows[j]["kind"] != "left_only":
                    next_non_left = classified_rows[j]["kind"]
                    break
            if prev_mode == "full":
                y_gap = row["y0"] - bands[-1]["rows"][-1]["y0"]
                if next_non_left in ("two_col", "right_only") and y_gap > 18.0:
                    mode = "two_col"
                else:
                    mode = "full"
            elif next_non_left == "full_cross":
                txt0 = " ".join(t["text"] for t in row["left"])
                starts_q = bool(re.match(r"^(?:QUEST[ÃA]O\s+|\{?)0*\d{1,3}[\.\}\s]", txt0, re.I))
                next_is_full = (i + 1) < len(classified_rows) and classified_rows[i + 1]["kind"] == "full_cross"
                y_to_next = (classified_rows[i + 1]["y0"] - row["y0"]) if next_is_full else 999.0
                mode = "full" if (starts_q or (next_is_full and y_to_next < 16.0)) else "two_col"
            else:
                mode = "two_col"

        if bands and bands[-1]["mode"] == mode:
            bands[-1]["rows"].append(row)
        else:
            bands.append({"mode": mode, "rows": [row]})

    emitted: List[Dict[str, Any]] = []
    for band in bands:
        if band["mode"] == "full":
            for r in band["rows"]:
                if "line" in r:
                    emitted.append(r["line"])
                else:
                    emitted.extend(merge_col_items(r["left"], 0))
        else:
            left_all = [t for r in band["rows"] for t in r["left"]]
            right_all = [t for r in band["rows"] for t in r["right"]]
            emitted.extend(merge_col_items(left_all, 0))
            emitted.extend(merge_col_items(right_all, 1))
    return emitted, []


# ---------------------------------------------------------------------------
# Question & Alternative Segmentation
# ---------------------------------------------------------------------------

def match_question_start(ln: Dict[str, Any], board: str, expected_next: int) -> Optional[Tuple[int, str]]:
    txt = ln["text"].strip()
    if board == "UEPA":
        m = re.match(r"^0*(\d{1,3})\s*[.\-–]\s*(.*)$", txt)
        if not m:
            return None
        num = int(m.group(1))
        rest = m.group(2).strip()
        # UEPA hanging-indent check: qnum protrudes left of body
        is_left = ln["col"] == 0
        if is_left and ln["x0"] > 72.0:
            return None
        if not is_left and (ln["x0"] < 292.0 or ln["x0"] > 348.0):
            return None
        return (num, rest)

    if board == "ENARE":
        if txt.lower() in ENARE_SECTION_HEADERS:
            return None
        # Standalone number on its own line OR number followed by capitalized/parenthesized stem
        m = re.match(r"^0*(\d{1,3})$", txt)
        if m:
            return (int(m.group(1)), "")
        m2 = re.match(r"^0*(\d{1,3})\s+([A-ZÁÉÍÓÚÂÊÔÃÕÇ\(].{10,})$", txt)
        if m2 and ln["x0"] < 360.0:
            return (int(m2.group(1)), m2.group(2).strip())
        return None

    if board in ("USP-SP-2021", "USP-SP-2022"):
        m = re.match(r"^QUEST[ÃA]O\s+0*(\d{1,3})\b[\s:\.\-]*(.*)$", txt, re.I)
        if m:
            return (int(m.group(1)), m.group(2).strip())
        return None

    # USP-SP-2024, 2025, 2026: {01} or 01 (Vision OCR may read {01} or 01)
    m = re.match(r"^\{0*(\d{1,3})\}\s*(.*)$", txt)
    if m:
        return (int(m.group(1)), m.group(2).strip())
    if board == "USP-SP-2024":
        m2 = re.match(r"^0*(\d{1,3})$", txt)
        if m2 and int(m2.group(1)) == expected_next and (ln["x0"] < 65.0 or 300.0 <= ln["x0"] < 340.0):
            return (int(m2.group(1)), "")
    return None


def match_alternative_start(ln: Dict[str, Any], board: str) -> Optional[Tuple[str, str]]:
    txt = ln["text"].strip()
    if board == "UEPA":
        if ln.get("is_bullet"):
            m = re.match(r"^([a-e])\s*(.*)$", txt)
            if m:
                return (m.group(1).upper(), m.group(2).strip())
        m_p = re.match(r"^([a-eA-E])\)\s*(.+)$", txt)
        if m_p:
            return (m_p.group(1).upper(), m_p.group(2).strip())
        return None

    if board == "ENARE":
        m = re.match(r"^\(([A-E])\)\s*(.*)$", txt)
        return (m.group(1).upper(), m.group(2).strip()) if m else None

    if board == "USP-SP-2021":
        m = re.match(r"^([A-D])\.\s*(.*)$", txt)
        return (m.group(1).upper(), m.group(2).strip()) if m else None

    # USP-SP 2022, 2024, 2025, 2026
    m = re.match(r"^\(([A-D])\)\s*(.*)$", txt)
    if not m:
        return None
    rest = m.group(2).strip()
    if re.fullmatch(r"(?:\([A-D]\)\s*)+", rest):
        rest = ""
    return (m.group(1).upper(), rest)


def extract_exam(
    cfg: Dict[str, Any],
    pdf_dir: Path,
    out_dir: Path,
    assets_dir: Path,
    gab_img_dir: Path,
    ocr_cache_dir: Path,
    overrides_map: Dict[str, Dict[int, Dict[str, Any]]],
    dry_run: bool = False,
) -> Dict[str, Any]:
    exam_id = cfg["id"]
    prova_path = pdf_dir / cfg["provaFile"]
    gab_path = pdf_dir / cfg["gabaritoFile"]
    if not prova_path.exists():
        raise FileNotFoundError(f"Missing prova PDF: {prova_path}")
    if not gab_path.exists():
        raise FileNotFoundError(f"Missing gabarito PDF: {gab_path}")

    gabarito, gab_warnings = parse_gabarito_pdf(
        gab_path, cfg, gab_img_dir, overrides_map.get(exam_id, {})
    )

    doc = fitz.open(str(prova_path))
    content_pages, cutoffs = select_content_pages(doc, cfg)
    bullet_fonts = detect_uepa_bullet_fonts(doc, content_pages) if cfg["board"] == "UEPA" else set()

    # Repeated xref detection across content pages
    xref_pages: Counter[int] = Counter()
    for pidx in content_pages:
        for xref in {im[0] for im in doc[pidx].get_images(full=True)}:
            xref_pages[xref] += 1
    repeated_xrefs = {
        x for x, cnt in xref_pages.items()
        if cnt > max(2, int(len(content_pages) * 0.25)) or cnt > 3
    }

    # First pass per page: find tables (classify 3-col lab vs complex visual PNG) + extract ordered lines
    page_tables_lab: Dict[int, List[Tuple[fitz.Rect, List[Dict[str, str]]]]] = {}
    page_tables_vis: Dict[int, List[fitz.Rect]] = {}
    line_stream: List[Dict[str, Any]] = []

    for pidx in content_pages:
        page = doc[pidx]
        pno_1 = pidx + 1
        pw, ph = page.rect.width, page.rect.height
        min_y = ph * cfg["headerRatio"]
        max_y = min(cutoffs[pidx], ph * (1.0 - cfg["footerRatio"])) if pidx in cutoffs else ph * (1.0 - cfg["footerRatio"])

        skip_rects: List[fitz.Rect] = []
        try:
            tabs = page.find_tables(
                vertical_strategy="lines_strict",
                horizontal_strategy="lines_strict",
            ).tables
        except Exception:
            tabs = []
        for tb in tabs:
            tr = fitz.Rect(tb.bbox)
            if tr.y1 < min_y or tr.y0 > max_y:
                continue
            if tr.height > ph * 0.65 or tr.width > pw * 0.94:
                continue
            rows = tb.extract()
            if not rows or len(rows) < 2:
                continue
            # If 2-column (A)..(D) text option table, keep its text in normal extraction instead of cropping as PNG
            if (
                len(rows) in (4, 5)
                and all(len(r) == 2 for r in rows)
                and all(re.fullmatch(r"\(?[A-E]\)?\.?", (r[0] or "").strip()) for r in rows)
                and all(len((r[1] or "").strip()) >= 8 for r in rows)
            ):
                continue
            if is_lab_table(rows):
                lab_rows = table_rows_to_lab_rows(rows)
                if lab_rows:
                    page_tables_lab.setdefault(pno_1, []).append((tr, lab_rows))
                    skip_rects.append(fitz.Rect(tr.x0 - 2, tr.y0 - 2, tr.x1 + 2, tr.y1 + 2))
                    continue
            # Non-lab or complex table -> crop as visual PNG and skip raw table cell text from stem
            if tr.width >= 60 and tr.height >= 28:
                page_tables_vis.setdefault(pno_1, []).append(fitz.Rect(tr.x0 - 6, tr.y0 - 6, tr.x1 + 6, tr.y1 + 6))
                skip_rects.append(fitz.Rect(tr.x0 - 2, tr.y0 - 2, tr.x1 + 2, tr.y1 + 2))

        ordered, _ = extract_page_lines_ordered(
            page, pno_1, cfg, bullet_fonts, skip_rects, ocr_cache_dir, cutoffs.get(pidx)
        )
        line_stream.extend(ordered)

    # Segment line_stream into questions + shared vignettes
    questions_raw: List[Dict[str, Any]] = []
    shared_vignettes: List[Dict[str, Any]] = []
    active_shared: Optional[Dict[str, Any]] = None
    cur_q: Optional[Dict[str, Any]] = None
    expected_next = 1
    q_anchors: Dict[int, List[Tuple[float, int, int]]] = {}  # pno_1 -> [(y0, col, qnum)]

    idx = 0
    while idx < len(line_stream):
        ln = line_stream[idx]
        txt = ln["text"].strip()
        if not txt:
            idx += 1
            continue
        if cfg["board"] == "ENARE" and txt.lower() in ENARE_SECTION_HEADERS:
            idx += 1
            continue

        # Check shared vignette banner (e.g., TEXTO PARA AS QUESTÕES 01 E 02, or singular wrapped across 2 lines)
        sv_range = parse_shared_vignette_banner(txt)
        consumed_pair = False
        next_ln: Optional[Dict[str, Any]] = None
        next_txt = ""
        if sv_range is None and idx + 1 < len(line_stream):
            cand = line_stream[idx + 1]
            cand_txt = cand["text"].strip()
            if (
                cand_txt
                and cand["page"] == ln["page"]
                and cand["col"] == ln["col"]
                and not match_question_start(cand, cfg["board"], expected_next)
                and not match_alternative_start(cand, cfg["board"])
                and parse_shared_vignette_banner(cand_txt) is None
            ):
                pair_range = parse_shared_vignette_banner(f"{txt} {cand_txt}")
                if pair_range is not None:
                    sv_range = pair_range
                    consumed_pair = True
                    next_ln = cand
                    next_txt = cand_txt

        if sv_range is not None:
            s_num, e_num = sv_range
            # If the banner appears inside an already-open question BEFORE the next question starts, close cur_q.
            # When the banner is repeated inline inside cur_q (e.g. USP-SP 2021 OsceLabs), keep it inside cur_q!
            if cur_q is None or s_num >= expected_next:
                if cur_q is not None:
                    questions_raw.append(cur_q)
                    cur_q = None
                sv_lines = [txt, next_txt] if consumed_pair else [txt]
                sv_spans = (
                    [
                        (ln["page"], ln["col"], ln["y0"], ln["y1"]),
                        (next_ln["page"], next_ln["col"], next_ln["y0"], next_ln["y1"]),
                    ]
                    if consumed_pair and next_ln is not None
                    else [(ln["page"], ln["col"], ln["y0"], ln["y1"])]
                )
                active_shared = {
                    "start": s_num, "end": e_num,
                    "lines": sv_lines,
                    "spans": sv_spans,
                }
                idx += 2 if consumed_pair else 1
                continue

        m_q = match_question_start(ln, cfg["board"], expected_next)
        if m_q:
            qnum, rest = m_q
            is_new = False
            if 1 <= qnum <= cfg["expectedCount"]:
                if qnum == expected_next:
                    if cur_q is None:
                        is_new = True
                    elif (
                        len(cur_q["alt_lines"]) >= 2
                        or qnum > 5
                        or ln["page"] > cur_q["sourcePdfPage"]
                        or cfg["board"] != "UEPA"
                    ):
                        is_new = True
                    elif len(cur_q["alt_lines"]) == 0 and len(rest) >= 20:
                        is_new = True
                elif cur_q is not None and expected_next < qnum <= expected_next + 2 and len(cur_q["alt_lines"]) >= 2:
                    is_new = True

            if is_new:
                if active_shared is not None:
                    shared_vignettes.append(active_shared)
                    active_shared = None
                if cur_q is not None:
                    questions_raw.append(cur_q)
                cur_q = {
                    "numeroOriginal": qnum,
                    "sourcePdfPage": ln["page"],
                    "endPdfPage": ln["page"],
                    "stem_lines": [rest] if rest else [],
                    "alt_lines": {},
                    "current_alt": None,
                    "spans": [(ln["page"], ln["col"], ln["y0"], ln["y1"])],
                }
                expected_next = qnum + 1
                q_anchors.setdefault(ln["page"], []).append((ln["y0"], ln["col"], qnum))
                idx += 1
                continue

        if active_shared is not None:
            active_shared["lines"].append(txt)
            active_shared["spans"].append((ln["page"], ln["col"], ln["y0"], ln["y1"]))
            idx += 1
            continue

        if cur_q is None:
            idx += 1
            continue

        cur_q["endPdfPage"] = ln["page"]
        cur_q["spans"].append((ln["page"], ln["col"], ln["y0"], ln["y1"]))

        m_a = match_alternative_start(ln, cfg["board"])
        if m_a:
            letter, alt_text = m_a
            if letter == "A" or (cur_q["current_alt"] is not None and letter in "BCDE"):
                cur_q["current_alt"] = letter
                cur_q["alt_lines"].setdefault(letter, [])
                if alt_text:
                    cur_q["alt_lines"][letter].append(alt_text)
                idx += 1
                continue

        if cur_q["current_alt"] is not None:
            cur_q["alt_lines"][cur_q["current_alt"]].append(txt)
        else:
            cur_q["stem_lines"].append(txt)
        idx += 1

    if active_shared is not None:
        shared_vignettes.append(active_shared)
    if cur_q is not None:
        questions_raw.append(cur_q)

    q_by_num: Dict[int, Dict[str, Any]] = {q["numeroOriginal"]: q for q in questions_raw}

    # Propagate shared vignettes (text & spans) to all questions in [start..end]
    for sv in shared_vignettes:
        sv_text = join_lines_portuguese(sv["lines"])
        for qn in range(sv["start"], sv["end"] + 1):
            if qn in q_by_num:
                q_by_num[qn].setdefault("shared_texts", []).append(sv_text)
                q_by_num[qn].setdefault("shared_spans", []).extend(sv["spans"])

    # Anchor lab tables & visual regions (raster images + complex tables + vector diagrams) to questions
    q_lab_tables: Dict[int, List[Dict[str, str]]] = {}
    q_vis_regions: Dict[int, List[Tuple[int, fitz.Rect]]] = {}  # qnum -> [(pno_1, rect)]

    last_active_q = 1
    for pidx in content_pages:
        page = doc[pidx]
        pno_1 = pidx + 1
        pw, ph = page.rect.width, page.rect.height
        min_y = ph * cfg["headerRatio"]
        max_y = min(cutoffs[pidx], ph * (1.0 - cfg["footerRatio"])) if pidx in cutoffs else ph * (1.0 - cfg["footerRatio"])
        mid_x = pw / 2.0

        anchors = q_anchors.get(pno_1, [])
        # Determine owning question for a rect on this page
        def find_owner(r: fitz.Rect) -> int:
            r_col = 0 if (cfg["layoutMode"] == "1col" or (r.x0 + r.x1) / 2.0 < mid_x) else 1
            # Check if rect belongs to a shared vignette span on this page first!
            for sv in shared_vignettes:
                for sp_p, sp_col, sp_y0, sp_y1 in sv["spans"]:
                    if sp_p == pno_1 and (cfg["layoutMode"] == "1col" or sp_col == r_col) and sp_y0 - 20 <= r.y0 <= sp_y1 + 250:
                        # Check no question anchor in the same column lies between sp_y0 and r.y0
                        if not any(
                            sp_y0 < ay0 <= r.y0 + 10
                            for ay0, acol, _ in anchors
                            if (cfg["layoutMode"] == "1col" or acol == r_col)
                        ):
                            return -sv["start"]  # negative sentinel for shared vignette
            if not anchors:
                return last_active_q
            if cfg["layoutMode"] == "1col" or len({a[1] for a in anchors}) == 1:
                owner = last_active_q
                for ay0, _, qn in sorted(anchors, key=lambda t: t[0]):
                    if ay0 <= r.y0 + 18.0:
                        owner = qn
                    else:
                        break
                return owner
            # 2-column page: match by column if rect does not cross gutter
            col_anchors = sorted([a for a in anchors if a[1] == r_col], key=lambda t: t[0])
            if col_anchors:
                # Before first anchor in col 1 -> last anchor of col 0 (or last_active_q)
                col0_anchors = sorted([a for a in anchors if a[1] == 0], key=lambda t: t[0])
                fallback_owner = col0_anchors[-1][2] if (r_col == 1 and col0_anchors) else last_active_q
                owner = fallback_owner
                for ay0, _, qn in col_anchors:
                    if ay0 <= r.y0 + 18.0:
                        owner = qn
                    else:
                        break
                return owner
            owner = last_active_q
            for ay0, _, qn in sorted(anchors, key=lambda t: t[0]):
                if ay0 <= r.y0 + 18.0:
                    owner = qn
                else:
                    break
            return owner

        # Assign lab tables
        for tr, lrows in page_tables_lab.get(pno_1, []):
            own = find_owner(tr)
            if own < 0:
                sv_start = -own
                for sv in shared_vignettes:
                    if sv["start"] == sv_start:
                        for qn in range(sv["start"], sv["end"] + 1):
                            q_lab_tables.setdefault(qn, []).extend(lrows)
            else:
                q_lab_tables.setdefault(own, []).extend(lrows)

        # Collect visual rects: raster images + complex tables + vector graphics
        page_vis: List[Tuple[fitz.Rect, Optional[int]]] = []
        for info in page.get_image_info(xrefs=True):
            xref = info.get("xref", 0)
            if xref in repeated_xrefs:
                continue
            w_px, h_px = info.get("width", 0), info.get("height", 0)
            if w_px < 80 or h_px < 60:
                continue
            r = fitz.Rect(info["bbox"])
            if r.y1 < min_y or r.y0 > max_y:
                continue
            if r.width < 50 or r.height < 35 or (r.width * r.height) < 3500:
                continue
            if r.width > pw * 0.94 and r.height > ph * 0.90:
                continue
            explicit_own = USP_SP_2021_XREF_MAP.get((pno_1, xref)) if cfg["board"] == "USP-SP-2021" else None
            page_vis.append((fitz.Rect(r.x0 - 4, r.y0 - 4, r.x1 + 4, r.y1 + 4), explicit_own))

        vis_tables = page_tables_vis.get(pno_1, [])
        for vt in vis_tables:
            page_vis.append((vt, None))

        exclude_vec = [vr for vr, _ in page_vis] + [tr for tr, _ in page_tables_lab.get(pno_1, [])]
        for vc in detect_vector_clusters(page, min_y, max_y, exclude_vec):
            page_vis.append((vc, None))

        # Group visual rects by owner, merge adjacent rects, and attach in reading order (col, y0)
        by_owner_rects: Dict[int, List[fitz.Rect]] = {}
        for vr, explicit_own in page_vis:
            own = explicit_own if explicit_own is not None else find_owner(vr)
            by_owner_rects.setdefault(own, []).append(vr)

        for own, rlist in by_owner_rects.items():
            merged = merge_nearby_visual_rects(rlist, pad=18.0)
            merged.sort(
                key=lambda mr: (
                    0 if (cfg["layoutMode"] == "1col" or mr.width > pw * 0.55 or (mr.x0 + mr.x1) / 2.0 < mid_x) else 1,
                    round(mr.y0, 1),
                    round(mr.x0, 1),
                )
            )
            if own < 0:
                sv_start = -own
                for sv in shared_vignettes:
                    if sv["start"] == sv_start:
                        for qn in range(sv["start"], sv["end"] + 1):
                            for mr in merged:
                                q_vis_regions.setdefault(qn, []).append((pno_1, mr))
            else:
                for mr in merged:
                    q_vis_regions.setdefault(own, []).append((pno_1, mr))

        if anchors:
            # Update last_active_q to highest question number on this page
            last_active_q = max(a[2] for a in anchors)

    # Render & stitch clinical PNGs via native fitz.Pixmap
    img_dir = assets_dir / exam_id
    if not dry_run:
        img_dir.mkdir(parents=True, exist_ok=True)
        for old_png in img_dir.glob("*.png"):
            old_png.unlink()

    q_clinical_img: Dict[int, Dict[str, str]] = {}
    saved_png_count = 0
    warnings: List[str] = list(gab_warnings)

    for qnum, regions in sorted(q_vis_regions.items()):
        pixmaps: List[fitz.Pixmap] = []
        for pno_1, rect in regions:
            page = doc[pno_1 - 1]
            clip = rect & page.rect
            if clip.width < 10 or clip.height < 10:
                continue
            pix = page.get_pixmap(clip=clip, dpi=200)
            if not is_pixmap_blank(pix):
                pixmaps.append(pix)
        if not pixmaps:
            continue
        final_pix = stitch_pixmaps_vertical(pixmaps, gap=12)
        aspect = compute_aspect_ratio(final_pix.width, final_pix.height)
        if not dry_run:
            out_png = img_dir / f"q{qnum:03d}.png"
            final_pix.save(str(out_png))
        saved_png_count += 1
        q_clinical_img[qnum] = {
            "url": f"/assets/exams/{exam_id}/q{qnum:03d}.png",
            "modality": "Imagem Clínica",
            "caption": f"Figura clínica — {cfg['label']} Q{qnum:03d}",
            "aspectRatio": aspect,
        }

    doc.close()

    # Assemble output questions in official sequential order
    extracted_questions: List[Dict[str, Any]] = []
    for q in sorted(questions_raw, key=lambda x: x["numeroOriginal"]):
        qnum = q["numeroOriginal"]
        gab_info = gabarito.get(qnum)
        anulada = bool(gab_info["anulada"]) if gab_info else False
        gab_letter = gab_info["gabarito"] if gab_info else "A"

        stem_main = join_lines_portuguese(q["stem_lines"])
        shared_parts = q.get("shared_texts") or []
        if shared_parts:
            # Avoid duplicating if already present in stem_main (e.g. USP-SP 2021 OsceLabs)
            non_dup = [sp for sp in shared_parts if sp[:50].lower() not in stem_main[:80].lower()]
            enunciado = "\n\n".join(non_dup + ([stem_main] if stem_main else [])).strip()
        else:
            enunciado = stem_main

        if cfg["board"] == "USP-SP-2024":
            enunciado = (
                enunciado.replace("HCO з:", "HCO3:")
                .replace("pCOz:", "pCO2:")
                .replace("77 †L", "77 fL")
                .replace("Na†:", "Na+:")
                .replace("K*:", "K+:")
                .replace("¿Doutora", "\"Doutora")
                .replace("¿ele", "\"ele")
                .replace("cotistai.", "cotista\".")
            )

        alts: List[Dict[str, str]] = []
        for letter in ["A", "B", "C", "D", "E"][: cfg["expectedAlts"]]:
            if letter in q["alt_lines"]:
                txt = join_lines_portuguese(q["alt_lines"][letter])
                if cfg["board"] == "USP-SP-2024" and qnum == 108:
                    if letter == "A" and txt == "1.":
                        txt = "I."
                    elif letter == "C" and txt == ".":
                        txt = "III."
                if not txt and qnum in q_clinical_img:
                    txt = f"Alternativa {letter} (consultar imagem clínica)"
                alts.append({"letter": letter, "text": txt})

        # Image-only options placeholder (ONLY when figure exists and options are genuinely visual in PDF)
        if len(alts) < cfg["expectedAlts"] and qnum in q_clinical_img:
            existing = {a["letter"] for a in alts}
            for letter in ["A", "B", "C", "D", "E"][: cfg["expectedAlts"]]:
                if letter not in existing:
                    alts.append({"letter": letter, "text": f"Alternativa {letter} (consultar imagem clínica)"})
            alts.sort(key=lambda a: a["letter"])
            warnings.append(f"Q{qnum}: populated image-only option placeholders (total {len(alts)})")

        if not gab_info:
            warnings.append(f"Q{qnum}: missing gabarito")
        if len(enunciado) < 20:
            warnings.append(f"Q{qnum}: short stem ({len(enunciado)} chars)")
        expected_seq = ["A", "B", "C", "D", "E"][: len(alts)]
        min_alts = 2 if anulada else cfg["expectedAlts"]
        if len(alts) < min_alts or [a["letter"] for a in alts] != expected_seq:
            warnings.append(f"Q{qnum}: alternative order/count issue ({[a['letter'] for a in alts]})")

        sig = enunciado + "|" + "|".join(f"{a['letter']}:{a['text']}" for a in alts)
        rec: Dict[str, Any] = {
            "id": f"{cfg['idPrefix']}{qnum:03d}",
            "code": f"{cfg['codePrefix']}-{qnum:04d}",
            "numeroOriginal": qnum,
            "enunciado": enunciado,
            "alternativas": alts,
            "gabaritoOficial": "A" if anulada else gab_letter,
            "anulada": anulada,
            "banca": cfg["banca"],
            "instituicao": cfg["instituicao"],
            "estado": cfg["estado"],
            "regiao": cfg["regiao"],
            "ano": cfg["ano"],
            "tipoProva": cfg["tipoProva"],
            "provaId": exam_id,
            "sourceBatch": f"batch-10-2026:{exam_id}",
            "sourcePdfPage": q["sourcePdfPage"],
            "hasPdfFigure": qnum in q_clinical_img,
            "hashConteudo": hashlib.sha256(sig.encode("utf-8")).hexdigest()[:16],
        }
        if gab_info and len(gab_info.get("accepted", [])) > 1:
            rec["acceptedAnswers"] = gab_info["accepted"]
        if qnum in q_clinical_img:
            rec["clinicalImage"] = q_clinical_img[qnum]
        if qnum in q_lab_tables:
            rec["labTable"] = q_lab_tables[qnum]

        extracted_questions.append(rec)

    payload = {
        "meta": {k: v for k, v in cfg.items()},
        "gabaritoCount": len(gabarito),
        "questionCount": len(extracted_questions),
        "activeCount": sum(1 for x in extracted_questions if not x["anulada"]),
        "annulledCount": sum(1 for x in extracted_questions if x["anulada"]),
        "imageQuestionsCount": sum(1 for x in extracted_questions if x["hasPdfFigure"]),
        "tableQuestionsCount": sum(1 for x in extracted_questions if "labTable" in x),
        "savedImagesCount": saved_png_count,
        "warnings": warnings,
        "questions": extracted_questions,
    }

    if not dry_run:
        out_dir.mkdir(parents=True, exist_ok=True)
        out_file = out_dir / f"{exam_id}.json"
        out_file.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    return payload


def load_overrides(path: Optional[Path]) -> Dict[str, Dict[int, Dict[str, Any]]]:
    if not path or not path.exists():
        return {}
    raw = json.loads(path.read_text(encoding="utf-8"))
    out: Dict[str, Dict[int, Dict[str, Any]]] = {}
    for exam_id, mapping in raw.items():
        exam_map: Dict[int, Dict[str, Any]] = {}
        for k, v in mapping.items():
            qn = int(k)
            val = str(v).strip().upper()
            if val in ("ANULADA", "*", "X"):
                exam_map[qn] = {"anulada": True, "gabarito": "A", "accepted": []}
            else:
                exam_map[qn] = {"anulada": False, "gabarito": val, "accepted": [val]}
        out[exam_id] = exam_map
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description="Deterministic PyMuPDF extractor for 10 MedR1 batch exams")
    parser.add_argument("--exam", action="append", default=[], help="Exam ID(s), comma-separated or 'all'")
    parser.add_argument("--pdf-dir", type=Path, default=DEFAULT_PDF_DIR)
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_OUT_DIR)
    parser.add_argument("--assets-dir", type=Path, default=DEFAULT_ASSETS_DIR)
    parser.add_argument("--gabarito-img-dir", type=Path, default=DEFAULT_GAB_IMG_DIR)
    parser.add_argument("--ocr-cache-dir", type=Path, default=DEFAULT_OCR_CACHE_DIR)
    parser.add_argument("--gabarito-overrides", type=Path, default=None)
    parser.add_argument("--caderno", type=str, default=None, help="Optional caderno hint override")
    parser.add_argument("--dry-run", action="store_true", help="Parse and print diagnostics without writing files")
    args = parser.parse_args()

    selected_ids: List[str] = []
    if not args.exam or "all" in args.exam:
        selected_ids = [e["id"] for e in EXAMS]
    else:
        for item in args.exam:
            for part in item.split(","):
                part = part.strip()
                if part == "all":
                    selected_ids = [e["id"] for e in EXAMS]
                elif part in EXAMS_BY_ID:
                    if part not in selected_ids:
                        selected_ids.append(part)
                else:
                    sys.exit(f"Unknown exam id: {part}. Valid: {list(EXAMS_BY_ID.keys())}")

    overrides = load_overrides(args.gabarito_overrides)
    total_q = 0
    total_expected = 0

    for eid in selected_ids:
        cfg = dict(EXAMS_BY_ID[eid])
        if args.caderno:
            cfg["cadernoHint"] = args.caderno
        res = extract_exam(
            cfg,
            pdf_dir=args.pdf_dir,
            out_dir=args.out_dir,
            assets_dir=args.assets_dir,
            gab_img_dir=args.gabarito_img_dir,
            ocr_cache_dir=args.ocr_cache_dir,
            overrides_map=overrides,
            dry_run=args.dry_run,
        )
        total_q += res["questionCount"]
        total_expected += cfg["expectedCount"]
        print(
            f"  {eid:16s} | Qs={res['questionCount']:3d}/{cfg['expectedCount']:3d} "
            f"(active={res['activeCount']:3d}, annulled={res['annulledCount']:2d}) "
            f"| gab={res['gabaritoCount']:3d} | imgs={res['imageQuestionsCount']:2d} "
            f"| labTables={res['tableQuestionsCount']:2d} | warnings={len(res['warnings'])}"
        )
        if res["warnings"]:
            for w in res["warnings"][:8]:
                print(f"    [WARN] {w}")

    print(f"Total extracted: {total_q}/{total_expected}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
