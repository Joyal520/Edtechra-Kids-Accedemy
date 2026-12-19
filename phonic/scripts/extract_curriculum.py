import json
import os
import re
import fitz

PDF_PATH = "Edtechra_Phonics_Adventures_Complete_Curriculum_2_0.pdf"
OUT_DIR = os.path.join("src", "curriculum")

STAGE_THEMES = {
    1: {
        "id": 1,
        "levelNumber": 1,
        "levelName": "Ready to Listen",
        "stageLabel": "Stage 1 • Pre-K to Kindergarten",
        "ageRange": "Ages 3–5",
        "worldName": "Listening Forest",
        "worldEmoji": "🌳",
        "colorHex": "#1D8FE1",
        "accentHex": "#38BDF8",
        "bgGradient": "from-sky-400 to-blue-600",
        "badgeBg": "bg-sky-100 text-sky-700",
        "borderHex": "#7DD3FC",
        "description": "Train your ears! Play with environmental sounds, rhythm, rhymes, first sounds and robot talk.",
    },
    2: {
        "id": 2,
        "levelNumber": 2,
        "levelName": "First Sounds",
        "stageLabel": "Stage 2 • Kindergarten",
        "ageRange": "Ages 4–5",
        "worldName": "Letter Village",
        "worldEmoji": "🏡",
        "colorHex": "#EB5E55",
        "accentHex": "#FB7185",
        "bgGradient": "from-rose-400 to-red-500",
        "badgeBg": "bg-rose-100 text-rose-700",
        "borderHex": "#FDA4AF",
        "description": "Meet your first 20 pure letter sounds + ff, ll, ss and blend them into real words and sentences!",
    },
    3: {
        "id": 3,
        "levelNumber": 3,
        "levelName": "Sound Explorers",
        "stageLabel": "Stage 3 • Kindergarten to Grade 1",
        "ageRange": "Ages 5–6",
        "worldName": "Sound Mountain",
        "worldEmoji": "⛰️",
        "colorHex": "#8B5CF6",
        "accentHex": "#A78BFA",
        "bgGradient": "from-violet-500 to-purple-600",
        "badgeBg": "bg-violet-100 text-violet-700",
        "borderHex": "#C4B5FD",
        "description": "Explore consonant digraphs (ch, sh, th, ng) and long vowel teams (ai, ee, igh, oa, oo, ar, or).",
    },
    4: {
        "id": 4,
        "levelNumber": 4,
        "levelName": "Word Builders",
        "stageLabel": "Stage 4 • Grade 1",
        "ageRange": "Ages 6–7",
        "worldName": "Word Builder Island",
        "worldEmoji": "🏝️",
        "colorHex": "#10B981",
        "accentHex": "#34D399",
        "bgGradient": "from-emerald-400 to-teal-600",
        "badgeBg": "bg-emerald-100 text-emerald-700",
        "borderHex": "#6EE7B7",
        "description": "Blend two consonant sounds at the start or end, add word endings, and build compound words!",
    },
    5: {
        "id": 5,
        "levelNumber": 5,
        "levelName": "Super Spellers",
        "stageLabel": "Stage 5 • Grades 1–2",
        "ageRange": "Ages 6–8",
        "worldName": "Magic Reading Castle",
        "worldEmoji": "🏰",
        "colorHex": "#F59E0B",
        "accentHex": "#FBBF24",
        "bgGradient": "from-amber-400 to-orange-500",
        "badgeBg": "bg-amber-100 text-amber-800",
        "borderHex": "#FCD34D",
        "description": "Unlock Magic e, soft c/g, silent letters, alternative vowel spellings, diphthongs and schwa!",
    },
    6: {
        "id": 6,
        "levelNumber": 6,
        "levelName": "Fluent Readers",
        "stageLabel": "Stage 6 • Grades 2–4",
        "ageRange": "Ages 7–10",
        "worldName": "Fluent Reader Space",
        "worldEmoji": "🚀",
        "colorHex": "#0F766E",
        "accentHex": "#14B8A6",
        "bgGradient": "from-teal-500 to-cyan-700",
        "badgeBg": "bg-teal-100 text-teal-800",
        "borderHex": "#5EEAD4",
        "description": "Master prefixes, suffixes, syllable division, Greek & Latin roots, fluency and deep comprehension!",
    },
}

UNITS_TOC = [
    (1, 1, "Listening Games", "Environmental sounds, beats, rhyme, robot talk", 10, 11),
    (2, 2, "s a t p", "snake, apple, tiger, pig", 15, 18),
    (3, 2, "i n m d", "insect, nose, mouse, drum", 19, 22),
    (4, 2, "g o c k", "goat, octopus, cat, kite", 23, 26),
    (5, 2, "ck e u r", "duck, egg, umbrella, rabbit", 27, 30),
    (6, 2, "h b f l (ff, ll, ss)", "horse, ball, fish, lemon + FLOSS", 31, 34),
    (7, 3, "j v w x", "jet, van, worm, box", 38, 41),
    (8, 3, "y z zz qu", "yo-yo, zebra, buzz, queen", 42, 45),
    (9, 3, "ch sh th ng", "cheese, sheep, thumb, ring", 46, 49),
    (10, 3, "ai ee igh oa", "rain, feet, night, boat", 50, 53),
    (11, 3, "oo oo ar or", "moon, book, car, fork", 54, 57),
    (12, 3, "ur er ow oi", "burger, hammer, cow, coin", 58, 61),
    (13, 3, "ear air ure", "ear, chair, pure", 62, 65),
    (14, 4, "Two Sounds at the End", "Final blends (-nd, -mp, -nt, -st, -lk, -ft)", 69, 71),
    (15, 4, "Two Sounds at the Start", "Initial blends (fr, cr, dr, tr, st, sp, cl, fl)", 72, 74),
    (16, 4, "Endings and Compound Words", "+s, +es, +ing, +ed & compound words", 75, 77),
    (17, 5, "ay ou ie ea oy", "Alternative vowel teams", 81, 83),
    (18, 5, "ir ue aw wh ph", "Vowel & digraph teams", 84, 86),
    (19, 5, "Magic e (Split Digraphs)", "a-e, i-e, o-e, u-e, e-e", 87, 89),
    (20, 5, "One Sound, Many Spellings", "Code chart & long vowel overview", 90, 92),
    (21, 5, "Silent Letters & Tricky Bits", "kn, wr, gn, mb, tch, dge", 93, 95),
    (22, 5, "Soft c and Soft g", "c/g before e, i, y + hard g exceptions", 96, 98),
    (23, 5, "ck, tch, dge & Consonant Positions", "Short-vowel guard rules", 99, 101),
    (24, 5, "Alternative Consonant Spellings", "ph, kn, gn, wr, rh, ch(/k/)", 102, 104),
    (25, 5, "Alternative Long Vowel Spellings", "Long a, e, i, o, u code", 105, 107),
    (26, 5, "Additional & Less Common Vowel Teams", "au, aw, al, augh, oul, ea(/e/), ui", 108, 110),
    (27, 5, "R-Controlled Vowels", "ar, or/ore/oar, er/ir/ur, air/are/ear", 111, 113),
    (28, 5, "Diphthongs: oi, oy, ou, ow", "Position rules for diphthongs", 114, 116),
    (29, 5, "Open, Closed, VCe Syllables & Schwa", "Syllable types & unstressed schwa", 117, 119),
    (30, 6, "Long Words, Little Chunks", "2-, 3- and 4-syllable chunking", 123, 125),
    (31, 6, "Suffixes and Spelling Rules", "-ed sounds, -er/-est, -ful/-less/-ly/-ness", 126, 128),
    (32, 6, "Prefixes and Word Endings", "un-, re-, dis-, mis-, -tion/-sion/-ture", 129, 131),
    (33, 6, "Look-alike, Sound-alike Words", "Core homophones & mnemonics", 132, 134),
    (34, 6, "Doubling Consonants & Dropping Final e", "1-1-1 rule & silent-e suffix rules", 135, 137),
    (35, 6, "Changing y to i, Plurals & Exceptions", "y-to-i, -s/-es/-ies/-ves & irregular plurals", 138, 140),
    (36, 6, "Syllable Division & Multisyllabic Words", "VC/CV, V/CV, VC/V, C+le division", 141, 143),
    (37, 6, "Root Words, Greek & Latin Parts & Word Families", "tele, photo, graph, bio, port, spect", 144, 146),
    (38, 6, "Homophones & Confusing Words", "there/their/they're, to/too/two, your/you're", 147, 149),
    (39, 6, "Reading Accuracy, Fluency, Phrasing & Expression", "4 pillars of fluency & repeated reading", 150, 151),
    (40, 6, "Vocabulary & Reading Comprehension", "Context clues, main idea, inference, summary", 152, 154),
    (41, 6, "Reading Stars (Final Check-up)", "Fiction & non-fiction passages + check-up", 155, 157),
]

