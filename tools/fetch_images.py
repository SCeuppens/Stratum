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
UA = "StratumAnatomyApp/0.1 (free educational anatomy app; tools/fetch_images.py)"
OPEN_LICENCES = ("public domain", "pd", "cc0", "cc by", "cc-by")


def api(**params):
    params.update(format="json", formatversion="2")
    req = urllib.request.Request(API + "?" + urllib.parse.urlencode(params), headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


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
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        dest.write_bytes(r.read())


def fetch(force=False):
    data = json.loads(ASSETS.read_text(encoding="utf-8"))
    changed = 0
    for a in data["assets"]:
        if not a.get("commons"):
            continue
        dest = ROOT / "docs" / a["file"]
        if dest.exists() and not force and a.get("status") == "downloaded":
            continue
        meta = info(a["commons"])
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
        download(meta["download"], dest)
        a["status"] = "downloaded"
        changed += 1
        print(f"  + {a['id']}: {a['commons']} ({lic})")
        time.sleep(0.5)  # be polite to Wikimedia
    ASSETS.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Done: {changed} downloaded.")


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
        fetch(force="--force" in args)
