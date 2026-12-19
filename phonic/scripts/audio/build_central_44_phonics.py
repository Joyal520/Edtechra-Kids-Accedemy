"""
Build the central deduplicated 44-sound English phonics audio library under:
  public/audio/phonics/sounds/<id>.mp3
  public/audio/phonics/sounds/manifest.json

Strategy based on empirical QA of ElevenLabs vs Phonicademy vs Kokoro-82M raw-IPA:
- ElevenLabs failed isolated stops (speaks letter names / adds schwa), short vowels, and
  several continuants/digraphs. Those ElevenLabs clips are strictly rejected.
- All 41 sounds covered by the verified British English Phonicademy human recordings are
  trimmed of excess leading/trailing silence (< -38 dB, 18ms pad), peak-normalized to 0.85
  (-1.4 dBFS), and encoded cleanly at 24kHz mono 96kbps MP3.
- The 3 remaining IPA sounds not split in Phonicademy (`th-voiced` /ð/, `zh` /ʒ/, `schwa` /ə/)
  are synthesized offline via Kokoro-82M raw-IPA (`bf_emma`), trimmed, and peak-normalized.
- Supplemental single-letter/blend sounds (`x` /ks/, `qu` /kw/) are also included in the
  central folder so every grapheme in Stages 1–6 resolves to one canonical MP3 without
  duplicate files.
"""
from __future__ import annotations

import hashlib
import json
import os
import pathlib
import subprocess
import tempfile
from datetime import datetime, timezone

os.environ.setdefault("HF_HUB_OFFLINE", "1")
os.environ.setdefault("TRANSFORMERS_OFFLINE", "1")

import numpy as np
import soundfile as sf

ROOT = pathlib.Path(__file__).resolve().parents[2]
PURE_DIR = ROOT / "public" / "audio" / "phonics" / "pure-phonemes"
SOUNDS_DIR = ROOT / "public" / "audio" / "phonics" / "sounds"
MANIFEST_OUT = SOUNDS_DIR / "manifest.json"
QA_REPORT = ROOT / "scripts" / "audio" / "phoneme_test_qa_report.json"

FFMPEG = r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"
SAMPLE_RATE = 24000