STAGE_ASSESSMENT_PAGES = {
    1: (12, 13),
    2: (35, 36),
    3: (66, 67),
    4: (78, 79),
    5: (120, 121),
    6: (158, 159),
}

MULTI_GRAPHEMES = [
    "eigh", "augh", "igh", "ear", "air", "ure", "tch", "dge", "oul", "oar", "ore", "are",
    "eer", "ere", "tion", "sion", "ture", "ph", "wh", "kn", "wr", "gn", "mb", "rh", "ck",
    "ch", "sh", "th", "ng", "qu", "ai", "ay", "ee", "ea", "oa", "ow", "oo", "ar", "or",
    "ur", "er", "ir", "oi", "oy", "ou", "ie", "ue", "ew", "aw", "au", "ui", "ff", "ll",
    "ss", "zz", "ey", "oe", "al",
]

# Known spelling practice answers for Units 22-29 & 34-38
SPELL_PRACTICE_ANSWERS = {
    "ra + ce =": "race",
    "pen + cil =": "pencil",
    "ma + gic =": "magic",
    "gi + ant =": "giant",
    "sta + ge =": "stage",
    "swim + ing =": "swimming",
    "plan + ed =": "planned",
    "flat + est =": "flattest",
    "shine + ing =": "shining",
    "care + ful =": "careful",
    "happy + er =": "happier",
    "try + ed =": "tried",
    "baby + es =": "babies",
    "wolf ->": "wolves",
    "leaf ->": "leaves",
    "play + ed =": "played",
    "story + es =": "stories",
    "fox + es =": "foxes",
    "half ->": "halves",
}


def split_phonemes(word_text: str):
    w = word_text.strip()
    if " " in w:
        return [p for p in w.split() if p]
    lower = w.lower()
    tokens = []
    i = 0
    while i < len(lower):
        matched = False
        for g in MULTI_GRAPHEMES:
            if lower.startswith(g, i):
                tokens.append(lower[i:i+len(g)])
                i += len(g)
                matched = True
                break
        if not matched:
            if lower[i].isalpha():
                tokens.append(lower[i])
            i += 1
    return tokens if tokens else [w]


def clean_lines(raw_text: str):
    """Remove PDF headers, footers, page numbers and unit top banners."""
    raw_lines = [l.replace("\xa0", " ").strip() for l in raw_text.splitlines()]
    out = []
    i = 0
    while i < len(raw_lines):
        s = raw_lines[i]
        if not s:
            i += 1
            continue
        if s.startswith("Phonics Adventures  |  Student Book"):
            i += 1
            continue
        if s.startswith("EdTechra Phonics Adventures — Complete Curriculum 2.0"):
            i += 1
            continue
        if re.match(r"^Page \d+$", s):
            i += 1
            continue
        if re.match(r"^\d+$", s) and 20 <= int(s) <= 45 and (i == len(raw_lines) - 1 or i <= 2):
            i += 1
            continue
        # Strip unit top header banner: UNIT / <number> / <title> / Level ... / 1 Meet / 2 Write / 3 Blend / 4 Read
        if s == "UNIT":
            i += 1
            while i < len(raw_lines):
                cur = raw_lines[i].strip()
                if re.match(r"^Level \d+:", cur):
                    i += 1
                    while i < len(raw_lines) and re.match(r"^[1-4]\s+(Meet|Write|Blend|Read|Learn|Play|Segment|Vocabulary|Comprehend|Summarise|Phrase|Repeated|Check-up)", raw_lines[i].strip()):
                        i += 1
                    break
                i += 1
            continue
        out.append(s)
        i += 1
    return out


def parse_answer_key():
    return {
        2: (["tap", "sat"], ["at", "as", "sat", "pat", "tap"], "Pat sat."),
        3: (["pin", "tin", "map", "pan"], ["sit", "pin", "map", "tin", "dad"], "Tim is in a tin."),
        4: (["dog", "cat", "cap", "pig"], ["got", "dog", "cat", "kid", "top"], "I got a cap."),
        5: (["sock", "duck", "sun", "pen"], ["sock", "duck", "red", "run", "mud"], "The sun is red."),
        6: (["hat", "bus", "bell", "leg"], ["hat", "bed", "bus", "leg", "bell"], "Bill has a bell."),
        7: (["jet", "van", "web", "fox"], ["jam", "van", "web", "fix", "box"], "The vet is in a van."),
        8: (["yam", "zip", "buzz", "quiz"], ["yes", "zip", "buzz", "quiz", "quit"], "Yes, it is a quiz."),
        9: (["chips", "ship", "bath", "ring"], ["chip", "ship", "fish", "this", "song"], "The king sings a song."),
        10: (["rain", "tree", "light", "coat"], ["rain", "feet", "night", "boat", "coat"], "The goat got wet."),
        11: (["spoon", "foot", "star", "horn"], ["moon", "book", "car", "park", "fork"], "Look at the moon!"),
        12: (["owl", "coin", "oil", "fern"], ["cow", "town", "coin", "fur", "fern"], "The cow is in town."),
        13: (["ear", "chair", "hair", "fair"], ["ear", "hear", "air", "hair", "chair"], "I sit in a chair."),
        14: (["tent", "hand", "milk", "nest"], ["tent", "hand", "lamp", "milk", "nest"], "I can jump on the sand."),
        15: (["frog", "drum", "flag", "crab"], ["frog", "drum", "stop", "clap", "flag"], "The frog can swim."),
        16: (["sunset", "cupcake", "rainbow", "handbag"], ["cats", "boxes", "jumping", "played", "sunset"], "We played in the rain."),
        17: (["pie", "toy", "cloud", "hay"], ["day", "out", "pie", "eat", "toy"], "The boy can play."),
        18: (["bird", "phone", "whale", "paw"], ["girl", "bird", "blue", "saw", "what"], "I saw a bird."),
        19: (["cake", "bike", "home", "cube"], ["cake", "game", "bike", "home", "cube"], "I like the cake."),
        20: (["snow", "sleep", "kite", "train"], ["rain", "play", "cake", "see", "night"], "It is a new day."),
        21: (["knot", "thumb", "lamb", "write"], ["knee", "knot", "write", "lamb", "catch"], "I can write my name."),
        30: (["rabbit", "basket", "butterfly", "watermelon"], ["rabbit", "basket", "picnic", "sunset", "dinosaur"], "The elephant is big."),
        31: ([], ["jumped", "helpful", "slowly", "running", "happier"], "She is making a cake."),
        32: (["station", "picture", "television", "unlock"], ["unhappy", "replay", "station", "action", "picture"], "I will replay the game."),
        33: (["sea", "hear", "sun", "pear"], ["sea", "hear", "write", "knew", "their"], "I can hear the sea."),
    }


