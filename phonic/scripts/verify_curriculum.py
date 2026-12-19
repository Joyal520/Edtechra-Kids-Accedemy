import json
import os

def verify():
    all_units = []
    for s in range(1, 7):
        path = os.path.join("src", "curriculum", f"stage-{s}.json")
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
        units = data["units"]
        ass = data["assessment"]
        assert len(units) > 0, f"Stage {s} has no units"
        assert len(ass["wordReadingCheck"]) >= 5, f"Stage {s} assessment wordReadingCheck too short: {ass['wordReadingCheck']}"
        assert len(ass["sentenceReadingCheck"]) >= 3, f"Stage {s} assessment sentenceReadingCheck too short"
        assert len(ass["skills"]) >= 3, f"Stage {s} assessment skills missing: {ass['skills']}"
        for u in units:
            all_units.append(u)
            un = u["unitNumber"]
            issues = []
            if not u["title"]:
                issues.append("missing title")
            if not u["meetCards"]:
                issues.append("no meetCards")
            if not u["blendWords"]:
                issues.append("no blendWords")
            if not u["sentences"]:
                issues.append("no sentences")
            if not u["story"] or not u["story"].get("paragraphs"):
                issues.append("no story")
            if not u["dictationWords"]:
                issues.append("no dictationWords")
            if not u["iCanStatements"]:
                issues.append("no iCanStatements")
            if u["mode"] == "phonics-meet":
                for mc in u["meetCards"]:
                    if not mc.get("action") or not mc.get("chant"):
                        issues.append(f"meetCard {mc['grapheme']} incomplete")
            if issues:
                print(f"WARN Unit {un:02d} ({u['title']}): {', '.join(issues)}")
            else:
                print(f"OK   Unit {un:02d} | {u['title']:<45} | meet={len(u['meetCards'])} pat={len(u['wordPatterns'])} blend={len(u['blendWords'])} sent={len(u['sentences'])} tricky={len(u['trickyWords'])}")

    nums = [u["unitNumber"] for u in all_units]
    assert nums == list(range(1, 42)), f"Unit numbers mismatch: {nums}"

    with open(os.path.join("src", "curriculum", "tricky-words.json"), encoding="utf-8") as f:
        tw = json.load(f)
    assert len(tw) == 5, f"Expected 5 tricky word stages (2-6), got {list(tw.keys())}"

    with open(os.path.join("src", "curriculum", "final-assessment.json"), encoding="utf-8") as f:
        fa = json.load(f)
    assert len(fa["soundSpellingCode"]) == 20
    assert len(fa["realWords"]) == 15
    assert len(fa["nonsenseWords"]) == 9
    assert len(fa["spellingDictation"]) == 6
    print("\nALL CHECKS PASSED: 6 stages, 41 units (1..41), tricky words, 6 stage assessments, final assessment.")

if __name__ == "__main__":
    verify()
