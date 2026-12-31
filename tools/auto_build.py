#!/usr/bin/env python3
"""Build the next planned Stratum units automatically through the Claude API.

Runs in the GitHub Action "Build units automatically". For each unit it:
  1. asks Claude for a plan (structures, facts, lessons, atlas search terms),
  2. asks Claude for the questions of each lesson,
  3. validates everything with tools/build.py, sends errors back for repair,
     and drops any question that still fails, so the build always passes.

Needs the secret ANTHROPIC_API_KEY. Usage: python3 tools/auto_build.py --units 1
Units built this way have no custom drawings yet; their figures can be added later.
"""
import json, os, re, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import build  # noqa: E402  (validator and loader)

API = "https://api.anthropic.com/v1/messages"
MODEL = os.environ.get("STRATUM_MODEL", "claude-sonnet-5-6")
KEY = os.environ.get("ANTHROPIC_API_KEY", "")
CONTENT = ROOT / "content"

SYSTEM = """You write content for Stratum, a free Duolingo-style anatomy app for surgical residents.
Follow the content standards in CLAUDE.md exactly: accurate, textbook-consensus anatomy (Moore, Gray's, Sadler,
society guidelines for surgery); Latin per Terminologia Anatomica 2; your own words; one idea per question;
plausible distractors from the same category; short explanations that teach the why. When unsure, add a
review_notes entry instead of guessing. Never invent numbers. Reply with JSON only: no prose, no markdown fences."""


def call(prompt, max_tokens=16000):
    """Call the Claude API with streaming (long answers) and retries; returns the text."""
    body = json.dumps({"model": MODEL, "max_tokens": max_tokens, "stream": True, "system": SYSTEM,
                       "messages": [{"role": "user", "content": prompt}]}).encode()
    for attempt in range(4):
        try:
            req = urllib.request.Request(API, data=body, headers={
                "x-api-key": KEY, "anthropic-version": "2023-06-01", "content-type": "application/json"})
            out = []
            with urllib.request.urlopen(req, timeout=900) as r:
                for raw in r:
                    line = raw.decode("utf-8").strip()
                    if not line.startswith("data:"):
                        continue
                    ev = json.loads(line[5:])
                    if ev.get("type") == "content_block_delta" and ev["delta"].get("type") == "text_delta":
                        out.append(ev["delta"]["text"])
                    elif ev.get("type") == "error":
                        raise RuntimeError(ev.get("error"))
            return "".join(out)
        except Exception as e:
            if attempt == 3:
                raise
            print(f"  API error ({e}); retrying")
            time.sleep(20 * (attempt + 1))


def parse(text):
    text = re.sub(r"^```(?:json)?|```$", "", text.strip(), flags=re.M).strip()
    start = min([i for i in (text.find("{"), text.find("[")) if i >= 0])
    return json.loads(text[start:])


def ask_json(prompt, max_tokens=16000):
    for attempt in range(3):
        try:
            return parse(call(prompt, max_tokens))
        except (ValueError, json.JSONDecodeError) as e:
            print(f"  could not read the reply as JSON ({e}); asking again")
            prompt += "\n\nYour previous reply was not valid JSON. Reply with valid JSON only."
    raise RuntimeError("no valid JSON after 3 attempts")


def context():
    cur = json.loads((CONTENT / "curriculum.json").read_text(encoding="utf-8"))
    _, units = build.load_units()
    structures = {s["id"]: s for _, d in units for s in d["structures"]}
    example = json.loads((CONTENT / "units" / "inguinal_region.json").read_text(encoding="utf-8"))
    picks = [q for q in example["questions"] if q["type"] in ("mcq", "match", "sort", "order", "typed")]
    sample = [next(q for q in picks if q["type"] == t) for t in ("mcq", "match", "sort", "order", "typed")]
    sample.append(next(q for q in picks if q["type"] == "mcq" and "context" in q))
    return cur, structures, sample


def next_planned(cur):
    for mod in cur["modules"]:
        for u in mod["units"]:
            if u["status"] == "planned":
                return mod, u
    return None, None


