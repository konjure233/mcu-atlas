#!/usr/bin/env python3
"""Build decoupled, zero-CDN standalone MCU Dynamic SVG Asset Workbench (mg-asset-library.html) + data/assets-manifest.json."""

import json
import re
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
OUT_DIR = Path("/working_dir/c_acd40ff0538854e7/artifacts/file_generation/ttl=63d/output")

MG_STAND_CSS = """
.mg-live [data-part="torso"] { transform-box: fill-box; transform-origin: center bottom; animation: mgBreathe calc(3.2s / var(--mg-speed, 1)) ease-in-out infinite; }
.mg-live [data-part="head"] { transform-box: fill-box; transform-origin: center bottom; animation: mgBob calc(3.2s / var(--mg-speed, 1)) ease-in-out infinite; }
.mg-live [data-part="arm-l"] { transform-box: fill-box; transform-origin: right top; animation: mgArmL calc(3.6s / var(--mg-speed, 1)) ease-in-out infinite; }
.mg-live [data-part="arm-r"] { transform-box: fill-box; transform-origin: left top; animation: mgArmR calc(3.6s / var(--mg-speed, 1)) ease-in-out infinite; }
.mg-live [data-part="cape"], .mg-live [data-part="wings"] { transform-box: fill-box; transform-origin: center top; animation: mgCape calc(2.8s / var(--mg-speed, 1)) ease-in-out infinite; }
.mg-live [data-part="orbit"] { transform-box: fill-box; transform-origin: center center; animation: mgSpin calc(6s / var(--mg-speed, 1)) linear infinite; }
.mg-live [data-part="pulse"], .mg-live [data-part="glow"] { transform-box: fill-box; transform-origin: center center; animation: mgPulse calc(2.2s / var(--mg-speed, 1)) ease-in-out infinite; }
.mg-live [data-part="beam"] { transform-box: fill-box; transform-origin: left center; animation: mgPulse calc(1.8s / var(--mg-speed, 1)) ease-in-out infinite; }
.mg-live [data-part="prop"] { transform-box: fill-box; transform-origin: center center; animation: mgFloat calc(3s / var(--mg-speed, 1)) ease-in-out infinite; }
.mg-live.mg-paused *, .mg-paused .mg-live * { animation-play-state: paused !important; }
@keyframes mgBreathe { 0%,100%{ transform: scaleY(1); } 50%{ transform: scaleY(1.018); } }
@keyframes mgBob { 0%,100%{ transform: translateY(0); } 50%{ transform: translateY(-3px); } }
@keyframes mgArmL { 0%,100%{ transform: rotate(0deg); } 50%{ transform: rotate(2.4deg); } }
@keyframes mgArmR { 0%,100%{ transform: rotate(0deg); } 50%{ transform: rotate(-2.4deg); } }
@keyframes mgCape { 0%,100%{ transform: skewX(0deg); } 50%{ transform: skewX(2.2deg); } }
@keyframes mgSpin { from{ transform: rotate(0deg); } to{ transform: rotate(360deg); } }
@keyframes mgPulse { 0%,100%{ transform: scale(1); opacity: 0.85; } 50%{ transform: scale(1.08); opacity: 1; } }
@keyframes mgFloat { 0%,100%{ transform: translateY(0); } 50%{ transform: translateY(-5px); } }
""".strip()


def make_animated(static_svg: str) -> str:
    clean = re.sub(r"<style[\s\S]*?</style>", "", static_svg, flags=re.I)
    if clean.startswith("<?xml"):
        clean = clean.split("?>", 1)[1].strip()
    def add_cls(m):
        tag = m.group(0)
        if "class=" in tag:
            return re.sub(r'class="([^"]*)"', r'class="\1 mg-live"', tag, count=1)
        return tag[:-1] + ' class="mg-live">'
    out = re.sub(r"<svg\b[^>]*>", add_cls, clean, count=1)
    return re.sub(r"(<svg\b[^>]*>)", rf"\1\n<style><![CDATA[{MG_STAND_CSS}]]></style>", out, count=1)


