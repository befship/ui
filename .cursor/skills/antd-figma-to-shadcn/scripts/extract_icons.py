#!/usr/bin/env python3
"""Extract Ant Design kit icon paths from icon.json → src/icons/registry.json"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path


def kebab(name: str) -> str:
    s = re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", name)
    return re.sub(r"[\s_]+", "-", s).lower().strip("-")


def extract_vectors(node: dict, acc: list) -> None:
    if node.get("type") in (
        "VECTOR",
        "BOOLEAN_OPERATION",
        "ELLIPSE",
        "RECTANGLE",
        "STAR",
        "LINE",
        "REGULAR_POLYGON",
    ):
        geoms = node.get("fillGeometry") or []
        fills = node.get("fills") or []
        color = None
        for fill in fills:
            if fill.get("type") == "SOLID" and fill.get("visible", True):
                c = fill["color"]
                color = (c["r"], c["g"], c["b"], fill.get("opacity", 1))
                break
        paths = geoms or (node.get("strokeGeometry") or [])
        for g in paths:
            p = g.get("path") or g.get("data")
            if p:
                acc.append({"d": p, "color": color})
    for ch in node.get("children") or []:
        extract_vectors(ch, acc)


def collect_theme(canvas: dict, theme_name: str) -> dict:
    frame = next(c for c in canvas["children"] if c.get("name") == theme_name)
    icons: dict = {}

    def walk(n: dict) -> None:
        if n.get("type") == "COMPONENT":
            paths: list = []
            extract_vectors(n, paths)
            if not paths:
                return
            key = kebab(n["name"])
            if key in icons:
                return
            w, h = n.get("width") or 36, n.get("height") or 36
            icons[key] = {"viewBox": f"0 0 {w} {h}", "paths": paths}
        for c in n.get("children") or []:
            walk(c)

    walk(frame)
    return icons


def to_simple(icons: dict, twotone: bool = False) -> dict:
    out = {}
    for name, data in icons.items():
        if twotone:
            paths = []
            for p in data["paths"]:
                c = p["color"] or (0, 0, 0, 1)
                lum = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
                paths.append({"d": p["d"], "tone": "secondary" if lum > 0.7 else "primary"})
            out[name] = {"viewBox": data["viewBox"], "paths": paths}
        else:
            out[name] = {
                "viewBox": data["viewBox"],
                "paths": [p["d"] for p in data["paths"]],
            }
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("json_path", type=Path)
    ap.add_argument("--out-dir", type=Path, default=Path("src/icons"))
    args = ap.parse_args()

    data = json.loads(args.json_path.read_text())
    canvas = data["document"]["children"][0]
    registry = {
        "outlined": to_simple(collect_theme(canvas, "Outlined")),
        "filled": to_simple(collect_theme(canvas, "Filled")),
        "twoTone": to_simple(collect_theme(canvas, "Two Tone"), twotone=True),
    }
    args.out_dir.mkdir(parents=True, exist_ok=True)
    (args.out_dir / "registry.json").write_text(json.dumps(registry, separators=(",", ":")))
    names = {k: sorted(v) for k, v in registry.items()}
    (args.out_dir / "names.json").write_text(json.dumps(names, indent=2))
    print({k: len(v) for k, v in names.items()})


if __name__ == "__main__":
    main()