def plan_unit(mod, u, structures):
    names = "\n".join(f"{i}: {s['name_la']} / {s['name_en']}" for i, s in structures.items())
    guide = (ROOT / "CLAUDE.md").read_text(encoding="utf-8")
    prompt = f"""{guide}

Plan the unit "{u['title_en']}" (Latin title: {u['title_la']}), id "{u['id']}", in the module "{mod['title_en']}".

Existing structures you may reuse by id (do not redefine them):
{names}

Return one JSON object:
{{"meta": {{"unit_id": "{u['id']}", "title_la": "...", "title_en": "...", "module": "{mod['id']}", "version": "0.1.0-draft",
  "status": "draft - generated automatically, not yet clinically reviewed, no custom figures yet",
  "banner_colors": [6 hex colours suited to the region], "suggested_references": ["..."]}},
 "structures": [new structures only: {{"id", "type", "name_la", "name_en", "synonyms", "definition", ...muscle/nerve/vessel fields where relevant, optional "embryology": {{"germ_layer","origin","becomes","anomalies"}}, optional "review_notes"}}],
 "facts": [{{"id": "f_{u['id']}_...", "text": "one testable statement"}}  about 25 to 40 facts],
 "lessons": [8 to 10 lessons {{"id": "{u['id']}_l1", "tier": 1..6, "title", "goal"}} covering all six tiers in order: 1 Foundations, 2 Relations, 3 Topography, 4 Development, 5 Pathology, 6 Surgical; for an embryology unit use 1 to 3 lessons of tier 4],
 "atlas_queries": [3 or 4 short search terms for Gray's Anatomy plates of this region]}}
Structure ids: lowercase Latin-based with underscores, unique, not already in the list above."""
    return ask_json(prompt, 24000)


def lesson_questions(plan, lesson, structures, sample, errors=None):
    own = {s["id"]: s for s in plan["structures"]}
    known = {**structures, **own}
    names = "\n".join(f"{i}: {s['name_la']} / {s['name_en']}" for i, s in known.items())
    facts = "\n".join(f"{f['id']}: {f['text']}" for f in plan["facts"])
    attrs = "\n".join(f"{s['id']}: " + ", ".join(k for k in s if k not in ("id", "type", "name_la", "name_en", "synonyms", "review_notes")) for s in plan["structures"])
    n = int(lesson["id"].split("_l")[-1]) if "_l" in lesson["id"] else 0
    fix = f"\nA previous version had these errors; avoid them:\n" + "\n".join(errors) if errors else ""
    prompt = f"""Write the questions for one lesson of the Stratum unit "{plan['meta']['title_en']}".

Lesson: {json.dumps(lesson)}

Structures you may name with {{{{s:id}}}} (use only these ids):
{names}

Facts of this unit (every question lists the facts it tests in "tests"):
{facts}

Structure attributes you may also put in "tests" as "structure_id.attribute":
{attrs}

Examples of the exact JSON formats (from another unit):
{json.dumps(sample, ensure_ascii=False, indent=1)}

Rules: 8 to 11 questions; at least three different types; allowed types: mcq, match, sort, order, typed (no figures).
mcq: 4 options, the correct one FIRST ("correct": 0; the app shuffles). match: 3 or 4 pairs. sort: 2 to 4 categories,
5 to 8 items. order: 4 to 8 items in the correct order. typed: "answer_structure" must be an id from the list;
add "answer_language": "la" when only Latin is accepted. Use "context" for clinical scenarios in Pathology and
Surgical lessons. Every question: "id" = "{plan['meta']['unit_id']}_q{n:02d}_<number>", "lesson" = "{lesson['id']}",
"prompt", "explanation", "tests" (at least one fact id or structure.attribute from the lists).{fix}

Return a JSON array of question objects."""
    return ask_json(prompt, 16000)


