#!/usr/bin/env python3
"""Build data/atlas.json, public/index.html, exports/avengers-atlas.html, and release deliverables (v0.3.0)."""

import json
import shutil
import zipfile
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
RESEARCH_SRC = Path("/working_dir/c_acd40ff0538854e7/artifacts/file_generation/ttl=63d/output/mcu-avengers-research-v0.3.json")
OUT_DIR = Path("/working_dir/c_acd40ff0538854e7/artifacts/file_generation/ttl=63d/output")

# Deterministic spacious 4x2 regional layout (2240 x 1140) for 57 nodes across 8 regions
REGION_BOXES = {
    "original-six":     {"x": 20,   "y": 16,  "w": 520, "h": 670},
    "avengers-next":    {"x": 560,  "y": 16,  "w": 600, "h": 670},
    "mystic-cosmic":    {"x": 1180, "y": 16,  "w": 600, "h": 670},
    "loki-antagonists": {"x": 1800, "y": 16,  "w": 420, "h": 670},
    "wakanda-talokan":  {"x": 20,   "y": 706, "w": 520, "h": 570},
    "new-avengers":     {"x": 560,  "y": 706, "w": 520, "h": 570},
    "fantastic-four":   {"x": 1100, "y": 706, "w": 420, "h": 570},
    "x-men":            {"x": 1540, "y": 706, "w": 680, "h": 570},
}


def compute_positions(nodes):
    by_region = {rid: [] for rid in REGION_BOXES}
    for n in nodes:
        primary = n["regions"][0]
        by_region.setdefault(primary, []).append(n["id"])

    positions = {}
    for rid, nids in by_region.items():
        box = REGION_BOXES[rid]
        count = len(nids)
        if count >= 17:
            cols = 5
        elif count >= 7:
            cols = 4
        elif count >= 5:
            cols = 3
        else:
            cols = 2
        rows = (count + cols - 1) // cols
        pad_x = 66
        pad_top = 104
        pad_bot = 56
        usable_w = box["w"] - pad_x * 2
        usable_h = box["h"] - pad_top - pad_bot
        for i, nid in enumerate(nids):
            r = i // cols
            c = i % cols
            row_items = min(cols, count - r * cols)
            if row_items == 1:
                x = box["x"] + box["w"] / 2
            else:
                step_x = usable_w / (row_items - 1)
                x = box["x"] + pad_x + c * step_x
            if rows == 1:
                y = box["y"] + pad_top + usable_h / 2
            else:
                step_y = usable_h / (rows - 1)
                y = box["y"] + pad_top + r * step_y
            positions[nid] = {"x": round(x, 1), "y": round(y, 1)}
    return positions


def main() -> None:
    (BASE / "data").mkdir(parents=True, exist_ok=True)
    (BASE / "public").mkdir(parents=True, exist_ok=True)
    (BASE / "exports").mkdir(parents=True, exist_ok=True)

    research_dest = BASE / "data/mcu-avengers-research-v0.3.json"
    if RESEARCH_SRC.exists():
        shutil.copy2(RESEARCH_SRC, research_dest)

    research = json.loads(research_dest.read_text(encoding="utf-8"))
    positions = compute_positions(research["atlas"]["nodes"])

    atlas_data = {
        "meta": research["meta"],
        "mapping_note": "由 mcu-avengers-research-v0.3.json 派生；完整保留 57 个稳定节点 ID、71 条关系、范围与证据链，并附加 8 分区固定画布布局 layouts。",
        "universes": research["universes"],
        "works": research["works"],
        "sources": research["sources"],
        "evidence": research["evidence"],
        "regions": research["atlas"]["regions"],
        "nodes": research["atlas"]["nodes"],
        "edgeTypes": research["atlas"]["edgeTypes"],
        "edges": research["atlas"]["edges"],
        "tour": research["atlas"]["tour"],
        "evidence_cards": research["atlas"]["evidence_cards"],
        "artwork_brief": research["artwork_brief"],
        "pending": research["pending"],
        "release_change_notes": research["release_change_notes"],
        "layouts": {
            "viewBox": [0, 0, 2240, 1240],
            "regions": REGION_BOXES,
            "positions": positions,
        },
    }
    (BASE / "data/atlas.json").write_text(
        json.dumps(atlas_data, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    # Load verified SVGs
    svg_map = {}
    for ab in research["artwork_brief"]:
        if ab["status"] == "verified":
            p = BASE / ab["asset_path"]
            if p.exists():
                raw = p.read_text(encoding="utf-8")
                if raw.startswith("<?xml"):
                    raw = raw.split("?>", 1)[1].strip()
                svg_map[ab["node_id"]] = raw

    html_tpl = (BASE / "src/index.html").read_text(encoding="utf-8")
    css_text = (BASE / "src/styles.css").read_text(encoding="utf-8")
    js_text = (BASE / "src/app.js").read_text(encoding="utf-8")

    data_json = json.dumps(atlas_data, ensure_ascii=False).replace("</", "<\\/")
    svgs_json = json.dumps(svg_map, ensure_ascii=False).replace("</", "<\\/")

    bundled = (
        html_tpl
        .replace("<!-- INLINE_STYLES -->", f"<style>\n{css_text}\n</style>")
        .replace(
            "<!-- INLINE_DATA -->",
            f"<script>\nwindow.__ATLAS_DATA__ = {data_json};\nwindow.__ATLAS_SVGS__ = {svgs_json};\n</script>",
        )
        .replace("<!-- INLINE_SCRIPT -->", f"<script>\n{js_text}\n</script>")
    )

    (BASE / "public/index.html").write_text(bundled, encoding="utf-8")
    (BASE / "exports/avengers-atlas.html").write_text(bundled, encoding="utf-8")

    if OUT_DIR.exists():
        (OUT_DIR / "avengers-atlas.html").write_text(bundled, encoding="utf-8")
        zip_path = OUT_DIR / "mcu-avengers-atlas.zip"
        with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            for file_path in sorted(BASE.rglob("*")):
                if file_path.is_file() and "__pycache__" not in file_path.parts:
                    arcname = Path("mcu-avengers-atlas") / file_path.relative_to(BASE)
                    zf.write(file_path, arcname)
        print(f"OK: built v0.3.0 offline HTML ({len(bundled)} bytes, {len(svg_map)} SVGs, {len(atlas_data['nodes'])} nodes) + ZIP ({zip_path.stat().st_size} bytes)")
    else:
        print(f"OK: built local v0.3.0 ({len(bundled)} bytes, {len(svg_map)} SVGs)")


if __name__ == "__main__":
    main()