def build_mg_components():
    """Create 12 curated MCU MG motion components (6 Infinity Stones 1:1 + 6 Narrative/Arc 16:9)."""
    stones = [
        ("stone-space", "空间宝石 · 宇宙魔方", "#3b82f6", "#93c5fd"),
        ("stone-mind", "心灵宝石 · 权杖核心", "#eab308", "#fef08a"),
        ("stone-reality", "现实宝石 · 以太粒子", "#dc2626", "#fca5a5"),
        ("stone-power", "力量宝石 · 宇宙灵球", "#9333ea", "#d8b4fe"),
        ("stone-time", "时间宝石 · 阿戈摩托", "#16a34a", "#86efac"),
        ("stone-soul", "灵魂宝石 · 沃米尔星", "#f97316", "#fdba74"),
    ]
    comps = []
    for sid, label, c1, c2 in stones:
        static = (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">'
            f'<g data-part="glow"><circle cx="200" cy="200" r="118" fill="{c1}" opacity="0.22"/></g>'
            f'<g data-part="orbit"><circle cx="200" cy="200" r="142" fill="none" stroke="{c2}" stroke-width="4" stroke-dasharray="28 16"/>'
            f'<circle cx="200" cy="58" r="9" fill="{c1}"/></g>'
            f'<g data-part="prop"><polygon points="200,98 282,162 252,276 148,276 118,162" fill="{c1}"/>'
            f'<polygon points="200,118 256,168 232,254 168,254 144,168" fill="{c2}" opacity="0.65"/>'
            f'<polygon points="200,140 232,174 200,224 168,174" fill="#ffffff" opacity="0.72"/></g>'
            f'</svg>'
        )
        comps.append({
            "id": sid,
            "name": label,
            "category": "artifact",
            "aspect": "1:1",
            "svg_static": static,
            "svg_animated": make_animated(static),
        })

    narratives = [
        ("mg-multiverse-branch", "多元宇宙分叉树（TVA）", "16:9",
         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
         '<g data-part="beam"><line x1="60" y1="180" x2="580" y2="180" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/></g>'
         '<g data-part="prop">'
         '<path d="M 210 180 C 290 180, 320 95, 560 72" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>'
         '<path d="M 280 180 C 360 180, 400 265, 565 288" fill="none" stroke="#7c3aed" stroke-width="6" stroke-linecap="round"/>'
         '<path d="M 390 120 C 445 100, 500 125, 565 130" fill="none" stroke="#ef4444" stroke-width="4" stroke-dasharray="10 8"/></g>'
         '<g data-part="pulse"><circle cx="210" cy="180" r="14" fill="#f59e0b"/><circle cx="280" cy="180" r="14" fill="#7c3aed"/><circle cx="580" cy="180" r="12" fill="#22c55e"/></g>'
         '</svg>'),
        ("mg-three-universe-collision", "三宇宙对撞（616 / 828 / 10005）", "16:9",
         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
         '<g data-part="orbit"><circle cx="235" cy="180" r="95" fill="#2563eb" opacity="0.28"/><circle cx="405" cy="180" r="95" fill="#ca8a04" opacity="0.28"/><circle cx="320" cy="135" r="88" fill="#0d9488" opacity="0.28"/></g>'
         '<g data-part="glow"><circle cx="320" cy="180" r="46" fill="#dc2626" opacity="0.48"/></g>'
         '<g data-part="prop"><circle cx="320" cy="180" r="22" fill="#f8fafc"/><circle cx="235" cy="180" r="16" fill="#3b82f6"/><circle cx="405" cy="180" r="16" fill="#eab308"/><circle cx="320" cy="115" r="16" fill="#14b8a6"/></g>'
         '</svg>'),
        ("mg-hub-convergence", "大事件多线合流枢纽", "16:9",
         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
         '<g data-part="beam">'
         '<path d="M 70 80 C 210 80, 250 180, 320 180" fill="none" stroke="#2563eb" stroke-width="7"/>'
         '<path d="M 70 146 C 210 146, 250 180, 320 180" fill="none" stroke="#0d9488" stroke-width="7"/>'
         '<path d="M 70 214 C 210 214, 250 180, 320 180" fill="none" stroke="#7c3aed" stroke-width="7"/>'
         '<path d="M 70 280 C 210 280, 250 180, 320 180" fill="none" stroke="#ea580c" stroke-width="7"/>'
         '<line x1="320" y1="180" x2="570" y2="180" stroke="#f59e0b" stroke-width="11" stroke-linecap="round"/></g>'
         '<g data-part="pulse"><circle cx="320" cy="180" r="34" fill="#f59e0b" opacity="0.28"/><circle cx="320" cy="180" r="18" fill="#f59e0b"/></g>'
         '</svg>'),
        ("mg-portal-sling-ring", "悬戒魔法传送门", "16:9",
         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
         '<g data-part="glow"><circle cx="320" cy="180" r="118" fill="#f97316" opacity="0.18"/></g>'
         '<g data-part="orbit"><circle cx="320" cy="180" r="102" fill="none" stroke="#fb923c" stroke-width="10" stroke-dasharray="36 14 12 10"/></g>'
         '<g data-part="prop"><circle cx="320" cy="180" r="82" fill="#0f172a" opacity="0.72"/><circle cx="320" cy="180" r="90" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="14 8"/></g>'
         '</svg>'),
        ("mg-arc-reactor", "方舟反应堆能量核", "16:9",
         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
         '<g data-part="glow"><circle cx="320" cy="180" r="115" fill="#38bdf8" opacity="0.22"/></g>'
         '<g data-part="orbit"><circle cx="320" cy="180" r="94" fill="none" stroke="#0284c7" stroke-width="14" stroke-dasharray="28 18"/></g>'
         '<g data-part="prop"><circle cx="320" cy="180" r="68" fill="#0c4a6e"/><polygon points="320,236 270,148 370,148" fill="#7dd3fc"/></g>'
         '<g data-part="pulse"><polygon points="320,214 290,160 350,160" fill="#e0f2fe"/></g>'
         '</svg>'),
        ("mg-kang-fracture", "康线腰斩 → 换轨毁灭博士", "16:9",
         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
         '<g data-part="beam"><line x1="70" y1="210" x2="310" y2="210" stroke="#7c3aed" stroke-width="9" stroke-linecap="round"/>'
         '<line x1="330" y1="210" x2="560" y2="210" stroke="#dc2626" stroke-width="6" stroke-dasharray="14 10"/>'
         '<path d="M 310 210 C 370 210, 390 120, 560 120" fill="none" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/></g>'
         '<g data-part="pulse"><circle cx="310" cy="210" r="16" fill="#dc2626"/></g>'
         '<g data-part="prop"><circle cx="560" cy="120" r="20" fill="#16a34a"/></g>'
         '</svg>'),
    ]
    for nid, label, aspect, static in narratives:
        comps.append({
            "id": nid,
            "name": label,
            "category": "narrative",
            "aspect": aspect,
            "svg_static": static,
            "svg_animated": make_animated(static),
        })
    return comps


