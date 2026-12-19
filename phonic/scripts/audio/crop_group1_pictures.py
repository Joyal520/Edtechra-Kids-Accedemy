"""
Crop the 10 Group 1 2x2 grid illustrations into 40 optimized WebP files
under public/assets/phonics/stage-2/group-1/picture-recognition/<word>/.
"""
from __future__ import annotations

import pathlib
import shutil
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW_DIR = pathlib.Path(
    r"C:\Users\hecsb\.gemini\antigravity\brain\0d275d39-8086-4048-bf8e-d2d3abe75a6d\scratch\group1_raw"
)
OUT_BASE = ROOT / "public" / "assets" / "phonics" / "stage-2" / "group-1" / "picture-recognition"

FFMPEG_BIN = (
    shutil.which("ffmpeg")
    or r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"
)

# Quadrant crop boxes for 1024x1024 grids (cleanly excludes center divider lines & outer borders)
QUADRANTS = {
    "TL": "crop=496:496:8:8",
    "TR": "crop=496:496:520:8",
    "BL": "crop=496:496:8:520",
    "BR": "crop=496:496:520:520",
}

# Verified visually from each 2x2 grid image
TARGET_QUADRANT = {
    "cat": "TR",
    "can": "BL",
    "hat": "BR",
    "hen": "TL",
    "ham": "BL",
    "man": "TR",
    "map": "TL",
    "mad": "BR",
    "hit": "BR",
    "met": "BL",
}

WORDS = ["cat", "can", "hat", "hen", "ham", "man", "map", "mad", "hit", "met"]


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
    total = 0
    for word in WORDS:
        src = RAW_DIR / f"group1_picture_{word}.jpg"
        if not src.exists():
            raise FileNotFoundError(f"Missing raw grid image: {src}")
        target_q = TARGET_QUADRANT[word]
        word_dir = OUT_BASE / word

        # Target image
        crop_to_webp(src, QUADRANTS[target_q], word_dir / f"{word}.webp")
        total += 1

        # Three distractor images
        d_idx = 1
        for q in ("TL", "TR", "BL", "BR"):
            if q == target_q:
                continue
            crop_to_webp(src, QUADRANTS[q], word_dir / f"distractor-{d_idx}.webp")
            d_idx += 1
            total += 1

    print(f"Successfully generated {total} WebP assets in {OUT_BASE}")


if __name__ == "__main__":
    main()
