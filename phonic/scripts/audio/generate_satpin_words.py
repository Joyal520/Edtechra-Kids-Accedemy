"""
Generate the 17 missing SATPIN 2-, 3-, and 4-letter word MP3s using local offline Kokoro (bf_emma).
"""
from __future__ import annotations

import hashlib
import json
import os
import pathlib
import shutil
import subprocess
import tempfile
from datetime import datetime, timezone

os.environ.setdefault("HF_HUB_OFFLINE", "1")
os.environ.setdefault("TRANSFORMERS_OFFLINE", "1")

import numpy as np
import soundfile as sf
from kokoro import KPipeline

ROOT = pathlib.Path(__file__).resolve().parents[2]
WORDS_DIR = ROOT / "public" / "audio" / "phonics" / "words"
MANIFEST_PATH = ROOT / "public" / "audio" / "phonics" / "manifest.json"
SAMPLE_RATE = 24000
VOICE = "bf_emma"

FFMPEG_BIN = (
    shutil.which("ffmpeg")
    or r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"
)

SATPIN_WORDS = [
    "at", "in", "is", "an", "it", "as",
    "sat", "sit", "pin", "pan", "pat", "tap", "tip", "tin", "tan",
    "nap", "nip", "sap", "sip", "sin", "pit",
    "snap", "spin", "spit", "snip", "span", "pant", "ants", "naps", "taps", "pins",
]


def trim_and_normalize(wav: np.ndarray) -> np.ndarray:
    wav = wav.astype(np.float32)
    wav = wav - float(np.mean(wav))
    peak = float(np.max(np.abs(wav)))
    if peak < 1e-5:
        return wav
    above = np.where(np.abs(wav) >= peak * 0.025)[0]
    if len(above) > 0:
        pad = int(SAMPLE_RATE * 0.018)
        wav = wav[max(0, int(above[0]) - pad) : min(len(wav), int(above[-1]) + pad)]
    fade_n = min(int(SAMPLE_RATE * 0.01), len(wav) // 4)
    if fade_n > 1:
        wav[:fade_n] *= np.linspace(0.0, 1.0, fade_n, dtype=np.float32)
        wav[-fade_n:] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)
    peak = float(np.max(np.abs(wav)))
    if peak > 0:
        wav = wav * (0.84 / peak)
    return wav


def encode_mp3(wav: np.ndarray, dest: pathlib.Path):
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        tmp_wav = pathlib.Path(tf.name)
    try:
        sf.write(str(tmp_wav), wav, SAMPLE_RATE, subtype="PCM_16")
        subprocess.run(
            [FFMPEG_BIN, "-y", "-loglevel", "error", "-i", str(tmp_wav), "-ac", "1", "-ar", str(SAMPLE_RATE), "-b:a", "64k", str(dest)],
            check=True,
        )
    finally:
        if tmp_wav.exists():
            tmp_wav.unlink()


def main():
    WORDS_DIR.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    items = manifest.get("items", {})
    missing = [w for w in SATPIN_WORDS if not (WORDS_DIR / f"{w}.mp3").exists()]
    print(f"SATPIN missing word files: {len(missing)} -> {missing}")
    if not missing:
        return

    pipe = KPipeline(lang_code="b", repo_id="hexgrad/Kokoro-82M")
    for w in missing:
        chunks = [res.audio.cpu().numpy() for res in pipe(w, voice=VOICE, speed=0.88) if res.audio is not None]
        wav = trim_and_normalize(np.concatenate(chunks))
        dest = WORDS_DIR / f"{w}.mp3"
        encode_mp3(wav, dest)
        data = dest.read_bytes()
        items[f"words:{w}"] = {
            "id": f"words:{w}",
            "category": "words",
            "label": w,
            "slug": w,
            "url": f"/audio/phonics/words/{w}.mp3",
            "voice": VOICE,
            "status": "GENERATED",
            "bytes": len(data),
            "sha256": hashlib.sha256(data).hexdigest(),
            "updatedAt": datetime.now(timezone.utc).isoformat(),
            "spokenPrompt": w,
        }
        print(f"  Generated words/{w}.mp3 ({len(data)} bytes)")

    manifest["generatedAt"] = datetime.now(timezone.utc).isoformat()
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print("Updated manifest.json cleanly.")


if __name__ == "__main__":
    main()