def write_unit(mod, u, plan, questions, cur):
    unit = {"meta": plan["meta"], "structures": plan["structures"], "facts": plan["facts"], "images": [],
            "lessons": plan["lessons"], "questions": questions}
    path = CONTENT / "units" / f"{u['id']}.json"
    path.write_text(json.dumps(unit, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    u.update(status="draft", file=f"units/{u['id']}.json")
    (CONTENT / "curriculum.json").write_text(json.dumps(cur, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return path


def errors_for(unit_id):
    cur, units = build.load_units()
    assets = json.loads((CONTENT / "assets.json").read_text(encoding="utf-8"))
    errs, _ = build.validate(units, assets)
    return errs


def build_one():
    cur, structures, sample = context()
    mod, u = next_planned(cur)
    if not u:
        print("All units in the curriculum are built.")
        return False
    print(f"Building {u['id']}: {u['title_en']}")
    plan = plan_unit(mod, u, structures)
    plan["meta"]["unit_id"] = u["id"]
    clash = [s["id"] for s in plan["structures"] if s["id"] in structures]
    plan["structures"] = [s for s in plan["structures"] if s["id"] not in structures]
    if clash:
        print(f"  reused existing structures instead of redefining: {clash}")
    questions = []
    for lesson in plan["lessons"]:
        qs = lesson_questions(plan, lesson, structures, sample)
        for q in qs:
            q["lesson"] = lesson["id"]
        questions += qs
        print(f"  {lesson['id']}: {len(qs)} questions")
    path = write_unit(mod, u, plan, questions, cur)

    # repair loop: send errors back per lesson, then drop what still fails
    for round_ in range(2):
        errs = errors_for(u["id"])
        if not errs:
            break
        print(f"  {len(errs)} validation errors; repairing (round {round_ + 1})")
        bad_lessons = {l["id"] for l in plan["lessons"] if any(e.startswith(f"{u['id']}_q") and q_lesson(e, questions) == l["id"] for e in errs)}
        for lesson in plan["lessons"]:
            if lesson["id"] not in bad_lessons:
                continue
            le = [e for e in errs if q_lesson(e, questions) == lesson["id"]]
            qs = lesson_questions(plan, lesson, structures, sample, le)
            for q in qs:
                q["lesson"] = lesson["id"]
            questions = [q for q in questions if q["lesson"] != lesson["id"]] + qs
        questions.sort(key=lambda q: [l["id"] for l in plan["lessons"]].index(q["lesson"]))
        path = write_unit(mod, u, plan, questions, cur)
    errs = errors_for(u["id"])
    if errs:
        bad = {e.split(":")[0].split(".")[0] for e in errs}
        questions = [q for q in questions if q["id"] not in bad]
        print(f"  dropped {len(bad)} questions that still failed")
        path = write_unit(mod, u, plan, questions, cur)
    errs = errors_for(u["id"])
    if errs:
        print("  unit could not be made valid; removing it")
        path.unlink()
        u.update(status="planned"); u.pop("file", None)
        (CONTENT / "curriculum.json").write_text(json.dumps(cur, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        for e in errs[:20]:
            print("   -", e)
        return False

    # atlas plates for the new unit
    assets = json.loads((CONTENT / "assets.json").read_text(encoding="utf-8"))
    assets.setdefault("atlas_searches", []).append({"unit": u["id"], "folder": u["id"], "queries": plan.get("atlas_queries", [])[:4], "max": 5})
    (CONTENT / "assets.json").write_text(json.dumps(assets, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"  done: {len(plan['lessons'])} lessons, {len(questions)} questions")
    return True


def q_lesson(err, questions):
    qid = err.split(":")[0].split(".")[0]
    return next((q["lesson"] for q in questions if q["id"] == qid), None)


if __name__ == "__main__":
    if not KEY:
        sys.exit("ANTHROPIC_API_KEY is not set (add it as a repository secret).")
    n = int(sys.argv[sys.argv.index("--units") + 1]) if "--units" in sys.argv else 1
    for i in range(n):
        try:
            if not build_one():
                break
        except Exception as e:
            print(f"Stopped: {e}")
            break