# 44 canonical English phonics sounds + 2 supplemental blends ('x', 'qu')
CANONICAL_SOUNDS: list[dict] = [
    # 5 Short Vowels
    {"id": "a-short", "ipa": "/æ/", "category": "short-vowel", "srcFile": "a-pure.mp3", "graphemes": ["a"]},
    {"id": "e-short", "ipa": "/e/", "category": "short-vowel", "srcFile": "e-pure.mp3", "graphemes": ["e"]},
    {"id": "i-short", "ipa": "/ɪ/", "category": "short-vowel", "srcFile": "i-pure.mp3", "graphemes": ["i"]},
    {"id": "o-short", "ipa": "/ɒ/", "category": "short-vowel", "srcFile": "o-pure.mp3", "graphemes": ["o"]},
    {"id": "u-short", "ipa": "/ʌ/", "category": "short-vowel", "srcFile": "u-pure.mp3", "graphemes": ["u"]},

    # 15 Long Vowels, Diphthongs & R-Controlled Vowels
    {"id": "ai", "ipa": "/eɪ/", "category": "long-vowel", "srcFile": "ai-pure.mp3", "graphemes": ["ai", "ay", "a-e", "eigh"]},
    {"id": "ee", "ipa": "/iː/", "category": "long-vowel", "srcFile": "ee-pure.mp3", "graphemes": ["ee", "ea", "e-e", "ey"]},
    {"id": "igh", "ipa": "/aɪ/", "category": "long-vowel", "srcFile": "igh-pure.mp3", "graphemes": ["igh", "ie", "i-e"]},
    {"id": "oa", "ipa": "/əʊ/", "category": "long-vowel", "srcFile": "oa-pure.mp3", "graphemes": ["oa", "oe", "o-e"]},
    {"id": "oo-long", "ipa": "/uː/", "category": "long-vowel", "srcFile": "oo-pure.mp3", "graphemes": ["oo", "ue", "ew", "ui", "u-e"]},
    {"id": "oo-short", "ipa": "/ʊ/", "category": "vowel-short", "srcFile": "oo-short-pure.mp3", "graphemes": ["oo-short", "oul"]},
    {"id": "ar", "ipa": "/ɑː/", "category": "r-controlled", "srcFile": "ar-pure.mp3", "graphemes": ["ar"]},
    {"id": "or", "ipa": "/ɔː/", "category": "r-controlled", "srcFile": "or-pure.mp3", "graphemes": ["or", "ore", "oar", "aw", "au", "augh", "al"]},
    {"id": "ur", "ipa": "/ɜː/", "category": "r-controlled", "srcFile": "ur-pure.mp3", "graphemes": ["ur", "er", "ir"]},
    {"id": "ow", "ipa": "/aʊ/", "category": "diphthong", "srcFile": "ow-pure.mp3", "graphemes": ["ow", "ou"]},
    {"id": "oi", "ipa": "/ɔɪ/", "category": "diphthong", "srcFile": "oi-pure.mp3", "graphemes": ["oi", "oy"]},
    {"id": "ear", "ipa": "/ɪə/", "category": "r-controlled", "srcFile": "ear-pure.mp3", "graphemes": ["ear", "eer", "ere"]},
    {"id": "air", "ipa": "/ɛə/", "category": "r-controlled", "srcFile": "air-pure.mp3", "graphemes": ["air", "are"]},
    {"id": "ure", "ipa": "/ʊə/", "category": "r-controlled", "srcFile": "ure-pure.mp3", "graphemes": ["ure"]},
    {"id": "schwa", "ipa": "/ə/", "category": "schwa", "kokoroIpa": "ə", "srcFile": "schwa-pure.mp3", "graphemes": ["schwa"]},

    # 24 Consonants & Consonant Digraphs
    {"id": "b", "ipa": "/b/", "category": "consonant-stop", "srcFile": "b-pure.mp3", "graphemes": ["b"]},
    {"id": "k", "ipa": "/k/", "category": "consonant-stop", "srcFile": "k-pure.mp3", "graphemes": ["c", "k", "ck"]},
    {"id": "d", "ipa": "/d/", "category": "consonant-stop", "srcFile": "d-pure.mp3", "graphemes": ["d"]},
    {"id": "f", "ipa": "/f/", "category": "consonant-continuant", "srcFile": "f-pure.mp3", "graphemes": ["f", "ff", "ph"]},
    {"id": "g", "ipa": "/ɡ/", "category": "consonant-stop", "srcFile": "g-pure.mp3", "graphemes": ["g"]},
    {"id": "h", "ipa": "/h/", "category": "consonant-continuant", "srcFile": "h-pure.mp3", "graphemes": ["h"]},
    {"id": "j", "ipa": "/dʒ/", "category": "consonant-stop", "srcFile": "j-pure.mp3", "graphemes": ["j", "dge"]},
    {"id": "l", "ipa": "/l/", "category": "consonant-continuant", "srcFile": "l-pure.mp3", "graphemes": ["l", "ll"]},
    {"id": "m", "ipa": "/m/", "category": "consonant-continuant", "srcFile": "m-pure.mp3", "graphemes": ["m", "mb"]},
    {"id": "n", "ipa": "/n/", "category": "consonant-continuant", "srcFile": "n-pure.mp3", "graphemes": ["n", "kn", "gn"]},
    {"id": "p", "ipa": "/p/", "category": "consonant-stop", "srcFile": "p-pure.mp3", "graphemes": ["p"]},
    {"id": "r", "ipa": "/r/", "category": "consonant-continuant", "srcFile": "r-pure.mp3", "graphemes": ["r", "wr", "rh"]},
    {"id": "s", "ipa": "/s/", "category": "consonant-continuant", "srcFile": "s-pure.mp3", "graphemes": ["s", "ss"]},
    {"id": "t", "ipa": "/t/", "category": "consonant-stop", "srcFile": "t-pure.mp3", "graphemes": ["t"]},
    {"id": "v", "ipa": "/v/", "category": "consonant-continuant", "srcFile": "v-pure.mp3", "graphemes": ["v"]},
    {"id": "w", "ipa": "/w/", "category": "consonant-glide", "srcFile": "w-pure.mp3", "graphemes": ["w", "wh"]},
    {"id": "y", "ipa": "/j/", "category": "consonant-glide", "srcFile": "y-pure.mp3", "graphemes": ["y"]},
    {"id": "z", "ipa": "/z/", "category": "consonant-continuant", "srcFile": "z-pure.mp3", "graphemes": ["z", "zz"]},
    {"id": "ch", "ipa": "/tʃ/", "category": "digraph", "srcFile": "ch-pure.mp3", "graphemes": ["ch", "tch"]},
    {"id": "sh", "ipa": "/ʃ/", "category": "digraph", "srcFile": "sh-pure.mp3", "graphemes": ["sh"]},
    {"id": "th-unvoiced", "ipa": "/θ/", "category": "digraph", "srcFile": "th-pure.mp3", "graphemes": ["th", "th_unvoiced"]},
    {"id": "th-voiced", "ipa": "/ð/", "category": "digraph", "kokoroIpa": "ðː", "graphemes": ["th_voiced"]},
    {"id": "ng", "ipa": "/ŋ/", "category": "digraph", "srcFile": "ng-pure.mp3", "graphemes": ["ng"]},
    {"id": "zh", "ipa": "/ʒ/", "category": "digraph", "kokoroIpa": "ʒː", "graphemes": ["zh"]},

    # Supplemental curriculum single-letter/digraph blends
    {"id": "x", "ipa": "/ks/", "category": "blend", "srcFile": "x-pure.mp3", "graphemes": ["x"]},
    {"id": "qu", "ipa": "/kw/", "category": "blend", "srcFile": "qu-pure.mp3", "graphemes": ["qu"]},
]