def main():
    atlas = json.loads((BASE / "data/atlas.json").read_text(encoding="utf-8"))
    svg_dir = BASE / "assets/standing-svg-minimal"

    characters = []
    for n in atlas["nodes"]:
        p = svg_dir / f"{n['id']}-standing.svg"
        if not p.exists():
            continue
        static_svg = p.read_text(encoding="utf-8").strip()
        if static_svg.startswith("<?xml"):
            static_svg = static_svg.split("?>", 1)[1].strip()
        parts = sorted(set(re.findall(r'data-part="([^"]+)"', static_svg)))
        characters.append({
            "id": n["id"],
            "name": n["label"],
            "en": n.get("en", ""),
            "region": n["regions"][0],
            "short_bio": n.get("short_bio", ""),
            "parts": parts,
            "svg_static": static_svg,
            "svg_animated": make_animated(static_svg),
        })

    mg_components = build_mg_components()

    manifest = {
        "series_meta": {
            "title": "MCU 漫威故事宇宙 · 动态 SVG 素材工作台",
            "version": "2.0.0",
            "updated": "2026-12-16",
            "character_count": len(characters),
            "mg_component_count": len(mg_components),
        },
        "common_css": MG_STAND_CSS,
        "regions": atlas["regions"],
        "characters": characters,
        "mg_components": mg_components,
    }
    manifest_json = json.dumps(manifest, ensure_ascii=False)
    (BASE / "data/assets-manifest.json").write_text(manifest_json, encoding="utf-8")
    (OUT_DIR / "assets-manifest.json").write_text(manifest_json, encoding="utf-8")

    safe_json = manifest_json.replace("</", "<\\/")
    html = f'''<!DOCTYPE html>
<html lang="zh-Hans">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MCU 动态 SVG 素材工作台（零 CDN 离线版）</title>
<style>
:root {{
  --bg: #f1f5f9; --surface: #ffffff; --surface-alt: #f8fafc;
  --border: #cbd5e1; --ink: #0f172a; --muted: #475569;
  --accent: #1d4ed8; --accent-soft: #e0e7ff;
  --mg-speed: 1;
}}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",system-ui,sans-serif; background: var(--bg); color: var(--ink); font-size: 13.5px; }}
button, select, input {{ font-family: inherit; font-size: inherit; color: inherit; }}
.topbar {{ position: sticky; top: 0; z-index: 30; background: rgba(255,255,255,0.96); border-bottom: 1px solid var(--border); backdrop-filter: blur(8px); padding: 10px 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }}
.brand {{ font-weight: 800; font-size: 16px; display: flex; align-items: center; gap: 8px; }}
.brand-badge {{ background: #0f172a; color: #fff; font-size: 11px; padding: 3px 7px; border-radius: 6px; letter-spacing: 0.05em; }}
.controls {{ display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }}
.btn {{ border: 1px solid var(--border); background: var(--surface); padding: 5px 10px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 12.5px; }}
.btn:hover {{ border-color: var(--accent); color: var(--accent); }}
.btn-primary {{ background: var(--accent); border-color: var(--accent); color: #fff; }}
.btn-primary:hover {{ color: #fff; opacity: 0.92; }}
.shell {{ max-width: 1460px; margin: 0 auto; padding: 14px 16px 32px; }}
.tabs {{ display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }}
.tab {{ border: 1px solid var(--border); background: var(--surface); padding: 7px 14px; border-radius: 999px; font-weight: 700; cursor: pointer; }}
.tab.active {{ background: #0f172a; color: #fff; border-color: #0f172a; }}
.panel {{ display: none; }}
.panel.active {{ display: block; }}
.toolbar {{ background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; margin-bottom: 12px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }}
.toolbar input, .toolbar select {{ border: 1px solid var(--border); border-radius: 7px; padding: 5px 9px; background: var(--surface); }}
.grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(215px, 1fr)); gap: 12px; }}
.grid-mg {{ grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }}
.card {{ background: var(--surface); border: 1px solid var(--border); border-radius: 11px; overflow: hidden; display: flex; flex-direction: column; }}
.stage {{ height: 196px; display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0; padding: 8px; cursor: pointer; }}
.stage.aspect-16x9 {{ height: 168px; }}
.stage svg {{ width: 100%; height: 100%; display: block; overflow: hidden; }}
.bg-checker {{ background-image: linear-gradient(45deg,#e2e8f0 25%,transparent 25%),linear-gradient(-45deg,#e2e8f0 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#e2e8f0 75%),linear-gradient(-45deg,transparent 75%,#e2e8f0 75%); background-size: 16px 16px; background-position: 0 0,0 8px,8px -8px,-8px 0; background-color: #fff; }}
.bg-white {{ background: #ffffff; }}
.bg-dark {{ background: #0f172a; }}
.bg-parchment {{ background: #f4eee1; }}
.card-body {{ padding: 9px 11px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 6px; }}
.card-title {{ font-weight: 800; font-size: 13.5px; }}
.card-sub {{ font-size: 11.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }}
.card-actions {{ display: flex; gap: 5px; margin-top: 2px; }}
.card-actions .btn {{ flex: 1; padding: 4px 6px; font-size: 11.5px; text-align: center; }}
table {{ width: 100%; border-collapse: collapse; background: var(--surface); border-radius: 10px; overflow: hidden; border: 1px solid var(--border); }}
th, td {{ padding: 9px 12px; border-bottom: 1px solid var(--border); text-align: left; font-size: 13px; }}
th {{ background: var(--surface-alt); font-weight: 800; }}
.modal-bg {{ position: fixed; inset: 0; background: rgba(15,23,42,0.58); z-index: 60; display: none; align-items: center; justify-content: center; padding: 16px; }}
.modal-bg.open {{ display: flex; }}
.modal {{ width: min(880px, 96vw); background: var(--surface); border-radius: 14px; padding: 16px; max-height: 92vh; overflow: auto; box-shadow: 0 24px 60px rgba(0,0,0,0.3); }}
.modal-grid {{ display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px; align-items: start; }}
@media (max-width: 760px) {{ .modal-grid {{ grid-template-columns: 1fr; }} }}
.inspector-stage {{ height: 390px; border-radius: 10px; border: 1px solid var(--border); padding: 12px; display: flex; align-items: center; justify-content: center; overflow: hidden; }}
.inspector-stage svg {{ width: 100%; height: 100%; display: block; }}
.part-list {{ display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }}
.part-chip {{ border: 1px solid var(--border); background: var(--surface-alt); padding: 4px 9px; border-radius: 999px; font-size: 12px; font-weight: 700; cursor: pointer; }}
.part-chip.active {{ background: #fef08a; border-color: #eab308; color: #713f12; }}
.highlight-part {{ filter: drop-shadow(0 0 8px #facc15) drop-shadow(0 0 3px #eab308) !important; }}
.toast {{ position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: #0f172a; color: #fff; padding: 8px 16px; border-radius: 999px; font-size: 12.5px; opacity: 0; pointer-events: none; transition: opacity 0.2s; z-index: 80; }}
.toast.show {{ opacity: 1; }}
{MG_STAND_CSS}
</style>
</head>
<body>
<header class="topbar">
  <div class="brand"><span class="brand-badge">MG WORKBENCH</span> MCU 动态 SVG 素材工作台（零 CDN 离线版）</div>
  <div class="controls">
    <select id="bgSelect" class="btn" title="切换舞台背景以检验透明通道">
      <option value="bg-checker">透明棋盘格</option>
      <option value="bg-white">纯白背景</option>
      <option value="bg-dark">深空黑</option>
      <option value="bg-parchment">复古羊皮纸</option>
    </select>
    <button id="pauseBtn" class="btn" type="button">⏸ 暂停动效</button>
    <select id="speedSelect" class="btn" title="全局倍速 --mg-speed">
      <option value="0.5">0.5×</option>
      <option value="1" selected>1.0×</option>
      <option value="1.5">1.5×</option>
      <option value="2">2.0×</option>
    </select>
    <button id="exportManifestBtn" class="btn btn-primary" type="button">↓ 导出 assets-manifest.json</button>
  </div>
</header>

<main class="shell">
  <div class="tabs">
    <button class="tab active" data-t="chars" type="button">🎭 全部动态立绘库 (<span id="charCount">0</span>)</button>
    <button class="tab" data-t="mg" type="button">✨ 神器与 MG 组件包 (<span id="mgCount">0</span>)</button>
    <button class="tab" data-t="regions" type="button">🏛️ 按阵营总览</button>
    <button class="tab" data-t="schedule" type="button">📋 道具验收排期表</button>
  </div>

  <section id="panel-chars" class="panel active">
    <div class="toolbar">
      <input id="charSearch" type="search" placeholder="搜索角色中文名 / 英文名…" style="min-width:220px;">
      <select id="regionSelect"><option value="all">全部阵营</option></select>
      <span id="charShown" style="color:var(--muted);font-size:12.5px;margin-left:auto;"></span>
    </div>
    <div id="charsGrid" class="grid"></div>
  </section>

  <section id="panel-mg" class="panel">
    <div class="toolbar">
      <select id="mgCatSelect">
        <option value="all">全部组件</option>
        <option value="artifact">1:1 无限宝石神器徽章 (6)</option>
        <option value="narrative">16:9 叙事工程动效组件 (6)</option>
      </select>
    </div>
    <div id="mgGrid" class="grid grid-mg"></div>
  </section>

  <section id="panel-regions" class="panel">
    <div id="regionsWrap"></div>
  </section>

  <section id="panel-schedule" class="panel">
    <div class="toolbar">
      <strong id="schedProgress">验收进度：0 / 12</strong>
      <button id="schedResetBtn" class="btn" style="margin-left:auto;" type="button">重置勾选</button>
    </div>
    <table>
      <thead><tr><th style="width:60px;">验收</th><th>组件 ID</th><th>名称与用途</th><th>画幅</th><th>操作</th></tr></thead>
      <tbody id="schedBody"></tbody>
    </table>
  </section>
</main>

<div id="inspectorModal" class="modal-bg" role="dialog" aria-modal="true">
  <div class="modal">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <strong id="insTitle" style="font-size:17px;"></strong>
      <button id="insCloseBtn" class="btn" type="button">关闭 (ESC)</button>
    </div>
    <div class="modal-grid">
      <div id="insStage" class="inspector-stage bg-checker"></div>
      <div>
        <div id="insMeta" style="font-size:12.5px;color:var(--muted);margin-bottom:8px;"></div>
        <strong style="font-size:12.5px;">语义绑骨图层（点击高亮对应部位）</strong>
        <div id="insParts" class="part-list"></div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px;">
          <button id="insDlAnim" class="btn btn-primary" type="button">↓ 下载动态版 .svg（含 --mg-speed）</button>
          <button id="insDlStatic" class="btn" type="button">↓ 下载 AE 绑骨静态版 .svg（零 &lt;style&gt;）</button>
          <button id="insCopyBtn" class="btn" type="button">📋 复制动态 SVG 代码</button>
        </div>
      </div>
    </div>
  </div>
</div>

<div id="toast" class="toast"></div>

<script>
const MANIFEST = {safe_json};
const state = {{ bg: "bg-checker", paused: false, currentItem: null, checked: new Set() }};
try {{ JSON.parse(localStorage.getItem("mcu_mg_sched_v2") || "[]").forEach(id => state.checked.add(id)); }} catch (e) {{}}

const esc = (s) => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const toast = (msg) => {{ const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._tm); t._tm = setTimeout(() => t.classList.remove("show"), 1800); }};
const dl = (filename, content, type="image/svg+xml;charset=utf-8") => {{
  const b = new Blob([content], {{ type }});
  const u = URL.createObjectURL(b);
  const a = document.createElement("a"); a.href = u; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(u);
  toast(`已下载 ${{filename}}`);
}};

function applyStage() {{
  document.querySelectorAll(".stage, .inspector-stage").forEach(el => {{
    el.classList.remove("bg-checker","bg-white","bg-dark","bg-parchment");
    el.classList.add(state.bg);
  }});
  document.body.classList.toggle("mg-paused", state.paused);
  document.getElementById("pauseBtn").textContent = state.paused ? "▶ 播放动效" : "⏸ 暂停动效";
}}

function openInspector(item) {{
  state.currentItem = item;
  document.getElementById("insTitle").textContent = item.name;
  const stage = document.getElementById("insStage");
  stage.innerHTML = item.svg_animated;
  const parts = Array.from(new Set(Array.from(stage.querySelectorAll("[data-part]")).map(el => el.getAttribute("data-part"))));
  document.getElementById("insMeta").textContent = `ID: ${{item.id}} · 检测到 ${{parts.length}} 类 data-part 语义分组`;
  const partsBox = document.getElementById("insParts");
  partsBox.innerHTML = parts.map(p => `<button class="part-chip" data-p="${{esc(p)}}" type="button">${{esc(p)}}</button>`).join("");
  partsBox.querySelectorAll(".part-chip").forEach(chip => {{
    chip.addEventListener("click", () => {{
      const p = chip.getAttribute("data-p");
      const active = !chip.classList.contains("active");
      partsBox.querySelectorAll(".part-chip").forEach(c => c.classList.remove("active"));
      stage.querySelectorAll("[data-part]").forEach(g => g.classList.remove("highlight-part"));
      if (active) {{
        chip.classList.add("active");
        stage.querySelectorAll(`[data-part="${{p}}"]`).forEach(g => g.classList.add("highlight-part"));
      }}
    }});
  }});
  document.getElementById("inspectorModal").classList.add("open");
  applyStage();
}}

function renderChars() {{
  const q = document.getElementById("charSearch").value.trim().toLowerCase();
  const r = document.getElementById("regionSelect").value;
  const list = MANIFEST.characters.filter(c => (r === "all" || c.region === r) && (!q || c.name.toLowerCase().includes(q) || (c.en||"").toLowerCase().includes(q)));
  document.getElementById("charShown").textContent = `显示 ${{list.length}} / ${{MANIFEST.characters.length}} 位`;
  const grid = document.getElementById("charsGrid");
  grid.innerHTML = list.map(c => `
    <article class="card">
      <div class="stage ${{state.bg}}" data-open-char="${{esc(c.id)}}">${{c.svg_animated}}</div>
      <div class="card-body">
        <div class="card-title">${{esc(c.name)}}</div>
        <div class="card-sub">${{esc(c.short_bio || c.en || "")}}</div>
        <div class="card-actions">
          <button class="btn" data-dl-a="${{esc(c.id)}}" type="button">↓ 动态</button>
          <button class="btn" data-dl-s="${{esc(c.id)}}" type="button">↓ 绑骨</button>
        </div>
      </div>
    </article>`).join("");
  const map = new Map(MANIFEST.characters.map(x => [x.id, x]));
  grid.querySelectorAll("[data-open-char]").forEach(el => el.addEventListener("click", () => openInspector(map.get(el.getAttribute("data-open-char")))));
  grid.querySelectorAll("[data-dl-a]").forEach(el => el.addEventListener("click", () => {{ const x = map.get(el.getAttribute("data-dl-a")); dl(`${{x.id}}-animated.svg`, x.svg_animated); }}));
  grid.querySelectorAll("[data-dl-s]").forEach(el => el.addEventListener("click", () => {{ const x = map.get(el.getAttribute("data-dl-s")); dl(`${{x.id}}-rigged.svg`, x.svg_static); }}));
}}

function renderMG() {{
  const cat = document.getElementById("mgCatSelect").value;
  const list = MANIFEST.mg_components.filter(m => cat === "all" || m.category === cat);
  const grid = document.getElementById("mgGrid");
  grid.innerHTML = list.map(m => `
    <article class="card">
      <div class="stage ${{m.aspect==='16:9'?'aspect-16x9':''}} ${{state.bg}}" data-open-mg="${{esc(m.id)}}">${{m.svg_animated}}</div>
      <div class="card-body">
        <div class="card-title">${{esc(m.name)}}</div>
        <div class="card-sub">画幅 ${{m.aspect}} · ${{m.category==='artifact'?'神器徽章':'叙事工程组件'}}</div>
        <div class="card-actions">
          <button class="btn" data-mga="${{esc(m.id)}}" type="button">↓ 动态</button>
          <button class="btn" data-mgs="${{esc(m.id)}}" type="button">↓ 绑骨</button>
        </div>
      </div>
    </article>`).join("");
  const map = new Map(MANIFEST.mg_components.map(x => [x.id, x]));
  grid.querySelectorAll("[data-open-mg]").forEach(el => el.addEventListener("click", () => openInspector(map.get(el.getAttribute("data-open-mg")))));
  grid.querySelectorAll("[data-mga]").forEach(el => el.addEventListener("click", () => {{ const x = map.get(el.getAttribute("data-mga")); dl(`${{x.id}}-animated.svg`, x.svg_animated); }}));
  grid.querySelectorAll("[data-mgs]").forEach(el => el.addEventListener("click", () => {{ const x = map.get(el.getAttribute("data-mgs")); dl(`${{x.id}}-rigged.svg`, x.svg_static); }}));
}}

function renderRegions() {{
  const wrap = document.getElementById("regionsWrap");
  wrap.innerHTML = MANIFEST.regions.map(r => {{
    const members = MANIFEST.characters.filter(c => c.region === r.id);
    const chips = members.map(m => `<button class="btn" style="padding:4px 8px;display:inline-flex;align-items:center;gap:6px;" data-rc="${{esc(m.id)}}" type="button"><span style="width:26px;height:26px;overflow:hidden;border-radius:50%;display:inline-block;background:#f8fafc;border:1px solid #cbd5e1;">${{m.svg_static}}</span>${{esc(m.name)}}</button>`).join("");
    return `<div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:12px 14px;margin-bottom:10px;"><div style="font-weight:800;font-size:15px;margin-bottom:6px;">${{esc(r.title)}}（${{members.length}} 位）</div><div style="display:flex;flex-wrap:wrap;gap:6px;">${{chips}}</div></div>`;
  }}).join("");
  const map = new Map(MANIFEST.characters.map(x => [x.id, x]));
  wrap.querySelectorAll("[data-rc]").forEach(el => el.addEventListener("click", () => openInspector(map.get(el.getAttribute("data-rc")))));
}}

function renderSchedule() {{
  const body = document.getElementById("schedBody");
  const list = MANIFEST.mg_components;
  document.getElementById("schedProgress").textContent = `验收进度：${{state.checked.size}} / ${{list.length}}`;
  body.innerHTML = list.map(m => `
    <tr>
      <td><input type="checkbox" data-sc="${{esc(m.id)}}" ${{state.checked.has(m.id)?"checked":""}}></td>
      <td><code>${{esc(m.id)}}</code></td>
      <td><strong>${{esc(m.name)}}</strong></td>
      <td>${{m.aspect}}</td>
      <td><button class="btn" data-sc-open="${{esc(m.id)}}" type="button">预览 / 导出 SVG</button></td>
    </tr>`).join("");
  body.querySelectorAll("[data-sc]").forEach(cb => cb.addEventListener("change", () => {{
    const id = cb.getAttribute("data-sc");
    cb.checked ? state.checked.add(id) : state.checked.delete(id);
    try {{ localStorage.setItem("mcu_mg_sched_v2", JSON.stringify([...state.checked])); }} catch (e) {{}}
    document.getElementById("schedProgress").textContent = `验收进度：${{state.checked.size}} / ${{list.length}}`;
  }}));
  const map = new Map(list.map(x => [x.id, x]));
  body.querySelectorAll("[data-sc-open]").forEach(b => b.addEventListener("click", () => openInspector(map.get(b.getAttribute("data-sc-open")))));
}}

// Boot
document.getElementById("charCount").textContent = MANIFEST.characters.length;
document.getElementById("mgCount").textContent = MANIFEST.mg_components.length;
const regSel = document.getElementById("regionSelect");
MANIFEST.regions.forEach(r => {{ const o = document.createElement("option"); o.value = r.id; o.textContent = r.title; regSel.appendChild(o); }});
document.querySelectorAll(".tab").forEach(btn => btn.addEventListener("click", () => {{
  const t = btn.getAttribute("data-t");
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b === btn));
  document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === `panel-${{t}}`));
}}));
document.getElementById("bgSelect").addEventListener("change", e => {{ state.bg = e.target.value; applyStage(); }});
document.getElementById("pauseBtn").addEventListener("click", () => {{ state.paused = !state.paused; applyStage(); }});
document.getElementById("speedSelect").addEventListener("change", e => document.documentElement.style.setProperty("--mg-speed", e.target.value));
document.getElementById("exportManifestBtn").addEventListener("click", () => dl("assets-manifest.json", JSON.stringify(MANIFEST, null, 2), "application/json;charset=utf-8"));
document.getElementById("charSearch").addEventListener("input", renderChars);
regSel.addEventListener("change", renderChars);
document.getElementById("mgCatSelect").addEventListener("change", renderMG);
document.getElementById("schedResetBtn").addEventListener("click", () => {{ state.checked.clear(); localStorage.removeItem("mcu_mg_sched_v2"); renderSchedule(); }});
document.getElementById("insCloseBtn").addEventListener("click", () => document.getElementById("inspectorModal").classList.remove("open"));
document.getElementById("inspectorModal").addEventListener("click", e => {{ if (e.target.id === "inspectorModal") e.target.classList.remove("open"); }});
document.getElementById("insDlAnim").addEventListener("click", () => state.currentItem && dl(`${{state.currentItem.id}}-animated.svg`, state.currentItem.svg_animated));
document.getElementById("insDlStatic").addEventListener("click", () => state.currentItem && dl(`${{state.currentItem.id}}-rigged.svg`, state.currentItem.svg_static));
document.getElementById("insCopyBtn").addEventListener("click", () => {{ if (state.currentItem && navigator.clipboard) navigator.clipboard.writeText(state.currentItem.svg_animated).then(() => toast("已复制动态 SVG 代码")); }});
document.addEventListener("keydown", e => {{ if (e.key === "Escape") document.getElementById("inspectorModal").classList.remove("open"); }});

renderChars(); renderMG(); renderRegions(); renderSchedule(); applyStage();
</script>
</body>
</html>'''
    out_wb = OUT_DIR / "mg-asset-library.html"
    out_wb.write_text(html, encoding="utf-8")
    print(f"OK: built decoupled zero-CDN mg-asset-library.html ({len(html)} bytes, {len(characters)} chars, {len(mg_components)} MG components) + assets-manifest.json ({len(manifest_json)} bytes)")


if __name__ == "__main__":
    main()
