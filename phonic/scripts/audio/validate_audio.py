"""
Automated Acoustic & Integrity Validator for EdTechra Kokoro Phonics Audio.

Checks existence, MP3 decoding via ffmpeg, file size, duration, silence ratio,
RMS dBFS, peak clipping (>= 0.99), duplicate SHA-256 hashes, and curriculum coverage,
then emits PHONICS_AUDIO_QA_REPORT.md.
"""
from __future__ import annotations

import hashlib
import json
import pathlib
import shutil
import subprocess
import sys

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[2]
AUDIO_ROOT = ROOT / "public" / "audio" / "phonics"
MANIFEST_PATH = AUDIO_ROOT / "manifest.json"
REPORT_PATH = ROOT / "PHONICS_AUDIO_QA_REPORT.md"

FFMPEG_BIN = (
    shutil.which("ffmpeg")
    or r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"
)


def decode_mp3_pcm(path: pathlib.Path, sr: int = 24000) -> np.ndarray:
    cmd = [
        FFMPEG_BIN,
        "-v",
        "error",
        "-i",
        str(path),
        "-f",
        "s16le",
        "-ac",
        "1",
        "-ar",
        str(sr),
        "-",
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True)
    return np.frombuffer(res.stdout, dtype=np.int16).astype(np.float32) / 32768.0


def main() -> int:
    if not MANIFEST_PATH.exists():
        print(f"ERROR: Missing manifest at {MANIFEST_PATH}")
        return 1

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    items: dict = manifest.get("items", {})
    if not items:
        print("ERROR: Manifest contains zero items.")
        return 1

    missing_files = []
    empty_files = []
    clipping_files = []
    silent_files = []
    short_or_long = []
    hashes_by_cat: dict[tuple[str, str], list[str]] = {}
    status_counts: dict[str, int] = {}
    category_counts: dict[str, int] = {}
    durations: list[float] = []
    pure_phoneme_rows: list[str] = []

    for item_id, rec in sorted(items.items()):
        cat = rec["category"]
        status = rec["status"]
        status_counts[status] = status_counts.get(status, 0) + 1
        category_counts[cat] = category_counts.get(cat, 0) + 1

        if status == "NOT GENERATED":
            continue

        rel_url = rec["url"].lstrip("/")
        file_path = ROOT / "public" / rel_url
        if not file_path.exists():
            missing_files.append(item_id)
            continue

        fsize = file_path.stat().st_size
        if fsize < 500:
            empty_files.append((item_id, fsize))

        if file_path.suffix.lower() != ".mp3":
            empty_files.append((item_id, f"bad-ext:{file_path.suffix}"))

        h = hashlib.sha256(file_path.read_bytes()).hexdigest()
        hashes_by_cat.setdefault((cat, h), []).append(item_id)

        pcm = decode_mp3_pcm(file_path)
        dur = len(pcm) / 24000.0
        durations.append(dur)
        peak = float(np.max(np.abs(pcm))) if len(pcm) else 0.0
        rms = float(np.sqrt(np.mean(pcm**2))) if len(pcm) else 0.0
        rms_db = float(20 * np.log10(max(rms, 1e-6)))
        silent_ratio = float(np.mean(np.abs(pcm) < 0.005)) if len(pcm) else 1.0

        if peak >= 0.99:
            clipping_files.append((item_id, round(peak, 3)))
        if rms < 0.004 or silent_ratio > 0.92:
            silent_files.append((item_id, round(rms, 4), round(silent_ratio, 2)))
        if dur < 0.04 or (cat == "pure-phonemes" and dur > 1.2):
            short_or_long.append((item_id, round(dur, 3)))

        if cat == "pure-phonemes":
            pure_phoneme_rows.append(
                f"| `{rec['label']}` | `{rec.get('phoneme', '')}` | `{rec.get('kind', '')}` | `{dur:.2f}s` | `{peak:.2f}` | `{rms_db:.1f} dB` | `{status}` |"
            )

    duplicates = {f"{cat}:{h[:10]}": ids for (cat, h), ids in hashes_by_cat.items() if len(ids) > 1}

    lines = [
        "# EdTechra Phonics Audio QA Report",
        "",
        f"- **Generated At:** {manifest.get('generatedAt', '')}",
        f"- **Engine / Language / Voice:** `{manifest.get('engine')}` / `{manifest.get('language')}` / `{manifest.get('selectedVoice')}`",
        f"- **Total Tracked Assets:** {len(items)}",
        f"- **Missing Files:** {len(missing_files)}",
        f"- **Undersized / Format Issues:** {len(empty_files)}",
        f"- **Clipped Files (`peak >= 0.99`):** {len(clipping_files)}",
        f"- **Near-Silent Files:** {len(silent_files)}",
        f"- **Duration Outliers:** {len(short_or_long)}",
        f"- **Duplicate Audio Hashes:** {len(duplicates)}",
        "",
        "> **Important Note:** Automated acoustic validation confirms file existence, format, duration, signal amplitude, clipping, and deduplication, **but cannot replace human listening review**. All isolated `pure-phonemes` remain flagged `REVIEW REQUIRED` until verified and approved by a human reviewer in the Audio Review Studio.",
        "",
        "## Category Breakdown",
        "| Category | Asset Count |",
        "|---|---|",
    ]
    for cat, cnt in sorted(category_counts.items()):
        lines.append(f"| `{cat}` | {cnt} |")

    lines += [
        "",
        "## Status Breakdown",
        "| Review Status | Count |",
        "|---|---|",
    ]
    for st, cnt in sorted(status_counts.items()):
        lines.append(f"| `{st}` | {cnt} |")

    if duplicates:
        lines += ["", "## Duplicate Hashes Found", *[f"- `{k}`: {v}" for k, v in duplicates.items()]]
    if clipping_files:
        lines += ["", "## Clipped Files", *[f"- `{x}`" for x in clipping_files]]
    if silent_files:
        lines += ["", "## Silent / Weak Signal Files", *[f"- `{x}`" for x in silent_files]]
    if short_or_long:
        lines += ["", "## Duration Outliers", *[f"- `{x}`" for x in short_or_long]]

    lines += [
        "",
        "## Pure Phonemes Acoustic Summary",
        "| Grapheme | Phoneme | Class | Duration | Peak | RMS | Review Status |",
        "|---|---|---|---|---|---|---|",
        *pure_phoneme_rows,
        "",
    ]

    REPORT_PATH.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {REPORT_PATH}")
    print(
        f"Summary: total={len(items)} missing={len(missing_files)} clipped={len(clipping_files)} "
        f"silent={len(silent_files)} empty={len(empty_files)}"
    )

    if missing_files or empty_files:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