def decode_mp3(path: pathlib.Path) -> np.ndarray:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        wav_path = tf.name
    try:
        subprocess.run(
            [FFMPEG, "-y", "-loglevel", "error", "-i", str(path), "-ac", "1", "-ar", str(SAMPLE_RATE), wav_path],
            check=True,
        )
        data, _ = sf.read(wav_path, dtype="float32")
        return data
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)


def trim_and_normalize(wav: np.ndarray, is_stop: bool = False) -> np.ndarray:
    wav = wav.astype(np.float32)
    wav = wav - float(np.mean(wav))
    abs_w = np.abs(wav)
    peak = float(np.max(abs_w)) if len(abs_w) else 0.0
    if peak < 1e-5:
        return wav

    thresh = max(0.008, peak * 0.018)
    idx = np.where(abs_w >= thresh)[0]
    if len(idx) == 0:
        return wav

    pad_pre = int(0.015 * SAMPLE_RATE)
    pad_post = int(0.025 * SAMPLE_RATE)
    start = max(0, int(idx[0]) - pad_pre)
    end = min(len(wav), int(idx[-1]) + 1 + pad_post)
    trimmed = wav[start:end].copy()

    # Smooth 8ms fade-in / 16ms fade-out to avoid clicks
    fi = min(len(trimmed) // 4, int(0.008 * SAMPLE_RATE))
    fo = min(len(trimmed) // 3, int(0.016 * SAMPLE_RATE))
    if fi > 0:
        trimmed[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
    if fo > 0:
        trimmed[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

    # Normalize to consistent -1.4 dBFS (0.85)
    t_peak = float(np.max(np.abs(trimmed)))
    if t_peak > 1e-5:
        target_peak = 0.85 if not is_stop else 0.82
        trimmed = trimmed * (target_peak / t_peak)

    return trimmed


def encode_mp3(wav: np.ndarray, out_path: pathlib.Path) -> float:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        wav_path = tf.name
    try:
        sf.write(wav_path, wav, SAMPLE_RATE)
        subprocess.run(
            [
                FFMPEG, "-y", "-loglevel", "error",
                "-i", wav_path,
                "-ac", "1", "-ar", str(SAMPLE_RATE), "-b:a", "96k",
                str(out_path),
            ],
            check=True,
        )
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)
    return round(len(wav) / SAMPLE_RATE, 3)


def main():
    SOUNDS_DIR.mkdir(parents=True, exist_ok=True)

    # Load Kokoro lazily only for IPA-only sounds (th-voiced, zh, or fallback)
    kokoro_pipe = None

    def synth_kokoro_ipa(ipa: str) -> np.ndarray:
        nonlocal kokoro_pipe
        if kokoro_pipe is None:
            from kokoro import KPipeline
            kokoro_pipe = KPipeline(lang_code="b", repo_id="hexgrad/Kokoro-82M")
        chunks = []
        for _, _, audio in kokoro_pipe.generate_from_tokens(ipa, voice="bf_emma", speed=0.80):
            if audio is not None:
                chunks.append(np.asarray(audio, dtype=np.float32))
        if not chunks:
            raise RuntimeError(f"Kokoro returned empty audio for IPA {ipa}")
        return np.concatenate(chunks)

    manifest_items = {}
    seen_hashes: dict[str, str] = {}

    for spec in CANONICAL_SOUNDS:
        sid = spec["id"]
        out_path = SOUNDS_DIR / f"{sid}.mp3"
        src_name = spec.get("srcFile")
        src_path = (PURE_DIR / src_name) if src_name else None

        if spec.get("kokoroIpa") and (src_path is None or not src_path.exists() or sid in {"th-voiced", "zh", "schwa"}):
            raw_wav = synth_kokoro_ipa(spec["kokoroIpa"])
            source = "Kokoro-82M (bf_emma en-GB IPA)"
        elif src_path and src_path.exists():
            raw_wav = decode_mp3(src_path)
            source = f"British Phonics Human ({src_name})"
        else:
            raise FileNotFoundError(f"Missing source audio for {sid}")

        clean_wav = trim_and_normalize(raw_wav, is_stop=("stop" in spec["category"]))
        dur_sec = encode_mp3(clean_wav, out_path)
        mp3_bytes = out_path.read_bytes()
        sha = hashlib.sha256(mp3_bytes).hexdigest()

        if sha in seen_hashes:
            raise RuntimeError(f"Duplicate audio hash detected between {sid} and {seen_hashes[sha]}")
        seen_hashes[sha] = sid

        manifest_items[sid] = {
            "id": sid,
            "ipa": spec["ipa"],
            "category": spec["category"],
            "url": f"/audio/phonics/sounds/{sid}.mp3",
            "source": source,
            "durationSec": dur_sec,
            "bytes": len(mp3_bytes),
            "sha256": sha,
            "graphemes": spec["graphemes"],
        }
        print(f"  [44-Lib] {sid:12s} {spec['ipa']:5s} {dur_sec:5.3f}s {len(mp3_bytes):6d}B <- {source}")

    manifest = {
        "version": 1,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "totalCanonical44": 44,
        "totalFiles": len(manifest_items),
        "elevenLabsEvaluation": {
            "tested": True,
            "reportPath": "scripts/audio/phoneme_test_qa_report.json",
            "finding": (
                "ElevenLabs (eleven_multilingual_v2 and eleven_flash_v2 SSML IPA) produced letter names "
                "or intrusive schwa tails on isolated stops (/p,t,k,b,d,g/), short vowels, and several "
                "continuants/digraphs; rejected for isolated phonemes in favor of verified British human "
                "phoneme recordings + Kokoro en-GB raw IPA."
            ),
        },
        "items": manifest_items,
    }
    MANIFEST_OUT.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"Built central phonics library: {len(manifest_items)} unique MP3 files -> {MANIFEST_OUT}")


if __name__ == "__main__":
    main()
