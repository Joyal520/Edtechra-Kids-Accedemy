"""Crop the 10 Stage 4 2x2 picture recognition PNG grids into 40 clean WebP files."""
from pathlib import Path
import shutil
import subprocess

RAW_DIR = Path(
    r"C:\Users\hecsb\.gemini\antigravity\brain\0d275d39-8086-4048-bf8e-d2d3abe75a6d\scratch\stage4_raw"
)
OUT_DIR = Path(
    r"c:\Users\hecsb\OneDrive\Desktop\phonic\public\assets\phonics\stage-4\picture-recognition"
)

QUADRANTS = {
    "top_left": "crop=496:496:8:8",
    "top_right": "crop=496:496:520:8",
    "bottom_left": "crop=496:496:8:520",
    "bottom_right": "crop=496:496:520:520",
}

GRID_ITEMS = [
    ("01_zip.png", "zip", "top_right"),
    ("02_van.png", "van", "bottom_left"),
    ("03_fox.png", "fox", "top_left"),
    ("04_yak.png", "yak", "bottom_right"),
    ("05_wet.png", "wet", "top_right"),
    ("06_web.png", "web", "bottom_left"),
    ("07_yam.png", "yam", "top_left"),
    ("08_ring.png", "ring", "bottom_right"),
    ("09_flag.png", "flag", "bottom_right"),
    ("10_frog.png", "frog", "top_left"),
]


def find_ffmpeg() -> str:
    found = shutil.which("ffmpeg")
    if found:
        return found
    winget = Path.home() / "AppData/Local/Microsoft/WinGet/Links/ffmpeg.exe"
    if winget.exists():
        return str(winget)
    raise FileNotFoundError("ffmpeg not found on PATH or WinGet Links")


def main() -> None:
    ffmpeg = find_ffmpeg()
    for filename, word, target_quadrant in GRID_ITEMS:
        src = RAW_DIR / filename
        if not src.exists():
            raise FileNotFoundError(f"Missing source grid: {src}")
        word_dir = OUT_DIR / word
        word_dir.mkdir(parents=True, exist_ok=True)

        distractor_idx = 1
        for quad_name, crop_filter in QUADRANTS.items():
            if quad_name == target_quadrant:
                out_path = word_dir / f"{word}.webp"
            else:
                out_path = word_dir / f"distractor-{distractor_idx}.webp"
                distractor_idx += 1

            vf = f"{crop_filter},scale=384:384:flags=lanczos"
            cmd = [
                ffmpeg,
                "-y",
                "-i",
                str(src),
                "-vf",
                vf,
                "-c:v",
                "libwebp",
                "-q:v",
                "85",
                str(out_path),
            ]
            subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"Cropped {filename} -> {word_dir}")


if __name__ == "__main__":
    main()
