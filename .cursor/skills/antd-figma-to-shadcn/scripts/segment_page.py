#!/usr/bin/env python3
"""Segment an Ant Design kit page export into Principles / Usage / Components.

Usage:
  python3 segment_page.py path/to/button.json
  python3 segment_page.py path/to/button.json --dump-text out/text.json
  python3 segment_page.py path/to/button.json --page Button
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any


SECTION_TITLES = ("Principles", "Usage", "Components")


def find_canvases(doc: dict[str, Any]) -> list[dict[str, Any]]:
    children = (doc.get("document") or {}).get("children") or []
    return [c for c in children if c.get("type") == "CANVAS"]


def pick_canvas(canvases: list[dict[str, Any]], page: str | None) -> dict[str, Any]:
    if page:
        needle = page.strip().lower()
        for c in canvases:
            if c.get("name", "").strip().lower() == needle:
                return c
        names = [c.get("name") for c in canvases]
        raise SystemExit(f"page {page!r} not found; available: {names}")
    if len(canvases) == 1:
        return canvases[0]
    names = [c.get("name") for c in canvases]
    raise SystemExit(f"multiple pages; pass --page. available: {names}")


def anchors_from_canvas(canvas: dict[str, Any]) -> dict[str, float]:
    anchors: dict[str, float] = {}
    for ch in canvas.get("children") or []:
        if ch.get("type") != "TEXT":
            continue
        name = (ch.get("name") or "").strip()
        chars = (ch.get("characters") or "").strip()
        label = name if name in SECTION_TITLES else (chars if chars in SECTION_TITLES else "")
        if not label:
            continue
        bb = ch.get("absoluteBoundingBox") or {}
        if "x" in bb:
            anchors[label] = float(bb["x"])
    return anchors


def nearest_section(x: float, anchors: dict[str, float]) -> str:
    if not anchors:
        return "unknown"
    return min(anchors.items(), key=lambda kv: abs(kv[1] - x))[0]


def collect_text(node: dict[str, Any], out: list[tuple[float, float, str]]) -> None:
    if node.get("type") == "TEXT":
        chars = (node.get("characters") or "").strip()
        if chars:
            bb = node.get("absoluteBoundingBox") or {}
            out.append((float(bb.get("y") or 0), float(bb.get("x") or 0), chars))
    for ch in node.get("children") or []:
        collect_text(ch, out)


def summarize_component_set(node: dict[str, Any]) -> dict[str, Any]:
    cpd = node.get("componentPropertyDefinitions") or {}
    axes = {}
    for key, val in cpd.items():
        axes[key] = {
            "type": val.get("type"),
            "defaultValue": val.get("defaultValue"),
            "variantOptions": val.get("variantOptions"),
        }
    sample_names = [c.get("name") for c in (node.get("children") or [])[:12]]
    return {
        "id": node.get("id"),
        "name": node.get("name"),
        "variantCount": len(node.get("children") or []),
        "axes": axes,
        "sampleVariantNames": sample_names,
    }


def segment(canvas: dict[str, Any]) -> dict[str, Any]:
    anchors = anchors_from_canvas(canvas)
    sections: dict[str, Any] = {
        s: {"frames": [], "texts": [], "componentSets": []} for s in SECTION_TITLES
    }
    sections["unknown"] = {"frames": [], "texts": [], "componentSets": []}

    for ch in canvas.get("children") or []:
        t = ch.get("type")
        bb = ch.get("absoluteBoundingBox") or {}
        x = float(bb.get("x") or 0)
        if t == "TEXT" and (ch.get("name") or ch.get("characters") or "").strip() in SECTION_TITLES:
            continue
        if t == "COMPONENT_SET":
            sec = "Components" if "Components" in anchors else nearest_section(x, anchors)
            sections.setdefault(sec, {"frames": [], "texts": [], "componentSets": []})
            sections[sec]["componentSets"].append(summarize_component_set(ch))
            continue
        if t not in ("FRAME", "SECTION", "GROUP"):
            continue
        sec = nearest_section(x, anchors)
        texts: list[tuple[float, float, str]] = []
        collect_text(ch, texts)
        texts.sort()
        # de-noise obvious markers
        cleaned = [c for _, __, c in texts if c not in {"#", "￮", "•"}]
        sections[sec]["frames"].append(
            {
                "id": ch.get("id"),
                "name": ch.get("name"),
                "x": x,
                "y": bb.get("y"),
                "w": bb.get("width"),
                "h": bb.get("height"),
                "textCount": len(cleaned),
            }
        )
        sections[sec]["texts"].extend(cleaned)

    # stable unique preserve order for texts
    for sec, payload in sections.items():
        seen: set[str] = set()
        uniq = []
        for line in payload["texts"]:
            if line in seen:
                continue
            seen.add(line)
            uniq.append(line)
        payload["texts"] = uniq

    return {
        "page": canvas.get("name"),
        "anchors": anchors,
        "sections": {k: v for k, v in sections.items() if k != "unknown" or v["frames"] or v["componentSets"]},
    }


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("json_path", type=Path)
    ap.add_argument("--page", default=None)
    ap.add_argument("--dump-text", type=Path, default=None, help="Write full section texts JSON")
    ap.add_argument("--max-text", type=int, default=40, help="Preview lines per section")
    args = ap.parse_args()

    data = json.loads(args.json_path.read_text())
    canvas = pick_canvas(find_canvases(data), args.page)
    result = segment(canvas)

    preview = {
        "page": result["page"],
        "anchors": result["anchors"],
        "sections": {},
    }
    for name, payload in result["sections"].items():
        preview["sections"][name] = {
            "frames": payload["frames"],
            "componentSets": payload["componentSets"],
            "textPreview": payload["texts"][: args.max_text],
            "textTotal": len(payload["texts"]),
        }

    json.dump(preview, sys.stdout, ensure_ascii=False, indent=2)
    print()

    if args.dump_text:
        args.dump_text.parent.mkdir(parents=True, exist_ok=True)
        args.dump_text.write_text(json.dumps(result, ensure_ascii=False, indent=2))
        print(f"wrote {args.dump_text}", file=sys.stderr)


if __name__ == "__main__":
    main()
