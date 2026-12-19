"""
Import Phonicademy 44 Sounds Audio Pack MP3s into public/audio/phonics/pure-phonemes/
and update manifest.json cleanly while preserving Kokoro Stage 6 suffix clips.
"""
from __future__ import annotations

import hashlib
import json
import pathlib
import zipfile
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parents[2]
AUDIO_ROOT = ROOT / "public" / "audio" / "phonics"
PURE_DIR = AUDIO_ROOT / "pure-phonemes"
MANIFEST_PATH = AUDIO_ROOT / "manifest.json"
DEFAULT_ZIP = pathlib.Path(
    r"C:\Users\hecsb\.gemini\antigravity\brain\bf1109b5-c36b-4801-9481-4b6f8da72371\.user_uploaded\media_1795681297092_1d4f76bf.zip"
)

# Maps each phonemeDictionary slug -> filename inside phonemes/ in the zip
SLUG_TO_ZIP_MP3: dict[str, str] = {
    # Direct 1:1 phonemes
    "a": "a.mp3",
    "ai": "ai.mp3",
    "air": "air.mp3",
    "ar": "ar.mp3",
    "aw": "aw.mp3",
    "b": "b.mp3",
    "c": "c.mp3",
    "ch": "ch.mp3",
    "d": "d.mp3",
    "e": "e.mp3",
    "ear": "ear.mp3",
    "ee": "ee.mp3",
    "f": "f.mp3",
    "g": "g.mp3",
    "h": "h.mp3",
    "i": "i.mp3",
    "igh": "igh.mp3",
    "j": "j.mp3",
    "k": "k.mp3",
    "l": "l.mp3",
    "m": "m.mp3",
    "n": "n.mp3",
    "ng": "ng.mp3",
    "o": "o.mp3",
    "oa": "oa.mp3",
    "oi": "oi.mp3",
    "oo": "oo.mp3",
    "oo-short": "oo-book.mp3",
    "or": "or.mp3",
    "ow": "ow.mp3",
    "p": "p.mp3",
    "qu": "qu.mp3",
    "r": "r.mp3",
    "s": "s.mp3",
    "sh": "sh.mp3",
    "t": "t.mp3",
    "th": "th.mp3",
    "u": "u.mp3",
    "u-e": "u-e.mp3",
    "ur": "ur.mp3",
    "ure": "ure.mp3",
    "v": "v.mp3",
    "w": "w.mp3",
    "x": "x.mp3",
    "y": "y.mp3",
    "z": "z.mp3",
    # Alternative / double-letter graphemes sharing the exact same pure phoneme
    "ss": "s.mp3",
    "ff": "f.mp3",
    "ph": "f.mp3",
    "ll": "l.mp3",
    "zz": "z.mp3",
    "ck": "k.mp3",
    "wh": "w.mp3",
    "kn": "n.mp3",
    "gn": "n.mp3",
    "wr": "r.mp3",
    "rh": "r.mp3",
    "mb": "m.mp3",
    "tch": "ch.mp3",
    "dge": "j.mp3",
    "ay": "ai.mp3",
    "a-e": "ai.mp3",
    "eigh": "ai.mp3",
    "ea": "ee.mp3",
    "e-e": "ee.mp3",
    "ey": "ee.mp3",
    "ie": "igh.mp3",
    "i-e": "igh.mp3",
    "oe": "oa.mp3",
    "o-e": "oa.mp3",
    "ue": "oo.mp3",
    "ew": "oo.mp3",
    "ui": "oo.mp3",
    "er": "ur.mp3",
    "ir": "ur.mp3",
    "ou": "ow.mp3",
    "oy": "oi.mp3",
    "au": "aw.mp3",
    "augh": "aw.mp3",
    "ore": "or.mp3",
    "oar": "or.mp3",
    "are": "air.mp3",
    "eer": "ear.mp3",
    "ere": "ear.mp3",
    "oul": "oo-book.mp3",
}


def main():
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    items = manifest.get("items", {})
    replaced = 0

    with zipfile.ZipFile(DEFAULT_ZIP, "r") as zf:
        (AUDIO_ROOT / "PHONICADEMY_LICENSE.txt").write_bytes(zf.read("LICENSE.txt"))
        (AUDIO_ROOT / "PHONICADEMY_README.txt").write_bytes(zf.read("README.txt"))

        for slug, mp3_name in SLUG_TO_ZIP_MP3.items():
            item_id = f"pure-phonemes:{slug}"
            data = zf.read(f"phonemes/{mp3_name}")
            dest = PURE_DIR / f"{slug}-pure.mp3"
            dest.write_bytes(data)

            if item_id in items:
                items[item_id]["bytes"] = len(data)
                items[item_id]["sha256"] = hashlib.sha256(data).hexdigest()
                items[item_id]["voice"] = f"Phonicademy ({mp3_name})"
                items[item_id]["updatedAt"] = datetime.now(timezone.utc).isoformat()
                if items[item_id].get("status") == "APPROVED":
                    items[item_id]["status"] = "REVIEW REQUIRED"
            replaced += 1

    manifest["generatedAt"] = datetime.now(timezone.utc).isoformat()
    manifest["attribution"] = "Phonics sounds: Phonicademy (phonicademy.com)"
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"Replaced {replaced} pure-phoneme MP3 files from Phonicademy 44 Sounds Audio Pack.")


if __name__ == "__main__":
    main()
