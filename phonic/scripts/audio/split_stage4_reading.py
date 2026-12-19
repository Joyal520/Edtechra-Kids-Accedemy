"""Split supplied Stage 4 reading WAVs into sentence, poem, and missing word MP3s."""
from pathlib import Path
import shutil
import subprocess

UPLOAD_DIR = Path(
    r"C:\Users\hecsb\.gemini\antigravity\brain\0d275d39-8086-4048-bf8e-d2d3abe75a6d\.user_uploaded"
)
OUT_DIR = Path(
    r"c:\Users\hecsb\OneDrive\Desktop\phonic\public\assets\phonics\stage-4\reading"
)

SENTENCES_WAV = UPLOAD_DIR / "uploaded_media_0_1795774295151.wav"
POEM_WAV = UPLOAD_DIR / "uploaded_media_1_1795774295151.wav"
FROG_POEM_WAV = UPLOAD_DIR / "uploaded_media_1795776223189.wav"

SENTENCE_CLIPS = [
    ("sentence-1.mp3", 0.00, 2.75),
    ("sentence-2.mp3", 4.40, 7.20),
    ("sentence-3.mp3", 8.90, 11.55),
    ("sentence-4.mp3", 13.15, 15.70),
    ("sentence-5.mp3", 17.25, 20.55),
]

POEM_CLIPS = [
    ("poem-line-1.mp3", 0.00, 4.05),
    ("poem-line-2.mp3", 5.70, 9.55),
    ("poem-line-3.mp3", 10.75, 13.85),
    ("poem-line-4.mp3", 14.75, 18.40),
]

FROG_POEM_CLIPS = [
    ("frog-poem-line-1.mp3", 0.00, 4.15),
    ("frog-poem-line-2.mp3", 5.20, 9.15),
    ("frog-poem-line-3.mp3", 10.30, 14.32),
    ("frog-poem-line-4.mp3", 15.20, 18.30),
]

WORD_CLIPS = [
    (SENTENCES_WAV, "wet.mp3", 1.88, 2.68),
    (SENTENCES_WAV, "fox.mp3", 9.36, 10.06),
    (SENTENCES_WAV, "frog.mp3", 17.64, 18.28),
    (POEM_WAV, "a.mp3", 0.00, 0.36),
    (FROG_POEM_WAV, "swim.mp3", 8.25, 9.12),
]


def find_ffmpeg() -> str:
    found = shutil.which("ffmpeg")
    if found:
        return found
    winget = Path.home() / "AppData/Local/Microsoft/WinGet/Links/ffmpeg.exe"
    if winget.exists():
        return str(winget)
    raise FileNotFoundError("ffmpeg not found")


def export_clip(ffmpeg: str, src: Path, dst: Path, start: float, end: float) -> None:
    dur = round(end - start, 3)
    fade_out_start = max(0.0, round(dur - 0.02, 3))
    af = f"afade=t=in:st=0:d=0.015,afade=t=out:st={fade_out_start}:d=0.02"
    cmd = [
        ffmpeg,
        "-y",
        "-ss",
        f"{start:.3f}",
        "-t",
        f"{dur:.3f}",
        "-i",
        str(src),
        "-af",
        af,
        "-c:a",
        "libmp3lame",
        "-q:a",
        "2",
        str(dst),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main() -> None:
    ffmpeg = find_ffmpeg()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    words_dir = OUT_DIR / "words"
    words_dir.mkdir(parents=True, exist_ok=True)

    for fname, s, e in SENTENCE_CLIPS:
        export_clip(ffmpeg, SENTENCES_WAV, OUT_DIR / fname, s, e)
        print(f"Exported {fname} ({e - s:.2f}s)")

    for fname, s, e in POEM_CLIPS:
        export_clip(ffmpeg, POEM_WAV, OUT_DIR / fname, s, e)
        print(f"Exported {fname} ({e - s:.2f}s)")

    # Full poem MP3
    subprocess.run(
        [
            ffmpeg,
            "-y",
            "-i",
            str(POEM_WAV),
            "-c:a",
            "libmp3lame",
            "-q:a",
            "2",
            str(OUT_DIR / "bug-poem.mp3"),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    print("Exported bug-poem.mp3")

    for fname, s, e in FROG_POEM_CLIPS:
        export_clip(ffmpeg, FROG_POEM_WAV, OUT_DIR / fname, s, e)
        print(f"Exported {fname} ({e - s:.2f}s)")

    subprocess.run(
        [
            ffmpeg,
            "-y",
            "-i",
            str(FROG_POEM_WAV),
            "-c:a",
            "libmp3lame",
            "-q:a",
            "2",
            str(OUT_DIR / "frog-poem.mp3"),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    print("Exported frog-poem.mp3")

    for src, fname, s, e in WORD_CLIPS:
        export_clip(ffmpeg, src, words_dir / fname, s, e)
        print(f"Exported words/{fname} ({e - s:.2f}s)")


if __name__ == "__main__":
    main()
