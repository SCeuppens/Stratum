# Images: what Stratum needs and where to get it

Stratum uses five kinds of visual material. Some I can draw; some must be found, licensed or photographed by you and your colleagues. This guide says which is which, where to look, and what the licence allows.

Every asset needs an entry in `content/assets.json` before it can be used. The build refuses to run if a question uses an image without one. That keeps the licensing traceable as the project grows.

## The target look

The reference is Cecil Qiu's interactive index finger (cecilqiu.com/work/finger/): a real 3D model where you fire muscles, cut or tighten structures and watch the deformity appear. That combines three things Stratum should have: realistic 3D anatomy, mechanics, and pathology that follows from the anatomy.

That standard is realistic for selected units, not for every screen. The plan is:

- **Schematic diagrams** for anything that is easier to understand flat: layers, cross-sections, embryology stages, pathways. These stay.
- **3D models** for regions where spatial relations matter most: the hand, shoulder, knee, pelvis, skull base, inguinal canal.
- **Simulations** like Cecil Qiu's for units where mechanics explain the pathology. The hand comes first: mallet finger, boutonnière and swan-neck deformities, and the claw hand of ulnar nerve palsy all follow directly from cutting or weakening one structure.

## 1. Schematic diagrams

What they are: the cross-sections, layer stacks, laparoscopic views and neurulation stages already in the prototype.

Where they come from: I draw them as SVG directly in the app. No sourcing or licence needed beyond the project's own.

What I need from you: corrections. If a proportion, relation or colour convention is wrong, note it in the review document.

## 2. Anatomical illustrations

What they are: atlas-style views of a region, such as an anterior dissection of the abdominal wall or a lateral view of the neck.

Where to get them:

| Source | Licence | Notes |
|---|---|---|
| Gray's Anatomy, 1918 edition, on Wikimedia Commons | Public domain | Excellent classic dissections, black and white or two-tone. Free to modify and recolour. Terminology is dated; we relabel with our own hotspots. |
| OpenStax *Anatomy and Physiology 2e* (openstax.org) | CC BY 4.0 | Clean modern colour figures, but aimed at undergraduates; less surgical detail. |
| Blausen Medical gallery (on Wikimedia Commons) | CC BY | Attractive colour illustrations, mostly overview level. |
| Servier Medical Art (smart.servier.com) | CC BY (check the version on the site) | Building blocks: organs, cells, instruments. Good for composing clinical diagrams. |
| anatomytool.org (Leiden University Medical Center) | Varies per item, clearly labelled | A searchable repository of open anatomy images and models. Filter for CC BY or CC BY-SA. |

How they become interactive: I'll build a small tool where you open an image, draw the outline of each structure and pick its id. The tool saves the outlines as hotspots, so the illustration works like the schematics: tap to answer, labels appear afterwards.

## 3. 3D models

What they are: the Cecil Qiu style. Rotatable models where structures can be selected, hidden, highlighted or animated.

Where to get them:

| Source | Licence | Notes |
|---|---|---|
| Open 3D Anatomical Model for Education (anatomytool.org), by the Dutch Anatomical Society (NAV) | CC BY-SA | Builds on Z-Anatomy, with tendons, aponeuroses and fasciae added or corrected. The best starting point. |
| Z-Anatomy (github.com/Z-Anatomy) | CC BY-SA 4.0 | Thousands of structures, labelled with Terminologia Anatomica names, as a Blender file. |
| BodyParts3D / Anatomography (Database Center for Life Science, Japan) | CC BY-SA | The original dataset behind the two above. |

The share-alike condition matters: anything we build from these models must be shared under the same licence. That suits a free, open project, and it is one reason I suggest licensing Stratum's content as CC BY-SA 4.0 (see below).

How it works technically: a model is exported from Blender as glTF, a compact web format, and shown with three.js in the browser. Each mesh already has a Latin name, which we map to Stratum's structure ids. Simulations need extra work: a rig of bones and joints, and rules for what each muscle or tendon does. That is why I'd do one simulation unit well (the hand) before adding more.