def extract_section_block(lines, start_markers, stop_markers):
    out = []
    capturing = False
    for line in lines:
        if not capturing and any(line == m or line.startswith(m) for m in start_markers):
            capturing = True
            continue
        if capturing and any(line == s or line.startswith(s) for s in stop_markers):
            break
        if capturing:
            out.append(line)
    return out


def parse_classic_meet_cards(lines):
    cards = []
    i = 0
    while i < len(lines):
        if "find the sound in the" in lines[i]:
            i += 1
            if i < len(lines) and lines[i] == "word.":
                i += 1
            break
        if lines[i] == "word.":
            i += 1
            break
        i += 1
    while i < len(lines):
        if lines[i].startswith("Parent and teacher tip"):
            break
        marker_idx = None
        for offset in range(1, 5):
            if i + offset < len(lines) and lines[i + offset] in ("ACTION", "SPELLING TIP"):
                marker_idx = i + offset
                break
        if marker_idx is not None:
            head = lines[i:marker_idx]
            grapheme = head[0] if len(head) >= 1 else ""
            upper_lower = head[1] if len(head) >= 3 else grapheme
            keyword = head[-1] if len(head) >= 2 else grapheme
            j = marker_idx + 1
            action_lines = []
            while j < len(lines) and lines[j] not in ("SING IT", "SAY IT") and not lines[j].startswith("Parent and teacher"):
                action_lines.append(lines[j])
                j += 1
            chant_lines = []
            if j < len(lines) and lines[j] in ("SING IT", "SAY IT"):
                j += 1
                while j < len(lines) and not lines[j].startswith("Parent and teacher"):
                    if any(j + off < len(lines) and lines[j + off] in ("ACTION", "SPELLING TIP") for off in range(1, 4)):
                        if len(lines[j]) <= 14 and not lines[j].endswith((".", "!", "?")):
                            break
                    chant_lines.append(lines[j])
                    j += 1
            cards.append({
                "id": f"card-{len(cards)+1}",
                "grapheme": grapheme,
                "upperLower": upper_lower,
                "keyword": keyword,
                "soundCue": grapheme,
                "action": " ".join(action_lines),
                "chant": " ".join(chant_lines),
            })
            i = j
        else:
            i += 1
    return cards


def parse_write_cues(lines):
    cues = {}
    for idx, line in enumerate(lines):
        if line.startswith("Say it as you write:"):
            cue = line.replace("Say it as you write:", "").strip()
            if idx >= 1:
                g = lines[idx - 1].strip()
                if len(g) <= 6:
                    cues[g] = cue
    return cues


def parse_classic_word_patterns(lines):
    block = extract_section_block(lines, ["WORD PATTERNS"], ["MY WORD WALL", "Parent and teacher tip", "SOUND-TALK"])
    groups = []
    current = None
    for line in block:
        if line == "Read each word. Spot the pattern. Say it again.":
            continue
        if line.startswith("•"):
            w = line.lstrip("•").strip()
            if current is None:
                current = {"title": "Word Patterns", "words": []}
                groups.append(current)
            current["words"].append(w)
        else:
            current = {"title": line, "words": []}
            groups.append(current)
    return [g for g in groups if g["words"]]


def parse_expansion_patterns_blocks(page):
    """Extract each pattern card cleanly using its exact rounded rectangle and span font styles in PyMuPDF."""
    blocks = page.get_text("blocks")
    start_y = None
    stop_y = 99999
    for b in blocks:
        txt = b[4].strip()
        if "★ SOUND & SPELLING PATTERNS" in txt:
            start_y = b[3]
        if any(m in txt for m in ("★ Spelling & Word-Building Practice", "★ My Word Wall", "★ SOUND-TALK")):
            if b[1] > (start_y or 0):
                stop_y = min(stop_y, b[1])
    if start_y is None:
        return []

    raw_rects = []
    for d in page.get_drawings():
        r = d["rect"]
        if r.width > 120 and r.height > 65 and r.y0 >= start_y - 4 and r.y1 <= stop_y - 4:
            if not any(abs(r.x0 - ex.x0) < 6 and abs(r.y0 - ex.y0) < 6 and abs(r.x1 - ex.x1) < 6 for ex in raw_rects):
                raw_rects.append(r)

    raw_rects.sort(key=lambda r: (round(r.y0 / 40), r.x0))

    groups = []
    for r in raw_rects:
        tdict = page.get_text("dict", clip=r)
        title_parts = []
        sub_parts = []
        rule_parts = []
        words = []

        for b in tdict.get("blocks", []):
            for line in b.get("lines", []):
                all_spans = line.get("spans", [])
                spans = [s for s in all_spans if s["text"].strip()]
                if not spans:
                    continue
                # Preserve whitespace spans, and insert a space between separate spans when horizontally separated
                pieces = []
                prev_x1 = None
                for sp in all_spans:
                    txt = sp["text"].replace("\xa0", " ")
                    if not txt:
                        continue
                    if prev_x1 is not None and sp["bbox"][0] - prev_x1 > 1.8 and pieces and not pieces[-1].endswith(" ") and not txt.startswith(" "):
                        pieces.append(" ")
                    pieces.append(txt)
                    prev_x1 = sp["bbox"][2]
                line_text = re.sub(r"\s+", " ", "".join(pieces)).strip()
                if not line_text:
                    continue
                # Classify by dominant span size & color (colored = 0xe58a24 / 0xc23a8a, dark = 0x1f2937 / 0x4b5563)
                first_color = spans[0]["color"]
                max_size = max(s["size"] for s in spans)
                is_dark = first_color in (0x1F2937, 0x4B5563, 0x000000)

                if not is_dark:
                    if max_size >= 10.6:
                        title_parts.append(line_text)
                    else:
                        sub_parts.append(line_text)
                else:
                    if max_size < 10.25:
                        rule_parts.append(line_text)
                    else:
                        words.append(line_text)

        title = " ".join(title_parts).strip()
        subtitle = " ".join(sub_parts).strip()
        rule = " ".join(rule_parts).strip()
        if not title and sub_parts:
            title = subtitle
            subtitle = ""
        if title or words or rule:
            groups.append({
                "title": title or "Pattern",
                "subtitle": subtitle,
                "rule": rule,
                "words": words,
            })
    return [g for g in groups if g["words"] or g.get("rule")]


def parse_blend_words(lines):
    block = extract_section_block(
        lines,
        ["SOUND-TALK AND BLEND", "★ SOUND-TALK, SEGMENT & BLEND", "READ THE WORDS"],
        ["MATCH IT", "WORD CHAIN", "★ WORD CHAIN", "TRICKY WORDS", "★ TRICKY WORDS", "READ THE SENTENCES"]
    )
    items = []
    for line in block:
        if any(skip in line for skip in ("Say each sound", "Touch each dot", "Chunk each word", "word.")):
            continue
        cleaned = re.sub(r"\s+", " ", line).strip()
        if not cleaned or len(cleaned) > 30:
            continue
        phonemes = split_phonemes(cleaned)
        word = cleaned.replace(" ", "")
        items.append({"word": word, "phonemes": phonemes})
    return items


def parse_match_it(lines):
    block = extract_section_block(
        lines,
        ["MATCH IT"],
        ["WORD CHAIN", "★ WORD CHAIN", "TRICKY WORDS", "★ TRICKY WORDS", "READ THE SENTENCES"]
    )
    words = []
    for line in block:
        if "Draw a line" in line or "Read each word" in line:
            continue
        if len(line.split()) <= 2 and len(line) <= 24:
            words.append(line.strip())
    return words


def parse_word_chains(lines):
    block = extract_section_block(
        lines,
        ["WORD CHAIN", "★ WORD CHAIN"],
        ["TRICKY WORDS", "★ TRICKY WORDS", "READ THE SENTENCES", "★ READ THE SENTENCES", "READ THE STORY"]
    )
    words = []
    for line in block:
        if "Only one sound" in line or line in ("▶", "->"):
            continue
        w = line.replace("▶", "").strip()
        if w and len(w.split()) <= 2 and len(w) <= 22:
            words.append(w)
    if words:
        return [{"label": "Word Chain", "words": words}]
    return []


