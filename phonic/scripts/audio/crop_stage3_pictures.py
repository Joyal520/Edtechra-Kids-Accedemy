"""
Crop the 10 Stage 3 Final Picture Recognition 2x2 PNG grids (using questions.json)
into 40 optimized 384x384 WebP files under:
  public/assets/phonics/stage-3/picture-recognition/<word>/
"""
from __future__ import annotations

import json
import pathlib
import shutil
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW_DIR = pathlib.Path(
    r"C:\Users\hecsb\.gemini\antigravity\brain\0d275d39-8086-4048-bf8e-d2d3abe75a6d\scratch\stage3_raw"
)
OUT_BASE = ROOT / "public" / "assets" / "phonics" / "stage-3" / "picture-recognition"

FFMPEG_BIN = (
    shutil.which("ffmpeg")
    or r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"
)

QUADRANTS = {
    "top_left": "crop=512:512:0:0",
    "top_right": "crop=512:512:512:0",
    "bottom_left": "crop=512:512:0:512",
    "bottom_right": "crop=512:512:512:512",
}


def crop_to_webp(src: pathlib.Path, crop_filter: str, dest: pathlib.Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            FFMPEG_BIN,
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(src),
            "-vf",
            f"{crop_filter},scale=384:384:flags=lanczos",
            "-c:v",
            "libwebp",
            "-q:v",
            "85",
            str(dest),
        ],
        check=True,
    )


def main() -> None:
    meta = json.loads((RAW_DIR / "questions.json").read_text(encoding="utf-8"))
    total = 0
    for q in meta["questions"]:
        word = q["word"].lower()
        src = RAW_DIR / q["image"]
        correct_pos = q["correct_position"]
        word_dir = OUT_BASE / word

        crop_to_webp(src, QUADRANTS[correct_pos], word_dir / f"{word}.webp")
        total += 1

        d_idx = 1
        for pos in ("top_left", "top_right", "bottom_left", "bottom_right"):
            if pos == correct_pos:
                continue
            crop_to_webp(src, QUADRANTS[pos], word_dir / f"distractor-{d_idx}.webp")
            d_idx += 1
            total += 1

    print(f"Successfully cropped {total} Stage 3 WebP assets into {OUT_BASE}")


if __name__ == "__main__":
    main()
