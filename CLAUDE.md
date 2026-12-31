# Instructions for Claude working in this repository

Stratum is a free, Duolingo-style anatomy app for surgical residents: Latin and English, spaced repetition, schematic figures, embryology and pathology, ending in surgical questions. The project owner is a doctor, not a developer. **Do the work yourself; do not hand manual steps to the owner that a script or you can do.** Clinical reviewers check content afterwards through the files in `review/`.

## Commands

- `python3 tools/build.py`: validate all content, write `review/*.md`, build `docs/index.html`. Run after every change; fix every error it reports.
- `python3 tools/fetch_images.py`: download images listed in `content/assets.json` and record their licences from the Wikimedia Commons API.
- `python3 tools/fetch_images.py --suggest "search terms"`: find candidate images on Commons.
- `python3 tools/fetch_images.py --add <id> "File:Name.png" <unit_folder> "Caption"`: register and download a new image.

The GitHub Action in `.github/workflows/build.yml` runs the fetch and the build on every push and commits the result, so the published app on GitHub Pages stays current.

## Working in parallel chats

The owner may run many chats at the same time, each building different units from the same zip. Each chat then must **only add new files** and never edit shared ones, or uploads would overwrite each other:

- Build only the unit(s) named in the message.
- Create `content/units/<unit_id>.json` (the build finds it by `meta.unit_id`; do not edit `content/curriculum.json`).
- Put the unit's drawings in `app/figures/<unit_id>.js` (see `app/figures/README.md`); do not edit `app/template.html`. List each drawing in the unit's `images` with `"kind": "schematic_svg"`; no entry in `content/assets.json` is needed for own drawings.
- Put 3 or 4 search terms for Gray's plates in `meta.atlas_queries`; the build fetches them for the atlas. Do not edit `content/assets.json`.
- Prefix every id with the unit id: lessons `<unit_id>_l1`, questions `<unit_id>_q01`, facts `f_<unit_id>_...`. Reuse existing structure ids where they exist; other chats may define the same new structure, which is fine (the first definition is used).
- Run `python3 tools/build.py` until it reports OK without skipping your unit (a skipped unit gets a `review/<file>_PROBLEMS.md`).
- Return a zip containing only the new files, in their folders (`content/units/...` and `app/figures/...`), and a few sentences on what reviewers should check.

## Working in a chat instead of Claude Code

The owner may work in a normal Claude chat, uploading a zip of the repository (GitHub: Code → Download ZIP). Then: unzip it, read this file, build as many units as the session allows (one complete unit is better than two half ones), run `python3 tools/build.py` until it passes, and return **one zip of the whole repository** (without `.git` and `.github`). The owner uploads its contents to GitHub the usual way, which replaces the changed files; the GitHub Action does the rest. Tell the owner plainly which units were added and what still needs review.

## Git workflow

- Always start by running `git pull` (the GitHub Action commits built files and downloaded images back to `main`).
- After finishing a unit and a passing build, commit and push without being asked. In a cloud session (claude.ai/code), push the branch and open a pull request titled with the unit name, with a short summary of the lessons and any `review_notes` the reviewers should look at.
- Never ask the owner to copy, upload or download files by hand.

## Default task: build the next unit

When asked to continue, or to build the next unit:

1. Take the first unit in `content/curriculum.json` with `"status": "planned"`, in order (embryology units may be interleaved with the region they support).
2. Read `handbook/content-model.md` and one finished unit (`content/units/inguinal_region.json` is the best model) before writing.
3. Write `content/units/<name>.json`, set the unit's `status` to `draft` and its `file` in the curriculum.
4. Draw the unit's schematic figures in `app/template.html` (see Figures below) and register them in `content/assets.json`.
5. Find two to five public-domain or CC BY / CC BY-SA plates with `--suggest`, add them with `--add`, and use them in questions where the plate itself is the point. In a cloud session, commons.wikimedia.org may be blocked; then find the file names with web search and add the entries to `content/assets.json` by hand (with `commons`, `file`, `caption`, `"status": "pending download"`). The GitHub Action downloads them after the merge.
6. Run the build until it passes. If Playwright is available, play through every new lesson to check that every question can be answered.
7. Commit with a message naming the unit.

