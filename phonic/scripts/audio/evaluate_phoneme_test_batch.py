"""
Acoustic & phonetic-tail QA evaluator comparing ElevenLabs test batch clips
against existing Phonicademy recordings in public/audio/phonics/pure-phonemes/.
"""
from __future__ import annotations

import json
import pathlib
import subprocess
import tempfile
import os
import numpy as np
import soundfile as sf

ROOT = pathlib.Path(__file__).resolve().parents[2]
TEST_DIR = ROOT / "scripts" / "audio" / "elevenlabs-phoneme-test"
PURE_DIR = ROOT / "public" / "audio" / "phonics" / "pure-phonemes"
REPORT_OUT = ROOT / "scripts" / "audio" / "phoneme_test_qa_report.json"

FFMPEG = r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"


def decode_mp3(path: pathlib.Path) -> tuple[np.ndarray, int]:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        wav_path = tf.name
    try:
        subprocess.run(
            [FFMPEG, "-y", "-loglevel", "error", "-i", str(path), "-ac", "1", "-ar", "24000", wav_path],
            check=True,
        )
        data, sr = sf.read(wav_path, dtype="float32")
        return data, sr
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)


def analyze_clip(path: pathlib.Path, category: str) -> dict:
    wav, sr = decode_mp3(path)
    total_sec = len(wav) / sr
    abs_w = np.abs(wav)
    peak = float(np.max(abs_w)) if len(abs_w) else 0.0
    rms = float(np.sqrt(np.mean(wav ** 2))) if len(wav) else 0.0
    rms_db = float(20 * np.log10(max(rms, 1e-7)))

    # -38 dB relative to peak (or floor 0.01) for active region
    thresh = max(0.01, peak * 0.018)
    idx = np.where(abs_w >= thresh)[0]
    if len(idx) == 0:
        return {"totalSec": round(total_sec, 3), "activeSec": 0.0, "peak": 0.0, "rmsDb": -120.0}

    active = wav[idx[0] : idx[-1] + 1]
    active_sec = len(active) / sr

    # Zero-crossing rate & low-frequency voicing ratio in tail (for stop schwa detection)
    zcr = float(np.mean(np.abs(np.diff(np.signbit(active))))) if len(active) > 2 else 0.0

    # Check post-burst tail energy (after first 90ms) for stop consonants
    tail_ratio = 0.0
    if category == "stop" and len(active) > int(0.09 * sr):
        burst = active[: int(0.09 * sr)]
        tail = active[int(0.09 * sr) :]
        burst_rms = float(np.sqrt(np.mean(burst ** 2))) + 1e-7
        tail_rms = float(np.sqrt(np.mean(tail ** 2)))
        tail_ratio = round(tail_rms / burst_rms, 3)

    return {
        "totalSec": round(total_sec, 3),
        "activeSec": round(active_sec, 3),
        "peak": round(peak, 3),
        "rmsDb": round(rms_db, 1),
        "zcr": round(zcr, 3),
        "stopTailRatio": tail_ratio,
    }


def main():
    manifest = json.loads((TEST_DIR / "test-batch-manifest.json").read_text(encoding="utf-8"))
    report = []
    for item in manifest["items"]:
        entry = {
            "id": item["id"],
            "category": item["category"],
            "ipa": item["ipa"],
            "ml2": analyze_clip(pathlib.Path(item["ml2Path"]), item["category"]),
        }
        if item.get("ipaPath") and pathlib.Path(item["ipaPath"]).exists():
            entry["ipaFlash"] = analyze_clip(pathlib.Path(item["ipaPath"]), item["category"])
        ex_path = PURE_DIR / item["existingFile"]
        if ex_path.exists():
            entry["existing"] = analyze_clip(ex_path, item["category"])
        report.append(entry)

    REPORT_OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"Wrote QA report for {len(report)} test phonemes to {REPORT_OUT}")
    for r in report:
        ex_a = r.get("existing", {}).get("activeSec", "?")
        ml_a = r["ml2"]["activeSec"]
        ip_a = r.get("ipaFlash", {}).get("activeSec", "?")
        ml_t = r["ml2"].get("stopTailRatio", "")
        ip_t = r.get("ipaFlash", {}).get("stopTailRatio", "")
        ex_t = r.get("existing", {}).get("stopTailRatio", "")
        extra = f" | tail(ex={ex_t}, ml2={ml_t}, ipa={ip_t})" if r["category"] == "stop" else ""
        print(f"  {r['category']:11s} {r['id']:12s} active(ex={ex_a}s, ml2={ml_a}s, ipa={ip_a}s){extra}")


if __name__ == "__main__":
    main()
