"""Hide pages from the build when their frontmatter says publish: false / draft: true.

Usage in Obsidian: add a note property

    ---
    publish: false
    ---

and the page is removed from the site (nav, search and output) on the next build.
"""

import yaml


def _read_meta(path):
    try:
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
    except OSError:
        return {}
    if not text.startswith("---"):
        return {}
    end = text.find("\n---", 3)
    if end == -1:
        return {}
    try:
        meta = yaml.safe_load(text[3:end])
    except Exception:
        return {}
    return meta if isinstance(meta, dict) else {}


def on_files(files, config):
    kept = []
    for f in files:
        if f.src_uri.endswith(".md"):
            meta = _read_meta(f.abs_src_path)
            if meta.get("publish") is False or meta.get("draft") is True:
                continue
        kept.append(f)
    try:
        return files.__class__(kept)
    except Exception:
        files._files = kept
        return files
