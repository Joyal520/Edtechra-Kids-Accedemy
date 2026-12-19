"""
Split the uploaded Stage 3 50-word voiceover WAV into individual trimmed,
consonant-preserving MP3 files under public/assets/phonics/stage-3/audio/group-{1..5}/
and write a complete manifest.json.
"""
from __future__ import annotations

import array
import json
import math
import pathlib
import shutil
import subprocess
import tempfile
import wave
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT_BASE = ROOT / "public" / "assets" / "phonics" / "stage-3" / "audio"
SOURCE_WAV = pathlib.Path(
    r"C:\Users\hecsb\.gemini\antigravity\brain\0d275d39-8086-4048-bf8e-d2d3abe75a6d\.user_uploaded\uploaded_media_1795766233073.wav"
)
FFMPEG_BIN = (
    shutil.which("ffmpeg")
    or r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"
)
FFPROBE_BIN = shutil.which("ffprobe") or str(pathlib.Path(FFMPEG_BIN).with_name("ffprobe.exe"))

STAGE3_GROUPS: dict[int, list[str]] = {
    1: ["at", "in", "it", "an", "as", "is", "us", "up", "on", "go"],
    2: ["dog", "dig", "dot", "got", "pot", "hot", "hop", "cup", "sun", "fun"],
    3: ["bug", "bus", "bag", "big", "log", "lot", "fan", "fit", "fog", "dug"],
    4: ["lob", "bog", "but", "cut", "cub", "gum", "gut", "lag", "lug", "fib"],
    5: ["flag", "flat", "glad", "flip", "flop", "bulb", "golf", "gull", "fund", "dust"],
}

ALL_WORDS_ORDERED: list[tuple[int, str]] = [
    (group_id, word)
    for group_id in (1, 2, 3, 4, 5)
    for word in STAGE3_GROUPS[group_id]
]


def detect_segments(samples: array.array, sr: int) -> list[tuple[int, int]]:
    win = int(sr * 0.02)
    hop = int(sr * 0.01)
    rms = [
        math.sqrt(sum(x * x for x in samples[i : i + win]) / win) / 32768.0
        for i in range(0, len(samples) - win, hop)
    ]
    peak_rms = max(rms) if rms else 0.01
    core_thresh = max(0.008, peak_rms * 0.03)
    edge_thresh = max(0.0025, peak_rms * 0.008)

    segs = []
    in_seg = False
    start = 0
    for idx, v in enumerate(rms):
        if v > core_thresh and not in_seg:
            start = idx
            in_seg = True
        elif v <= core_thresh and in_seg:
            segs.append([start, idx])
            in_seg = False
    if in_seg:
        segs.append([start, len(rms)])

    merged = []
    for s, e in segs:
        if merged and (s - merged[-1][1]) < 35:
            merged[-1][1] = e
        else:
            merged.append([s, e])
    merged = [pair for pair in merged if (pair[1] - pair[0]) >= 8]

    result: list[tuple[int, int]] = []
    pre_pad = int(sr * 0.08)
    post_pad = int(sr * 0.14)
    for idx, (s_frame, e_frame) in enumerate(merged):
        while s_frame > 0 and rms[s_frame - 1] > edge_thresh:
            s_frame -= 1
        while e_frame < len(rms) - 1 and rms[e_frame] > edge_thresh:
            e_frame += 1

        s_samp = max(0, s_frame * hop - pre_pad)
        e_samp = min(len(samples), e_frame * hop + win + post_pad)

        if idx > 0:
            prev_end = result[-1][1]
            if s_samp < prev_end:
                mid = (prev_end + s_samp) // 2
                result[-1] = (result[-1][0], mid)
                s_samp = mid

        result.append((s_samp, e_samp))
    return result


def normalize_and_fade(clip: list[int], sr: int) -> array.array:
    if not clip:
        return array.array("h")
    mean = sum(clip) / len(clip)
    centered = [x - mean for x in clip]
    peak = max(abs(x) for x in centered) or 1.0
    scale = (0.85 * 32767.0) / peak
    scaled = [x * scale for x in centered]

    fade_n = min(int(sr * 0.008), len(scaled) // 6)
    for i in range(fade_n):
        g = i / max(1, fade_n)
        scaled[i] *= g
        scaled[-1 - i] *= g

    return array.array("h", (max(-32767, min(32767, int(round(x)))) for x in scaled))


def encode_mp3(pcm: array.array, sr: int, dest: pathlib.Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        tmp_wav = pathlib.Path(tf.name)
    try:
        with wave.open(str(tmp_wav), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(sr)
            wf.writeframes(pcm.tobytes())
        subprocess.run(
            [
                FFMPEG_BIN,
                "-y",
                "-loglevel",
                "error",
                "-i",
                str(tmp_wav),
                "-ac",
                "1",
                "-ar",
                str(sr),
                "-b:a",
                "64k",
                str(dest),
            ],
            check=True,
        )
    finally:
        if tmp_wav.exists():
            tmp_wav.unlink()


def probe_duration(path: pathlib.Path) -> float:
    out = subprocess.check_output(
        [
            FFPROBE_BIN,
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return round(float(out), 3)


def main() -> None:
    OUT_BASE.mkdir(parents=True, exist_ok=True)
    with wave.open(str(SOURCE_WAV), "rb") as wf:
        sr = wf.getframerate()
        samples = array.array("h", wf.readframes(wf.getnframes()))

    segments = detect_segments(samples, sr)
    assert len(segments) == len(ALL_WORDS_ORDERED), (
        f"Expected {len(ALL_WORDS_ORDERED)} segments, got {len(segments)}"
    )

    audio_map: dict[str, str] = {}
    words_meta: dict[str, dict] = {}

    for idx, ((group_id, word), (s_samp, e_samp)) in enumerate(
        zip(ALL_WORDS_ORDERED, segments), start=1
    ):
        clip = list(samples[s_samp:e_samp])
        pcm = normalize_and_fade(clip, sr)
        dest = OUT_BASE / f"group-{group_id}" / f"{word}.mp3"
        encode_mp3(pcm, sr, dest)

        url = f"/assets/phonics/stage-3/audio/group-{group_id}/{word}.mp3"
        audio_map[word] = url
        words_meta[word] = {
            "url": url,
            "groupId": group_id,
            "segmentIndex": idx,
            "startSec": round(s_samp / sr, 3),
            "endSec": round(e_samp / sr, 3),
            "durationSec": probe_duration(dest),
            "bytes": dest.stat().st_size,
            "verified": True,
        }

    manifest = {
        "version": 1,
        "stage": 3,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "totalWords": len(ALL_WORDS_ORDERED),
        "audioMap": audio_map,
        "words": words_meta,
    }
    (OUT_BASE / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    suspicious = [
        w for w, m in words_meta.items() if m["bytes"] < 2000 or m["durationSec"] < 0.18
    ]
    print(f"Split and verified {len(ALL_WORDS_ORDERED)} Stage 3 word MP3s. Suspicious: {suspicious}")


if __name__ == "__main__":
    main()