## Content standards

- **Size of a region unit:** 9 to 11 lessons across the six tiers (Foundations, Relations, Topography, Development, Pathology, Surgical), 8 to 12 steps per lesson, about 80 to 110 steps in total. An embryology unit: 1 to 3 lessons of 10 to 15 steps.
- **Mix of types:** in every lesson at least three types. Every unit needs tap-the-figure questions, at least one `explore` walkthrough, `order` questions for surgical approaches (with `layers` where a section can be drawn), `match` and `sort` for relations and development, and clinical scenarios (`context`) in the Pathology and Surgical tiers.
- **Accuracy:** write from standard references (Moore, Gray's Anatomy, Sadler, Netter for checking; HerniaSurge and other society guidelines for surgical practice). When sources disagree, or you are not certain, say so in `review_notes` rather than choosing silently. Never invent numbers; timings and percentages should be the textbook consensus.
- **Terminology:** Latin per Terminologia Anatomica 2 (embryology: Terminologia Embryologica). Flag any Latin term you are not sure of with a `review_note`.
- **Wording:** your own words; never copy sentences from textbooks or websites. Short prompts, one idea per question, explanations that teach the why in one or two sentences. Distractors must be plausible and drawn from the same category.
- **Structure ids** are global and reused across units (e.g. `ligamentum_inguinale` from the abdominal wall is used in the inguinal unit). Search existing units before creating a structure.
- Every graded question lists the facts it tests in `tests`. These keys drive the daily review: each fact is scheduled separately, so give every important fact at least two different questions that test it, and let surgical questions also test the anatomical facts they depend on.

## Figures

- Schematic SVGs live in `app/template.html` as functions registered in `FIGS`. Follow the existing ones: figure on the left (width about 300–320 of a 500–520 viewBox), labels on the right via `lbl()`, hotspots as transparent `.hs` shapes (`.hs.line` for thin structures) with `data-target` set to a structure id. Draw large hotspots first and small ones last.
- Colour conventions: external oblique `#E07B62`, internal oblique `#EBA352`, transversus `#9A7CC4`, rectus `#C4554D`, transversalis fascia `#4F8FC0`, peritoneum `#2A9D8F`, fat pattern `url(#pFat)`, bone `#EFE6D3`, arteries `#C2433A`/`#D24B42`, veins `#4A6FC4`, nerves `#E2B82C`/`#F2CF3A`; germ layers ectoderm `#6FA8DC`, mesoderm `#E06666`, endoderm `#F6C26B`, neural crest `#5BB36A`.
- Schematic, not to scale; label it as such in the caption.

## Images and licences

- **Labelled plates (Gray's and similar) are for learning, not for testing.** Their printed labels give the answer away. Use them in `explore` steps and in the atlas, never as the image of a question whose answer is written on the plate. Quiz on the unlabelled schematics instead.
- The atlas fills itself: `atlas_searches` in `content/assets.json` lists search terms per unit, and `tools/fetch_images.py` adds matching public-domain Gray's plates, with captions taken from Wikimedia. Add search terms for every new unit.

- Allowed without asking: public domain, CC0, CC BY, CC BY-SA. Every asset needs an entry in `content/assets.json`; the build fails otherwise.
- Never use NC or ND material (Radiopaedia, the Amsterdam 3D embryo atlas, PEIR) unless written permission is recorded in the asset entry.
- Never use patient photographs without documented consent.
- 3D models: Open 3D Anatomical Model (anatomytool.org) and Z-Anatomy, both CC BY-SA, exported to glTF and shown with three.js. The first 3D and simulation unit is the hand (tendon and nerve injuries producing mallet, boutonnière, swan-neck and claw deformities).

## Owner preferences

- Content language English, structure names Latin + English.
- Pathology and embryology matter to the owner; give them real depth.
- Keep the visual style: cool clinical palette, serif italic for Latin, suture-line lesson path, layer banner that is "incised" as lessons are completed.