def parse_tricky_words(lines):
    block = extract_section_block(
        lines,
        ["TRICKY WORDS", "★ TRICKY WORDS"],
        ["READ THE SENTENCES", "★ READ THE SENTENCES", "READ THE STORY", "★ DECODABLE READING PASSAGE", "Parent and teacher"]
    )
    words = []
    for line in block:
        if "usual rules" in line or "spot the tricky" in line or "practise every day" in line:
            continue
        if len(line) <= 24:
            words.append(line.strip())
    return words


def parse_sentences(lines):
    block = extract_section_block(
        lines,
        ["READ THE SENTENCES", "★ READ THE SENTENCES"],
        ["READ THE STORY", "★ DECODABLE READING PASSAGE", "MY READING STAR RATING", "LISTEN AND WRITE", "I CAN..."]
    )
    sents = []
    buf = ""
    for line in block:
        if "Pink underlined" in line:
            continue
        buf = (buf + " " + line).strip() if buf else line
        if buf.endswith((".", "!", "?", '"', "”")):
            sents.append(buf)
            buf = ""
    if buf:
        sents.append(buf)
    return sents


def parse_story(lines):
    block = extract_section_block(
        lines,
        ["READ THE STORY", "★ DECODABLE READING PASSAGE", "★ REPEATED READING PASSAGE"],
        ["LISTEN AND WRITE", "Attempt", "THINK AND ANSWER", "I CAN...", "PLAY IT:"]
    )
    clean_b = [
        l for l in block
        if not l.startswith(("Read it once", "Read once for", "Read this story", "Read it twice"))
    ]
    if not clean_b:
        return None
    title = clean_b[0]
    body_lines = clean_b[1:]
    paras = []
    cur = ""
    for l in body_lines:
        cur = (cur + " " + l).strip() if cur else l
        if l.endswith((".", "!", "?", '"', "”")) and len(cur) > 35:
            paras.append(cur)
            cur = ""
    if cur:
        paras.append(cur)
    if not paras:
        paras = body_lines
    return {"title": title, "paragraphs": paras}


def parse_i_can(lines):
    block = extract_section_block(lines, ["I CAN..."], ["PLAY IT:", "Parent and teacher", "☆☆☆"])
    out = []
    buf = ""
    for line in block:
        if line in ("☆☆☆", "S"):
            continue
        buf = (buf + " " + line).strip() if buf else line
        if buf.endswith((".", "!", "?")):
            out.append(buf)
            buf = ""
    if buf:
        out.append(buf)
    return out


def parse_play_it(lines):
    title = "Phonics Adventure Game"
    desc_lines = []
    capturing = False
    for line in lines:
        if line.startswith("PLAY IT:"):
            title = line.replace("PLAY IT:", "").strip()
            capturing = True
            continue
        if capturing:
            if line.startswith(("Parent and teacher", "{LIGHTBULB")):
                break
            desc_lines.append(line)
    desc = " ".join(desc_lines).strip()
    lower_t = (title + " " + desc).lower()
    if "monster" in lower_t:
        gtype = "feedMonster"
    elif "snap" in lower_t or "bingo" in lower_t or "memory" in lower_t or "sort" in lower_t:
        gtype = "memoryMatch"
    elif "balloon" in lower_t or "hop" in lower_t or "treasure" in lower_t:
        gtype = "popBalloon"
    elif "robot" in lower_t or "double" in lower_t:
        gtype = "wordBuilder"
    else:
        gtype = "popBalloon"
    return {"title": title, "description": desc or "Practise the unit sounds and words in this interactive game!", "gameType": gtype}


def compute_spell_answer(prompt: str) -> str:
    if prompt in SPELL_PRACTICE_ANSWERS:
        return SPELL_PRACTICE_ANSWERS[prompt]
    # Generic rules for "+" building
    if "+" in prompt:
        expr = prompt.split("=")[0].strip()
        parts = [p.strip() for p in expr.split("+")]
        if len(parts) == 2:
            base, suf = parts[0], parts[1]
            # Check silent-e drop before vowel suffix
            if base.endswith("e") and suf in ("ing", "ed", "er", "est") and len(base) >= 3:
                return base[:-1] + suf
            # Check y -> i before consonant/vowel suffix (not ing)
            if base.endswith("y") and suf in ("er", "est", "ed", "es", "ly", "ness"):
                return base[:-1] + "i" + suf
            # Check 1-1-1 doubling
            if re.match(r"^[b-df-hj-np-tv-z]+[aeiou][b-df-hj-np-tv-z]$", base) and suf in ("ing", "ed", "er", "est") and not base.endswith(("w", "x", "y")):
                return base + base[-1] + suf
            return base + suf
    return re.sub(r"[^a-zA-Z]", "", prompt)


def parse_spell_practice(lines):
    block = extract_section_block(lines, ["★ Spelling & Word-Building Practice"], ["★ My Word Wall", "★ SOUND-TALK"])
    items = []
    i = 0
    while i < len(block):
        if re.match(r"^\d+\.$", block[i]) and i + 1 < len(block):
            prompt = block[i + 1].strip()
            ans = compute_spell_answer(prompt)
            items.append({"prompt": prompt, "answer": ans})
            i += 2
        else:
            i += 1
    return items


def parse_objectives_and_big_idea(lines):
    block = extract_section_block(
        lines,
        ["Learning Objectives & Big Idea"],
        ["★ SOUND & SPELLING PATTERNS", "★ THE FOUR PILLARS", "★ VOCABULARY & COMPREHENSION"]
    )
    big_idea = ""
    objectives = []
    if block:
        big_lines = []
        idx = 0
        while idx < len(block) and not block[idx].startswith("Pronunciation Guide:"):
            big_lines.append(block[idx])
            if block[idx].endswith((".", "!")):
                if idx + 1 < len(block) and any(block[idx+1].startswith(v) for v in ("Read", "Apply", "Know", "Drop", "Spot", "Identify", "Decode", "Distinguish", "Spell", "Divide", "Use", "Predict", "Sequence", "Scoop", "Change", "Recognise", "Build", "Compare", "Hear", "Choose", "Slide")):
                    idx += 1
                    break
            idx += 1
        big_idea = " ".join(big_lines).strip()
        cur = ""
        in_pron = False
        while idx < len(block):
            l = block[idx]
            if l.startswith("Pronunciation Guide:"):
                in_pron = True
                idx += 1
                continue
            if in_pron:
                if any(l.startswith(v) for v in ("Read ", "Apply ", "Know ", "Drop ", "Spot ", "Identify ", "Decode ", "Distinguish ", "Spell ", "Divide ", "Use ", "Predict ", "Sequence ", "Scoop ", "Change ", "Recognise ", "Build ", "Compare ", "Hear ", "Choose ", "Slide ")):
                    in_pron = False
                else:
                    idx += 1
                    continue
            cur = (cur + " " + l).strip() if cur else l
            if cur.endswith((".", "!")):
                objectives.append(cur)
                cur = ""
            idx += 1
        if cur:
            objectives.append(cur)
    return big_idea, objectives


