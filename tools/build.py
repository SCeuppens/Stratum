#!/usr/bin/env python3
"""Stratum build tool.

Validates every unit listed in content/curriculum.json, writes a review document
per unit to review/, and builds the app to docs/index.html (ready for GitHub Pages).

Usage (from the repository root):  python3 tools/build.py
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
PLACEHOLDER = re.compile(r"\{\{s:([a-z0-9_]+)\}\}")
TIER_NAMES = {1: "Foundations", 2: "Relations", 3: "Topography", 4: "Development", 5: "Pathology", 6: "Surgical"}
LAYER_KEYS = {"apo_externus", "rectus_sheath_anterior", "rectus_sheath_posterior"}  # drawing-only layers, not structures
STRUCT_ATTRS = {"identify", "name_la", "name_en"}


def load_units():
    cur = json.loads((CONTENT / "curriculum.json").read_text(encoding="utf-8"))
    units = []
    for mod in cur["modules"]:
        for u in mod["units"]:
            if u.get("file"):
                data = json.loads((CONTENT / u["file"]).read_text(encoding="utf-8"))
                if data["meta"]["unit_id"] != u["id"]:
                    sys.exit(f"curriculum id {u['id']} does not match unit_id in {u['file']}")
                units.append((u["file"], data))
    return cur, units


def validate(units, assets):
    errors = []
    asset_ids = {a["id"] for a in assets["assets"]}
    for a in assets["assets"]:
        for k in ("id", "kind", "source", "license"):
            if not a.get(k):
                errors.append(f"assets.json: {a.get('id', '?')} is missing '{k}'")
    structures, facts, images, qids, lids = {}, set(), set(), set(), set()
    for f, d in units:
        for s in d["structures"]:
            if s["id"] in structures:
                errors.append(f"{f}: duplicate structure id {s['id']}")
            structures[s["id"]] = s
        facts |= {x["id"] for x in d["facts"]}
        images |= {x["id"] for x in d.get("images", [])}
        for l in d["lessons"]:
            if l["id"] in lids:
                errors.append(f"{f}: duplicate lesson id {l['id']}")
            if l["tier"] not in TIER_NAMES:
                errors.append(f"{f}: lesson {l['id']} has unknown tier {l['tier']}")
            lids.add(l["id"])

    def text(t, where):
        for sid in PLACEHOLDER.findall(t):
            if sid not in structures:
                errors.append(f"{where}: unknown structure '{sid}'")

    for f, d in units:
        own_lessons = {l["id"] for l in d["lessons"]}
        for s in d["structures"]:
            for r in s.get("refs", []):
                if r not in structures:
                    errors.append(f"{f}: {s['id']} refers to unknown '{r}'")
        for q in d["questions"]:
            qid, t = q["id"], q["type"]
            if qid in qids:
                errors.append(f"duplicate question id {qid}")
            qids.add(qid)
            if q["lesson"] not in own_lessons:
                errors.append(f"{qid}: lesson not in this unit")
            if "image" in q and q["image"] not in images:
                errors.append(f"{qid}: image '{q['image']}' not listed in any unit's images")
            if "image" in q and q["image"] not in asset_ids:
                errors.append(f"{qid}: image '{q['image']}' has no licence entry in content/assets.json")
            for k in ("prompt", "explanation", "context"):
                if k in q:
                    text(q[k], f"{qid}.{k}")
            for o in q.get("options", []):
                text(o, f"{qid}.option")
            for k in ("target", "answer_structure"):
                if k in q and q[k] not in structures:
                    errors.append(f"{qid}: unknown {k} '{q[k]}'")
            if t == "mcq" and not 0 <= q["correct"] < len(q["options"]):
                errors.append(f"{qid}: correct index out of range")
            if t == "order":
                for it in q["items"]:
                    text(it, f"{qid}.item")
                if "layers" in q:
                    if len(q["layers"]) != len(q["items"]):
                        errors.append(f"{qid}: layers and items differ in length")
                    for ly in q["layers"]:
                        if ly not in structures and ly not in LAYER_KEYS:
                            errors.append(f"{qid}: unknown layer '{ly}'")
            if t == "match":
                for a, b in q["pairs"]:
                    text(a, f"{qid}.pair"); text(b, f"{qid}.pair")
            if t == "sort":
                cats = {c["id"] for c in q["categories"]}
                for it in q["items"]:
                    text(it["text"], f"{qid}.item")
                    if it["cat"] not in cats:
                        errors.append(f"{qid}: item category '{it['cat']}' not defined")
            if t == "explore":
                if not q.get("stages"):
                    errors.append(f"{qid}: explore needs stages")
                for st in q.get("stages", []):
                    text(st["text"], f"{qid}.stage")
                    for h in st.get("highlight", []):
                        if h not in structures:
                            errors.append(f"{qid}: unknown highlight '{h}'")
            for ts in q["tests"]:
                if ts.startswith("f_"):
                    if ts not in facts:
                        errors.append(f"{qid}: unknown fact '{ts}'")
                else:
                    sid, _, attr = ts.partition(".")
                    if sid not in structures:
                        errors.append(f"{qid}: test refers to unknown structure '{sid}'")
                    elif attr not in STRUCT_ATTRS and attr not in structures[sid] and attr not in structures[sid].get("embryology", {}):
                        errors.append(f"{qid}: '{sid}' has no attribute '{attr}'")
            if t != "explore" and not q["tests"]:
                errors.append(f"{qid}: graded question without tests")
    return errors, structures


def review_doc(d, structures):
    def name(sid):
        s = structures[sid]
        return s["name_la"] if s["name_la"] == s["name_en"] else f"{s['name_la']} ({s['name_en']})"

    fill = lambda t: PLACEHOLDER.sub(lambda m: name(m.group(1)), t)
    m = d["meta"]
    out = [f"# Review document: {m['title_en']} ({m['title_la']})", "",
           f"Version {m['version']}. Status: {m['status']}. Generated by tools/build.py; do not edit by hand.", "",
           "Mark each question as approved or note the change needed. Items marked **Review note** "
           "contain a known uncertainty or disagreement between sources.", "",
           "Suggested references: " + "; ".join(r.rstrip(".") for r in m.get("suggested_references", [])), "",
           "## Open decisions", ""]
    for coll in (d["structures"], d["facts"], d["questions"]):
        for x in coll:
            for n in x.get("review_notes", []):
                out.append(f"- **{x['id']}**: {n}")
    out += ["", "## Structures", "", "| Latin | English | Synonyms | Type | Germ layer |", "|---|---|---|---|---|"]
    for s in d["structures"]:
        out.append(f"| {s['name_la']} | {s['name_en']} | {', '.join(s['synonyms'])} | {s['type'].replace('_', ' ')} | {s.get('embryology', {}).get('germ_layer', '')} |")
    out.append("")
    detail = [s for s in d["structures"] if s["type"] == "muscle" or "embryology" in s]
    if detail:
        out += ["## Structure details", ""]
        for s in detail:
            out.append(f"### {name(s['id'])}")
            for k in ("origin", "insertion", "innervation", "blood_supply", "action", "fibre_direction"):
                if k in s:
                    out.append(f"- **{k.replace('_', ' ').capitalize()}:** {s[k]}")
            for k, v in s.get("embryology", {}).items():
                out.append(f"- **Embryology, {k.replace('_', ' ')}:** {v}")
            out.append("")
    out += ["## Core facts", ""] + [f"- **{f['id']}**: {f['text']}" for f in d["facts"]] + [""]
    for l in d["lessons"]:
        out += [f"## Lesson: {l['title']} (tier {l['tier']}, {TIER_NAMES[l['tier']]})", "", f"*Goal: {l['goal']}*", ""]
        for q in [q for q in d["questions"] if q["lesson"] == l["id"]]:
            out.append(f"### {q['id']} · {q['type']}")
            if "context" in q:
                out.append(f"*Scenario: {fill(q['context'])}*  ")
            if "image" in q:
                out.append(f"*Image: {q['image']}{' stage ' + str(q['image_stage']) if q.get('image_stage') else ''}*  ")
            out += [f"**{fill(q['prompt'])}**", ""]
            t = q["type"]
            if t == "mcq":
                out += [f"{'✅' if i == q['correct'] else '▫️'} {fill(o)}  " for i, o in enumerate(q["options"])]
            elif t == "order":
                out += [f"{i}. {fill(x)}" for i, x in enumerate(q["items"], 1)]
            elif t == "match":
                out += [f"- {fill(a)} → {fill(b)}" for a, b in q["pairs"]]
            elif t == "sort":
                cats = {c["id"]: c["label"] for c in q["categories"]}
                out += [f"- {fill(it['text'])} → {cats[it['cat']]}" for it in q["items"]]
            elif t == "identify_image":
                out.append(f"Correct target: {name(q['target'])}")
            elif t == "typed":
                s = structures[q["answer_structure"]]
                acc = [s["name_la"]] if q.get("answer_language") == "la" else [s["name_la"], s["name_en"], *s["synonyms"]]
                out.append("Accepted answers: " + "; ".join(acc))
            elif t == "explore":
                for i, st in enumerate(q["stages"], 1):
                    out.append(f"{i}. **{st['title']}**: {fill(st['text'])}")
            if q.get("explanation"):
                out += ["", f"*Explanation:* {fill(q['explanation'])}  "]
            if q["tests"]:
                out.append(f"*Tests:* {', '.join(q['tests'])}")
            for n in q.get("review_notes", []):
                out.append(f"  \n**Review note:** {n}")
            out += ["", "☐ Approved  ☐ Change needed: ____________________", ""]
    if d.get("images"):
        out += ["## Images", ""] + [f"- **{i['id']}** ({i.get('status', 'needed')}): {i['description']} *Source:* {i['candidate_sources']}" for i in d["images"]]
    return "\n".join(out) + "\n"


def main():
    cur, units = load_units()
    assets = json.loads((CONTENT / "assets.json").read_text(encoding="utf-8"))
    errors, structures = validate(units, assets)
    if errors:
        print("Validation failed:")
        for e in errors:
            print(" -", e)
        sys.exit(1)
    (ROOT / "review").mkdir(exist_ok=True)
    for f, d in units:
        (ROOT / "review" / (Path(f).stem + "_review.md")).write_text(review_doc(d, structures), encoding="utf-8")
    blob = json.dumps({"curriculum": cur, "assets": assets["assets"], "units": [d for _, d in units]}, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    html = (ROOT / "app" / "template.html").read_text(encoding="utf-8").replace("__DATA__", blob, 1)
    (ROOT / "docs").mkdir(exist_ok=True)
    (ROOT / "docs" / "index.html").write_text(html, encoding="utf-8")
    nq = sum(len(d["questions"]) for _, d in units)
    print(f"OK: {len(units)} units, {len(structures)} structures, {nq} questions -> docs/index.html, review/")


if __name__ == "__main__":
    main()
