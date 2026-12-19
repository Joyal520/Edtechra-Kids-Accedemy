"""
Split the attached Stage 2 Word Learning recording into individual trimmed,
consonant-preserving MP3 files under public/audio/phonics/stage2-words/,
verify every unique word across Groups 1-4, and write a clean audio manifest.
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
OUT_DIR = ROOT / "public" / "audio" / "phonics" / "stage2-words"
SOURCE_WAV = pathlib.Path(
    r"C:\Users\hecsb\.gemini\antigravity\brain\0d275d39-8086-4048-bf8e-d2d3abe75a6d\.user_uploaded\uploaded_media_1795759130801.wav"
)
FFMPEG_BIN = (
    shutil.which("ffmpeg")
    or r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"
)
FFPROBE_BIN = shutil.which("ffprobe") or str(pathlib.Path(FFMPEG_BIN).with_name("ffprobe.exe"))

# Exact 50 speech segments detected in the attached recording (1-based index -> spoken word)
RECORDING_SEGMENTS: list[tuple[int, str]] = [
    (1, "cat"),
    (2, "can"),
    (3, "hat"),
    (4, "ham"),   # transcript heard "hem" - flagged for manual review
    (5, "hen"),
    (6, "hit"),
    (7, "him"),
    (8, "his"),
    (9, "mat"),   # extra word not in Group 1 list (Group 1 has MET twice)
    (10, "met"),
    (11, "man"),
    (12, "men"),
    (13, "mad"),
    (14, "map"),
    (15, "den"),  # recording said "den" where Group 2 has THEN
    (16, "dad"),
    (17, "did"),  # recording said "did" where Group 2 has DIT
    (18, "dim"),
    (19, "dip"),
    (20, "kid"),
    (21, "kit"),
    (22, "kin"),
    (23, "red"),
    (24, "ram"),
    (25, "rim"),
    (26, "ran"),
    (27, "rat"),
    (28, "rid"),
    (29, "nap"),
    (30, "net"),
    (31, "nip"),
    (32, "pin"),
    (33, "pen"),
    (34, "pet"),
    (35, "pan"),
    (36, "pat"),
    (37, "tap"),
    (38, "tip"),  # recording said "tip" where Group 3 has DIP (reuse seg 19 dip)
    (39, "tin"),
    (40, "tan"),
    (41, "ten"),
    (42, "sit"),
    (43, "sat"),
    (44, "sap"),
    (45, "sip"),
    (46, "sin"),  # recording said "sin" where Group 4 has SING
    (47, "pit"),  # recording said "pit" where Group 4 has BIT
    (48, "pin"),  # duplicate of seg 32
    (49, "nip"),  # duplicate of seg 31
    (50, "nap"),  # duplicate of seg 29
]

STAGE2_GROUPS = {
    1: ["cat", "can", "hat", "ham", "hen", "hit", "him", "his", "met", "man", "men", "met", "mad", "map"],
    2: ["then", "dad", "dit", "dim", "dip", "kid", "kit", "kin", "red", "ram", "rim", "ran", "rat", "rid", "rip"],
    3: ["add", "nap", "net", "nip", "pin", "pen", "pet", "pan", "pat", "tap", "dip", "tin", "tan", "ten"],
    4: ["set", "sat", "sit", "sap", "sip", "sing", "bit", "pin", "nip", "nap"],
}

UNIQUE_STAGE2_WORDS = sorted({w for words in STAGE2_GROUPS.values() for w in words})

REVIEW_FLAGS: dict[str, str] = {
    "ham": "Attached recording segment #4 sounded close to 'hem' in automatic transcription; please verify.",
    "then": "Attached recording segment #15 said 'den' instead of 'then'; using existing synthesized fallback asset.",
    "dit": "Attached recording segment #17 said 'did' instead of 'dit'; using existing synthesized fallback asset.",
    "rip": "Word 'rip' was absent from the attached recording; using existing synthesized fallback asset.",
    "add": "Word 'add' was absent from the attached recording; using existing synthesized fallback asset.",
    "set": "Word 'set' was absent from the attached recording (recording had 'sit', 'sat'); using existing synthesized fallback asset.",
    "sing": "Attached recording segment #46 said 'sin' instead of 'sing'; using existing synthesized fallback asset.",
    "bit": "Attached recording segment #47 said 'pit' instead of 'bit'; using existing synthesized fallback asset.",
}


def detect_segments(samples: array.array, sr: int) -> list[tuple[int, int]]:
    win = int(sr * 0.02)
    hop = int(sr * 0.01)
    rms = []
    for i in range(0, len(samples) - win, hop):
        chunk = samples[i : i + win]
        rms.append(math.sqrt(sum(x * x for x in chunk) / win) / 32768.0)

    peak_rms = max(rms) if rms else 0.01
    # Use a low threshold to capture quiet initial/final stop consonants (/p/, /t/, /k/, /d/)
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

    # Expand each segment outward to edge_thresh + generous padding (80ms pre, 140ms post)
    # without overlapping neighbouring segments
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
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with wave.open(str(SOURCE_WAV), "rb") as wf:
        sr = wf.getframerate()
        samples = array.array("h", wf.readframes(wf.getnframes()))

    segments = detect_segments(samples, sr)
    assert len(segments) == len(RECORDING_SEGMENTS), (
        f"Expected {len(RECORDING_SEGMENTS)} segments, got {len(segments)}"
    )

    written_from_recording: set[str] = set()
    word_sources: dict[str, dict] = {}

    for (seg_num, spoken_word), (s_samp, e_samp) in zip(RECORDING_SEGMENTS, segments):
        if spoken_word not in UNIQUE_STAGE2_WORDS:
            continue
        if spoken_word in written_from_recording:
            continue  # reuse first clean occurrence, avoid duplicates

        clip = list(samples[s_samp:e_samp])
        pcm = normalize_and_fade(clip, sr)
        dest = OUT_DIR / f"{spoken_word}.mp3"
        encode_mp3(pcm, sr, dest)
        written_from_recording.add(spoken_word)
        word_sources[spoken_word] = {
            "url": f"/audio/phonics/stage2-words/{spoken_word}.mp3",
            "source": "attached-recording",
            "segmentIndex": seg_num,
            "startSec": round(s_samp / sr, 3),
            "endSec": round(e_samp / sr, 3),
            "durationSec": probe_duration(dest),
            "bytes": dest.stat().st_size,
            "needsReview": spoken_word in REVIEW_FLAGS,
            "reviewNote": REVIEW_FLAGS.get(spoken_word),
        }

    # Verify fallback words already present on disk
    for word in UNIQUE_STAGE2_WORDS:
        if word in written_from_recording:
            continue
        dest = OUT_DIR / f"{word}.mp3"
        if not dest.exists() or dest.stat().st_size < 2000:
            raise RuntimeError(f"Missing valid fallback audio for '{word}': {dest}")
        word_sources[word] = {
            "url": f"/audio/phonics/stage2-words/{word}.mp3",
            "source": "fallback-tts",
            "durationSec": probe_duration(dest),
            "bytes": dest.stat().st_size,
            "needsReview": True,
            "reviewNote": REVIEW_FLAGS.get(word, "Not matched in attached recording."),
        }

    # Remove stale non-Stage-2 word files in stage2-words/ so folder stays clean
    for existing in OUT_DIR.glob("*.mp3"):
        if existing.stem not in UNIQUE_STAGE2_WORDS:
            existing.unlink()

    audio_map = {w: f"/audio/phonics/stage2-words/{w}.mp3" for w in UNIQUE_STAGE2_WORDS}
    manifest = {
        "version": 1,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "totalUniqueWords": len(UNIQUE_STAGE2_WORDS),
        "fromRecordingCount": len(written_from_recording),
        "fallbackCount": len(UNIQUE_STAGE2_WORDS) - len(written_from_recording),
        "audioMap": audio_map,
        "words": dict(sorted(word_sources.items())),
    }
    (OUT_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    print(
        f"Done! {len(UNIQUE_STAGE2_WORDS)} unique words verified "
        f"({len(written_from_recording)} split from attached recording, "
        f"{len(UNIQUE_STAGE2_WORDS) - len(written_from_recording)} verified fallback)."
    )
    bad = [w for w, info in word_sources.items() if info["bytes"] < 2000 or info["durationSec"] < 0.2]
    print(f"Suspicious files: {bad}")


if __name__ == "__main__":
    main()
