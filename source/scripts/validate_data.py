#!/usr/bin/env python3
"""Validate mcu-avengers-research-v0.3.json and verified SVG assets."""

import json
import xml.etree.ElementTree as ET
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
RESEARCH_PATH = BASE / "data/mcu-avengers-research-v0.3.json"
SVG_DIR = BASE / "assets/standing-svg-minimal"

def main() -> None:
    data = json.loads(RESEARCH_PATH.read_text(encoding="utf-8"))
    nodes = data["atlas"]["nodes"]
    edges = data["atlas"]["edges"]
    works = data["works"]
    evidence = data["evidence"]
    sources = data["sources"]

    node_ids = {n["id"] for n in nodes}
    work_ids = {w["id"] for w in works}
    ev_map = {e["id"]: e for e in evidence}

    assert len(node_ids) == len(nodes)
    assert len({e["id"] for e in edges}) == len(edges)
    for ev in evidence:
        assert ev["source_id"] in sources
        assert ev["work_id"] in work_ids
    for e in edges:
        assert e["nodes"][0] in node_ids and e["nodes"][1] in node_ids
        kinds = {ev_map[eid]["kind"] for eid in e["evidence_ids"]}
        if e["layer"] in ("core", "context", "variant"):
            assert "released_work" in kinds
    # Verify RDJ separation: no edge between tony-stark and victor-von-doom
    for e in edges:
        assert set(e["nodes"]) != {"tony-stark", "victor-von-doom"}

    verified_count = 0
    for ab in data["artwork_brief"]:
        if ab["status"] == "verified":
            svg_path = BASE / ab["asset_path"]
            assert svg_path.exists(), f"Missing verified SVG: {svg_path}"
            root = ET.fromstring(svg_path.read_text(encoding="utf-8"))
            assert root.attrib.get("viewBox") == "0 0 520 720"
            verified_count += 1

    print(f"VALIDATE OK: {len(nodes)} nodes, {len(edges)} edges, {len(works)} works, {len(evidence)} evidence, {verified_count} verified SVGs")

if __name__ == "__main__":
    main()