def build_unit(doc, unit_tuple, answer_key):
    unit_num, stage_id, title, focus_label, p1, p2 = unit_tuple
    raw_pages = [doc[p - 1].get_text("text") for p in range(p1, p2 + 1)]
    lines = []
    for rp in raw_pages:
        lines.extend(clean_lines(rp))

    parent_tip = ""
    for idx, l in enumerate(lines):
        if l.startswith("Parent and teacher"):
            tip_parts = [l.replace("{LIGHTBULB_SVG}", "").strip()]
            j = idx + 1
            while j < len(lines) and not lines[j].startswith(("Page ", "PLAY IT", "I CAN")):
                tip_parts.append(lines[j])
                j += 1
            parent_tip = re.sub(r"^Parent and teacher (tip|guidance):\s*", "", " ".join(tip_parts), flags=re.I).strip()
            break

    if unit_num == 1:
        return {
            "unitNumber": 1,
            "stageId": 1,
            "title": title,
            "subtitle": "Train Your Ears Before Reading Letters",
            "focusLabel": focus_label,
            "mode": "listening",
            "bigIdea": "Before we read letters, we train our ears with sound walks, clapping syllable beats, rhymes, first sounds, robot talk and odd-one-out!",
            "objectives": [
                "Listen carefully to indoor and outdoor environmental sounds.",
                "Clap the beats (syllables) in 1- to 4-syllable words.",
                "Spot words that rhyme and words that start with the same first sound.",
                "Blend spoken Robot Talk sounds (c-a-t) into whole words."
            ],
            "parentTip": parent_tip or "Keep listening games short and joyful, 5 to 10 minutes a day.",
            "listeningGames": [
                {"id": "lg-1", "title": "Sound Walk", "category": "environment", "prompt": "Close your eyes and listen carefully. What can you hear around you?", "examples": ["bird", "car", "door", "wind", "bell"]},
                {"id": "lg-2", "title": "Clap the Beats", "category": "syllables", "prompt": "Say the word and clap one beat for each syllable!", "examples": ["cat (1)", "ap-ple (2)", "ba-na-na (3)", "el-e-phant (3)", "but-ter-fly (3)"]},
                {"id": "lg-3", "title": "Rhyme Time", "category": "rhyme", "prompt": "Words that end with the same sound rhyme! Match the rhyming pairs.", "examples": ["cat / hat", "bee / tree", "star / car", "moon / spoon", "fish / dish"]},
                {"id": "lg-4", "title": "First Sound Detective", "category": "firstSound", "prompt": "Stretch the first sound: sss-sun, mmm-moon. Which pictures start with that sound?", "examples": ["s: sun, socks", "m: moon, mouse"]},
                {"id": "lg-5", "title": "Robot Talk", "category": "robotTalk", "prompt": "Listen to the robot say each sound slowly: c...a...t. Blend them together!", "examples": ["c-a-t -> cat", "s-u-n -> sun", "d-o-g -> dog", "f-i-sh -> fish"]},
                {"id": "lg-6", "title": "Odd One Out", "category": "oddOneOut", "prompt": "Which word does NOT start with the same first sound?", "examples": ["sun, sock, ball -> ball", "moon, mouse, fish -> fish"]},
            ],
            "meetCards": [
                {"id": "lg-c1", "grapheme": "👂", "keyword": "Sound Walk", "soundCue": "listen", "action": "Cup both hands behind your ears and listen quietly.", "chant": "Stop, look, listen around—what is that gentle sound?"},
                {"id": "lg-c2", "grapheme": "👏", "keyword": "Clap the Beats", "soundCue": "clap", "action": "Clap once for every beat in your name or word!", "chant": "Ba-na-na, 1-2-3, clap the beats along with me!"},
                {"id": "lg-c3", "grapheme": "🐱🎩", "keyword": "Rhyme Time", "soundCue": "rhyme", "action": "Give a thumbs-up when two words end the same way!", "chant": "Cat and hat rhyme—yes! Bee and tree rhyme—yes!"},
                {"id": "lg-c4", "grapheme": "🤖", "keyword": "Robot Talk", "soundCue": "robot", "action": "Move like a robot for each sound, then zoom the word together!", "chant": "c... a... t... CAT! s... u... n... SUN!"},
            ],
            "wordPatterns": [
                {"title": "Rhyme Pairs", "words": ["cat / hat", "bee / tree", "star / car", "moon / spoon", "fish / dish"]},
                {"title": "Clap the Beats", "words": ["cat (1)", "apple (2)", "banana (3)", "elephant (3)", "butterfly (3)"]},
            ],
            "blendWords": [
                {"word": "cat", "phonemes": ["c", "a", "t"]},
                {"word": "hat", "phonemes": ["h", "a", "t"]},
                {"word": "sun", "phonemes": ["s", "u", "n"]},
                {"word": "dog", "phonemes": ["d", "o", "g"]},
                {"word": "fish", "phonemes": ["f", "i", "sh"]},
                {"word": "moon", "phonemes": ["m", "oo", "n"]},
            ],
            "matchItWords": ["cat", "bee", "star", "moon", "fish"],
            "wordChains": [{"label": "Rhyme & Robot Words", "words": ["cat", "hat", "sun", "moon", "fish"]}],
            "trickyWords": [],
            "sentences": [
                "A cat sat in a hat.",
                "A bee is by the tree.",
                "Look at the star and the car.",
                "The moon shines near the spoon."
            ],
            "story": {
                "title": "Listening Walk",
                "paragraphs": [
                    "Buddy the Owl went on a quiet listening walk in the forest.",
                    "First he heard a bee buzz by a tall tree.",
                    "Next he heard a cat purr near a funny hat.",
                    "Can you clap the beats in ba-na-na and el-e-phant with Buddy?"
                ]
            },
            "dictationWords": ["cat", "sun", "bee", "moon", "dog"],
            "dictationSentence": "A cat in a hat.",
            "iCanStatements": [
                "I can listen carefully to sounds around me.",
                "I can clap the beats in a word.",
                "I can spot words that rhyme.",
                "I can hear the first sound and blend Robot Talk words."
            ],
            "playGameIdea": {
                "title": "First Sound & Rhyme Detective",
                "description": "Listen to Buddy's sound clues and match rhymes, syllables and starting sounds!",
                "gameType": "listenChoose"
            }
        }

    write_cues = parse_write_cues(lines)
    meet_cards = parse_classic_meet_cards(lines)
    for mc in meet_cards:
        g_key = mc["grapheme"]
        if g_key in write_cues:
            mc["writeCue"] = write_cues[g_key]

    is_expansion = any("★ SOUND & SPELLING PATTERNS" in l for l in lines)
    big_idea, objectives = parse_objectives_and_big_idea(lines)

    if is_expansion:
        word_patterns = parse_expansion_patterns_blocks(doc[p1 - 1])
    else:
        word_patterns = parse_classic_word_patterns(lines)

    if not big_idea:
        learn_block = extract_section_block(lines, ["LEARN IT"], ["WORD PATTERNS", "SOUND-TALK"])
        if learn_block:
            big_idea = " ".join(learn_block)
        elif meet_cards:
            big_idea = f"Meet the new sounds ({', '.join(c['grapheme'] for c in meet_cards)}), practise pure pronunciation, trace/build words, and blend to read!"

    blend_words = parse_blend_words(lines)
    match_it = parse_match_it(lines)
    word_chains = parse_word_chains(lines)
    tricky_words = parse_tricky_words(lines)
    sentences = parse_sentences(lines)
    story = parse_story(lines)
    i_can = parse_i_can(lines)
    play_idea = parse_play_it(lines)
    spell_practice = parse_spell_practice(lines) if is_expansion else []

    ak = answer_key.get(unit_num)
    if ak:
        if not match_it and ak[0]:
            match_it = ak[0]
        dict_words = ak[1]
        dict_sent = ak[2]
    else:
        dict_words = [bw["word"] for bw in blend_words[:5]]
        dict_sent = sentences[0] if sentences else (story["paragraphs"][0] if story else title)

    if unit_num == 39:
        mode = "fluency"
    elif unit_num == 40:
        mode = "comprehension"
    elif unit_num == 41:
        mode = "capstone"
    elif any("ACTION" in l or "SPELLING TIP" in l for l in lines):
        mode = "phonics-meet"
    else:
        mode = "patterns-learn"

    comprehension_qs = []
    secondary_story = None

    if unit_num == 39:
        word_patterns = [
            {"title": "1. Accuracy", "rule": "Look all the way through every word. Check the vowels and self-correct if a word does not make sense.", "words": ["accuracy", "self-correct", "check vowels"]},
            {"title": "2. Phrasing", "rule": "Scoop 3 to 5 words together in one smooth breath. Pause lightly at commas (,) and longer at full stops (.).", "words": ["In the morning /", "we walked home."]},
            {"title": "3. Expression", "rule": "Raise your voice at ?, sound excited at !, and give characters their own voices inside quotes.", "words": ["Where is it?", "Watch out!"]},
            {"title": "4. Repeated Reading", "rule": "Read 1: Accuracy. Read 2: Phrasing. Read 3: Smooth flow and expression!", "words": ["Read 1: Accurate", "Read 2: Phrased", "Read 3: Smooth"]},
        ]
        sentences = [
            "Early on Saturday morning, / Leo packed his backpack / and walked to the train station.",
            '"Did you remember / to bring the map / and the compass?" / asked his sister.',
            '"Look! / The golden steam train / is pulling into the platform right now!"',
        ]
        blend_words = [{"word": w, "phonemes": split_phonemes(w)} for w in ["lighthouse", "lantern", "autumn", "compass", "station", "whispered", "platform", "proudly"]]
        dict_words = ["lighthouse", "lantern", "compass", "station", "whispered"]
        dict_sent = '"Stay close, Maya," Grandfather whispered.'
        comprehension_qs = [
            {"id": "u39-q1", "type": "detail", "question": "Why were Maya and Grandfather checking the lighthouse lamp?", "options": ["A thick fog was rolling in and boats needed a bright beam", "They lost their compass on the steps", "A storm broke the glass dome"], "correctIndex": 0, "hint": "Read Grandfather's explanation in paragraph 3."},
            {"id": "u39-q2", "type": "inference", "question": "How should your voice change when you read 'Watch out!' compared to a question?", "options": ["Read with excited or urgent feeling", "Read in a whisper with a falling tone", "Skip the punctuation mark"], "correctIndex": 0, "hint": "Check Pillar 3: Reading Expression."},
        ]

    elif unit_num == 40:
        word_patterns = [
            {"title": "Context Clues", "rule": "Read the sentence around a new word. Look for definitions, examples, synonyms or antonyms.", "words": ["frigid = icy cold", "famished = very hungry", "barren = empty, nothing grew"]},
            {"title": "Prediction & Inference", "rule": "Text Clues + What I Know = Inference. Spot clues authors leave between the lines!", "words": ["Text Clues", "+ Prior Knowledge", "= Inference"]},
            {"title": "Main Idea & Details", "rule": "The main idea is what the whole passage is mostly about. Supporting details prove it.", "words": ["Topic", "+ Key Point", "= Main Idea"]},
            {"title": "Sequencing & Summarising", "rule": "Order events First -> Next -> Then -> Finally, and summarise with Somebody-Wanted-But-So-Then.", "words": ["Beginning", "Middle", "End"]},
        ]
        story = {
            "title": "The Community Rooftop Garden",
            "paragraphs": [
                "Last spring, the empty concrete roof above Maple Street School looked dull and barren—nothing grew there at all. Noor and her classmates wanted to transform the space into a thriving vegetable garden for their neighbourhood.",
                "First, the students drew a careful plan and collected wooden crates from local shops. Next, parents helped carry bags of rich soil up the stairs. Then the class planted rows of tomatoes, spinach and bright marigolds to attract helpful bees. Every morning, teams watered the seedlings and pulled out weeds.",
                "By late summer, the rooftop burst with colour! The students harvested baskets of fresh vegetables and shared them with families at the school market. What began as an empty roof had become everyone's favourite gathering place.",
            ],
        }
        sentences = [
            "Last spring, the empty concrete roof looked dull and barren.",
            "Noor and her classmates wanted to transform the space into a thriving garden.",
            "First, the students drew a careful plan and collected wooden crates.",
            "By late summer, they harvested baskets of fresh vegetables to share.",
        ]
        blend_words = [{"word": w, "phonemes": split_phonemes(w)} for w in ["barren", "transform", "thriving", "marigolds", "seedlings", "harvested", "gathering", "neighbourhood"]]
        dict_words = ["barren", "transform", "marigold", "harvest", "garden"]
        dict_sent = "The students transformed the barren roof into a thriving garden."
        comprehension_qs = [
            {"id": "u40-q1", "type": "vocabulary", "question": "What does 'barren' mean in paragraph 1?", "options": ["Empty, where nothing grew at all", "Full of colourful flowers", "Covered in deep snow"], "correctIndex": 0, "hint": "Look at the clue right after the dash: 'nothing grew there at all'."},
            {"id": "u40-q2", "type": "mainIdea", "question": "What is 'The Community Rooftop Garden' mostly about?", "options": ["Students turning an empty school roof into a shared vegetable garden", "How bees make honey in wooden crates", "Why Noor likes eating spinach"], "correctIndex": 0, "hint": "Look for the big picture across all 3 paragraphs."},
            {"id": "u40-q3", "type": "inference", "question": "Why did the students plant bright marigolds beside the vegetables?", "options": ["To attract helpful bees to help the garden grow", "Because they ran out of tomato seeds", "To hide the wooden crates"], "correctIndex": 0, "hint": "Re-read paragraph 2: 'planted... bright marigolds to...'"},
            {"id": "u40-q4", "type": "sequence", "question": "Which event happened FIRST in the story?", "options": ["The students drew a careful plan", "Parents carried soil up the stairs", "The class harvested baskets of vegetables"], "correctIndex": 0, "hint": "Look for sequence clue words: First, Next, Then, Finally."},
        ]

    elif unit_num == 41:
        story = {
            "title": "The Brave Little Fox",
            "paragraphs": [
                "Once there was a little fox named Finn. He lived at the edge of a big, dark forest.",
                "One windy night, Finn heard a strange sound. It was a tiny bird, stuck under a branch. The bird was crying for help.",
                "Finn was scared, but he was also kind. He pushed the heavy branch away with his nose. The bird flew out and sang a happy song.",
                "From that night on, the bird sang to Finn every morning, and the little fox was never lonely again.",
            ],
        }
        secondary_story = {
            "title": "Our Moon",
            "paragraphs": [
                "The Moon is a big ball of rock. It travels around the Earth. It takes about a month to go all the way around.",
                "The Moon does not make its own light. It shines because the Sun lights it up. When we see a thin crescent, only a small part of the lit side faces us.",
                "Astronauts have visited the Moon. They wore special suits because there is no air to breathe there. They left footprints that can still be seen today.",
            ],
        }
        word_patterns = [
            {"title": "Fiction: The Brave Little Fox", "rule": "Read smoothly with expression, then answer comprehension questions.", "words": ["bridge", "knee", "phone", "brought", "picture", "because"]},
            {"title": "Non-Fiction: Our Moon", "rule": "Read informational facts clearly and spot key details.", "words": ["helpful", "station", "favourite", "dinosaur", "through", "adventure"]},
        ]
        blend_words = [{"word": w, "phonemes": split_phonemes(w)} for w in ["bridge", "knee", "phone", "brought", "picture", "because", "helpful", "station", "favourite", "dinosaur", "through", "adventure"]]
        sentences = [
            "The girl wrote her name on the picture.",
            "We went through the forest to the station.",
            "The helpful dolphin swam quickly.",
            "I have a favourite book about dinosaurs.",
        ]
        dict_words = ["bridge", "phone", "picture", "favourite", "adventure"]
        dict_sent = "The helpful dolphin swam quickly through the waves."
        comprehension_qs = [
            {"id": "u41-q1", "type": "detail", "question": "What was the little fox's name in the story?", "options": ["Finn", "Leo", "Sam"], "correctIndex": 0, "hint": "Check the very first sentence of The Brave Little Fox."},
            {"id": "u41-q2", "type": "detail", "question": "How did Finn help the tiny bird?", "options": ["He pushed the heavy branch away with his nose", "He called Grandfather's lantern", "He built a nest in a tree"], "correctIndex": 0, "hint": "Look at paragraph 3."},
            {"id": "u41-q3", "type": "detail", "question": "Where does the Moon's light come from?", "options": ["The Sun lights it up", "Rocks glowing inside the Moon", "Stars bouncing off Earth"], "correctIndex": 0, "hint": "Check paragraph 2 of Our Moon."},
            {"id": "u41-q4", "type": "inference", "question": "Why did astronauts wear special suits on the Moon?", "options": ["Because there is no air to breathe there", "Because the Moon is made of water", "To walk faster around Earth"], "correctIndex": 0, "hint": "Check paragraph 3 of Our Moon."},
        ]
        big_idea = "Congratulations, Reading Star! Read both a fiction story and a non-fiction passage smoothly, answer comprehension questions, and celebrate your journey!"
        i_can = [
            "I can read stories and informational passages smoothly with expression.",
            "I can chunk and decode tricky multisyllabic words.",
            "I can answer comprehension questions using text evidence."
        ]

    # Synthesize meetCards from wordPatterns whenever unit uses Learn/Pillar/Toolkit cards
    if not meet_cards and word_patterns:
        for idx, grp in enumerate(word_patterns[:6]):
            first_word = grp["words"][0] if grp["words"] else grp["title"]
            # Pick clean example token after '->' or '=' or comma
            raw_tok = first_word.split("->")[-1].split("=")[-1].split(",")[0].split("(")[0].strip()
            tokens = [re.sub(r"[^a-zA-Z\-']", "", t) for t in raw_tok.split()]
            tokens = [t for t in tokens if t]
            clean_ex = tokens[-1] if tokens else grp["title"]
            meet_cards.append({
                "id": f"u{unit_num}-card-{idx+1}",
                "grapheme": grp["title"],
                "keyword": clean_ex or grp["title"],
                "soundCue": grp["title"],
                "spellingTip": grp.get("rule") or f"Pattern: {', '.join(grp['words'][:4])}",
                "examples": grp["words"][:5],
            })

    if not blend_words and word_patterns:
        for grp in word_patterns:
            for w in grp["words"][:3]:
                clean_w = re.sub(r"[^a-zA-Z]", "", w.split("->")[-1].split("=")[-1].split()[-1])
                if clean_w:
                    blend_words.append({"word": clean_w, "phonemes": split_phonemes(clean_w)})

    if not match_it:
        match_it = [bw["word"] for bw in blend_words[:4]]

    return {
        "unitNumber": unit_num,
        "stageId": stage_id,
        "title": title,
        "subtitle": focus_label,
        "focusLabel": focus_label,
        "mode": mode,
        "bigIdea": big_idea,
        "objectives": objectives,
        "parentTip": parent_tip,
        "meetCards": meet_cards,
        "wordPatterns": word_patterns,
        "blendWords": blend_words,
        "matchItWords": match_it,
        "wordChains": word_chains,
        "trickyWords": tricky_words,
        "sentences": sentences,
        "story": story,
        "secondaryStory": secondary_story,
        "comprehensionQuestions": comprehension_qs,
        "spellPractice": spell_practice,
        "dictationWords": dict_words,
        "dictationSentence": dict_sent,
        "iCanStatements": i_can,
        "playGameIdea": play_idea,
    }