What I need from you: ideally, one person who is comfortable in Blender, or willing to learn the basics, to export and clean up regions. I can write the export scripts and the viewer.

## 4. Embryology

What it is: development in stages, as in the neurulation lesson.

Where it comes from: mostly my own schematic drawings, because they can show one idea per stage.

For realistic 3D embryos, the best source is the 3D Atlas of Human Embryology from Amsterdam UMC (3dembryoatlas.com), led by Bernadette de Bakker. It reconstructs real embryos from the Carnegie Collection across Carnegie stages 7 to 23. Its licence is CC BY-NC-ND: we may link to it, but not change it or build it into Stratum. If you want to use it inside the app, ask the Amsterdam team for permission; a Dutch, open, educational project may well interest them.

## 5. Pathology and clinical images

What they are: radiology (CT, MRI, ultrasound), intraoperative photographs, specimen photographs, and clinical photographs such as an omphalocele.

Where to get them:

| Source | Licence | What it means for us |
|---|---|---|
| Your own department | Your choice, with consent | The best source for intraoperative views, which hardly exist in open collections. Requires patient consent, full de-identification (including metadata), and approval from your hospital. In Europe, GDPR applies. |
| Radiopaedia (radiopaedia.org) | CC BY-NC-SA 3.0, modified by their terms of use | Non-commercial use fits a free app, but their terms limit reuse and share-alike conditions apply. Ask first, via license@radiopaedia.org, and credit each case as they specify. |
| PEIR, University of Alabama at Birmingham (peir.path.uab.edu) | Copyright UAB; free for non-profit education | Their terms do not allow the images to form a substantial part of a curriculum without written permission. Ask before using more than a few. |
| Wikimedia Commons | Varies per image | Check every image individually. Clinical photographs often lack proper consent documentation; avoid those. |

## Licence decision for the project

You need to choose a licence before publishing. My suggestion:

- **Code** (the app and tools): MIT licence. Simple and permissive.
- **Content** (questions, explanations, structure data, own drawings): CC BY-SA 4.0. It is compatible with the 3D model sources and keeps derivative work open.
- **Third-party assets** keep their own licences, recorded in `content/assets.json`. Non-commercial or no-derivatives material is only used with written permission, which is recorded in the entry.

## What each region unit needs

As a checklist for every new unit:

1. A surface and landmark view (schematic or illustration).
2. One or two dissection views, superficial to deep (Gray's plates or the 3D model).
3. Cross-sections at the key levels (schematic, later matched to CT).
4. An internal or endoscopic view, where surgery uses one (schematic, then your own photographs).
5. A 3D model of the region (from the Open 3D Model).
6. Three to six pathology images: radiology and specimens (your own, or with permission).
7. One or two intraoperative photographs per procedure in the Surgical tier (your own).

### Still needed for the abdominal wall

- A realistic anterior dissection of the abdominal wall, superficial to deep (a Gray's plate is fine).
- A laparoscopic photograph of the inguinal region, showing the umbilical folds and the inferior epigastric vessels.
- An axial CT through the lower abdominal wall, ideally showing the rectus sheath above and below the arcuate line.
- Pathology: CT of a Spigelian hernia, laparoscopic views of a direct and an indirect hernia, a rectus sheath haematoma, and clinical photographs of an omphalocele and gastroschisis (with consent).

## How images get into the app

Open-licence images are fetched automatically. Each one has an entry in `content/assets.json` with its Commons file name; `tools/fetch_images.py` downloads it, reads its licence and author from Wikimedia, and records them. The GitHub Action runs this on every push. Images whose licence is not open are not downloaded and are flagged for review.

The only images that cannot be automated are your own clinical photographs, because they need consent. For those, put the file in `docs/assets/<unit>/`, add an entry to `content/assets.json` with the `consent` field filled in, and the build picks it up.
