# MCU 漫威故事宇宙 · 项目归档包（新博物）

归档日期：2026-12-17
数据规模：106 位漫威角色（106/106 矢量立绘）· 201 条关系边 · 52 部影视作品 · 70 条证据链

## 目录结构

### 1. 直接打开使用（根目录，纯本地零 CDN 离线运行）
- `avengers-atlas.html` — 主交互关系图谱与叙事工程工作台（支持浏览/编辑模式、拖拽排版、保存与 PNG/SVG 导出、竖屏 3:4、全屏标题与「新博物」角标）
- `mg-asset-library.html` — 独立零 CDN 动态图形（MG）素材工作台
- `assets-manifest.json` — 动态/静态双版本 SVG 素材清单
- `mcu-avengers-research-v0.3.json` — 项目核心结构化数据（SSOT）

### 2. 文档手册（`docs/`）
- `docs/mcu-viewing-handbook.md` — 影迷观影手册
- `docs/mcu-narrative-engineering-handbook.md` — 叙事工程研究手册
- `docs/mcu-worldbuilding-research-report.md` — 世界观建构研究报告
- `docs/mcu-movies-douban-report.md` — MCU 电影豆瓣口碑与产能分析报告

### 3. 完整源码与资产（`source/`）
- `source/src/` — 前端源码（`index.html`、`styles.css`、`app.js`）
- `source/assets/standing-svg-minimal/` — 全部 106 个 `data-part` 语义分层静态立绘 SVG
- `source/assets/xinbowu-logo.png` — 「新博物」透明底频道 Logo
- `source/data/` — 派生图谱数据与 JSON Schema（`atlas.json`、`mcu-schema.json`、`assets-manifest.json`）
- `source/scripts/` — 本地构建与校验脚本（`build_offline.py`、`build_mg_workbench.py`、`validate_data.py`、`validate_mg_assets.mjs`）

## 本地二次开发与重新构建
在 `source/` 目录下执行：
```bash
python3 scripts/build_offline.py
python3 scripts/validate_data.py
node scripts/validate_mg_assets.mjs
```

## 归档信息（Gen HTML 工作区）
- 归档日期：2026-12-17
- 来源包：`C:/Users/12572/Downloads/mcu-atlas-project-archive-2026-12-17.zip`
- 本地路径：`output/mcu-atlas/`（130 个文件，与原包一致）
- 网页入口：`avengers-atlas.html`（主图谱）、`mg-asset-library.html`（MG 素材工作台）
- 部署入口（2026-12-17 发布）：https://mcu-atlas-64666.app.workbuddy.host/?sharecode=GCB6JWHLQ6 （主图谱 `avengers-atlas.html`，已验证可访问）
- GitHub 仓库：https://github.com/konjure233/mcu-atlas （public，main 分支，131 个文件含 Pages 入口 `index.html`）
- GitHub Pages：https://konjure233.github.io/mcu-atlas/ （根路径 `index.html` 自动跳转到主图谱；已验证入口与 `avengers-atlas.html` 均返回 200）
- 数据版本：`mcu-avengers-research-v0.3.json`（SSOT v0.3）
