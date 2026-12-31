# Stratum

A free, Duolingo-style app for learning human anatomy, built for surgical residents. Short lessons go from bones and muscles to relations, layers, embryology and pathology, and end in surgical questions such as which layers you divide in a laparotomy. Latin and English throughout, with spaced repetition.

**Status:** in development. The content is a draft and has not yet been clinically reviewed. Do not use it as a clinical reference.

## Try it

Open `docs/index.html` in a browser. Progress is saved in the browser.

## Put it online

Step-by-step instructions for GitHub and Claude Code, written for first-time users, are in **GETTING_STARTED.md**. In short:

1. Create a new, empty repository on github.com and upload the contents of this folder (or push it with git).
2. In the repository, go to **Settings → Actions → General → Workflow permissions** and choose **Read and write permissions**.
3. Go to **Settings → Pages**, choose "Deploy from a branch", select `main` and the `/docs` folder, and save.

From then on everything is automatic: on every change, a GitHub Action downloads the images, records their licences, checks the content, rebuilds the app and publishes it at `https://<your-username>.github.io/<repository-name>/`.

## What is in the repository

| Folder | Contents |
|---|---|
| `content/` | All lesson content as JSON: the curriculum, one file per unit, and the image licence record |
| `app/template.html` | The app: design, illustrations and code, in one file |
| `tools/build.py` | Checks the content and builds the app and the review documents |
| `tools/fetch_images.py` | Downloads images from Wikimedia Commons and records their licences |
| `.github/workflows/` | The automatic build on GitHub |
| `CLAUDE.md` | Standing instructions for Claude Code: how to build the next unit |
| `docs/index.html` | The built app (generated; do not edit) |
| `review/` | One review document per unit for the clinical reviewer (generated) |
| `handbook/` | The curriculum map, the image guide and the content model |

## Making changes

Edit the files in `content/` or `app/`, then run from the repository root:

```
python3 tools/build.py
```

It needs only Python 3, no extra packages. If anything is inconsistent (a question pointing to a structure that doesn't exist, an image without a licence entry) it stops and lists the problems.

## Working with Claude

To let units be built automatically every night, see **AUTOMATIC.md**. Without that, continue in a normal Claude chat: see **NEW_CHAT.md** for the message to paste and how to upload the result.


You never need to upload files by hand after the first setup. Two ways to work:

- **In the browser or the Claude app, with nothing to install:** go to claude.ai/code, connect GitHub and choose this repository. Ask "build the next unit". Claude works on its own copy, pushes its changes and opens a pull request; you (or a reviewer) look it over on GitHub and press Merge. The GitHub Action then publishes it.
- **On your computer:** open a terminal in the repository folder, run `claude`, and ask the same. It commits and pushes to GitHub itself.

In both cases, `CLAUDE.md` tells it the curriculum order, the content standards, how to draw figures and how to fetch and license images, so each session picks up where the last one stopped.

## Licence

To be decided before publishing. The suggestion in `handbook/images.md` is MIT for the code and CC BY-SA 4.0 for the content, with third-party images keeping their own licences as recorded in `content/assets.json`.
