"""
Offline British English Kokoro TTS Phonics Audio Generator.

Run with the local Kokoro venv in offline mode:
  $env:HF_HUB_OFFLINE="1"
  C:\\Users\\hecsb\\kokoro\\venv\\Scripts\\python.exe -u scripts\\audio\\generate_phonics_audio.py
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone

os.environ.setdefault("HF_HUB_OFFLINE", "1")
os.environ.setdefault("TRANSFORMERS_OFFLINE", "1")

import numpy as np
import soundfile as sf
from kokoro import KPipeline

ROOT = pathlib.Path(__file__).resolve().parents[2]
AUDIO_ROOT = ROOT / "public" / "audio" / "phonics"
MANIFEST_PATH = AUDIO_ROOT / "manifest.json"
PHONEME_DICT_TS = ROOT / "src" / "audio" / "phonemeDictionary.ts"
CURRICULUM_DIR = ROOT / "src" / "curriculum"
SAMPLE_RATE = 24000
DEFAULT_VOICE = "bf_emma"

FFMPEG_BIN = (
    shutil.which("ffmpeg")
    or r"C:\Users\hecsb\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe"
)

LETTER_NAMES: dict[str, str] = {
    "a": "ay",
    "b": "bee",
    "c": "see",
    "d": "dee",
    "e": "ee",
    "f": "eff",
    "g": "jee",
    "h": "aitch",
    "i": "eye",
    "j": "jay",
    "k": "kay",
    "l": "ell",
    "m": "em",
    "n": "en",
    "o": "oh",
    "p": "pee",
    "q": "cue",
    "r": "are",
    "s": "ess",
    "t": "tee",
    "u": "you",
    "v": "vee",
    "w": "double you",
    "x": "ex",
    "y": "why",
    "z": "zed",
}

INSTRUCTIONS: list[tuple[str, str]] = [
    ("listen-carefully", "Listen carefully."),
    ("choose-sound", "Choose the correct sound."),
    ("try-again", "Listen again and try another choice."),
    ("well-done", "Well done."),
    ("blend-sounds", "Let's blend the sounds together."),
    ("tap-letter", "Tap the letter to hear its sound."),
    ("trace-letter", "Follow the guide dot and say the sound as you trace."),
    ("build-word", "Listen to the word and put one sound in each box."),
    ("read-story", "Tap Read Along to listen, or tap any word to sound it out."),
    ("match-pairs", "Tap a card on the left, then tap its matching partner."),
    ("sort-sounds", "Place each card into its matching group."),
    ("unit-complete", "Lesson complete. Ready for your next step."),
]

DEMO_BLENDING_WORDS = ["sat", "tap", "pin", "man", "dog", "cup", "red", "sun", "ship", "rain"]


def parse_phoneme_dictionary() -> list[dict]:
    """Extracts the structured phoneme specs cleanly from phonemeDictionary.ts."""
    raw = PHONEME_DICT_TS.read_text(encoding="utf-8")
    m = re.search(
        r"export const PHONEME_DICTIONARY:\s*PhonemeEntry\[\]\s*=\s*\[(.*?)\];\s*\n\s*export const PHONEME_BY_GRAPHEME",
        raw,
        re.S,
    )
    if not m:
        raise RuntimeError("Could not parse PHONEME_DICTIONARY from src/audio/phonemeDictionary.ts")
    body = m.group(1)
    entries = []
    for block in re.findall(r"\{([^{}]+)\}", body):
        item = {}
        for field in [
            "grapheme",
            "slug",
            "letterName",
            "phoneme",
            "kokoroIpa",
            "phonemeDescription",
            "articulationCue",
            "kind",
            "audioAsset",
            "exampleWord",
        ]:
            fm = re.search(rf"{field}:\s*(['\"`])((?:\\.|(?!\1).)*)\1", block)
            if fm:
                item[field] = fm.group(2)
        if "slug" in item and "kokoroIpa" in item:
            entries.append(item)
    return entries


def collect_curriculum_words(include_all_stages: bool) -> dict[str, str]:
    """Collects core Stage 1-2 words, Stage 2-3 tricky words, keywords, or all 6 stages with --all-words."""
    words: dict[str, str] = {}
    tricky = json.loads((CURRICULUM_DIR / "tricky-words.json").read_text(encoding="utf-8"))
    for st_name, lst in tricky.items():
        if include_all_stages or ("STAGE 2" in st_name or "STAGE 3" in st_name):
            for w in lst:
                slug = re.sub(r"[^a-z0-9'-]", "", w.lower().strip())
                if slug:
                    words[slug] = w.strip()

    for s_idx in range(1, 7):
        st = json.loads((CURRICULUM_DIR / f"stage-{s_idx}.json").read_text(encoding="utf-8"))
        for u in st["units"]:
            if include_all_stages or s_idx <= 3:
                for mc in u.get("meetCards", []):
                    kw = mc.get("keyword", "").strip()
                    if kw and len(kw.split()) == 1:
                        slug = re.sub(r"[^a-z0-9-]", "", kw.lower())
                        if slug:
                            words[slug] = kw
            if include_all_stages or s_idx <= 2:
                for bw in u.get("blendWords", []):
                    w = bw.get("word", "").strip()
                    slug = re.sub(r"[^a-z0-9-]", "", w.lower())
                    if slug:
                        words[slug] = w
                for mw in u.get("matchItWords", []):
                    w = mw.strip()
                    slug = re.sub(r"[^a-z0-9-]", "", w.lower())
                    if slug:
                        words[slug] = w

    for dw in DEMO_BLENDING_WORDS:
        words[dw] = dw
    return dict(sorted(words.items()))


def collect_stories() -> list[tuple[int, str, bool]]:
    """Returns (unit_number, text, generate_by_default) across units."""
    out = []
    for s_idx in range(1, 7):
        st = json.loads((CURRICULUM_DIR / f"stage-{s_idx}.json").read_text(encoding="utf-8"))
        for u in st["units"]:
            uno = u["unitNumber"]
            if u.get("story") and u["story"].get("paragraphs"):
                text = " ".join(u["story"]["paragraphs"])
                out.append((uno, text, uno <= 4))
    return out


def trim_and_normalize(wav: np.ndarray, kind: str = "normal") -> np.ndarray:
    """Clean DC offset, trim silent edges, limit stop-release tails, and normalize cleanly."""
    if wav.size == 0:
        return wav
    wav = wav.astype(np.float32)
    wav = wav - float(np.mean(wav))

    peak = float(np.max(np.abs(wav)))
    if peak < 1e-5:
        return wav

    thresh = peak * (0.04 if kind == "stop" else 0.025)
    above = np.where(np.abs(wav) >= thresh)[0]
    if len(above) > 0:
        pad = int(SAMPLE_RATE * 0.018)
        start = max(0, int(above[0]) - pad)
        end = min(len(wav), int(above[-1]) + pad)
        wav = wav[start:end]

    if kind == "stop":
        max_len = int(SAMPLE_RATE * 0.24)
        if len(wav) > max_len:
            wav = wav[:max_len]
            fade = int(SAMPLE_RATE * 0.03)
            wav[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)

    fade_n = min(int(SAMPLE_RATE * 0.010), len(wav) // 4)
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
        cmd = [
            FFMPEG_BIN,
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(tmp_wav),
            "-ac",
            "1",
            "-ar",
            str(SAMPLE_RATE),
            "-b:a",
            "64k",
            str(dest),
        ]
        subprocess.run(cmd, check=True)
    finally:
        if tmp_wav.exists():
            tmp_wav.unlink()


def synth_text(pipe: KPipeline, text: str, voice: str, speed: float = 0.92) -> np.ndarray:
    chunks = []
    for res in pipe(text, voice=voice, speed=speed):
        if res.audio is not None:
            chunks.append(res.audio.cpu().numpy())
    if not chunks:
        return np.zeros(int(SAMPLE_RATE * 0.1), dtype=np.float32)
    return np.concatenate(chunks)


def synth_ipa(pipe: KPipeline, ipa: str, voice: str, speed: float = 0.85) -> np.ndarray:
    chunks = []
    for res in pipe.generate_from_tokens(ipa, voice=voice, speed=speed):
        if res.audio is not None:
            chunks.append(res.audio.cpu().numpy())
    if not chunks:
        return np.zeros(int(SAMPLE_RATE * 0.1), dtype=np.float32)
    return np.concatenate(chunks)


def sha256_file(path: pathlib.Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()


def main():
    parser = argparse.ArgumentParser(description="Generate British Phonics Audio via local Kokoro TTS")
    parser.add_argument("--voice", default=DEFAULT_VOICE, help="British Kokoro voice (bf_emma or bm_daniel)")
    parser.add_argument("--only", help="Optional slug filter (comma-separated) to regenerate specific items")
    parser.add_argument("--force", action="store_true", help="Regenerate even if APPROVED or already exists")
    parser.add_argument("--all-words", action="store_true", help="Generate all 376+ Stage 1-6 curriculum words")
    parser.add_argument("--all-stories", action="store_true", help="Generate all 41 unit stories")
    args = parser.parse_args()

    only_set = set(s.strip().lower() for s in args.only.split(",")) if args.only else None

    existing_manifest: dict = {"items": {}}
    if MANIFEST_PATH.exists():
        try:
            existing_manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            existing_manifest = {"items": {}}

    existing_items: dict = existing_manifest.get("items", {})
    phoneme_specs = parse_phoneme_dictionary()
    words_map = collect_curriculum_words(include_all_stages=args.all_words)
    stories_list = collect_stories()

    print(f"Loaded {len(phoneme_specs)} phoneme specs, {len(words_map)} core words, {len(stories_list)} stories.")
    print(f"Initializing local offline Kokoro KPipeline (lang_code='b', voice='{args.voice}')...")
    pipe = KPipeline(lang_code="b", repo_id="hexgrad/Kokoro-82M")

    items_out: dict = dict(existing_items)
    generated_count = 0
    skipped_count = 0

    def should_generate(item_id: str, slug: str, out_path: pathlib.Path) -> bool:
        if only_set and slug.lower() not in only_set and item_id.lower() not in only_set:
            return False
        prev = existing_items.get(item_id, {})
        if prev.get("status") == "APPROVED" and out_path.exists() and not args.force:
            return False
        if out_path.exists() and not args.force:
            return False
        return True

    def register_item(
        item_id: str,
        category: str,
        label: str,
        slug: str,
        rel_url: str,
        dest_path: pathlib.Path,
        default_status: str,
        extra: dict | None = None,
    ):
        exists = dest_path.exists()
        prev_status = existing_items.get(item_id, {}).get("status")
        if not exists:
            status = "NOT GENERATED"
        else:
            status = default_status
            if prev_status == "APPROVED" and not args.force:
                status = "APPROVED"
            if category == "pure-phonemes" and prev_status != "APPROVED":
                status = "REVIEW REQUIRED"

        rec = {
            "id": item_id,
            "category": category,
            "label": label,
            "slug": slug,
            "url": rel_url,
            "voice": args.voice,
            "status": status,
            "bytes": dest_path.stat().st_size if exists else 0,
            "sha256": sha256_file(dest_path) if exists else None,
            "updatedAt": datetime.now(timezone.utc).isoformat(),
        }
        if extra:
            rec.update(extra)
        items_out[item_id] = rec

    # 1. Pure Phonemes
    phoneme_wav_cache: dict[str, np.ndarray] = {}
    for spec in phoneme_specs:
        slug = spec["slug"]
        item_id = f"pure-phonemes:{slug}"
        rel_url = f"/audio/phonics/pure-phonemes/{slug}-pure.mp3"
        dest = AUDIO_ROOT / "pure-phonemes" / f"{slug}-pure.mp3"
        kind = spec["kind"]
        if should_generate(item_id, slug, dest):
            spd = 0.78 if kind == "continuant" else 0.94 if kind == "stop" else 0.85
            wav = trim_and_normalize(synth_ipa(pipe, spec["kokoroIpa"], args.voice, speed=spd), kind=kind)
            phoneme_wav_cache[slug] = wav
            encode_mp3(wav, dest)
            generated_count += 1
            print(f"  [pure-phoneme] {spec['grapheme']} -> {dest.name}")
        else:
            skipped_count += 1
        register_item(
            item_id,
            "pure-phonemes",
            spec["grapheme"],
            slug,
            rel_url,
            dest,
            "REVIEW REQUIRED",
            {
                "phoneme": spec["phoneme"],
                "kokoroIpa": spec["kokoroIpa"],
                "description": spec["phonemeDescription"],
                "articulationCue": spec["articulationCue"],
                "kind": kind,
            },
        )

    # 2. Letter Names (a..z)
    for letter, spoken in LETTER_NAMES.items():
        item_id = f"letter-names:{letter}"
        rel_url = f"/audio/phonics/letter-names/{letter}-name.mp3"
        dest = AUDIO_ROOT / "letter-names" / f"{letter}-name.mp3"
        if should_generate(item_id, letter, dest):
            wav = trim_and_normalize(synth_text(pipe, spoken, args.voice, speed=0.9))
            encode_mp3(wav, dest)
            generated_count += 1
        else:
            skipped_count += 1
        register_item(
            item_id,
            "letter-names",
            letter.upper(),
            letter,
            rel_url,
            dest,
            "GENERATED",
            {"spokenPrompt": spoken},
        )

    # 3. Core Instructions
    for slug, text in INSTRUCTIONS:
        item_id = f"instructions:{slug}"
        rel_url = f"/audio/phonics/instructions/{slug}.mp3"
        dest = AUDIO_ROOT / "instructions" / f"{slug}.mp3"
        if should_generate(item_id, slug, dest):
            wav = trim_and_normalize(synth_text(pipe, text, args.voice, speed=0.92))
            encode_mp3(wav, dest)
            generated_count += 1
        else:
            skipped_count += 1
        register_item(
            item_id,
            "instructions",
            text,
            slug,
            rel_url,
            dest,
            "GENERATED",
            {"spokenPrompt": text},
        )

    # 4. Curriculum & Tricky Words
    w_idx = 0
    for slug, word_text in words_map.items():
        item_id = f"words:{slug}"
        rel_url = f"/audio/phonics/words/{slug}.mp3"
        dest = AUDIO_ROOT / "words" / f"{slug}.mp3"
        if should_generate(item_id, slug, dest):
            wav = trim_and_normalize(synth_text(pipe, word_text, args.voice, speed=0.90))
            encode_mp3(wav, dest)
            generated_count += 1
            w_idx += 1
            if w_idx % 15 == 0:
                print(f"  [words] generated {w_idx} new words (latest: {word_text})")
        else:
            skipped_count += 1
        register_item(
            item_id,
            "words",
            word_text,
            slug,
            rel_url,
            dest,
            "GENERATED",
            {"spokenPrompt": word_text},
        )

    # 5. Sound Segmentation & Blending Demos
    spec_by_g = {s["grapheme"].lower(): s for s in phoneme_specs}
    demo_pairs: list[tuple[str, list[str]]] = []
    for s_idx in (2, 3):
        st = json.loads((CURRICULUM_DIR / f"stage-{s_idx}.json").read_text(encoding="utf-8"))
        for u in st["units"]:
            for bw in u.get("blendWords", []):
                w = bw["word"].lower().strip()
                if w in DEMO_BLENDING_WORDS and w not in [d[0] for d in demo_pairs]:
                    demo_pairs.append((w, bw["phonemes"]))

    def get_phoneme_wav(g: str) -> np.ndarray:
        gl = g.lower()
        if gl in phoneme_wav_cache:
            return phoneme_wav_cache[gl]
        ipa = spec_by_g.get(gl, {}).get("kokoroIpa", gl)
        kind = spec_by_g.get(gl, {}).get("kind", "normal")
        w = trim_and_normalize(synth_ipa(pipe, ipa, args.voice, speed=0.84), kind=kind)
        phoneme_wav_cache[gl] = w
        return w

    for w_text, ph_list in demo_pairs:
        seg_id = f"segmentation:{w_text}"
        seg_url = f"/audio/phonics/segmentation/{w_text}-seg.mp3"
        seg_dest = AUDIO_ROOT / "segmentation" / f"{w_text}-seg.mp3"
        if should_generate(seg_id, w_text, seg_dest):
            parts = []
            gap = np.zeros(int(SAMPLE_RATE * 0.28), dtype=np.float32)
            for idx_p, ph in enumerate(ph_list):
                parts.append(get_phoneme_wav(ph))
                if idx_p < len(ph_list) - 1:
                    parts.append(gap)
            encode_mp3(trim_and_normalize(np.concatenate(parts)), seg_dest)
            generated_count += 1
        register_item(
            seg_id,
            "segmentation",
            f"{w_text} ({' / '.join(ph_list)})",
            w_text,
            seg_url,
            seg_dest,
            "GENERATED",
            {"phonemes": ph_list},
        )

        bl_id = f"blending:{w_text}"
        bl_url = f"/audio/phonics/blending/{w_text}-blend.mp3"
        bl_dest = AUDIO_ROOT / "blending" / f"{w_text}-blend.mp3"
        if should_generate(bl_id, w_text, bl_dest):
            parts = []
            short_gap = np.zeros(int(SAMPLE_RATE * 0.16), dtype=np.float32)
            for ph in ph_list:
                parts.append(get_phoneme_wav(ph))
                parts.append(short_gap)
            parts.append(np.zeros(int(SAMPLE_RATE * 0.22), dtype=np.float32))
            parts.append(trim_and_normalize(synth_text(pipe, w_text, args.voice, speed=0.90)))
            encode_mp3(trim_and_normalize(np.concatenate(parts)), bl_dest)
            generated_count += 1
        register_item(
            bl_id,
            "blending",
            f"{' - '.join(ph_list)} -> {w_text}",
            w_text,
            bl_url,
            bl_dest,
            "GENERATED",
            {"phonemes": ph_list},
        )
    print(f"  [seg/blend] processed {len(demo_pairs)} demo pairs.")

    # 6. Unit Stories (Units 1-4 generated by default; remaining registered as NOT GENERATED until --all-stories)
    for uno, story_text, gen_default in stories_list:
        slug = f"unit-{uno}"
        item_id = f"stories:{slug}"
        rel_url = f"/audio/phonics/stories/{slug}.mp3"
        dest = AUDIO_ROOT / "stories" / f"{slug}.mp3"
        if (args.all_stories or gen_default) and should_generate(item_id, slug, dest):
            wav = trim_and_normalize(synth_text(pipe, story_text, args.voice, speed=0.91))
            encode_mp3(wav, dest)
            generated_count += 1
            print(f"  [story] generated {slug}.mp3")
        register_item(
            item_id,
            "stories",
            f"Unit {uno} Story Narration",
            slug,
            rel_url,
            dest,
            "GENERATED",
            {"unitNumber": uno},
        )

    # 7. Voice Comparison Samples (bf_emma vs bm_daniel)
    compare_dir = AUDIO_ROOT / "voice-compare"
    compare_targets = [
        ("s", "ipa", "sː", "continuant"),
        ("m", "ipa", "mː", "continuant"),
        ("t", "ipa", "t", "stop"),
        ("a", "ipa", "ˈa", "vowel-short"),
        ("sh", "ipa", "ʃː", "digraph"),
        ("ai", "ipa", "ˈA", "vowel-long"),
        ("welcome", "text", "Listen carefully and tap the matching sound.", "normal"),
    ]
    compare_urls = {}
    for voice_id in ("bf_emma", "bm_daniel"):
        compare_urls[voice_id] = {}
        for cname, mode, prompt, kind in compare_targets:
            dest = compare_dir / f"{voice_id}_{cname}.mp3"
            if not dest.exists() or args.force:
                if mode == "ipa":
                    w = trim_and_normalize(synth_ipa(pipe, prompt, voice_id, speed=0.85), kind=kind)
                else:
                    w = trim_and_normalize(synth_text(pipe, prompt, voice_id, speed=0.92))
                encode_mp3(w, dest)
            compare_urls[voice_id][cname] = f"/audio/phonics/voice-compare/{voice_id}_{cname}.mp3"

    manifest = {
        "version": 2,
        "engine": "Kokoro-82M",
        "language": "en-GB",
        "selectedVoice": args.voice,
        "availableVoices": ["bf_emma", "bm_daniel"],
        "voiceCompare": compare_urls,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "items": items_out,
    }
    MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    print(f"Done! Generated={generated_count}, Skipped={skipped_count}, Total Manifest Items={len(items_out)}")


if __name__ == "__main__":
    main()
