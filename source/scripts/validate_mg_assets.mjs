#!/usr/bin/env node
/**
 * Automated validation for MCU Story Universe SSOT + SVG rigging + MG manifest.
 * Checks:
 *  1) All static rigged SVGs have balanced <svg>/<g> tags, 100% contain data-part=, 0 contain <style>.
 *  2) All animated SVGs inside assets-manifest.json contain <style> and --mg-speed.
 *  3) All edges in atlas.json resolve to valid node IDs (0 broken links).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = path.resolve(__dirname, "..");
const SVG_DIR = path.join(BASE, "assets", "standing-svg-minimal");
const ATLAS_PATH = path.join(BASE, "data", "atlas.json");
const MANIFEST_PATH = path.join(BASE, "data", "assets-manifest.json");

function countTag(str, tag) {
  const opens = (str.match(new RegExp(`<${tag}\\b[^>]*>`, "g")) || []).length;
  const selfCloses = (str.match(new RegExp(`<${tag}\\b[^>]*\\/>`, "g")) || []).length;
  const closes = (str.match(new RegExp(`<\\/${tag}>`, "g")) || []).length;
  return { opens: opens - selfCloses, closes };
}

let errors = [];

// 1. Validate all static rigged SVGs
const svgFiles = fs.readdirSync(SVG_DIR).filter((f) => f.endsWith(".svg")).sort();
for (const file of svgFiles) {
  const txt = fs.readFileSync(path.join(SVG_DIR, file), "utf8");
  const svgT = countTag(txt, "svg");
  const gT = countTag(txt, "g");
  if (svgT.opens !== 1 || svgT.closes !== 1) errors.push(`${file}: unbalanced <svg> (${svgT.opens}/${svgT.closes})`);
  if (gT.opens !== gT.closes) errors.push(`${file}: unbalanced <g> (${gT.opens}/${gT.closes})`);
  if (!txt.includes("data-part=")) errors.push(`${file}: missing data-part=`);
  if (txt.includes("<style")) errors.push(`${file}: static rigged SVG must NOT contain <style>`);
}

// 2. Validate SSOT referential integrity
const atlas = JSON.parse(fs.readFileSync(ATLAS_PATH, "utf8"));
const nodeIds = new Set(atlas.nodes.map((n) => n.id));
const regionIds = new Set(atlas.regions.map((r) => r.id));
for (const n of atlas.nodes) {
  for (const rid of n.regions || []) {
    if (!regionIds.has(rid)) errors.push(`node ${n.id}: unknown region ${rid}`);
  }
}
for (const e of atlas.edges) {
  const nlist = Array.isArray(e.nodes) ? e.nodes : [];
  if (nlist.length < 2) errors.push(`edge ${e.id}: expected >=2 nodes`);
  for (const nid of nlist) {
    if (!nodeIds.has(nid)) errors.push(`edge ${e.id}: broken node ref ${nid}`);
  }
}

// 3. Validate MG manifest if generated
let manifestChecked = 0;
if (fs.existsSync(MANIFEST_PATH)) {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  for (const item of [...(manifest.characters || []), ...(manifest.mg_components || [])]) {
    manifestChecked++;
    if (!item.svg_static || item.svg_static.includes("<style")) {
      errors.push(`manifest ${item.id}: svg_static invalid or contains <style>`);
    }
    if (!item.svg_static.includes("data-part=")) {
      errors.push(`manifest ${item.id}: svg_static missing data-part=`);
    }
    if (!item.svg_animated || !item.svg_animated.includes("<style") || !item.svg_animated.includes("--mg-speed")) {
      errors.push(`manifest ${item.id}: svg_animated must contain <style> and --mg-speed`);
    }
  }
}

if (errors.length) {
  console.error("VALIDATE MG ASSETS FAILED:");
  for (const err of errors.slice(0, 30)) console.error(" -", err);
  process.exit(1);
}
console.log(`VALIDATE MG ASSETS OK: ${svgFiles.length} static SVGs (100% data-part, 0 <style>), ${atlas.nodes.length} nodes / ${atlas.edges.length} edges (0 broken links), ${manifestChecked} manifest dual-version items verified.`);