def build_stage_assessment(doc, stage_id):
    p1, p2 = STAGE_ASSESSMENT_PAGES[stage_id]
    lines = []
    for p in range(p1, p2 + 1):
        lines.extend(clean_lines(doc[p - 1].get_text("text")))

    title = next((l for l in lines if "Revision & End-of-Stage Assessment" in l), f"Stage {stage_id} Revision & Assessment")
    subtitle = next((l for l in lines if "Cumulative Check-Up" in l), f"Stage {stage_id} Cumulative Check-Up")

    rev = extract_section_block(lines, ["★ Cumulative Revision Activities"], ["★ PART A:"])
    part_a = extract_section_block(lines, ["★ PART A:"], ["★ PART B:"])
    part_a = [l for l in part_a if not l.startswith("Read each word aloud")]
    part_b = extract_section_block(lines, ["★ PART B:"], ["★ PART C:"])
    part_d = extract_section_block(lines, ["★ PART D:"], ["Next Step:"])

    skills = []
    stage_unit_bounds = {1: 1, 2: 2, 3: 7, 4: 14, 5: 17, 6: 30}
    cur = ""
    for l in part_d:
        if l in (f"Stage {stage_id} Skill", "Secure", "Developing", "Review", "☐"):
            if cur:
                skills.append({"id": f"s{stage_id}-skill-{len(skills)+1}", "label": cur.strip(), "recommendedUnit": stage_unit_bounds[stage_id]})
                cur = ""
            continue
        cur = (cur + " " + l).strip() if cur else l
    if cur:
        skills.append({"id": f"s{stage_id}-skill-{len(skills)+1}", "label": cur.strip(), "recommendedUnit": stage_unit_bounds[stage_id]})

    dictation_presets = {
        1: [
            {"label": "First sound of 'sun'", "promptWord": "sun", "hint": "Listen to sss-sun. Pick the starting sound s!"},
            {"label": "Rhyme for 'bee'", "promptWord": "tree", "hint": "bee and tree sound the same at the end!"},
            {"label": "Blend 'd-o-g'", "promptWord": "dog", "hint": "Push d + o + g together: dog!"},
            {"label": "Syllables in 'banana'", "promptWord": "banana", "hint": "ba-na-na has 3 claps!"},
        ],
        2: [
            {"label": "Word 1 (Unit 2)", "promptWord": "sat", "hint": "s - a - t"},
            {"label": "Word 2 (Unit 3)", "promptWord": "pin", "hint": "p - i - n"},
            {"label": "Word 3 (Unit 4)", "promptWord": "dog", "hint": "d - o - g"},
            {"label": "Word 4 (Unit 5)", "promptWord": "duck", "hint": "d - u - ck"},
            {"label": "Word 5 (Unit 6)", "promptWord": "bell", "hint": "b - e - ll"},
        ],
        3: [
            {"label": "Word 1 (digraph)", "promptWord": "ship", "hint": "sh - i - p"},
            {"label": "Word 2 (ai/ee/igh/oa)", "promptWord": "rain", "hint": "r - ai - n"},
            {"label": "Word 3 (oo/ar/or)", "promptWord": "moon", "hint": "m - oo - n"},
            {"label": "Word 4 (ur/ow/oi)", "promptWord": "coin", "hint": "c - oi - n"},
            {"label": "Word 5 (ear/air/ure)", "promptWord": "chair", "hint": "ch - air"},
        ],
        4: [
            {"label": "Word 1 (CVCC)", "promptWord": "tent", "hint": "t - e - n - t"},
            {"label": "Word 2 (CCVC)", "promptWord": "frog", "hint": "f - r - o - g"},
            {"label": "Word 3 (+es)", "promptWord": "boxes", "hint": "box + es"},
            {"label": "Word 4 (+ing/+ed)", "promptWord": "played", "hint": "play + ed"},
            {"label": "Word 5 (compound)", "promptWord": "sunset", "hint": "sun + set"},
        ],
        5: [
            {"label": "Word 1 (soft c/g)", "promptWord": "city", "hint": "c before i says /s/"},
            {"label": "Word 2 (-tch/-dge)", "promptWord": "catch", "hint": "-tch after 1 short vowel"},
            {"label": "Word 3 (long vowel alt)", "promptWord": "cake", "hint": "Magic e makes a say its name"},
            {"label": "Word 4 (r-controlled / diphthong)", "promptWord": "storm", "hint": "s - t - or - m"},
            {"label": "Word 5 (open/schwa)", "promptWord": "about", "hint": "a-bout starts with unstressed schwa"},
        ],
        6: [
            {"label": "Word 1 (doubling/drop e)", "promptWord": "hopping", "hint": "1-1-1 rule: double the p"},
            {"label": "Word 2 (y-to-i / plural)", "promptWord": "happier", "hint": "change y to i + er"},
            {"label": "Word 3 (syllable division)", "promptWord": "candle", "hint": "can-dle (C+le)"},
            {"label": "Word 4 (root/affix)", "promptWord": "telescope", "hint": "tele (far) + scope (see)"},
            {"label": "Word 5 (homophone)", "promptWord": "their", "hint": "Belonging to them: their"},
        ],
    }

    return {
        "stageId": stage_id,
        "title": title,
        "subtitle": subtitle,
        "revisionActivities": rev,
        "wordReadingCheck": part_a,
        "sentenceReadingCheck": part_b,
        "dictationItems": dictation_presets[stage_id],
        "skills": skills,
    }


