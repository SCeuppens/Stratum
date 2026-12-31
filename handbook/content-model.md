# Content model

All content lives in JSON files under `content/`. The app and the review documents are generated from them by `tools/build.py`, so a fact is written once and used everywhere.

## Files

- `content/curriculum.json`: modules and units in order. A unit with a `file` is built; the rest are planned and appear greyed out on the home screen.
- `content/units/*.json`: one file per unit.
- `content/assets.json`: the licence record for every image and model.

## A unit file

- `meta`: id, Latin and English title, version, status, references. `banner` (layer ids) or `banner_colors` define the strip on the home screen.
- `structures`: every anatomical or embryonic structure. Required: `id`, `type`, `name_la`, `name_en`, `synonyms`. Optional: `short_la` and `short_en` (for labels), `definition`, muscle fields (`origin`, `insertion`, `innervation`, `action`, `fibre_direction`, `blood_supply`), nerve fields (`roots`, `course`, `territory`), vessel fields (`from`, `course`), `contents`, and an `embryology` object (`germ_layer`, `origin`, `becomes`, `anomalies`). Structure ids are global: a question in any unit can refer to a structure from another unit.
- `facts`: single statements that spaced repetition schedules. Questions list the facts they test in `tests`, either a fact id (`f_...`) or a structure attribute (`m_rectus_abdominis.insertion`).
- `images`: the figures the unit uses, with a description and status.
- `lessons`: id, tier (1 to 6), title and goal. Lessons unlock in the order listed.
- `questions`: see below.
- `review_notes` can be added to any structure, fact or question to flag an open decision for the reviewer.

## Question types

In all text, `{{s:structure_id}}` is replaced by the structure's name in the user's chosen language.

| Type | What the learner does | Key fields |
|---|---|---|
| `mcq` | Picks one option | `options`, `correct` (index) |
| `identify_image` | Taps a structure on a figure | `image`, `image_stage` (optional), `target` |
| `typed` | Types a name; spelling slips are tolerated | `answer_structure`, `answer_language` (`la` for Latin only) |
| `order` | Puts items in sequence; with `layers`, a section builds as they go | `items` (correct order), `layers` (optional) |
| `match` | Pairs items from two columns | `pairs` |
| `sort` | Sorts items into groups, such as germ layers | `categories`, `items` with `cat` |
| `explore` | Steps through an explanation with highlighted figures; not graded | `image`, `stages` with `stage`, `highlight`, `title`, `text` |

All types accept `context` (a clinical scenario shown above the question) and `explanation` (shown after answering).

## Adding a unit

1. Create `content/units/<name>.json` following an existing unit.
2. Add the unit with its `file` to `content/curriculum.json`.
3. Add any new figures to `content/assets.json`, and draw them in `app/template.html`.
4. Run `python3 tools/build.py`. It reports every broken reference before anything is built.

## Daily review (spaced repetition)

Every graded question lists the facts it tests in `tests`, and the app schedules each fact separately, Leitner-style. A fact enters the review the first time it is answered in a lesson. A correct first answer moves it up a box; the next review is then 1, 3, 7, 16, 35, 80 or 180 days later. A wrong answer sends it back to box 1, due the next day.

The daily review on the home screen collects the facts due today and picks questions that cover them, preferring a different question from the last time a fact was tested, so the same fact is seen from different angles. A surgical question that tests both a surgical fact and the anatomy beneath it reviews both at once. Progress is stored on the device.
