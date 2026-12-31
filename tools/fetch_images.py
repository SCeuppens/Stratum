#!/usr/bin/env python3
"""Download the images listed in content/assets.json and record their licences.

Every asset with a "commons" field (a Wikimedia Commons file name, e.g. "File:Gray392.png")
is downloaded into docs/<file>. Its licence, author and description are read from the
Commons API and written back into content/assets.json, so nothing is copied by hand.

Usage:
  python3 tools/fetch_images.py                 download everything that is missing
  python3 tools/fetch_images.py --force         download everything again
  python3 tools/fetch_images.py --suggest "Gray inguinal canal"
                                                search Commons and print candidates
  python3 tools/fetch_images.py --add img_gray_x "File:Gray123.png" abdominal_wall "Caption"
                                                add a new asset entry, then download it

Needs internet access (it runs automatically in the GitHub Action).
"""
import json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "content" / "assets.json"
API = "https://commons.wikimedia.org/w/api.php"
UA = "StratumAnatomyApp/0.2 (free educational anatomy app; https://github.com; python-urllib)"
OPEN_LICENCES = ("public domain", "pd", "cc0", "cc by", "cc-by")


def get(url, timeout=60):
    """GET with retries; waits and tries again when Wikimedia asks us to slow down."""
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except Exception as e:
            if attempt == 3:
                raise
            print(f"    retrying after error: {e}")
            time.sleep(5 * (attempt + 1))


def api(**params):
    params.update(format="json", formatversion="2")
    return json.loads(get(API + "?" + urllib.parse.urlencode(params)))


def plain(html):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html or "")).strip()


def info(title):
    d = api(action="query", titles=title, prop="imageinfo", iiprop="url|extmetadata|size|mime", iiurlwidth="1600")
    page = d["query"]["pages"][0]
    if "missing" in page or "imageinfo" not in page:
        return None
    ii = page["imageinfo"][0]
    m = ii.get("extmetadata", {})
    g = lambda k: plain(m.get(k, {}).get("value", ""))
    return {"download": ii.get("thumburl") or ii["url"], "page": ii.get("descriptionurl"),
            "license": g("LicenseShortName") or g("License"), "author": g("Artist"),
            "description": g("ImageDescription"), "credit": g("Credit")}


def download(url, dest):
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(get(url, timeout=120))


def fetch(force=False):
    data = json.loads(ASSETS.read_text(encoding="utf-8"))
    changed = 0
    for a in data["assets"]:
        if not a.get("commons"):
            continue
        dest = ROOT / "docs" / a["file"]
        if dest.exists() and not force and a.get("status") == "downloaded":
            continue
        try:
            meta = info(a["commons"])
        except Exception as e:
            print(f"  ! {a['id']}: could not reach Commons ({e}); will try again next build")
            continue
        if not meta:
            a["status"] = "not found on Commons"
            print(f"  ! {a['id']}: {a['commons']} not found")
            continue
        lic = meta["license"] or "unknown"
        a.update(url=meta["page"], author=meta["author"] or a.get("author", ""), license=lic,
                 commons_description=meta["description"][:400])
        if not lic.lower().startswith(OPEN_LICENCES):
            a["status"] = "licence needs review"
            print(f"  ! {a['id']}: licence '{lic}' needs review, not downloaded")
            continue
        try:
            download(meta["download"], dest)
        except Exception as e:
            a["status"] = "pending download"
            print(f"  ! {a['id']}: download failed ({e}); will try again next build")
            continue
        a["status"] = "downloaded"
        changed += 1
        print(f"  + {a['id']}: {a['commons']} ({lic})")
        time.sleep(0.5)  # be polite to Wikimedia
    ASSETS.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Done: {changed} downloaded.")


def slug(name):
    return re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_")


def atlas_searches():
    """Add public-domain Gray's plates to the atlas, found by the searches in assets.json."""
    data = json.loads(ASSETS.read_text(encoding="utf-8"))
    have = {a.get("commons") for a in data["assets"]}
    known = {s["unit"] for s in data.get("atlas_searches", [])}
    for uf in sorted((ROOT / "content" / "units").glob("*.json")):
        m = json.loads(uf.read_text(encoding="utf-8"))["meta"]
        if m.get("atlas_queries") and m["unit_id"] not in known:
            data.setdefault("atlas_searches", []).append({"unit": m["unit_id"], "folder": m["unit_id"], "queries": m["atlas_queries"][:4], "max": 5})
    added = 0
    for spec in data.get("atlas_searches", []):
        count = sum(1 for a in data["assets"] if a.get("atlas_only") and a.get("unit") == spec["unit"])
        for q in spec["queries"]:
            if count >= spec["max"]:
                break
            hits = []
            for query in (f'incategory:"Gray\'s Anatomy plates" {q}', f'Gray\'s Anatomy {q}'):
                try:
                    hits = api(action="query", list="search", srnamespace="6", srsearch=query, srlimit="8")["query"]["search"]
                except Exception as e:
                    print(f"  ! search failed for '{query}': {e}")
                if hits:
                    break
            for hit in hits:
                title = hit["title"]
                if count >= spec["max"] or title in have or not title.lower().endswith((".png", ".jpg", ".jpeg", ".gif", ".svg")):
                    continue
                try:
                    meta = info(title)
                except Exception as e:
                    print(f"  ! could not read {title}: {e}")
                    continue
                if not meta or not meta["license"].lower().startswith(OPEN_LICENCES):
                    continue
                fn = title.split(":", 1)[1].replace(" ", "_")
                data["assets"].append({"id": "img_auto_" + slug(fn.rsplit(".", 1)[0]), "kind": "illustration", "unit": spec["unit"],
                                       "atlas_only": True, "file": f"assets/{spec['folder']}/{fn}", "commons": title,
                                       "caption": meta["description"][:160] or fn, "source": "Wikimedia Commons",
                                       "license": meta["license"], "status": "pending download"})
                have.add(title); count += 1; added += 1
                time.sleep(0.3)
    ASSETS.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Atlas searches: {added} new plates found.")


def suggest(query):
    d = api(action="query", list="search", srnamespace="6", srsearch=query, srlimit="25")
    for hit in d["query"]["search"]:
        meta = info(hit["title"]) or {}
        print(f"{hit['title']}\n    {meta.get('license', '?')}: {meta.get('description', '')[:160]}")


def add(asset_id, title, unit, caption):
    data = json.loads(ASSETS.read_text(encoding="utf-8"))
    if any(a["id"] == asset_id for a in data["assets"]):
        sys.exit(f"{asset_id} already exists")
    fn = title.split(":", 1)[1]
    data["assets"].append({"id": asset_id, "kind": "illustration", "file": f"assets/{unit}/{fn}", "commons": title,
                           "caption": caption, "source": "Wikimedia Commons", "license": "pending", "status": "pending download"})
    ASSETS.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    fetch()


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["--suggest"]:
        suggest(" ".join(args[1:]))
    elif args[:1] == ["--add"] and len(args) == 5:
        add(*args[1:])
    else:
        # Never fail the build because of images: problems are reported and retried next time.
        try:
            if "--no-search" not in args:
                atlas_searches()
        except Exception as e:
            print(f"Atlas searches skipped: {e}")
        try:
            fetch(force="--force" in args)
        except Exception as e:
            print(f"Image download stopped early: {e}")