def build_tricky_words(doc):
    lines = clean_lines(doc[159].get_text("text"))
    out = {}
    cur = None
    for l in lines:
        if l.startswith("STAGE "):
            cur = l.strip()
            out[cur] = []
        elif cur and not l.startswith(("Tricky Words", "These words do not", "them off")):
            out[cur].append(l)
    return out


def build_final_assessment():
    return {
        "title": "Final Phonics Proficiency Assessment",
        "subtitle": "Comprehensive End-of-Curriculum Evaluation (Stages 1–6)",
        "soundSpellingCode": [
            {"grapheme": "ck", "example": "duck", "cue": "k after a short vowel"},
            {"grapheme": "sh", "example": "ship", "cue": "shhh"},
            {"grapheme": "ai", "example": "rain", "cue": "long a in the middle"},
            {"grapheme": "igh", "example": "night", "cue": "long i trigraph"},
            {"grapheme": "oo", "example": "moon", "cue": "long oo"},
            {"grapheme": "ar", "example": "car", "cue": "arr like a pirate"},
            {"grapheme": "ur", "example": "burn", "cue": "err"},
            {"grapheme": "ow", "example": "cow", "cue": "ow!"},
            {"grapheme": "oi", "example": "coin", "cue": "oy in the middle"},
            {"grapheme": "ear", "example": "hear", "cue": "ear"},
            {"grapheme": "a-e", "example": "cake", "cue": "Magic e long a"},
            {"grapheme": "kn", "example": "knee", "cue": "silent k, sounds like n"},
            {"grapheme": "wr", "example": "write", "cue": "silent w, sounds like r"},
            {"grapheme": "ph", "example": "phone", "cue": "sounds like f"},
            {"grapheme": "tch", "example": "catch", "cue": "ch after 1 short vowel"},
            {"grapheme": "dge", "example": "badge", "cue": "j after 1 short vowel"},
            {"grapheme": "au", "example": "sauce", "cue": "aw sound"},
            {"grapheme": "ore", "example": "more", "cue": "r-controlled or"},
            {"grapheme": "ti", "example": "station", "cue": "sh in -tion"},
            {"grapheme": "schwa", "example": "about", "cue": "unstressed soft uh"},
        ],
        "realWords": [
            "cent", "giant", "bridge", "phone", "eight",
            "bread", "storm", "royal", "tiger", "about",
            "hopping", "smiling", "babies", "candle", "telescope",
        ],
        "nonsenseWords": [
            "blimp", "chatch", "spidge", "phote", "knaid",
            "spling", "froud", "turlip", "vamble",
        ],
        "spellingDictation": [
            {"id": "fd-1", "prompt": "Word 1 (-tch after short vowel)", "answer": "catch"},
            {"id": "fd-2", "prompt": "Word 2 (soft g)", "answer": "giant"},
            {"id": "fd-3", "prompt": "Word 3 (1-1-1 doubling rule)", "answer": "hopping"},
            {"id": "fd-4", "prompt": "Word 4 (change y to i)", "answer": "happier"},
            {"id": "fd-5", "prompt": "Word 5 (Greek root + ph)", "answer": "telephone"},
            {"id": "fd-6", "prompt": "Dictation Sentence", "answer": "They're baking eight sweet pies at their house.", "isSentence": True},
        ],
        "fluencyPassage": {
            "title": "The Lantern on Starlight Pier",
            "paragraphs": [
                "On a crisp autumn evening, Clara walked briskly along Starlight Pier with her grandfather. Overhead, golden seagulls wheeled through the purple sky while fishing boats bobbed gently beside the wooden pilings.",
                '"Remember to read the tide sign carefully," Grandfather said, pointing to a freshly painted board near the lighthouse. A thick sea mist was beginning to drift across the harbour.',
                "Clara switched on her brass lantern and held it high. Instantly, its warm beam sliced through the fog, helping two returning crews spot the safe harbour wall and steer gently home.",
            ],
            "questions": [
                {
                    "id": "fp-q1",
                    "type": "mainIdea",
                    "question": "What is the main idea of this passage?",
                    "options": [
                        "Clara uses a lantern to help fishing boats find the harbour safely through sea mist",
                        "Clara and Grandfather go fishing for golden seagulls",
                        "The wooden pier breaks during a summer storm"
                    ],
                    "correctIndex": 0,
                    "hint": "Think about what Clara does in the final paragraph and why it matters."
                },
                {
                    "id": "fp-q2",
                    "type": "inference",
                    "question": "Why was Clara's bright lantern so helpful to the boat crews?",
                    "options": [
                        "Because thick sea mist made it hard for them to see the harbour wall",
                        "Because they forgot their compasses on the pier",
                        "Because the lighthouse was broken permanently"
                    ],
                    "correctIndex": 0,
                    "hint": "Connect the drifting sea mist in paragraph 2 with the beam in paragraph 3."
                },
                {
                    "id": "fp-q3",
                    "type": "summary",
                    "question": "Which 2-sentence summary best retells the passage?",
                    "options": [
                        "Clara and her grandfather walked onto Starlight Pier as thick sea mist rolled in. Clara shone her brass lantern high so returning fishing boats could steer safely home.",
                        "Clara painted a wooden sign near a lighthouse. Then she bought a boat and sailed away at sunrise.",
                        "Seagulls ate fish near a quiet pier all morning. Everyone went home before night fell."
                    ],
                    "correctIndex": 0,
                    "hint": "Choose the summary that covers Somebody, Wanted/Problem, Action and Result."
                }
            ]
        }
    }


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    doc = fitz.open(PDF_PATH)
    answer_key = parse_answer_key()

    stages_units = {s: [] for s in range(1, 7)}
    for ut in UNITS_TOC:
        u_obj = build_unit(doc, ut, answer_key)
        stages_units[ut[1]].append(u_obj)

    for s in range(1, 7):
        stage_payload = {
            "theme": STAGE_THEMES[s],
            "units": stages_units[s],
            "assessment": build_stage_assessment(doc, s),
        }
        out_path = os.path.join(OUT_DIR, f"stage-{s}.json")
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(stage_payload, f, indent=2, ensure_ascii=False)
        print(f"Wrote {out_path} ({len(stages_units[s])} units)")

    tricky_path = os.path.join(OUT_DIR, "tricky-words.json")
    with open(tricky_path, "w", encoding="utf-8") as f:
        json.dump(build_tricky_words(doc), f, indent=2, ensure_ascii=False)
    print(f"Wrote {tricky_path}")

    final_path = os.path.join(OUT_DIR, "final-assessment.json")
    with open(final_path, "w", encoding="utf-8") as f:
        json.dump(build_final_assessment(), f, indent=2, ensure_ascii=False)
    print(f"Wrote {final_path}")


if __name__ == "__main__":
    main()
