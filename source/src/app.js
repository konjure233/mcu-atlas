(function () {
  "use strict";

  const DATA = window.__ATLAS_DATA__;
  const SVGS = window.__ATLAS_SVGS__ || {};

  const nodeMap = new Map(DATA.nodes.map((n) => [n.id, n]));
  const edgeMap = new Map(DATA.edges.map((e) => [e.id, e]));
  const workMap = new Map(DATA.works.map((w) => [w.id, w]));
  const universeMap = new Map(DATA.universes.map((u) => [u.id, u]));
  const regionMap = new Map(DATA.regions.map((r) => [r.id, r]));
  const evidenceMap = new Map(DATA.evidence.map((ev) => [ev.id, ev]));
  const briefMap = new Map(DATA.artwork_brief.map((ab) => [ab.node_id, ab]));

  const REGION_COLORS = {
    "original-six": "#1d4ed8",
    "avengers-next": "#0f766e",
    "mystic-cosmic": "#0369a1",
    "loki-antagonists": "#b91c1c",
    "wakanda-talokan": "#6d28d9",
    "new-avengers": "#374151",
    "fantastic-four": "#0284c7",
    "x-men": "#b45309",
  };

  const MOTION_PRESETS = {
    "tony-stark": { kind: "hover", label: "浮空充能" },
    "steve-rogers": { kind: "shield", label: "举盾戒备" },
    "thor": { kind: "strike", label: "战斧蓄势" },
    "bruce-banner": { kind: "power", label: "重拳蓄力" },
    "natasha-romanoff": { kind: "strike", label: "双棍警戒" },
    "clint-barton": { kind: "strike", label: "拉弓瞄准" },
    "nick-fury": { kind: "cloak", label: "风衣统帅" },
    "sam-wilson": { kind: "shield", label: "振翅举盾" },
    "bucky-barnes": { kind: "strike", label: "振金臂待战" },
    "wanda-maximoff": { kind: "hover", label: "混沌魔力" },
    "vision": { kind: "hover", label: "心灵悬浮" },
    "scott-lang": { kind: "agile", label: "皮姆脉冲" },
    "peter-parker": { kind: "agile", label: "蛛丝跃动" },
    "stephen-strange": { kind: "magic", label: "法阵旋动" },
    "loki-tva": { kind: "magic", label: "时间丝线" },
    "tchalla": { kind: "agile", label: "动能蓄积" },
    "shuri": { kind: "agile", label: "声波拳套" },
    "yelena-belova": { kind: "strike", label: "双棍突击" },
    "reed-richards": { kind: "stretch", label: "弹性伸展" },
    "erik-lehnsherr": { kind: "hover", label: "磁力悬浮" },
    "thanos": { kind: "power", label: "手套威压" },
    "victor-von-doom": { kind: "cloak", label: "斗篷威仪" },
    "ben-grimm": { kind: "power", label: "岩石重拳" },
    "scott-summers": { kind: "beam", label: "光束蓄力" },
    "loki-sacred": { kind: "strike", label: "权杖施压" },
    "peter-quill": { kind: "strike", label: "双枪戒备" },
    "nebula": { kind: "strike", label: "电棍警戒" },
    "namor": { kind: "hover", label: "羽翼腾空" },
    "bob-reynolds": { kind: "hover", label: "太阳悬浮" },
    "sue-storm": { kind: "magic", label: "隐形力场" },
    "charles-xavier": { kind: "beam", label: "心灵感应" },
    "ultron": { kind: "power", label: "猩红脉冲" },
    "peggy-carter": { kind: "cloak", label: "复古特工" },
    "james-rhodes": { kind: "power", label: "肩炮瞄准" },
    "hope-van-dyne": { kind: "hover", label: "黄蜂振翅" },
    "cassie-lang": { kind: "agile", label: "量子跃动" },
    "shang-chi": { kind: "magic", label: "十环环绕" },
    "joaquin-torres": { kind: "hover", label: "战翼滑翔" },
    "wong": { kind: "magic", label: "双法阵护体" },
    "carol-danvers": { kind: "hover", label: "双星充能" },
    "valkyrie": { kind: "strike", label: "龙牙挥剑" },
    "gamora": { kind: "strike", label: "弑神剑势" },
    "rocket": { kind: "strike", label: "重炮待发" },
    "groot": { kind: "power", label: "枝叶舒展" },
    "drax": { kind: "power", label: "双刃蓄势" },
    "mantis": { kind: "magic", label: "共情触角" },
    "okoye": { kind: "strike", label: "长矛戒备" },
    "mbaku": { kind: "power", label: "木杖顿地" },
    "namora": { kind: "strike", label: "海族长矛" },
    "john-walker": { kind: "shield", label: "举盾突击" },
    "alexei-shostakov": { kind: "shield", label: "红盾守护" },
    "ava-starr": { kind: "agile", label: "量子相位" },
    "johnny-storm": { kind: "hover", label: "烈焰升腾" },
    "hank-mccoy": { kind: "power", label: "野兽蓄力" },
    "kurt-wagner": { kind: "agile", label: "瞬移紫雾" },
    "raven-darkholme": { kind: "agile", label: "变形波纹" },
    "remy-lebeau": { kind: "cloak", label: "动能纸牌" },
    "pepper-potts": { kind: "hover", label: "救援浮空" },
    "phil-coulson": { kind: "cloak", label: "神盾亮证" },
    "happy-hogan": { kind: "cloak", label: "安保守护" },
    "pietro-maximoff": { kind: "agile", label: "极速残影" },
    "hank-pym": { kind: "magic", label: "皮姆微缩" },
    "odin": { kind: "power", label: "神王威仪" },
    "ancient-one": { kind: "magic", label: "秘术法阵" },
    "yondu": { kind: "strike", label: "哨箭巡航" },
    "red-skull": { kind: "cloak", label: "魔方威压" },
    "hela": { kind: "strike", label: "死灵剑势" },
    "erik-killmonger": { kind: "agile", label: "金豹突袭" },
    "vulture": { kind: "hover", label: "机械振翼" },
    "mysterio": { kind: "magic", label: "翡翠幻象" },
    "wade-wilson": { kind: "strike", label: "双刀待发" },
    "logan-wolverine": { kind: "strike", label: "钢爪出鞘" },
    "ororo-munroe": { kind: "hover", label: "雷电腾空" },
    "matt-murdock": { kind: "agile", label: "警棍戒备" },
    "kate-bishop": { kind: "strike", label: "紫弓瞄准" },
    "kamala-khan": { kind: "power", label: "硬光巨拳" },
    "monica-rambeau": { kind: "hover", label: "光子浮空" },
    "janet-van-dyne": { kind: "hover", label: "黄蜂振翅" },
    "jennifer-walters": { kind: "power", label: "伽马重击" },
    "jane-foster": { kind: "strike", label: "雷锤聚电" },
    "heimdall": { kind: "power", label: "彩虹剑势" },
    "marc-spector": { kind: "cloak", label: "月神披风" },
    "jean-grey": { kind: "hover", label: "凤凰之力" },
    "rogue-marie": { kind: "agile", label: "触碰吸能" },
    "bobby-drake": { kind: "magic", label: "寒冰冻结" },
    "piotr-rasputin": { kind: "power", label: "钢铁巨躯" },
    "laura-x23": { kind: "strike", label: "双爪突袭" },
    "peter-maximoff": { kind: "agile", label: "极速残影" },
    "tobey-peter": { kind: "agile", label: "蛛丝跃动" },
    "andrew-peter": { kind: "agile", label: "超凡腾跃" },
    "norman-osborn": { kind: "hover", label: "滑翔突袭" },
    "otto-octavius": { kind: "power", label: "机械触手" },
    "wilson-fisk": { kind: "power", label: "霸主威压" },
    "frank-castle": { kind: "strike", label: "战术戒备" },
    "kang-conqueror": { kind: "hover", label: "时间掌控" },
    "sylvie-laufeydottir": { kind: "strike", label: "附魔弯刀" },
    "mobius-m-mobius": { kind: "cloak", label: "时间巡查" },
    "agatha-harkness": { kind: "magic", label: "暗影女巫" },
    "america-chavez": { kind: "agile", label: "星门穿梭" },
    "billy-maximoff": { kind: "magic", label: "蓝色混沌" },
    "xu-wenwu": { kind: "magic", label: "蓝环宗师" },
    "high-evolutionary": { kind: "power", label: "重力脉冲" },
    "galactus": { kind: "power", label: "吞星巨神" },
    "sersi": { kind: "magic", label: "物质转化" },
  };

  const EDGE_STYLE = {
    team: { stroke: "#1d4ed8", dash: "", marker: "arrow-core" },
    family: { stroke: "#2563eb", dash: "", marker: "arrow-core" },
    ally: { stroke: "#0f766e", dash: "8,4", marker: "arrow-context" },
    mentor: { stroke: "#0f766e", dash: "8,4", marker: "arrow-context" },
    succession: { stroke: "#0f766e", dash: "8,4", marker: "arrow-context" },
    creation: { stroke: "#475569", dash: "8,4", marker: "arrow-context" },
    conflict: { stroke: "#b91c1c", dash: "4,3", marker: "arrow-conflict" },
    variant: { stroke: "#b45309", dash: "2,4", marker: "arrow-variant" },
    promo_observation: { stroke: "#6d28d9", dash: "10,4,2,4", marker: "arrow-promo" },
  };

  const LAYER_LABELS = {
    core: "复联正片",
    context: "MCU 背景",
    variant: "跨宇宙/变体",
    promo: "官方预告观察",
  };

  const KIND_LABELS = {
    released_work: "已发行正片/官方简介",
    official_promo: "官方预告/剧照",
    announced_cast: "官宣选角",
    release_info: "档期/版本信息",
  };

  const NON_SUPERHERO_TAGS = {
    "nick-fury": "神盾局",
    "peggy-carter": "神盾特工",
    "phil-coulson": "神盾特工",
    "happy-hogan": "配角",
    "odin": "神王",
    "okoye": "护卫将军",
    "mbaku": "部落首领",
    "namora": "海族战士",
    "cassie-lang": "亲属",
    "loki-sacred": "反派",
    "ultron": "反派",
    "thanos": "反派",
    "victor-von-doom": "反派",
    "red-skull": "反派",
    "hela": "反派",
    "erik-killmonger": "反派",
    "vulture": "反派",
    "mysterio": "反派",
    "namor": "对手/君主",
    "norman-osborn": "反派",
    "otto-octavius": "反派/盟友",
    "wilson-fisk": "反派",
    "kang-conqueror": "反派",
    "mobius-m-mobius": "TVA 探员",
    "agatha-harkness": "女巫/反英雄",
    "xu-wenwu": "宗师/反派",
    "high-evolutionary": "反派",
    "galactus": "宇宙巨神",
  };

  // Core Avengers-series figures & major villains who always render full SVG portraits/badges in single-movie views
  const CORE_SVG_NON_HEROES = new Set([
    "nick-fury",
    "loki-sacred",
    "thanos",
    "ultron",
    "victor-von-doom",
    "norman-osborn",
    "otto-octavius",
    "wilson-fisk",
    "kang-conqueror",
    "mobius-m-mobius",
    "agatha-harkness",
    "xu-wenwu",
    "high-evolutionary",
    "galactus",
  ]);

  function isSuperhero(nodeId) {
    return !Object.prototype.hasOwnProperty.call(NON_SUPERHERO_TAGS, nodeId);
  }

  const GRAPH_SAVE_KEY = "mcu_atlas_graph_saved_v1";
  const customNodeBios = new Map();
  const customEdgeLabels = new Map();
  let hasUnsavedGraphChanges = false;
  let activeAnnotationEdit = null; // { kind: "node"|"edge", id: string }

  function markGraphDirty(dirty) {
    hasUnsavedGraphChanges = Boolean(dirty);
    const saveBtn = document.getElementById("saveLayoutBtn");
    if (saveBtn) {
      saveBtn.classList.toggle("has-unsaved", hasUnsavedGraphChanges);
      saveBtn.textContent = hasUnsavedGraphChanges ? "💾 保存*" : "💾 保存";
    }
  }

  function getEdgeDisplayLabel(e) {
    if (customEdgeLabels.has(e.id)) return customEdgeLabels.get(e.id);
    return e.label || (DATA.edgeTypes && DATA.edgeTypes[e.type]) || "";
  }

  function getShortBio(node) {
    if (customNodeBios.has(node.id)) return customNodeBios.get(node.id);
    const raw = (node.role || node.detail || "").trim();
    if (!raw) return "";
    // Take the first concise phrase before slash / punctuation
    const first = raw.split(/[\/／，。；|]/)[0].trim();
    return first.length > 9 ? first.slice(0, 8) + "…" : first;
  }

  const FALLEN_IDS = new Set([
    "tony-stark", "natasha-romanoff", "vision", "pietro-maximoff", "tchalla",
    "loki-sacred", "heimdall", "odin", "ancient-one", "yondu", "jane-foster", "xu-wenwu", "phil-coulson"
  ]);
  const RETIRED_IDS = new Set(["steve-rogers", "peggy-carter", "clint-barton", "hank-pym", "janet-van-dyne"]);
  const DEFEATED_VILLAIN_IDS = new Set([
    "thanos", "ultron", "red-skull", "hela", "erik-killmonger", "mysterio", "high-evolutionary", "kang-conqueror"
  ]);

  function getCharacterStatus(node) {
    if (FALLEN_IDS.has(node.id)) return { label: "🕯️ 已牺牲 / 谢幕", cls: "status-fallen" };
    if (RETIRED_IDS.has(node.id)) return { label: "🌅 隐退 / 传承", cls: "status-retired" };
    if (DEFEATED_VILLAIN_IDS.has(node.id)) return { label: "⚡ 反派 / 已击败", cls: "status-defeated" };
    if (node.universe_id && node.universe_id !== "mcu-main") return { label: "🌀 跨宇宙 / 时间线", cls: "status-multiverse" };
    return { label: "🟢 主宇宙活跃", cls: "status-active" };
  }

  const EXTRA_STORY_ARCS = {
    stones: {
      title: "无限宝石集结史",
      steps: [
        { work_id: "cap-first-avenger-2011", title: "1. 空间宝石（宇宙魔方）现世", spoiler: false, text: "二战时期红骷髅夺取宇宙魔方，美队坠海后魔方由霍华德打捞并交予神盾局保管，开启无限宝石暗线。", node_ids: ["steve-rogers", "red-skull", "peggy-carter"], edge_ids: [], evidence_ids: [] },
        { work_id: "avengers-2012", title: "2. 空间与心灵双宝石汇聚纽约", spoiler: false, text: "灭霸将镶嵌心灵宝石的权杖交予洛基夺取宇宙魔方，初代复仇者集结挫败入侵，魔方带回阿斯加德。", node_ids: ["loki-sacred", "nick-fury", "tony-stark", "thor", "steve-rogers"], edge_ids: [], evidence_ids: [] },
        { work_id: "guardians-2014", title: "3. 力量宝石与银河护卫队集结", spoiler: false, text: "星爵等人在山达尔星夺回宇宙灵球（力量宝石），首次向观众系统揭示六颗无限宝石的宇宙起源。", node_ids: ["peter-quill", "gamora", "rocket", "groot", "drax", "thanos"], edge_ids: [], evidence_ids: [] },
        { work_id: "doctor-strange-2016", title: "4. 时间宝石与卡玛泰姬守护", spoiler: false, text: "史蒂芬·斯特兰奇掌握阿戈摩托之眼（时间宝石），以时间循环击退多玛姆，成为地球魔法防线枢纽。", node_ids: ["stephen-strange", "ancient-one", "wong"], edge_ids: [], evidence_ids: [] },
        { work_id: "avengers-infinity-war", title: "5. 六颗宝石聚齐与终极响指", spoiler: true, text: "灭霸接连夺取力量、空间、现实、灵魂（献祭卡魔拉）、时间与心灵（摧毁幻视）宝石，打响响指抹去半数生命。", node_ids: ["thanos", "gamora", "vision", "wanda-maximoff", "stephen-strange", "thor", "tony-stark"], edge_ids: [], evidence_ids: [] },
        { work_id: "avengers-endgame", title: "6. 时间劫持与钢铁侠终局响指", spoiler: true, text: "幸存复仇者穿越时空集齐六颗宝石逆转响指，托尼·斯塔克以凡人之躯打响终局响指，终结无限传奇。", node_ids: ["tony-stark", "steve-rogers", "natasha-romanoff", "clint-barton", "bruce-banner", "thanos"], edge_ids: [], evidence_ids: [] },
      ],
    },
    multiverse: {
      title: "多元宇宙与三代蜘蛛侠",
      steps: [
        { work_id: "loki-series", title: "1. TVA 崩塌与多元宇宙大裂变", spoiler: true, text: "2012 变体洛基与莫比乌斯、希尔薇抵达时间尽头，希尔薇刺杀遗留之人释放无数分支时间线，洛基最终化身为时间树守护者。", node_ids: ["loki-tva", "sylvie-laufeydottir", "mobius-m-mobius", "kang-conqueror"], edge_ids: ["edge-loki-sylvie", "edge-loki-mobius", "edge-loki-kang"], evidence_ids: [] },
        { work_id: "spider-man-no-way-home-2021", title: "2. 遗忘咒语失控与三代蜘蛛侠同框", spoiler: true, text: "奇异博士咒语撕裂多元宇宙，初代与超凡蜘蛛侠穿越至主宇宙，与荷兰弟版彼得联手对抗绿魔、治愈章鱼博士。", node_ids: ["peter-parker", "tobey-peter", "andrew-peter", "norman-osborn", "otto-octavius", "stephen-strange"], edge_ids: ["edge-nwh-peter-tobey", "edge-nwh-peter-andrew", "edge-nwh-peter-goblin"], evidence_ids: [] },
        { work_id: "doctor-strange-mom-2022", title: "3. 疯狂多元宇宙与光照会覆灭", spoiler: true, text: "受黑暗神书腐蚀的猩红女巫追杀美国小姐，奇异博士跨越 838 宇宙见证平行 X 教授与多元宇宙碰撞危机。", node_ids: ["stephen-strange", "wanda-maximoff", "america-chavez", "wong", "charles-xavier"], edge_ids: ["edge-mom-strange-america", "edge-mom-wanda-strange"], evidence_ids: [] },
        { work_id: "deadpool-wolverine-2024", title: "4. 虚空反抗军与福斯宇宙接入", spoiler: true, text: "死侍从 TVA 借来另一宇宙金刚狼，在虚空与 X-23、牌皇并肩突围，正式打通旧福斯变种人与 MCU 的叙事通道。", node_ids: ["wade-wilson", "logan-wolverine", "laura-x23", "remy-lebeau"], edge_ids: ["edge-dw-wade-logan", "edge-xmen-wade-laura", "edge-dw-wade-gambit"], evidence_ids: [] },
        { work_id: "avengers-doomsday", title: "5. 毁灭之日：多宇宙阵营集结", spoiler: false, text: "新老复仇者、雷霆特攻队*、复古地球神奇4侠与经典 X 战警面对维克多·冯·杜姆降临，进入多元宇宙传奇高潮。", node_ids: ["victor-von-doom", "sam-wilson", "reed-richards", "charles-xavier", "loki-tva", "yelena-belova"], edge_ids: [], evidence_ids: [] },
      ],
    },
    xmen: {
      title: "X 战警宇宙时间线",
      steps: [
        { work_id: "xmen-first-class-2011", title: "1. 1962 第一战：挚友决裂", spoiler: false, text: "古巴导弹危机中，青年查尔斯与埃里克从并肩招募变种人走向彻底决裂，魔形女与野兽各自站队。", node_ids: ["charles-xavier", "erik-lehnsherr", "raven-darkholme", "hank-mccoy"], edge_ids: ["e-xavier-magneto-rivalry", "edge-xmen-xavier-mystique", "edge-xmen-beast-mystique"], evidence_ids: [] },
        { work_id: "xmen-legacy-2000-2006", title: "2. 经典三部曲：泽维尔学院与凤凰危机", spoiler: false, text: "失忆的金刚狼护送小淘气进入泽维尔学院，与镭射眼、琴·格蕾、暴风女、冰人共同抵御万磁王与黑凤凰危机。", node_ids: ["logan-wolverine", "charles-xavier", "scott-summers", "jean-grey", "ororo-munroe", "rogue-marie", "bobby-drake", "erik-lehnsherr"], edge_ids: ["edge-xmen-cyclops-jean", "edge-xmen-logan-rogue", "edge-xmen-rogue-iceman"], evidence_ids: [] },
        { work_id: "xmen-days-of-future-past-2014", title: "3. 逆转未来：1973 改写哨兵末日", spoiler: true, text: "金刚狼意识穿越回 1973 年，联手年轻 X 教授、万磁王与超音速快银劫狱并阻止哨兵计划。", node_ids: ["logan-wolverine", "charles-xavier", "erik-lehnsherr", "peter-maximoff", "raven-darkholme", "hank-mccoy"], edge_ids: ["edge-xmen-magneto-quicksilver", "edge-xmen-logan-quicksilver"], evidence_ids: [] },
        { work_id: "logan-2017", title: "4. 金刚狼3：暮年护送 X-23", spoiler: true, text: "2029 年暮年罗根照料年迈 X 教授，并在生命终章拼死护送基因女儿劳拉（X-23）奔向自由。", node_ids: ["logan-wolverine", "charles-xavier", "laura-x23"], edge_ids: ["edge-xmen-logan-laura", "edge-xmen-xavier-laura"], evidence_ids: [] },
        { work_id: "deadpool-wolverine-2024", title: "5. 死侍与金刚狼：跨宇宙重逢", spoiler: true, text: "死侍与钢力士延续幽默基调，并与变体金刚狼、成长后的劳拉、牌皇共同守护宇宙锚点。", node_ids: ["wade-wilson", "logan-wolverine", "piotr-rasputin", "laura-x23", "remy-lebeau"], edge_ids: ["edge-dw-wade-logan", "edge-xmen-wade-colossus", "edge-xmen-wade-laura"], evidence_ids: [] },
      ],
    },
  };

  const ARTIFACTS_DATA = [
    {
      name: "空间宝石（宇宙魔方）",
      en: "Space Stone / Tesseract",
      color: "#2563eb",
      category: "无限宝石",
      steps: [
        { work_id: "cap-first-avenger-2011", holder: "红骷髅 → 霍华德·斯塔克", note: "二战九头蛇用来制造能量武器，后沉入海底被打捞。" },
        { work_id: "captain-marvel-2019", holder: "玛-威尔 → 噬元兽 → 神盾局", note: "1995 年为卡罗尔赋予光速引擎能量，后交回尼克·弗瑞保管。" },
        { work_id: "avengers-2012", holder: "洛基 → 索尔（阿斯加德）", note: "洛基开启纽约传送门，战后由索尔带回阿斯加德宝库。" },
        { work_id: "avengers-infinity-war", holder: "洛基 → 灭霸", note: "洛基在阿斯加德毁灭时偷出魔方，最终被灭霸捏碎镶入手套。" },
      ],
    },
    {
      name: "心灵宝石（权杖 → 幻视）",
      en: "Mind Stone",
      color: "#eab308",
      category: "无限宝石",
      steps: [
        { work_id: "avengers-2012", holder: "灭霸 → 洛基 → 九头蛇", note: "藏于齐塔瑞权杖中，纽约之战后落入斯特拉克男爵之手。" },
        { work_id: "avengers-age-of-ultron", holder: "奥创 → 幻视", note: "赋能旺达与快银，后被镶嵌在幻视额头成为其生命核心。" },
        { work_id: "avengers-infinity-war", holder: "幻视 → 灭霸", note: "灭霸逆转时间从幻视额头硬生生拔出，集齐全部六颗宝石。" },
      ],
    },
    {
      name: "现实宝石（以太粒子）",
      en: "Reality Stone / Aether",
      color: "#dc2626",
      category: "无限宝石",
      steps: [
        { work_id: "thor-dark-world-2013", holder: "简·福斯特 → 收藏家", note: "液态以太粒子寄宿简体内，击败黑暗精灵后交予收藏家保管。" },
        { work_id: "avengers-infinity-war", holder: "收藏家 → 灭霸", note: "灭霸血洗虚无知地夺走现实宝石，用幻象伏击银河护卫队。" },
      ],
    },
    {
      name: "力量宝石（宇宙灵球）",
      en: "Power Stone / Orb",
      color: "#9333ea",
      category: "无限宝石",
      steps: [
        { work_id: "guardians-2014", holder: "星爵 → 罗南 → 新星军团", note: "银护手拉手共抗毁灭级能量击败罗南，交山达尔星保管。" },
        { work_id: "avengers-infinity-war", holder: "灭霸（首颗入手）", note: "灭霸屠戮山达尔星夺取力量宝石，成为手套上第一颗宝石。" },
      ],
    },
    {
      name: "时间宝石（阿戈摩托之眼）",
      en: "Time Stone / Eye of Agamotto",
      color: "#16a34a",
      category: "无限宝石",
      steps: [
        { work_id: "doctor-strange-2016", holder: "古一 → 奇异博士", note: "奇异博士用以制造时间循环逼退多玛姆，守护地球圣殿。" },
        { work_id: "avengers-infinity-war", holder: "奇异博士 → 灭霸", note: "奇异博士窥见唯一胜率，在泰坦星主动交出宝石换取托尼存活。" },
      ],
    },
    {
      name: "灵魂宝石（沃米尔）",
      en: "Soul Stone",
      color: "#ea580c",
      category: "无限宝石",
      steps: [
        { work_id: "avengers-infinity-war", holder: "红骷髅看守 → 灭霸", note: "需以挚爱之魂换取，灭霸含泪献祭卡魔拉获得灵魂宝石。" },
        { work_id: "avengers-endgame", holder: "娜塔莎献祭 → 鹰眼", note: "2014 时间线中黑寡妇舍身跃下悬崖，助鹰眼带回逆转关键。" },
      ],
    },
    {
      name: "十环神器（Ten Rings）",
      en: "The Ten Rings",
      color: "#0284c7",
      category: "多元宇宙神器",
      steps: [
        { work_id: "shang-chi-2021", holder: "徐文武 → 尚气", note: "赋予文武千年寿元与蓝光神力，传给尚气后转为金光并向宇宙深处发射神秘信标。" },
      ],
    },
    {
      name: "量子手环（Quantum Bands）",
      en: "Quantum Bands",
      color: "#a855f7",
      category: "多元宇宙神器",
      steps: [
        { work_id: "the-marvels-2023", holder: "卡玛拉·汗（惊奇少女）", note: "激发硬光超能力并能撕裂宇宙跳跃点，导致莫妮卡·兰博坠入 X 战警平行宇宙。" },
      ],
    },
    {
      name: "黑暗神书（Darkhold）",
      en: "The Darkhold",
      color: "#991b1b",
      category: "多元宇宙神器",
      steps: [
        { work_id: "wandavision-2021", holder: "阿加莎 → 旺达", note: "记载猩红女巫预言的黑魔法典籍，西景镇之战后落入旺达手中。" },
        { work_id: "doctor-strange-mom-2022", holder: "旺达摧毁全宇宙副本", note: "诱发梦行附身与多元宇宙危机，最终随旺达坍塌万达戈尔山一并毁灭。" },
      ],
    },
  ];


  const state = {
    activeTab: "graph",
    heroesOnly: false,
    showNodeDesc: true,
    showEdgeLabels: true,
    canvasMode: "browse",
    isRatio34: false,
    isFullscreen: false,
    workFilter: "all",
    regionFilter: "all",
    universeFilter: "all",
    edgeTypeFilter: "all",
    searchQuery: "",
    viewMode: "portrait",
    showPromoLayer: false,
    selectedNodeId: null,
    selectedEdgeId: null,
    activeTourIndex: null,
    tourMode: "arcs",
    activeArc: "avengers",
    revealSpoilers: true,
    galleryBg: "light",
    galleryMotion: true,
    gallerySearch: "",
    galleryRegion: "all",
    galleryUniverse: "all",
    galleryStatus: "all",
    tlSort: "release",
    tlSearch: "",
    tlSaga: "all",
    tlPhase: "all",
    tlTier: "all",
    tlScore: "all",
    tlType: "all",
    watchedWorks: new Set(),
    spoilerSafeMode: false,
    theme: "light",
    pathFrom: "",
    pathTo: "",
    activePathNodes: null,
    activePathEdges: null,
    searchDdIndex: -1,
    currentPositions: DATA.layouts.positions,
    modalNodeId: null,
    modalDark: false,
    transform: { x: 0, y: 0, scale: 1 },
    activeViewBox: { w: 2240, h: 1140 },
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("已复制链接到剪贴板"),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("已复制链接到剪贴板");
    } catch (_e) {
      showToast("当前环境限制剪贴板，请手动复制地址栏");
    }
    document.body.removeChild(ta);
  }

  function matchesSearch(node, q) {
    if (!q) return true;
    const needle = q.trim().toLowerCase();
    if (!needle) return true;
    if (node.label.toLowerCase().includes(needle)) return true;
    if (node.english.toLowerCase().includes(needle)) return true;
    if (node.id.toLowerCase().includes(needle)) return true;
    return (node.search_aliases || []).some((a) => a.toLowerCase().includes(needle));
  }

  function isContextWork(workId) {
    const w = workMap.get(workId);
    return w && w.series_no === null;
  }

  function isSingleWorkFilter(wf) {
    return Boolean(wf && wf !== "all" && wf !== "context" && !wf.startsWith("saga:"));
  }

  function matchesWorkScope(workIds, wf) {
    if (wf === "all") return true;
    if (wf === "context") return workIds.some(isContextWork);
    if (wf === "saga:infinity") {
      return workIds.some((wid) => {
        const w = workMap.get(wid);
        return w && w.saga === "infinity";
      });
    }
    if (wf === "saga:multiverse") {
      return workIds.some((wid) => {
        const w = workMap.get(wid);
        return w && w.saga === "multiverse";
      });
    }
    if (wf === "saga:xmen") {
      return workIds.some((wid) => {
        if (wid === "deadpool-wolverine-2024") return true;
        const w = workMap.get(wid);
        return w && w.saga === "legacy";
      });
    }
    return workIds.includes(wf);
  }

  function getFilteredData() {
    const tourStep = state.activeTourIndex !== null ? getActiveTourSteps()[state.activeTourIndex] : null;
    const tourNodes = tourStep ? new Set(tourStep.node_ids) : null;
    const tourEdges = tourStep ? new Set(tourStep.edge_ids) : null;

    const visibleNodeIds = new Set();
    for (const n of DATA.nodes) {
      if (state.heroesOnly && !isSuperhero(n.id)) continue;
      if (state.regionFilter !== "all" && !n.regions.includes(state.regionFilter)) continue;
      if (state.universeFilter !== "all" && n.universe_id !== state.universeFilter) continue;
      if (!matchesSearch(n, state.searchQuery)) continue;
      const wids = n.appearances.map((a) => a.work_id);
      if (state.spoilerSafeMode && !wids.some((wid) => state.watchedWorks.has(wid))) continue;
      if (!matchesWorkScope(wids, state.workFilter)) continue;
      visibleNodeIds.add(n.id);
    }

    const visibleEdges = [];
    for (const e of DATA.edges) {
      if (e.layer === "promo" && !state.showPromoLayer && state.workFilter !== "avengers-doomsday") continue;
      if (state.spoilerSafeMode && !e.work_ids.some((wid) => state.watchedWorks.has(wid))) continue;
      if (state.edgeTypeFilter !== "all" && e.type !== state.edgeTypeFilter) continue;
      if (!visibleNodeIds.has(e.nodes[0]) || !visibleNodeIds.has(e.nodes[1])) continue;
      if (state.workFilter !== "all") {
        if (state.workFilter === "context") {
          if (e.layer !== "context" && !e.work_ids.some(isContextWork)) continue;
        } else if (!matchesWorkScope(e.work_ids, state.workFilter)) {
          continue;
        }
      }
      visibleEdges.push(e);
    }

    return { visibleNodeIds, visibleEdges, tourNodes, tourEdges };
  }

  function applyTransform() {
    const g = document.getElementById("viewportGroup");
    const { x, y, scale } = state.transform;
    g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`);
  }

  const customNodePositions = new Map();


  function buildExportableGraphSvg() {
    const srcSvg = document.getElementById("graphSvg");
    if (!srcSvg) return null;
    const vbW = (state.activeViewBox && state.activeViewBox.w) || 2240;
    const vbH = (state.activeViewBox && state.activeViewBox.h) || 1240;
    const cs = getComputedStyle(document.documentElement);
    const colSurface = (cs.getPropertyValue("--surface") || "#ffffff").trim();
    const colSurfaceAlt = (cs.getPropertyValue("--surface-alt") || "#f8fafc").trim();
    const colInk = (cs.getPropertyValue("--ink") || "#0f172a").trim();
    const colMuted = (cs.getPropertyValue("--ink-muted") || "#475569").trim();
    const colBorder = (cs.getPropertyValue("--border") || "#cbd5e1").trim();
    const colAccent = (cs.getPropertyValue("--accent") || "#1d4ed8").trim();
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    const clone = srcSvg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
    clone.setAttribute("width", String(vbW));
    clone.setAttribute("height", String(vbH));
    clone.setAttribute("viewBox", `0 0 ${vbW} ${vbH}`);

    // Reset pan/zoom transform on export so full diagram is framed cleanly
    const vg = clone.querySelector("#viewportGroup");
    if (vg) vg.setAttribute("transform", "translate(0, 0) scale(1)");

    // Resolve CSS styles directly inside exported SVG so PNG/Illustrator match 1:1
    const styleEl = document.createElementNS("http://www.w3.org/2000/svg", "style");
    styleEl.textContent = `
      text { font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif; }
      .graph-region-rect { fill: ${colSurfaceAlt}; stroke: ${colBorder}; stroke-width: 1.5; rx: 14; opacity: 0.72; }
      .graph-region-title { font-size: 16px; font-weight: 800; fill: ${colInk}; }
      .graph-region-sub { font-size: 11px; fill: ${colMuted}; }
      .graph-edge-hit { fill: none; stroke: transparent; }
      .graph-edge { fill: none; stroke-linecap: round; opacity: 0.85; }
      .graph-edge.dimmed { opacity: 0.14; }
      .graph-edge-label { font-size: 10.5px; font-weight: 700; fill: ${colInk}; paint-order: stroke; stroke: ${colSurface}; stroke-width: 4px; stroke-linejoin: round; }
      .graph-edge-label.dimmed { opacity: 0.14; }
      .graph-node.dimmed { opacity: 0.18; }
      .graph-node-hit { fill: transparent; }
      .graph-node-label { font-size: 11.5px; font-weight: 800; fill: ${colInk}; text-anchor: middle; }
      .graph-node-label-halo { paint-order: stroke; stroke: ${colSurface}; stroke-width: 4px; stroke-linejoin: round; }
      .graph-node-sub { font-size: 8.8px; font-weight: 600; fill: ${colMuted}; }
      .graph-node-sub-halo { paint-order: stroke; stroke: ${colSurface}; stroke-width: 3.5px; stroke-linejoin: round; }
      .graph-namebox-bg { fill: ${colSurface}; stroke: ${colBorder}; stroke-width: 1.4; }
      .graph-namebox-tag { font-size: 9.5px; fill: ${colMuted}; text-anchor: middle; }
      .graph-poster-title { font-size: 38px; font-weight: 900; fill: ${colInk}; letter-spacing: 2px; }
      .graph-poster-rule { fill: ${colAccent}; opacity: 0.88; }
    `;
    const defs = clone.querySelector("defs");
    if (defs) defs.appendChild(styleEl);
    else clone.insertBefore(styleEl, clone.firstChild);

    // Background fill rect
    const bgRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bgRect.setAttribute("x", "0");
    bgRect.setAttribute("y", "0");
    bgRect.setAttribute("width", String(vbW));
    bgRect.setAttribute("height", String(vbH));
    bgRect.setAttribute("fill", colSurface);
    clone.insertBefore(bgRect, clone.firstChild);

    // Ensure poster main title is present in exported 3:4 / single-movie images if not already rendered
    if (!clone.querySelector(".graph-poster-header")) {
      const titleText = getCanvasTitle();
      const titleG = document.createElementNS("http://www.w3.org/2000/svg", "g");
      titleG.setAttribute("class", "graph-poster-header");
      const tEl = document.createElementNS("http://www.w3.org/2000/svg", "text");
      tEl.setAttribute("class", "graph-poster-title");
      tEl.setAttribute("x", String(vbW / 2));
      tEl.setAttribute("y", state.isRatio34 ? "62" : "46");
      tEl.setAttribute("text-anchor", "middle");
      tEl.setAttribute("style", `font-size:${state.isRatio34 ? 34 : 28}px;font-weight:900;fill:${colInk};`);
      tEl.textContent = titleText;
      titleG.appendChild(tEl);
      clone.appendChild(titleG);
    }

    // Stamp 新博物 channel logo & name at top-right corner of exported image
    const logoImgEl = document.querySelector(".site-channel-brand .channel-brand-logo");
    if (logoImgEl && logoImgEl.getAttribute("src")) {
      const badgeW = 122;
      const badgeH = 40;
      const bx = vbW - badgeW - 22;
      const by = 18;
      const bg = document.createElementNS("http://www.w3.org/2000/svg", "g");
      const pill = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      pill.setAttribute("x", String(bx));
      pill.setAttribute("y", String(by));
      pill.setAttribute("width", String(badgeW));
      pill.setAttribute("height", String(badgeH));
      pill.setAttribute("rx", "20");
      pill.setAttribute("fill", isDark ? "#1e293b" : "#ffffff");
      pill.setAttribute("stroke", colBorder);
      pill.setAttribute("stroke-width", "1.2");
      bg.appendChild(pill);

      const imgNode = document.createElementNS("http://www.w3.org/2000/svg", "image");
      imgNode.setAttribute("href", logoImgEl.getAttribute("src"));
      imgNode.setAttribute("x", String(bx + 10));
      imgNode.setAttribute("y", String(by + 6));
      imgNode.setAttribute("width", "28");
      imgNode.setAttribute("height", "28");
      if (isDark) imgNode.setAttribute("style", "filter:invert(1);");
      bg.appendChild(imgNode);

      const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
      txt.setAttribute("x", String(bx + 46));
      txt.setAttribute("y", String(by + 26));
      txt.setAttribute("style", `font-size:16px;font-weight:900;fill:${colInk};letter-spacing:1.5px;`);
      txt.textContent = "新博物";
      bg.appendChild(txt);
      clone.appendChild(bg);
    }

    const svgStr = new XMLSerializer().serializeToString(clone);
    return { svgStr, vbW, vbH, filenameBase: getCanvasTitle().replace(/[\/:*?"<>|\s]+/g, "_") };
  }

  function exportGraphAsSvg() {
    const built = buildExportableGraphSvg();
    if (!built) return;
    const blob = new Blob([built.svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${built.filenameBase}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(`已导出矢量图：${built.filenameBase}.svg`);
  }

  async function exportGraphAsPng() {
    const built = buildExportableGraphSvg();
    if (!built) return;
    showToast("正在渲染高清 2× PNG 图片...");
    try {
      const scale = built.vbW > 1800 ? 1.5 : 2;
      const w = Math.round(built.vbW * scale);
      const h = Math.round(built.vbH * scale);
      const img = await loadImageFromSvg(built.svgStr);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("PNG encode failed");
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${built.filenameBase}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(`已导出高清图片：${built.filenameBase}.png（${w}×${h}）`);
    } catch (_err) {
      showToast("PNG 导出受限，已自动切换为导出矢量 SVG");
      exportGraphAsSvg();
    }
  }

  function saveGraphLayoutAndAnnotations() {
    const payload = {
      version: 1,
      savedAt: new Date().toISOString(),
      positions: Object.fromEntries(customNodePositions.entries()),
      nodeBios: Object.fromEntries(customNodeBios.entries()),
      edgeLabels: Object.fromEntries(customEdgeLabels.entries()),
      showNodeDesc: state.showNodeDesc,
      showEdgeLabels: state.showEdgeLabels,
    };
    let persisted = false;
    try {
      localStorage.setItem(GRAPH_SAVE_KEY, JSON.stringify(payload));
      persisted = true;
    } catch (_e) {}
    markGraphDirty(false);
    const posCount = customNodePositions.size;
    const annoCount = customNodeBios.size + customEdgeLabels.size;
    showToast(
      persisted
        ? `已保存当前图谱（${posCount} 个节点位置 · ${annoCount} 条自定义标注，刷新自动恢复）`
        : `已在当前会话保存（${posCount} 个节点位置 · ${annoCount} 条自定义标注）`
    );
  }

  function loadSavedGraphLayoutAndAnnotations() {
    try {
      const raw = localStorage.getItem(GRAPH_SAVE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;
      if (parsed.positions && typeof parsed.positions === "object") {
        for (const [k, v] of Object.entries(parsed.positions)) {
          if (v && typeof v.x === "number" && typeof v.y === "number") {
            customNodePositions.set(k, { x: v.x, y: v.y });
          }
        }
      }
      if (parsed.nodeBios && typeof parsed.nodeBios === "object") {
        for (const [k, v] of Object.entries(parsed.nodeBios)) {
          if (typeof v === "string") customNodeBios.set(k, v);
        }
      }
      if (parsed.edgeLabels && typeof parsed.edgeLabels === "object") {
        for (const [k, v] of Object.entries(parsed.edgeLabels)) {
          if (typeof v === "string") customEdgeLabels.set(k, v);
        }
      }
      if (typeof parsed.showNodeDesc === "boolean") state.showNodeDesc = parsed.showNodeDesc;
      if (typeof parsed.showEdgeLabels === "boolean") state.showEdgeLabels = parsed.showEdgeLabels;
      const descToggle = document.getElementById("showDescToggle");
      if (descToggle) descToggle.checked = state.showNodeDesc;
      const edgeToggle = document.getElementById("showEdgeLabelsToggle");
      if (edgeToggle) edgeToggle.checked = state.showEdgeLabels;
    } catch (_e) {}
  }
  let lastRenderedEdges = [];

  function getCurrentLayoutKey() {
    const isOv =
      state.workFilter === "all" &&
      state.regionFilter === "all" &&
      state.universeFilter === "all" &&
      state.edgeTypeFilter === "all" &&
      !state.heroesOnly &&
      !state.spoilerSafeMode &&
      !state.searchQuery.trim();
    const ratioTag = state.isRatio34 ? ":34" : "";
    return (isOv ? "overview" : `focus:${state.workFilter}:${state.regionFilter}:${state.universeFilter}:${state.heroesOnly ? 1 : 0}`) + ratioTag;
  }

  function resetView() {
    const hadCustom = customNodePositions.size > 0;
    if (hadCustom) { customNodePositions.clear(); markGraphDirty(true); }
    state.transform = { x: 0, y: 0, scale: 1 };
    if (hadCustom) {
      renderGraph();
      showToast("已复位画布视角与全部节点位置");
    } else {
      applyTransform();
    }
  }

  function zoomBy(factor, cx, cy) {
    const prev = state.transform.scale;
    const next = Math.max(0.45, Math.min(2.4, prev * factor));
    const ratio = next / prev;
    const originX = cx !== undefined ? cx : state.activeViewBox.w / 2;
    const originY = cy !== undefined ? cy : state.activeViewBox.h / 2;
    state.transform.x = originX - (originX - state.transform.x) * ratio;
    state.transform.y = originY - (originY - state.transform.y) * ratio;
    state.transform.scale = next;
    applyTransform();
  }

  function centerOnNode(nodeId) {
    const pos = state.currentPositions && state.currentPositions[nodeId];
    if (!pos) return;
    const targetScale = state.activeViewBox.w > 1600 ? 1.45 : 1.18;
    state.transform.scale = targetScale;
    state.transform.x = state.activeViewBox.w / 2 - pos.x * targetScale;
    state.transform.y = state.activeViewBox.h / 2 - pos.y * targetScale;
    applyTransform();
  }

  const AVENGERS_TITLE_MAP = {
    "avengers-2012": "复仇者联盟1关系图谱",
    "avengers-age-of-ultron": "复仇者联盟2：奥创纪元关系图谱",
    "avengers-infinity-war": "复仇者联盟3：无限战争关系图谱",
    "avengers-endgame": "复仇者联盟4：终局之战关系图谱",
    "avengers-doomsday": "复仇者联盟5：毁灭之日关系图谱",
  };

  function getCanvasTitle() {
    const wf = state.workFilter;
    if (AVENGERS_TITLE_MAP[wf]) return AVENGERS_TITLE_MAP[wf];
    if (isSingleWorkFilter(wf)) {
      const w = workMap.get(wf);
      return w ? `${w.zh}关系图谱` : "漫威电影宇宙关系图谱";
    }
    if (wf === "saga:infinity") return "无限传奇关系图谱";
    if (wf === "saga:multiverse") return "多元宇宙传奇关系图谱";
    if (wf === "saga:xmen") return "X 战警与旧福斯宇宙关系图谱";
    if (wf === "context") return "跨片背景人物关系图谱";
    return "漫威电影宇宙关系图谱";
  }

  function computeOverviewPortrait34Layout() {
    const vbW = 1200;
    const vbH = 1600;
    const topMargin = state.isFullscreen ? 112 : 28;
    const bottomMargin = 24;
    const padX = 28;
    const gapX = 20;
    const gapY = 18;
    const cols = 2;
    const rows = 4;
    const boxW = (vbW - padX * 2 - gapX) / cols;
    const boxH = (vbH - topMargin - bottomMargin - gapY * (rows - 1)) / rows;

    const regionBoxes = {};
    const positions = {};
    const byRegion = new Map();
    for (const r of DATA.regions) byRegion.set(r.id, []);
    for (const n of DATA.nodes) {
      const r0 = n.regions[0];
      if (byRegion.has(r0)) byRegion.get(r0).push(n);
    }

    DATA.regions.forEach((r, idx) => {
      const rr = Math.floor(idx / cols);
      const cc = idx % cols;
      const bx = padX + cc * (boxW + gapX);
      const by = topMargin + rr * (boxH + gapY);
      regionBoxes[r.id] = { x: bx, y: by, w: boxW, h: boxH };

      const list = byRegion.get(r.id) || [];
      const count = list.length;
      if (count === 0) return;
      const innerCols = count <= 4 ? count : count <= 8 ? 4 : count <= 15 ? 5 : 6;
      const innerRows = Math.ceil(count / innerCols);
      const innerPadX = 54;
      const innerPadTop = 86;
      const innerPadBottom = 38;
      const usableW = Math.max(40, boxW - innerPadX * 2);
      const usableH = Math.max(40, boxH - innerPadTop - innerPadBottom);
      const stepX = innerCols > 1 ? usableW / (innerCols - 1) : 0;
      const stepY = innerRows > 1 ? usableH / (innerRows - 1) : 0;

      list.forEach((n, i) => {
        const gr = Math.floor(i / innerCols);
        const gc = i % innerCols;
        const rowItems = Math.min(innerCols, count - gr * innerCols);
        const rowOffset = ((innerCols - rowItems) * stepX) / 2;
        positions[n.id] = {
          x: innerCols === 1 ? bx + boxW / 2 : bx + innerPadX + gc * stepX + rowOffset,
          y: innerRows === 1 ? by + innerPadTop + usableH / 2 : by + innerPadTop + gr * stepY,
        };
      });
    });

    return { positions, regionBoxes, vbW, vbH };
  }

  function computeFocusedLayout(visibleNodeIds) {
    const visibleList = DATA.nodes.filter((n) => visibleNodeIds.has(n.id));
    const count = visibleList.length;
    const positions = {};

    const isAntagonist = (n) =>
      n.regions.includes("loki-antagonists") ||
      ["thanos", "loki-sacred", "ultron", "victor-von-doom", "red-skull", "kang-conqueror"].includes(n.id);

    // Dedicated vertical 3:4 uniform layout (900 x 1200)
    if (state.isRatio34) {
      const vbW = 900;
      const vbH = 1200;
      if (count === 0) return { positions, vbW, vbH };
      if (count === 1) {
        positions[visibleList[0].id] = { x: vbW / 2, y: vbH / 2 };
        return { positions, vbW, vbH };
      }

      const topY = state.isFullscreen ? 196 : 138;
      const bottomY = 1095;
      const padX = count <= 14 ? 110 : 84;
      const usableW = vbW - padX * 2;
      const antagonists = visibleList.filter(isAntagonist);
      const others = visibleList.filter((n) => !isAntagonist(n));

      if (count <= 20 && antagonists.length > 0 && others.length > 0) {
        const heroCols = others.length <= 6 ? 3 : others.length <= 12 ? 3 : 4;
        const heroRows = Math.ceil(others.length / heroCols);
        const antCols = Math.min(4, antagonists.length);
        const antRows = Math.ceil(antagonists.length / antCols);
        const totalRows = heroRows + antRows;
        const stepY = totalRows > 1 ? (bottomY - topY) / (totalRows - 1) : 0;

        others.forEach((n, i) => {
          const r = Math.floor(i / heroCols);
          const c = i % heroCols;
          const rowItems = Math.min(heroCols, others.length - r * heroCols);
          const rowStepX = rowItems > 1 ? usableW / (rowItems - 1) : 0;
          positions[n.id] = {
            x: rowItems === 1 ? vbW / 2 : padX + c * rowStepX,
            y: topY + r * stepY,
          };
        });

        antagonists.forEach((n, i) => {
          const r = heroRows + Math.floor(i / antCols);
          const c = i % antCols;
          const rowItems = Math.min(antCols, antagonists.length - Math.floor(i / antCols) * antCols);
          const antUsableW = rowItems === 2 ? usableW * 0.56 : usableW * 0.84;
          const antStartX = (vbW - antUsableW) / 2;
          const rowStepX = rowItems > 1 ? antUsableW / (rowItems - 1) : 0;
          positions[n.id] = {
            x: rowItems === 1 ? vbW / 2 : antStartX + c * rowStepX,
            y: topY + r * stepY,
          };
        });
        return { positions, vbW, vbH };
      }

      const cols = count <= 6 ? 2 : count <= 16 ? 4 : count <= 30 ? 5 : 6;
      const rows = Math.ceil(count / cols);
      const stepY = rows > 1 ? (bottomY - topY) / (rows - 1) : 0;
      visibleList.forEach((n, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const rowItems = Math.min(cols, count - r * cols);
        const rowStepX = rowItems > 1 ? usableW / (rowItems - 1) : 0;
        positions[n.id] = {
          x: rowItems === 1 ? vbW / 2 : padX + c * rowStepX,
          y: rows === 1 ? (topY + bottomY) / 2 : topY + r * stepY,
        };
      });
      return { positions, vbW, vbH };
    }

    // Landscape layouts
    if (count === 0) {
      return { positions, vbW: 1160, vbH: 600 };
    }
    if (count === 1) {
      positions[visibleList[0].id] = { x: 460, y: 260 };
      return { positions, vbW: 920, vbH: 520 };
    }

    const antagonists = visibleList.filter(isAntagonist);
    const others = visibleList.filter((n) => !isAntagonist(n));
    if (count <= 16 && antagonists.length > 0 && others.length > 0) {
      const heroCols = others.length <= 3 ? others.length : others.length <= 8 ? Math.ceil(others.length / 2) : Math.ceil(others.length / 3);
      const heroRows = Math.ceil(others.length / heroCols);
      const stepX = 205;
      const stepY = 205;
      const padX = 135;
      const padY = 120;
      others.forEach((n, i) => {
        const r = Math.floor(i / heroCols);
        const c = i % heroCols;
        const rowItems = Math.min(heroCols, others.length - r * heroCols);
        const rowOffset = ((heroCols - rowItems) * stepX) / 2;
        positions[n.id] = {
          x: padX + c * stepX + rowOffset,
          y: padY + r * stepY,
        };
      });
      const heroBlockRight = padX + (heroCols - 1) * stepX;
      const antX = heroBlockRight + 245;
      const totalH = Math.max(1, heroRows - 1) * stepY;
      antagonists.forEach((n, i) => {
        const y =
          antagonists.length === 1
            ? padY + totalH / 2
            : padY + (i * totalH) / Math.max(1, antagonists.length - 1);
        positions[n.id] = { x: antX, y };
      });
      const vbW = Math.max(960, antX + padX);
      const vbH = Math.max(540, padY * 2 + totalH);
      return { positions, vbW, vbH };
    }

    const cols = count <= 4 ? count : count <= 12 ? Math.min(4, count) : count <= 24 ? 6 : 8;
    const rows = Math.ceil(count / cols);
    const stepX = count <= 12 ? 215 : 188;
    const stepY = count <= 12 ? 210 : 180;
    const padX = 125;
    const padY = 115;
    visibleList.forEach((n, i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const rowItems = Math.min(cols, count - r * cols);
      const rowOffset = ((cols - rowItems) * stepX) / 2;
      positions[n.id] = {
        x: padX + c * stepX + rowOffset,
        y: padY + r * stepY,
      };
    });
    const vbW = Math.max(960, padX * 2 + (cols - 1) * stepX);
    const vbH = Math.max(540, padY * 2 + (rows - 1) * stepY);
    return { positions, vbW, vbH };
  }

  const avatarUriCache = new Map();
  function getAvatarDataUri(nodeId) {
    if (avatarUriCache.has(nodeId)) return avatarUriCache.get(nodeId);
    const raw = SVGS[nodeId];
    if (!raw) return "";
    let vb = "146 36 228 228";
    if (nodeId === "rocket") {
      vb = "156 238 208 208";
    } else if (["loki-sacred", "loki-tva", "hela", "yondu", "logan-wolverine", "heimdall", "jane-foster", "matt-murdock"].includes(nodeId)) {
      vb = "138 8 244 244";
    } else if (["bruce-banner", "thanos", "ben-grimm", "ultron", "groot", "mbaku", "hank-mccoy"].includes(nodeId)) {
      vb = "136 34 248 248";
    }
    const cropped = raw.replace(/viewBox="[^"]+"/, `viewBox="${vb}"`);
    const uri = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(cropped);
    avatarUriCache.set(nodeId, uri);
    return uri;
  }

  function renderGraph() {
    const vg = document.getElementById("viewportGroup");
    const { visibleNodeIds, visibleEdges, tourNodes, tourEdges } = getFilteredData();

    const spoilerBanner = document.getElementById("spoilerSafeBanner");
    if (spoilerBanner) {
      if (state.spoilerSafeMode) {
        spoilerBanner.classList.add("visible");
        const watchedN = state.watchedWorks.size;
        document.getElementById("spoilerSafeBannerText").innerHTML =
          watchedN === 0
            ? `<strong>防剧透模式已开启</strong>：你尚未在「MCU 时间轴」标记任何已看作品，当前已隐藏所有含剧透的人物与关系。`
            : `<strong>防剧透模式已开启</strong>：当前仅展示你已标记看过的 <strong>${watchedN}</strong> 部作品对应的人物与关系，未看作品剧情已自动隐藏。`;
      } else {
        spoilerBanner.classList.remove("visible");
      }
    }

    const banner = document.getElementById("doomsdayBanner");
    if (state.workFilter === "avengers-doomsday" || state.showPromoLayer) {
      banner.classList.add("visible");
    } else {
      banner.classList.remove("visible");
    }

    const movieStrip = document.getElementById("activeMovieStrip");
    if (movieStrip) {
      const activeWork = isSingleWorkFilter(state.workFilter) ? workMap.get(state.workFilter) : null;
      if (activeWork) {
        const dScore =
          typeof activeWork.douban_score === "number"
            ? `<span class="badge ${activeWork.douban_score >= 7.5 ? "douban-high" : activeWork.douban_score >= 6.0 ? "douban-mid" : "douban-low"}">豆瓣 ${esc(activeWork.douban_label)}</span>`
            : activeWork.douban_label
              ? `<span class="badge douban-tbd">${esc(activeWork.douban_label)}</span>`
              : "";
        movieStrip.innerHTML =
          `<div class="active-movie-main">` +
            `<div class="active-movie-title">` +
              `<span>${esc(activeWork.zh)}</span>` +
              `<span style="font-weight:500;color:var(--ink-muted);font-size:12.5px;">${esc(activeWork.en)} (${esc(activeWork.release_year)})</span>` +
              `<span class="badge">阶段 ${esc(activeWork.phase)} · ${esc(activeWork.in_universe_era || activeWork.release_year)}</span>` +
              dScore +
            `</div>` +
            `<div class="active-movie-desc">${esc(activeWork.synopsis || activeWork.release_note || "")}</div>` +
          `</div>` +
          `<div style="display:flex;gap:6px;flex-shrink:0;">` +
            `<button class="btn-outline" id="stripTimelineBtn" style="padding:4px 9px;font-size:12px;" type="button">在时间轴查看</button>` +
            `<button class="btn-outline" id="stripOverviewBtn" style="padding:4px 9px;font-size:12px;" type="button">回到总览</button>` +
          `</div>`;
        movieStrip.classList.add("visible");
        document.getElementById("stripTimelineBtn").addEventListener("click", () => jumpToTimelineWork(activeWork.id));
        document.getElementById("stripOverviewBtn").addEventListener("click", () => {
          state.workFilter = "all";
          state.activeTourIndex = null;
          document.getElementById("tourStrip").classList.remove("active");
          syncFilterControls();
          resetView();
          clearSelection();
        });
      } else {
        movieStrip.classList.remove("visible");
        movieStrip.innerHTML = "";
      }
    }

    // Highlight sets when a path, node, edge, or tour step is selected
    const focusNodes = new Set();
    const focusEdges = new Set();
    let hasFocus = false;

    if (state.activePathNodes && state.activePathNodes.size > 0) {
      hasFocus = true;
      state.activePathNodes.forEach((id) => focusNodes.add(id));
      if (state.activePathEdges) state.activePathEdges.forEach((id) => focusEdges.add(id));
    } else if (state.selectedNodeId && visibleNodeIds.has(state.selectedNodeId)) {
      hasFocus = true;
      focusNodes.add(state.selectedNodeId);
      for (const e of visibleEdges) {
        if (e.nodes[0] === state.selectedNodeId || e.nodes[1] === state.selectedNodeId) {
          focusEdges.add(e.id);
          focusNodes.add(e.nodes[0]);
          focusNodes.add(e.nodes[1]);
        }
      }
    } else if (state.selectedEdgeId) {
      const selEdge = visibleEdges.find((e) => e.id === state.selectedEdgeId);
      if (selEdge) {
        hasFocus = true;
        focusEdges.add(selEdge.id);
        focusNodes.add(selEdge.nodes[0]);
        focusNodes.add(selEdge.nodes[1]);
      }
    } else if (tourNodes) {
      hasFocus = true;
      tourNodes.forEach((id) => focusNodes.add(id));
      tourEdges.forEach((id) => focusEdges.add(id));
    }

    const isOverviewMode =
      state.workFilter === "all" &&
      state.regionFilter === "all" &&
      state.universeFilter === "all" &&
      !state.spoilerSafeMode &&
      !state.searchQuery.trim();

    let activePositions = DATA.layouts.positions;
    let activeRegionBoxes = DATA.layouts.regions;
    const svgEl = document.getElementById("graphSvg");
    if (isOverviewMode) {
      if (state.isRatio34) {
        const ov34 = computeOverviewPortrait34Layout();
        activePositions = ov34.positions;
        activeRegionBoxes = ov34.regionBoxes;
        state.activeViewBox = { w: ov34.vbW, h: ov34.vbH };
        svgEl.setAttribute("viewBox", `0 0 ${ov34.vbW} ${ov34.vbH}`);
      } else {
        const ovVb = DATA.layouts.viewBox || [0, 0, 2240, 1240];
        state.activeViewBox = { w: ovVb[2], h: ovVb[3] };
        svgEl.setAttribute("viewBox", `0 0 ${ovVb[2]} ${ovVb[3]}`);
      }
    } else {
      const focused = computeFocusedLayout(visibleNodeIds);
      activePositions = focused.positions;
      state.activeViewBox = { w: focused.vbW, h: focused.vbH };
      svgEl.setAttribute("viewBox", `0 0 ${focused.vbW} ${focused.vbH}`);
    }
    const lkey = getCurrentLayoutKey();
    const mergedPositions = {};
    for (const [nid, p] of Object.entries(activePositions)) {
      const custom = customNodePositions.get(`${lkey}::${nid}`);
      mergedPositions[nid] = custom ? { x: custom.x, y: custom.y } : { x: p.x, y: p.y };
    }
    activePositions = mergedPositions;
    state.currentPositions = activePositions;
    lastRenderedEdges = visibleEdges;

    const parts = [];

    // 0. Centered bold poster main title in Fullscreen 3:4 mode
    if (state.isRatio34 && state.isFullscreen) {
      const titleText = getCanvasTitle();
      const titleX = state.activeViewBox.w / 2;
      const titleY = isOverviewMode ? 68 : 74;
      const ruleW = Math.min(state.activeViewBox.w * 0.42, Math.max(160, titleText.length * 22));
      parts.push(
        `<g class="graph-poster-header">` +
          `<text class="graph-poster-title" x="${titleX}" y="${titleY}" text-anchor="middle">${esc(titleText)}</text>` +
          `<rect class="graph-poster-rule" x="${titleX - ruleW / 2}" y="${titleY + 14}" width="${ruleW}" height="4" rx="2"/>` +
        `</g>`
      );
    }

    // 1. Regions (only shown in full Overview mode; hidden in single-movie / filtered views)
    if (isOverviewMode) {
      for (const r of DATA.regions) {
        const box = activeRegionBoxes[r.id];
        if (!box) continue;
        const accent = REGION_COLORS[r.id] || "#475569";
        parts.push(
          `<g class="graph-region">` +
            `<rect class="graph-region-rect" x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}"/>` +
            `<rect x="${box.x}" y="${box.y}" width="6" height="42" rx="3" fill="${accent}"/>` +
            `<text class="graph-region-title" x="${box.x + 16}" y="${box.y + 24}">${esc(r.title)}</text>` +
            `<text class="graph-region-sub" x="${box.x + 16}" y="${box.y + 40}">${esc(r.description.slice(0, 34))}</text>` +
          `</g>`
        );
      }
    }

    // 2. Edges
    const pairCount = new Map();
    for (const e of visibleEdges) {
      const key = [e.nodes[0], e.nodes[1]].sort().join("|");
      const idx = pairCount.get(key) || 0;
      pairCount.set(key, idx + 1);

      const p1 = activePositions[e.nodes[0]];
      const p2 = activePositions[e.nodes[1]];
      if (!p1 || !p2) continue;

      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.hypot(dx, dy) || 1;
      const isLongHoriz = Math.abs(dy) < 22 && Math.abs(dx) > 260;
      const baseCurve = isLongHoriz ? 64 : 18;
      const offset = (idx % 2 === 0 ? 1 : -1) * (baseCurve + Math.floor(idx / 2) * 28);
      const mx = (p1.x + p2.x) / 2 - (dy / dist) * offset;
      const my = (p1.y + p2.y) / 2 + (dx / dist) * offset;

      // Trim start/end slightly so arrow sits cleanly outside node card
      const trim = state.viewMode === "portrait" ? 42 : 30;
      const sx = p1.x + (dx / dist) * Math.min(trim, dist * 0.3);
      const sy = p1.y + (dy / dist) * Math.min(trim, dist * 0.3);
      const ex = p2.x - (dx / dist) * Math.min(trim, dist * 0.3);
      const ey = p2.y - (dy / dist) * Math.min(trim, dist * 0.3);

      const st = EDGE_STYLE[e.type] || EDGE_STYLE.ally;
      const dimmed = hasFocus && !focusEdges.has(e.id);
      const isSelected = state.selectedEdgeId === e.id;
      const strokeW = isSelected ? 3.5 : hasFocus && focusEdges.has(e.id) ? 2.8 : 1.9;
      const markerAttr = e.directed ? ` marker-end="url(#${st.marker})"` : "";
      const dashAttr = st.dash ? ` stroke-dasharray="${st.dash}"` : "";
      const dPath = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;

      parts.push(
        `<g data-edge-id="${esc(e.id)}">` +
          `<path class="graph-edge-hit" d="${dPath}"/>` +
          `<path class="graph-edge${dimmed ? " dimmed" : ""}" d="${dPath}" stroke="${st.stroke}" stroke-width="${strokeW}"${dashAttr}${markerAttr}/>` +
          ((state.showEdgeLabels || (hasFocus && focusEdges.has(e.id)))
            ? (() => {
                const bx = 0.25 * sx + 0.5 * mx + 0.25 * ex;
                const by = 0.25 * sy + 0.5 * my + 0.25 * ey;
                const rawLbl = getEdgeDisplayLabel(e);
                const shortLbl = (!hasFocus && visibleEdges.length > 45 && rawLbl.length > 6) ? rawLbl.slice(0, 6) + "…" : rawLbl;
                return `<text class="graph-edge-label${dimmed ? " dimmed" : ""}" x="${bx.toFixed(1)}" y="${(by - 3).toFixed(1)}" text-anchor="middle">${esc(shortLbl)}</text>`;
              })()
            : "") +
        `</g>`
      );
    }

    // 3. Nodes (both Portrait and Badge modes cover the full visible node set at fixed positions)
    for (const n of DATA.nodes) {
      if (!visibleNodeIds.has(n.id)) continue;
      const pos = activePositions[n.id];
      if (!pos) continue;
      const dimmed = hasFocus && !focusNodes.has(n.id);
      const isSel = state.selectedNodeId === n.id;
      const isHi = hasFocus && focusNodes.has(n.id) && !isSel;
      const cls = `graph-node${isSel ? " selected" : ""}${isHi ? " highlighted" : ""}${dimmed ? " dimmed" : ""}`;
      const accent = REGION_COLORS[n.regions[0]] || "#475569";
      const hasSvg = Boolean(SVGS[n.id]);
      const initials = n.label.slice(0, 2);

      const renderAsNameBox = !hasSvg;

      const shortBio = getShortBio(n);
      if (renderAsNameBox) {
        const tagText = NON_SUPERHERO_TAGS[n.id] || shortBio;
        const shortName = n.label.length > 7 ? n.label.slice(0, 7) + "…" : n.label;
        const boxH = state.showNodeDesc ? 44 : 32;
        const boxY = state.showNodeDesc ? -22 : -16;
        parts.push(
          `<g class="${cls}" data-node-id="${esc(n.id)}" transform="translate(${pos.x}, ${pos.y})" tabindex="0" role="button" aria-label="${esc(n.label)}">` +
            `<rect class="graph-namebox-bg" x="-52" y="${boxY}" width="104" height="${boxH}" rx="9"/>` +
            `<rect x="-52" y="${boxY}" width="5" height="${boxH}" rx="2.5" fill="${accent}"/>` +
            `<text class="graph-node-label" x="2" y="${state.showNodeDesc ? -1 : 4}" style="font-size:12px;">${esc(shortName)}</text>` +
            (state.showNodeDesc ? `<text class="graph-namebox-tag" x="2" y="14">${esc(tagText)}</text>` : "") +
          `</g>`
        );
      } else if (state.viewMode === "portrait") {
        // v2.0 Frameless floating standing portrait + centered name + left-aligned wrapped bio
        const encoded = hasSvg ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(SVGS[n.id]) : "";
        const visual = hasSvg
          ? `<image href="${encoded}" x="-32" y="-62" width="64" height="84" preserveAspectRatio="xMidYMid meet"/>`
          : `<circle cx="0" cy="-22" r="18" fill="${accent}" opacity="0.18"/><text x="0" y="-17" text-anchor="middle" font-size="11" font-weight="800" fill="${accent}">${esc(initials)}</text>`;
        const dispName = n.label.length > 7 ? n.label.slice(0, 7) + "…" : n.label;
        const bioLine1 = shortBio ? shortBio.slice(0, 10) : "";
        const bioLine2 = shortBio && shortBio.length > 10 ? shortBio.slice(10, 19) + (shortBio.length > 19 ? "…" : "") : "";
        const namePillW = Math.max(48, dispName.length * 12 + 14);
        parts.push(
          `<g class="${cls}" data-node-id="${esc(n.id)}" transform="translate(${pos.x}, ${pos.y})" tabindex="0" role="button" aria-label="${esc(n.label)}">` +
            `<rect class="graph-node-hit" x="-44" y="-62" width="88" height="114"/>` +
            (isSel ? `<ellipse cx="0" cy="-20" rx="34" ry="42" fill="${accent}" opacity="0.12"/>` : "") +
            visual +
            (isSel ? `<rect class="graph-name-pill" x="${-namePillW / 2}" y="19" width="${namePillW}" height="18" rx="9" fill="${accent}"/>` : "") +
            `<text class="graph-node-label ${isSel ? "" : "graph-node-label-halo"}" x="0" y="32" style="${isSel ? "fill:#ffffff;" : ""}">${esc(dispName)}</text>` +
            (state.showNodeDesc && bioLine1 ? `<text class="graph-node-sub graph-node-sub-halo" x="-38" y="45" style="text-anchor:start;font-size:8.8px;">${esc(bioLine1)}</text>` : "") +
            (state.showNodeDesc && bioLine2 ? `<text class="graph-node-sub graph-node-sub-halo" x="-38" y="55" style="text-anchor:start;font-size:8.8px;">${esc(bioLine2)}</text>` : "") +
          `</g>`
        );
      } else {
        // v2.0 Frameless floating 48x48 circular avatar + glow halo + centered name + left-aligned bio
        const avatarInner = hasSvg
          ? `<image href="${getAvatarDataUri(n.id)}" x="-24" y="-32" width="48" height="48" clip-path="url(#badgeAvatarClip)" preserveAspectRatio="xMidYMid slice"/>`
          : `<text x="0" y="-3" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}">${esc(initials)}</text>`;
        const dispName = n.label.length > 7 ? n.label.slice(0, 7) + "…" : n.label;
        const bioLine1 = shortBio ? shortBio.slice(0, 10) : "";
        const bioLine2 = shortBio && shortBio.length > 10 ? shortBio.slice(10, 19) + (shortBio.length > 19 ? "…" : "") : "";
        const namePillW = Math.max(46, dispName.length * 11.5 + 14);
        parts.push(
          `<g class="${cls}" data-node-id="${esc(n.id)}" transform="translate(${pos.x}, ${pos.y})" tabindex="0" role="button" aria-label="${esc(n.label)}">` +
            `<rect class="graph-node-hit" x="-42" y="-36" width="84" height="90"/>` +
            (isSel ? `<circle cx="0" cy="-8" r="30" fill="${accent}" opacity="0.2"/>` : "") +
            `<circle cx="0" cy="-8" r="24" fill="${state.theme === "dark" ? "#1e293b" : "#f8fafc"}"/>` +
            avatarInner +
            `<circle class="graph-node-ring" cx="0" cy="-8" r="24" style="fill:none;stroke:${accent};stroke-width:${isSel ? 3.5 : 2.2};"/>` +
            (isSel ? `<rect class="graph-name-pill" x="${-namePillW / 2}" y="19" width="${namePillW}" height="17" rx="8.5" fill="${accent}"/>` : "") +
            `<text class="graph-node-label ${isSel ? "" : "graph-node-label-halo"}" x="0" y="31.5" style="font-size:11px;${isSel ? "fill:#ffffff;" : ""}">${esc(dispName)}</text>` +
            (state.showNodeDesc && bioLine1 ? `<text class="graph-node-sub graph-node-sub-halo" x="-36" y="44" style="text-anchor:start;font-size:8.6px;">${esc(bioLine1)}</text>` : "") +
            (state.showNodeDesc && bioLine2 ? `<text class="graph-node-sub graph-node-sub-halo" x="-36" y="53.5" style="text-anchor:start;font-size:8.6px;">${esc(bioLine2)}</text>` : "") +
          `</g>`
        );
      }
    }

    vg.innerHTML = parts.join("");
    applyTransform();

    const verifiedVisible = Array.from(visibleNodeIds).filter((id) => Boolean(SVGS[id])).length;
    document.getElementById("graphStats").textContent =
      `当前显示 ${visibleNodeIds.size} / ${DATA.nodes.length} 位人物 · ${visibleEdges.length} 条关系` +
      (state.heroesOnly ? " · 简版（仅超英）" : "") +
      (state.spoilerSafeMode ? " · 防剧透已开启" : "") +
      (state.showPromoLayer ? " · 已开启复联5预告观察层" : " · 预告观察层默认隐藏");
  }

  function renderEvidenceBlock(evidenceIds) {
    return (evidenceIds || [])
      .map((eid) => {
        const ev = evidenceMap.get(eid);
        if (!ev) return "";
        const src = DATA.sources[ev.source_id];
        return (
          `<div class="evidence-box">` +
            `<div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:4px;">` +
              `<span class="badge">${esc(KIND_LABELS[ev.kind] || ev.kind)}</span>` +
              `<span style="color:var(--ink-muted);font-size:11.5px;">${esc(ev.edition)}</span>` +
            `</div>` +
            `<div><strong>依据：</strong>${esc(ev.claim)}</div>` +
            `<div style="color:var(--ink-muted);margin-top:3px;">定位：${esc(ev.locator)}（${esc(ev.read_scope)}）</div>` +
            `<div style="color:var(--ink-muted);font-size:11.5px;">边界：${esc(ev.limit)}</div>` +
            (src ? `<div style="margin-top:4px;"><a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">查看出处：${esc(src.title)} (${esc(src.publisher)}) ↗</a></div>` : "") +
          `</div>`
        );
      })
      .join("");
  }

  function renderDetailDrawer() {
    const el = document.getElementById("detailDrawer");
    if (state.selectedNodeId) {
      const n = nodeMap.get(state.selectedNodeId);
      if (!n) return;
      const univ = universeMap.get(n.universe_id);
      const brief = briefMap.get(n.id);
      const hasSvg = Boolean(SVGS[n.id]);
      const connected = DATA.edges.filter(
        (e) => (e.nodes[0] === n.id || e.nodes[1] === n.id) && (e.layer !== "promo" || state.showPromoLayer)
      );

      const allEvIds = Array.from(new Set(n.appearances.flatMap((a) => a.evidence_ids)));
      const thumbHtml = hasSvg
        ? SVGS[n.id]
        : `<div style="text-align:center;color:#64748b;font-size:12px;">角色档案</div>`;

      el.innerHTML =
        `<div class="detail-head">` +
          `<div class="detail-thumb">${thumbHtml}</div>` +
          `<div style="min-width:0;flex:1;">` +
            `<h3 class="detail-name">${esc(n.label)}</h3>` +
            `<div class="detail-en">${esc(n.english)}</div>` +
            `<div class="badge-row">` +
              
              `<span class="badge">${esc(univ ? univ.label : "待核宇宙")}</span>` +
            `</div>` +
          `</div>` +
        `</div>` +
        `<div style="font-size:13px;color:var(--ink-muted);margin-bottom:6px;"><strong>定位：</strong>${esc(n.role)}</div>` +
        `<p style="margin:6px 0 10px;font-size:13.5px;">${esc(n.detail)}</p>` +
        `<div class="detail-actions">` +
          `<button class="btn-outline" id="copyDeepLinkBtn" type="button">复制人物深链接</button>` +
          (hasSvg ? `<button class="btn-outline" id="openInGalleryBtn" type="button">图鉴大图 / 下载 SVG</button>` : "") +
          `<button class="btn-outline" id="backOverviewBtn" type="button">回到总览</button>` +
        `</div>` +
        `<div class="detail-section">` +
          `<h4>关联关系（${connected.length}）</h4>` +
          `<div class="edge-list">` +
            (connected.length
              ? connected
                  .map((e) => {
                    const otherId = e.nodes[0] === n.id ? e.nodes[1] : e.nodes[0];
                    const other = nodeMap.get(otherId);
                    const dirMark = e.directed ? (e.nodes[0] === n.id ? "→" : "←") : "↔";
                    return (
                      `<button class="edge-chip" data-select-edge="${esc(e.id)}" type="button">` +
                        `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
                          `<strong>${dirMark} ${esc(other ? other.label : otherId)} · ${esc(e.label)}</strong>` +
                          `<span class="badge ${esc(e.layer)}">${esc(LAYER_LABELS[e.layer] || e.layer)}</span>` +
                        `</div>` +
                        `<div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">${esc(e.scope)}</div>` +
                      `</button>`
                    );
                  })
                  .join("")
              : `<div style="color:var(--ink-muted);font-size:12.5px;">当前筛选下暂无可见关系（可尝试开启“复联5预告观察”或切回总览）。</div>`) +
          `</div>` +
        `</div>` +
        `<div class="detail-section">` +
          `<h4>参演与版本范围（${n.appearances.length}）</h4>` +
          `<div class="badge-row">` +
            n.appearances
              .map((a) => {
                const w = workMap.get(a.work_id);
                return `<button class="appearance-btn" data-jump-timeline="${esc(a.work_id)}" type="button" title="在 MCU 时间轴中查看">${esc(w ? w.zh : a.work_id)}（${esc(a.edition)}） ↗</button>`;
              })
              .join("") +
          `</div>` +
        `</div>` +
        `<div class="detail-section">` +
          `<h4>出处与证据（${allEvIds.length}）</h4>` +
          renderEvidenceBlock(allEvIds) +
        `</div>`;

      document.getElementById("copyDeepLinkBtn").addEventListener("click", () => {
        const url = `${window.location.href.split("#")[0]}#node=${encodeURIComponent(n.id)}`;
        try {
          window.history.replaceState(null, "", `#node=${encodeURIComponent(n.id)}`);
        } catch (_e) {}
        copyText(url);
      });
      const openGal = document.getElementById("openInGalleryBtn");
      if (openGal) {
        openGal.addEventListener("click", () => openGalleryModal(n.id));
      }
      document.getElementById("backOverviewBtn").addEventListener("click", clearSelection);
      el.querySelectorAll("[data-select-edge]").forEach((btn) => {
        btn.addEventListener("click", () => selectEdge(btn.getAttribute("data-select-edge")));
      });
      el.querySelectorAll("[data-jump-timeline]").forEach((btn) => {
        btn.addEventListener("click", () => jumpToTimelineWork(btn.getAttribute("data-jump-timeline")));
      });
      return;
    }

    if (state.selectedEdgeId) {
      const e = edgeMap.get(state.selectedEdgeId);
      if (!e) return;
      const n1 = nodeMap.get(e.nodes[0]);
      const n2 = nodeMap.get(e.nodes[1]);
      const dirText = e.directed ? "有向关系（起点 → 终点）" : "无向关系（双向）";

      el.innerHTML =
        `<div class="badge-row" style="margin-bottom:8px;">` +
          `<span class="badge ${esc(e.layer)}">${esc(LAYER_LABELS[e.layer] || e.layer)}</span>` +
          `<span class="badge">${esc(DATA.edgeTypes[e.type] || e.type)}</span>` +
          `<span class="badge">${dirText}</span>` +
        `</div>` +
        `<h3 class="detail-name">${esc(e.label)}</h3>` +
        `<div style="font-size:13.5px;margin:8px 0;">` +
          `<button class="btn-outline" data-jump-node="${esc(n1.id)}" type="button">${esc(n1.label)}</button>` +
          `<span style="margin:0 8px;font-weight:700;">${e.directed ? "→" : "↔"}</span>` +
          `<button class="btn-outline" data-jump-node="${esc(n2.id)}" type="button">${esc(n2.label)}</button>` +
        `</div>` +
        `<p style="font-size:13.5px;margin:10px 0;">${esc(e.summary)}</p>` +
        `<div style="font-size:12.5px;color:var(--ink-muted);margin-bottom:10px;"><strong>适用范围：</strong>${esc(e.scope)}</div>` +
        `<div class="detail-actions">` +
          `<button class="btn-outline" id="backOverviewEdgeBtn" type="button">回到总览</button>` +
        `</div>` +
        `<div class="detail-section">` +
          `<h4>关系出处证据（${e.evidence_ids.length}）</h4>` +
          renderEvidenceBlock(e.evidence_ids) +
        `</div>`;

      document.getElementById("backOverviewEdgeBtn").addEventListener("click", clearSelection);
      el.querySelectorAll("[data-jump-node]").forEach((btn) => {
        btn.addEventListener("click", () => selectNode(btn.getAttribute("data-jump-node")));
      });
      return;
    }

    el.innerHTML =
      `<div class="detail-empty">` +
        `<h3 style="margin-top:0;">人物与关系详情</h3>` +
        `<p>点击画布中的任意<strong>人物节点</strong>或<strong>关系连线</strong>，即可查看所属宇宙、参演作品、关联边与可点击的官方出处。</p>` +
        `<p>当前图谱收录 <strong>${DATA.nodes.length}</strong> 位漫威角色、<strong>${DATA.edges.length}</strong> 条人物关系与 <strong>${DATA.works.length}</strong> 部影视作品档案。</p>` +
        `<p>提示：托尼·斯塔克与毁灭博士虽同由小罗伯特·唐尼饰演，但依据官方声明严格独立建档且无剧情连线。</p>` +
      `</div>`;
  }

  function selectNode(nodeId) {
    state.activePathNodes = null;
    state.activePathEdges = null;
    state.selectedNodeId = nodeId;
    state.selectedEdgeId = null;
    try {
      window.history.replaceState(null, "", `#node=${encodeURIComponent(nodeId)}`);
    } catch (_e) {}
    renderGraph();
    renderDetailDrawer();
  }

  function selectEdge(edgeId) {
    state.activePathNodes = null;
    state.activePathEdges = null;
    state.selectedEdgeId = edgeId;
    state.selectedNodeId = null;
    renderGraph();
    renderDetailDrawer();
  }

  function clearSelection() {
    state.activePathNodes = null;
    state.activePathEdges = null;
    const prs = document.getElementById("pathResultStrip");
    if (prs) { prs.classList.remove("visible"); prs.innerHTML = ""; }
    state.selectedNodeId = null;
    state.selectedEdgeId = null;
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (_e) {}
    renderGraph();
    renderDetailDrawer();
  }

  function getActiveTourSteps() {
    if (state.activeArc === "avengers" || !EXTRA_STORY_ARCS[state.activeArc]) return DATA.tour;
    return EXTRA_STORY_ARCS[state.activeArc].steps;
  }

  function startTourStep(idx) {
    const steps = getActiveTourSteps();
    if (idx < 0 || idx >= steps.length) return;
    state.activeTourIndex = idx;
    state.selectedNodeId = null;
    state.selectedEdgeId = null;
    const step = steps[idx];
    // Reset restrictive filters so all tour nodes/edges are visible
    state.workFilter = "all";
    state.regionFilter = "all";
    state.universeFilter = "all";
    state.edgeTypeFilter = "all";
    state.searchQuery = "";
    if (step.work_id === "avengers-doomsday") {
      state.showPromoLayer = true;
    }
    syncFilterControls();
    switchTab("graph");
    document.getElementById("tourStrip").classList.add("active");
    document.getElementById("tourStripTitle").textContent = step.title;
    document.getElementById("tourStripText").textContent = step.text;
    renderGraph();
    renderDetailDrawer();
  }

  function exitTour() {
    state.activeTourIndex = null;
    document.getElementById("tourStrip").classList.remove("active");
    renderGraph();
  }

  function renderArtifactsView() {
    const wrap = document.getElementById("artifactsGrid");
    if (!wrap) return;
    wrap.innerHTML = ARTIFACTS_DATA.map((art) => {
      return (
        `<article class="artifact-card" style="border-top-color:${art.color};">` +
          `<div class="artifact-head">` +
            `<h3 class="artifact-title"><span class="artifact-dot" style="background:${art.color};color:${art.color};"></span>${esc(art.name)}</h3>` +
            `<span class="badge">${esc(art.category)}</span>` +
          `</div>` +
          `<div style="font-size:12px;color:var(--ink-muted);margin-top:-6px;">${esc(art.en)}</div>` +
          `<div class="artifact-steps">` +
            art.steps.map((st) => {
              const w = workMap.get(st.work_id);
              const wLabel = w ? `${w.zh} (${w.release_year})` : st.work_id;
              return (
                `<div class="artifact-step">` +
                  `<div><button class="artifact-step-movie" data-art-work="${esc(st.work_id)}" type="button">${esc(wLabel)} ↗</button><strong>${esc(st.holder)}</strong></div>` +
                  `<div style="color:var(--ink-muted);margin-top:2px;">${esc(st.note)}</div>` +
                `</div>`
              );
            }).join("") +
          `</div>` +
        `</article>`
      );
    }).join("");
    wrap.querySelectorAll("[data-art-work]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wid = btn.getAttribute("data-art-work");
        state.workFilter = wid;
        state.activeTourIndex = null;
        state.selectedNodeId = null;
        state.selectedEdgeId = null;
        switchTab("graph");
        syncFilterControls();
        resetView();
        renderGraph();
        renderDetailDrawer();
      });
    });
  }

  function renderTourView() {
    const arcPills = document.getElementById("tourArcPills");
    const grid = document.getElementById("tourGrid");
    const artGrid = document.getElementById("artifactsGrid");
    const arcsBtn = document.getElementById("tourModeArcsBtn");
    const artBtn = document.getElementById("tourModeArtifactsBtn");

    if (arcsBtn) arcsBtn.classList.toggle("active", state.tourMode === "arcs");
    if (artBtn) artBtn.classList.toggle("active", state.tourMode === "artifacts");

    if (state.tourMode === "artifacts") {
      if (arcPills) arcPills.style.display = "none";
      grid.style.display = "none";
      if (artGrid) {
        artGrid.style.display = "grid";
        renderArtifactsView();
      }
      return;
    }

    if (arcPills) {
      arcPills.style.display = "flex";
      const arcDefs = [
        { id: "avengers", label: "复联 1–5 主线" },
        { id: "stones", label: "无限宝石集结史" },
        { id: "multiverse", label: "多元宇宙与三代蜘蛛侠" },
        { id: "xmen", label: "X 战警宇宙时间线" },
      ];
      arcPills.innerHTML = arcDefs
        .map((a) => `<button class="work-pill${state.activeArc === a.id ? " active" : ""}" data-arc="${a.id}" type="button">${esc(a.label)}</button>`)
        .join("");
      arcPills.querySelectorAll("[data-arc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeArc = btn.getAttribute("data-arc");
          renderTourView();
        });
      });
    }

    grid.style.display = "grid";
    if (artGrid) artGrid.style.display = "none";

    grid.innerHTML = getActiveTourSteps()
      .map((step, idx) => {
        const w = workMap.get(step.work_id);
        const lockedByProgress = state.spoilerSafeMode && step.spoiler && !state.watchedWorks.has(step.work_id);
        const blurCls = lockedByProgress || (step.spoiler && !state.revealSpoilers) ? "spoiler-blur" : "";
        return (
          `<article class="tour-card">` +
            `<div>` +
              `<div class="badge-row" style="margin-bottom:6px;">` +
                `<span class="badge core">${esc(w ? w.zh : step.work_id)}</span>` +
                (lockedByProgress
                  ? `<span class="badge variant">未看·已防剧透</span>`
                  : step.spoiler
                    ? `<span class="badge variant">含正片剧透</span>`
                    : `<span class="badge verified">无剧透 / 公开前情</span>`) +
              `</div>` +
              `<h3>${esc(step.title)}</h3>` +
              `<p class="${blurCls}" style="margin:6px 0;font-size:13.5px;color:var(--ink-muted);">${esc(step.text)}</p>` +
              `<div style="font-size:12px;color:var(--ink-muted);">涉及 ${step.node_ids.length} 位人物 · ${step.edge_ids.length} 条关键关系 · ${step.evidence_ids.length} 条出处</div>` +
            `</div>` +
            `<div style="display:flex;gap:6px;flex-wrap:wrap;">` +
              (lockedByProgress
                ? `<button class="btn-outline" data-tour-unlock="${esc(step.work_id)}" type="button">标记已看并解锁</button>`
                : "") +
              `<button class="btn-primary" data-tour-start="${idx}" type="button">在关系图中定位此步骤</button>` +
            `</div>` +
          `</article>`
        );
      })
      .join("");

    grid.querySelectorAll("[data-tour-start]").forEach((btn) => {
      btn.addEventListener("click", () => startTourStep(Number(btn.getAttribute("data-tour-start"))));
    });
    grid.querySelectorAll("[data-tour-unlock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wid = btn.getAttribute("data-tour-unlock");
        state.watchedWorks.add(wid);
        saveWatchedWorks();
        renderTourView();
        renderTimeline();
        renderGraph();
        showToast("已标记为已看并解锁导览");
      });
    });
  }

  function downloadSvg(nodeId) {
    const raw = SVGS[nodeId];
    if (!raw) {
      showToast("该角色暂无立绘 SVG");
      return;
    }
    const blob = new Blob([raw], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${nodeId}-standing.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`已下载 ${nodeId}-standing.svg`);
  }


  function encodeGif89a(framesRgba, width, height, delayCs) {
    const colorCounts = new Map();
    const f0 = framesRgba[0];
    for (let i = 0; i < f0.length; i += 4) {
      const key = (f0[i] << 16) | (f0[i + 1] << 8) | f0[i + 2];
      colorCounts.set(key, (colorCounts.get(key) || 0) + 1);
    }
    const topColors = Array.from(colorCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 128)
      .map(([k]) => [(k >> 16) & 255, (k >> 8) & 255, k & 255]);

    const palette = [];
    const palSet = new Set();
    function addPal(r, g, b) {
      const key = (r << 16) | (g << 8) | b;
      if (!palSet.has(key) && palette.length < 256) {
        palSet.add(key);
        palette.push([r, g, b]);
      }
    }
    topColors.forEach(([r, g, b]) => addPal(r, g, b));
    for (let r = 0; r < 5; r++) {
      for (let g = 0; g < 5; g++) {
        for (let b = 0; b < 5; b++) {
          addPal(Math.round(r * 63.75), Math.round(g * 63.75), Math.round(b * 63.75));
        }
      }
    }
    while (palette.length < 256) palette.push([0, 0, 0]);

    const nearestCache = new Map();
    function nearestIdx(r, g, b) {
      const key = (r << 16) | (g << 8) | b;
      const cached = nearestCache.get(key);
      if (cached !== undefined) return cached;
      let best = 0;
      let bestD = 1e9;
      for (let i = 0; i < 256; i++) {
        const dr = r - palette[i][0];
        const dg = g - palette[i][1];
        const db = b - palette[i][2];
        const d = dr * dr + dg * dg + db * db;
        if (d < bestD) {
          bestD = d;
          best = i;
          if (d === 0) break;
        }
      }
      nearestCache.set(key, best);
      return best;
    }

    const out = [];
    function pushStr(s) {
      for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    }
    function pushU16(v) {
      out.push(v & 255, (v >> 8) & 255);
    }

    pushStr("GIF89a");
    pushU16(width);
    pushU16(height);
    out.push(0xf7, 0x00, 0x00);
    for (let i = 0; i < 256; i++) out.push(palette[i][0], palette[i][1], palette[i][2]);

    out.push(0x21, 0xff, 0x0b);
    pushStr("NETSCAPE2.0");
    out.push(0x03, 0x01, 0x00, 0x00, 0x00);

    function lzwEncode(indices) {
      const minCodeSize = 8;
      const clearCode = 256;
      const eoiCode = 257;
      let codeSize = 9;
      let nextCode = 258;
      let dict = new Map();
      const bytes = [];
      let bitBuf = 0;
      let bitCount = 0;
      function emit(code) {
        bitBuf |= code << bitCount;
        bitCount += codeSize;
        while (bitCount >= 8) {
          bytes.push(bitBuf & 255);
          bitBuf >>= 8;
          bitCount -= 8;
        }
      }
      emit(clearCode);
      let prefix = indices[0];
      for (let i = 1; i < indices.length; i++) {
        const k = indices[i];
        const key = (prefix << 8) | k;
        const found = dict.get(key);
        if (found !== undefined) {
          prefix = found;
        } else {
          emit(prefix);
          if (nextCode < 4096) {
            dict.set(key, nextCode++);
            if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
          } else {
            emit(clearCode);
            dict = new Map();
            codeSize = 9;
            nextCode = 258;
          }
          prefix = k;
        }
      }
      emit(prefix);
      emit(eoiCode);
      if (bitCount > 0) bytes.push(bitBuf & 255);

      out.push(minCodeSize);
      for (let i = 0; i < bytes.length; i += 255) {
        const len = Math.min(255, bytes.length - i);
        out.push(len);
        for (let j = 0; j < len; j++) out.push(bytes[i + j]);
      }
      out.push(0x00);
    }

    for (const rgba of framesRgba) {
      out.push(0x21, 0xf9, 0x04, 0x04);
      pushU16(delayCs);
      out.push(0x00, 0x00);
      out.push(0x2c);
      pushU16(0);
      pushU16(0);
      pushU16(width);
      pushU16(height);
      out.push(0x00);
      const idx = new Uint8Array(width * height);
      for (let p = 0, q = 0; p < idx.length; p++, q += 4) {
        idx[p] = nearestIdx(rgba[q], rgba[q + 1], rgba[q + 2]);
      }
      lzwEncode(idx);
    }
    out.push(0x3b);
    return new Uint8Array(out);
  }

  function buildAnimatedSvgFrame(nodeId, t, kind) {
    const raw = SVGS[nodeId];
    if (!raw) return "";
    const parser = new DOMParser();
    const doc = parser.parseFromString(raw, "image/svg+xml");
    const svg = doc.documentElement;
    const s = Math.sin(t * Math.PI * 2);
    const s2 = Math.sin(t * Math.PI * 4);
    const c = Math.cos(t * Math.PI * 2);

    let rootY = 0;
    let headRot = s * 2.2;
    let lArmRot = s * 5;
    let rArmRot = -s * 5;
    let propTf = "";
    let capeRot = s * 3.5;

    if (kind === "hover") {
      rootY = -14 + s * 14;
      lArmRot = -6 + s * 7;
      rArmRot = 6 - s * 7;
      propTf = `translate(0, ${(s * 8).toFixed(1)})`;
    } else if (kind === "shield") {
      rootY = s * 3.5;
      lArmRot = -14 + s * 10;
      rArmRot = 6 - s * 5;
      propTf = `translate(${(s * 6).toFixed(1)}, ${(-6 + s * 5).toFixed(1)}) rotate(${(-8 + s * 8).toFixed(1)} 160 360)`;
    } else if (kind === "strike") {
      rootY = s2 * 3;
      rArmRot = -18 + s * 16;
      lArmRot = 6 - s * 6;
      propTf = `rotate(${(-14 + s * 16).toFixed(1)} 365 385)`;
    } else if (kind === "power") {
      rootY = Math.abs(s) * -7;
      lArmRot = -10 + s * 10;
      rArmRot = 10 - s * 10;
      propTf = `translate(0, ${(s * -7).toFixed(1)})`;
    } else if (kind === "agile") {
      rootY = -8 + s2 * 8;
      lArmRot = s * 12;
      rArmRot = -s * 12;
      propTf = `translate(${(s * 6).toFixed(1)}, ${(c * 5).toFixed(1)})`;
    } else if (kind === "magic") {
      rootY = -6 + s * 6;
      lArmRot = -8 + s * 8;
      rArmRot = 8 - s * 8;
      propTf = `translate(0, ${(s * -9).toFixed(1)}) rotate(${(s * 10).toFixed(1)} 260 360)`;
    } else if (kind === "beam") {
      rootY = s * 3;
      headRot = s * 4;
      propTf = `translate(${(s * 5).toFixed(1)}, 0)`;
    } else if (kind === "stretch") {
      rootY = s * 4;
      lArmRot = -10 + s * 12;
      rArmRot = 10 - s * 12;
    } else {
      rootY = s * 4;
      capeRot = s * 6;
    }

    function applyTf(suffix, tf) {
      const el = svg.querySelector(`[id$="${suffix}"]`);
      if (el && tf) {
        const prev = el.getAttribute("transform") || "";
        el.setAttribute("transform", prev ? `${tf} ${prev}` : tf);
      }
    }

    const isRocket = nodeId === "rocket";
    const headPivot = isRocket ? "260 366" : "260 165";
    const lArmPivot = isRocket ? "206 404" : "186 206";
    const rArmPivot = isRocket ? "314 404" : "334 206";

    applyTf("-head", `rotate(${headRot.toFixed(2)} ${headPivot})`);
    applyTf("-left-arm", `rotate(${lArmRot.toFixed(2)} ${lArmPivot})`);
    applyTf("-right-arm", `rotate(${rArmRot.toFixed(2)} ${rArmPivot})`);
    applyTf("-cape", `rotate(${capeRot.toFixed(2)} 260 200)`);
    const wingSx = (1 + Math.abs(s) * 0.05).toFixed(3);
    applyTf("-wings", `translate(260 0) scale(${wingSx} 1) translate(-260 0)`);
    if (propTf) applyTf("-prop", propTf);

    if (Math.abs(rootY) > 0.1) {
      const wrap = doc.createElementNS("http://www.w3.org/2000/svg", "g");
      wrap.setAttribute("transform", `translate(0, ${rootY.toFixed(2)})`);
      while (svg.firstChild) wrap.appendChild(svg.firstChild);
      svg.appendChild(wrap);
    }

    return new XMLSerializer().serializeToString(svg);
  }

  function loadImageFromSvg(svgStr) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  async function exportAnimatedGif(nodeId, useDarkBg, triggerBtn) {
    if (!SVGS[nodeId]) {
      showToast("该角色暂无立绘 SVG，无法导出 GIF");
      return;
    }
    const preset = MOTION_PRESETS[nodeId] || { kind: "cloak", label: "呼吸待机" };
    const origText = triggerBtn ? triggerBtn.textContent : "";
    if (triggerBtn) {
      triggerBtn.disabled = true;
      triggerBtn.textContent = "生成 GIF...";
    }
    showToast(`正在渲染 ${nodeMap.get(nodeId).label} 动态 GIF（20 帧）...`);
    try {
      const W = 260;
      const H = 360;
      const frameCount = 20;
      const delayCs = 6; // 60ms/frame (~16.7 fps, 1.2s seamless loop)
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const bgFill = useDarkBg ? "#0f172a" : "#f8fafc";
      const frames = [];

      for (let i = 0; i < frameCount; i++) {
        const frameSvg = buildAnimatedSvgFrame(nodeId, i / frameCount, preset.kind);
        const img = await loadImageFromSvg(frameSvg);
        ctx.fillStyle = bgFill;
        ctx.fillRect(0, 0, W, H);
        ctx.drawImage(img, 0, 0, W, H);
        frames.push(ctx.getImageData(0, 0, W, H).data);
      }

      const gifBytes = encodeGif89a(frames, W, H, delayCs);
      const blob = new Blob([gifBytes], { type: "image/gif" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${nodeId}-animated.gif`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(`已导出 ${nodeId}-animated.gif（${Math.max(1, Math.round(gifBytes.length / 1024))} KB）`);
    } catch (_err) {
      showToast("GIF 导出失败，请重试");
    } finally {
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.textContent = origText;
      }
    }
  }

  function renderGallery() {
    const verifiedTotal = Object.keys(SVGS).length;
    document.getElementById("galleryCounter").textContent =
      `角色立绘：${DATA.nodes.length} 位`;

    const grid = document.getElementById("galleryGrid");
    const items = DATA.nodes.filter((n) => {
      const hasSvg = Boolean(SVGS[n.id]);
      if (state.galleryStatus === "verified" && !hasSvg) return false;
      if (state.galleryStatus === "placeholder" && hasSvg) return false;
      if (state.galleryRegion !== "all" && !n.regions.includes(state.galleryRegion)) return false;
      if (state.galleryUniverse !== "all" && n.universe_id !== state.galleryUniverse) return false;
      return matchesSearch(n, state.gallerySearch);
    });

    const darkCls = state.galleryBg === "dark" ? " dark" : "";
    const motionCls = state.galleryMotion ? " motion-enabled" : "";
    grid.innerHTML = items
      .map((n) => {
        const hasSvg = Boolean(SVGS[n.id]);
        const brief = briefMap.get(n.id);
        const preset = MOTION_PRESETS[n.id] || { kind: "cloak", label: "呼吸待机" };
        const motionAttr = hasSvg ? ` data-motion="${esc(preset.kind)}"` : "";
        const motionBadge = hasSvg && state.galleryMotion ? `<span class="motion-badge">✦ ${esc(preset.label)}</span>` : "";
        const stageContent = hasSvg
          ? motionBadge + SVGS[n.id]
          : `<div class="placeholder-silhouette"><strong>${esc(n.label.slice(0, 2))}</strong><span>暂无立绘</span></div>`;
        const cardBio = getShortBio(n);
        return (
          `<article class="gallery-card" data-open-modal="${esc(n.id)}" style="cursor:pointer;">` +
            `<div class="gallery-stage${darkCls}${hasSvg ? motionCls : ""}"${motionAttr}>${stageContent}</div>` +
            `<div class="gallery-body">` +
              `<h3 class="gallery-title">${esc(n.label)}</h3>` +
              `<div class="gallery-bio" style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-top:2px;">${esc(cardBio || n.english || "")}</div>` +
            `</div>` +
          `</article>`
        );
      })
      .join("");

    grid.querySelectorAll("[data-open-modal]").forEach((el) => {
      el.addEventListener("click", () => openGalleryModal(el.getAttribute("data-open-modal")));
    });
    grid.querySelectorAll("[data-gal-dl]").forEach((btn) => {
      btn.addEventListener("click", () => downloadSvg(btn.getAttribute("data-gal-dl")));
    });
    grid.querySelectorAll("[data-gal-gif]").forEach((btn) => {
      btn.addEventListener("click", () => exportAnimatedGif(btn.getAttribute("data-gal-gif"), state.galleryBg === "dark", btn));
    });
    grid.querySelectorAll("[data-gal-graph]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nid = btn.getAttribute("data-gal-graph");
        state.workFilter = "all";
        state.regionFilter = "all";
        state.universeFilter = "all";
        state.searchQuery = "";
        syncFilterControls();
        switchTab("graph");
        selectNode(nid);
      });
    });
  }

  function openGalleryModal(nodeId) {
    const n = nodeMap.get(nodeId);
    if (!n) return;
    state.modalNodeId = nodeId;
    state.modalDark = state.galleryBg === "dark";
    const brief = briefMap.get(nodeId);
    const hasSvg = Boolean(SVGS[nodeId]);
    const univ = universeMap.get(n.universe_id);

    document.getElementById("modalTitle").textContent = `${n.label}（${n.english}）`;
    const stage = document.getElementById("modalStage");
    const preset = MOTION_PRESETS[nodeId] || { kind: "cloak", label: "呼吸待机" };
    stage.className = `modal-stage${state.modalDark ? " dark" : ""}${hasSvg && state.galleryMotion ? " motion-enabled" : ""}`;
    if (hasSvg) {
      stage.setAttribute("data-motion", preset.kind);
    } else {
      stage.removeAttribute("data-motion");
    }
    const modalBadge = hasSvg && state.galleryMotion ? `<span class="motion-badge">✦ ${esc(preset.label)}</span>` : "";
    stage.innerHTML = hasSvg
      ? modalBadge + SVGS[nodeId]
      : `<div class="placeholder-silhouette" style="width:140px;height:190px;"><strong>${esc(n.label)}</strong><span>暂无立绘</span></div>`;
    const actionBtn = document.getElementById("modalActionBtn");
    if (actionBtn) {
      actionBtn.disabled = !hasSvg;
      actionBtn.style.opacity = hasSvg ? "1" : "0.45";
    }

    const dlBtn = document.getElementById("modalDownloadBtn");
    dlBtn.disabled = !hasSvg;
    dlBtn.style.opacity = hasSvg ? "1" : "0.45";
    const dlAnimBtn = document.getElementById("modalDownloadAnimBtn");
    if (dlAnimBtn) { dlAnimBtn.disabled = !hasSvg; dlAnimBtn.style.opacity = hasSvg ? "1" : "0.45"; }
    const gifBtn = document.getElementById("modalGifBtn");
    if (gifBtn) {
      gifBtn.disabled = !hasSvg;
      gifBtn.style.opacity = hasSvg ? "1" : "0.45";
    }

    document.getElementById("modalMeta").innerHTML =
      `<div class="badge-row" style="margin-bottom:8px;">` +
        
        `<span class="badge">${esc(univ ? univ.label : "")}</span>` +
              `<span class="status-pill ${getCharacterStatus(n).cls}">${esc(getCharacterStatus(n).label)}</span>` +
      `</div>` +
      `<p style="margin:6px 0;"><strong>采用版本：</strong>${esc(brief ? brief.edition : "")}</p>` +
      `<p style="margin:6px 0;"><strong>造型概括：</strong>${esc(brief ? brief.look : "")}</p>` +
      `<p style="margin:6px 0;"><strong>识别特征：</strong>${esc(brief ? (brief.signature_features || []).join("；") : "")}</p>` +
      `<p style="margin:6px 0;"><strong>道具持握：</strong>${esc(brief ? brief.prop : "无")}</p>` +
      `<p style="margin:6px 0;"><strong>简化设计说明：</strong>${esc(brief ? brief.design_choices : "")}</p>` +
      `<div style="margin-top:10px;"><button class="btn-outline" id="modalJumpGraphBtn" type="button">在关系图中定位该节点</button></div>` +
      `<div class="detail-section"><h4>出处依据</h4>${renderEvidenceBlock(brief ? brief.evidence_ids : [])}</div>`;

    document.getElementById("modalJumpGraphBtn").addEventListener("click", () => {
      closeGalleryModal();
      state.workFilter = "all";
      state.regionFilter = "all";
      state.universeFilter = "all";
      state.searchQuery = "";
      syncFilterControls();
      switchTab("graph");
      selectNode(nodeId);
    });

    document.getElementById("galleryModal").classList.add("open");
  }

  function closeGalleryModal() {
    document.getElementById("galleryModal").classList.remove("open");
  }

  function renderEvidenceView() {
    const cardsGrid = document.getElementById("evidenceCardsGrid");
    cardsGrid.innerHTML = DATA.evidence_cards
      .map(
        (c) =>
          `<div class="panel-box" style="margin:0;">` +
            `<h3>${esc(c.title)}</h3>` +
            `<p style="font-size:13.5px;color:var(--ink-muted);margin:0 0 10px;">${esc(c.text)}</p>` +
            renderEvidenceBlock(c.evidence_ids) +
          `</div>`
      )
      .join("");

    const tbody = document.querySelector("#worksTable tbody");
    tbody.innerHTML = DATA.works
      .map((w) => {
        const rels = w.regional_releases
          .map((r) => `${r.market}: ${r.date} (${r.status === "released" ? "已上映" : "公映前定档"})`)
          .join(" · ");
        const links = w.source_ids
          .map((sid) => {
            const s = DATA.sources[sid];
            return s ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.publisher)} ↗</a>` : "";
          })
          .join(" / ");
        return (
          `<tr>` +
            `<td><strong>${esc(w.zh)}</strong><div style="font-size:12px;color:var(--ink-muted);">${esc(w.en)}</div></td>` +
            `<td>${esc(w.release_year)}<div style="font-size:12px;color:var(--ink-muted);">豆瓣：${esc(w.douban_label || "—")}</div></td>` +
            `<td><div>${esc(rels)}</div><div style="font-size:12px;color:var(--ink-muted);margin-top:3px;">${esc(w.release_note)}</div></td>` +
            `<td>${links}</td>` +
          `</tr>`
        );
      })
      .join("");

    const pendingEl = document.getElementById("pendingList");
    pendingEl.innerHTML =
      DATA.pending
        .map(
          (p) =>
            `<div class="evidence-box">` +
              `<strong>${esc(p.question)}</strong>` +
              `<div style="margin-top:4px;color:var(--ink-muted);">缺口：${esc(p.missing_evidence)}</div>` +
              `<div style="color:var(--ink-muted);">首版影响：${esc(p.impact)}</div>` +
              `<div style="color:var(--ink-muted);">下一步核验：${esc(p.next_check)}</div>` +
            `</div>`
        )
        .join("") +
      DATA.release_change_notes
        .map(
          (n) =>
            `<div style="font-size:12.5px;color:var(--ink-muted);margin-top:8px;"><strong>版本 ${esc(n.version)}（${esc(n.date)}）：</strong>${esc(n.note)}</div>`
        )
        .join("");
  }


  function loadWatchedWorks() {
    try {
      const saved = JSON.parse(localStorage.getItem("mcu_atlas_watched_v03") || "[]");
      if (Array.isArray(saved)) state.watchedWorks = new Set(saved);
    } catch (_e) {}
  }

  function saveWatchedWorks() {
    try {
      localStorage.setItem("mcu_atlas_watched_v03", JSON.stringify(Array.from(state.watchedWorks)));
    } catch (_e) {}
  }

  const PHASE_TITLES = {
    0: "跨宇宙旧版影视背景（旧福斯 X 战警）",
    1: "无限传奇 · 阶段一（2008–2012 · 初代集结）",
    2: "无限传奇 · 阶段二（2013–2015 · 裂痕与扩张）",
    3: "无限传奇 · 阶段三（2016–2019 · 内战与终局）",
    4: "多元宇宙传奇 · 阶段四（2021–2022 · 终局余波与多元破裂）",
    5: "多元宇宙传奇 · 阶段五（2023–2025 · 新复仇者与跨宇宙交汇）",
    6: "多元宇宙传奇 · 阶段六（2025–2027 · 毁灭之日与秘密战争）",
  };

  function jumpToTimelineWork(workId) {
    state.tlSearch = "";
    state.tlSaga = "all";
    state.tlPhase = "all";
    state.tlTier = "all";
    state.tlScore = "all";
    state.tlType = "all";
    document.getElementById("tlSearchInput").value = "";
    document.getElementById("tlSagaSelect").value = "all";
    document.getElementById("tlPhaseSelect").value = "all";
    document.getElementById("tlTierSelect").value = "all";
    document.getElementById("tlScoreSelect").value = "all";
    document.getElementById("tlTypeSelect").value = "all";
    switchTab("timeline");
    setTimeout(() => {
      const card = document.querySelector(`[data-tl-work="${workId}"]`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.add("tl-flash");
        setTimeout(() => card.classList.remove("tl-flash"), 1600);
      }
    }, 60);
  }

  function jumpFromTimelineToGraph(workId) {
    const w = workMap.get(workId);
    if (!w) return;
    state.regionFilter = "all";
    state.universeFilter = "all";
    state.edgeTypeFilter = "all";
    state.searchQuery = "";
    state.activeTourIndex = null;
    document.getElementById("tourStrip").classList.remove("active");

    const hasDirectAppearances = DATA.nodes.some((n) => n.appearances.some((a) => a.work_id === workId));
    const hasDirectEdges = DATA.edges.some((e) => e.work_ids.includes(workId));
    if (w.saga === "infinity" || ["avengers-doomsday"].includes(workId) || (hasDirectAppearances && hasDirectEdges)) {
      state.workFilter = workId;
    } else if (hasDirectAppearances) {
      state.workFilter = "context";
    } else {
      state.workFilter = "all";
    }
    if (workId === "avengers-doomsday") state.showPromoLayer = true;
    syncFilterControls();
    switchTab("graph");
    if (w.featured_nodes && w.featured_nodes.length && nodeMap.has(w.featured_nodes[0])) {
      selectNode(w.featured_nodes[0]);
    } else {
      renderGraph();
    }
    showToast(`已定位《${w.zh}》相关人物关系`);
  }

  function renderTimeline() {
    const total = DATA.works.length;
    const watchedCount = DATA.works.filter((w) => state.watchedWorks.has(w.id)).length;
    const pct = total ? Math.round((watchedCount / total) * 100) : 0;
    document.getElementById("watchProgressText").textContent = `已看打卡：${watchedCount} / ${total} 部 (${pct}%)`;
    document.getElementById("watchProgressBar").style.width = `${pct}%`;

    const q = state.tlSearch.trim().toLowerCase();
    let list = DATA.works.filter((w) => {
      if (state.tlSaga !== "all" && w.saga !== state.tlSaga) return false;
      if (state.tlPhase !== "all" && String(w.phase) !== state.tlPhase) return false;
      if (state.tlType !== "all" && w.media_type !== state.tlType) return false;
      if (state.tlTier === "essential" && w.watch_tier !== "essential") return false;
      if (state.tlTier === "doomsday_prep" && !["essential", "doomsday_prep"].includes(w.watch_tier)) return false;
      if (state.tlScore === "8.0" && !(typeof w.douban_score === "number" && w.douban_score >= 8.0)) return false;
      if (state.tlScore === "7.5" && !(typeof w.douban_score === "number" && w.douban_score >= 7.5)) return false;
      if (state.tlScore === "low" && !(typeof w.douban_score === "number" && w.douban_score < 6.0)) return false;
      if (q) {
        const matchWork =
          w.zh.toLowerCase().includes(q) ||
          w.en.toLowerCase().includes(q) ||
          (w.synopsis || "").toLowerCase().includes(q);
        const matchChar = (w.featured_nodes || []).some((nid) => {
          const n = nodeMap.get(nid);
          return n && matchesSearch(n, q);
        });
        if (!matchWork && !matchChar) return false;
      }
      return true;
    });

    if (state.tlSort === "chrono") {
      list = list.slice().sort((a, b) => (a.chronological_order || 999) - (b.chronological_order || 999));
    } else if (state.tlSort === "score") {
      list = list.slice().sort((a, b) => {
        const sa = typeof a.douban_score === "number" ? a.douban_score : -1;
        const sb = typeof b.douban_score === "number" ? b.douban_score : -1;
        if (sb !== sa) return sb - sa;
        return (a.release_order || 999) - (b.release_order || 999);
      });
    } else {
      list = list.slice().sort((a, b) => (a.release_order || 999) - (b.release_order || 999));
    }

    const container = document.getElementById("timelineContainer");
    if (!list.length) {
      container.innerHTML = `<div class="panel-box" style="text-align:center;color:var(--ink-muted);">当前筛选条件下没有匹配的 MCU 作品，请尝试放宽筛选条件。</div>`;
      return;
    }

    function cardHtml(w, idx) {
      const isWatched = state.watchedWorks.has(w.id);
      const rel = (w.regional_releases && w.regional_releases[0]) || { date: w.release_year, status: "released" };
      const isAnnounced = rel.status === "announced";
      const typeLabel = w.media_type === "series" ? "Disney+ 重点剧集" : w.media_type === "legacy" ? "旧福斯宇宙背景" : "MCU 院线电影";
      const tierBadge =
        w.watch_tier === "essential"
          ? `<span class="badge core">复联核心</span>`
          : w.watch_tier === "doomsday_prep"
            ? `<span class="badge context">复联5速补</span>`
            : "";
      const statusBadge = isAnnounced ? `<span class="badge promo">公映前定档</span>` : "";
      let doubanBadge = "";
      if (typeof w.douban_score === "number") {
        const dCls = w.douban_score >= 7.5 ? "douban-high" : w.douban_score >= 6.0 ? "douban-mid" : "douban-low";
        doubanBadge = `<span class="badge ${dCls}" title="豆瓣电影评分">豆瓣 ${esc(w.douban_label || w.douban_score.toFixed(1))}</span>`;
      } else if (w.douban_label) {
        doubanBadge = `<span class="badge douban-tbd">${esc(w.douban_label)}</span>`;
      }
      const recapHtml = w.quick_recap
        ? `<details class="tl-recap"><summary>⚡ 1 分钟速通要点（不想看正片可直记）</summary><div class="tl-recap-body">${esc(w.quick_recap)}</div></details>`
        : "";
      const charsHtml = (w.featured_nodes || [])
        .map((nid) => {
          const n = nodeMap.get(nid);
          return n ? `<button class="tl-char-chip" data-tl-char="${esc(nid)}" type="button" title="点击查看动态立绘">${esc(n.label)}</button>` : "";
        })
        .join("");
      const src = w.source_ids && w.source_ids[0] ? DATA.sources[w.source_ids[0]] : null;
      const srcLink = src ? `<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.publisher)} ↗</a>` : "";
      const hasGraphLink = (w.featured_nodes && w.featured_nodes.length > 0) || DATA.nodes.some((n) => n.appearances.some((a) => a.work_id === w.id));

      return (
        `<article class="tl-card saga-${esc(w.saga)} status-${esc(rel.status)}${isWatched ? " watched" : ""}" data-tl-work="${esc(w.id)}">` +
          `<div class="tl-card-head">` +
            `<div>` +
              `<div class="badge-row" style="margin:0 0 6px;">` +
                `<span class="badge">#${idx + 1}</span>` +
                `<span class="badge">${esc(typeLabel)}</span>` +
                `<span class="badge">${esc(w.in_universe_era || w.release_year)}</span>` +
                doubanBadge +
                tierBadge +
                statusBadge +
              `</div>` +
              `<h4 class="tl-title">${esc(w.zh)}</h4>` +
              `<div class="tl-sub">${esc(w.en)} · ${esc(rel.date)}</div>` +
            `</div>` +
            `<button class="tl-watch-btn${isWatched ? " active" : ""}" data-tl-watch="${esc(w.id)}" type="button">${isWatched ? "✓ 已看" : "+ 标记已看"}</button>` +
          `</div>` +
          `<p class="tl-synopsis">${esc(w.synopsis || w.release_note)}</p>` +
          recapHtml +
          (charsHtml ? `<div class="tl-chars">${charsHtml}</div>` : "") +
          `<div class="tl-footer">` +
            (hasGraphLink ? `<button class="btn-outline" style="padding:4px 9px;font-size:12px;" data-tl-graph="${esc(w.id)}" type="button">在关系图中查看</button>` : `<span style="color:var(--ink-muted);">扩展宇宙条目</span>`) +
            `<span>${srcLink}</span>` +
          `</div>` +
        `</article>`
      );
    }

    if (state.tlSort === "release") {
      const groups = new Map();
      list.forEach((w) => {
        const key = w.phase;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(w);
      });
      let globalIdx = 0;
      const htmlParts = [];
      for (const [phase, items] of groups.entries()) {
        htmlParts.push(
          `<div class="timeline-group-header"><h3>${esc(PHASE_TITLES[phase] || ("阶段 " + phase))}</h3><span class="badge">${items.length} 部</span></div>` +
          `<div class="timeline-grid">${items.map((w) => cardHtml(w, globalIdx++)).join("")}</div>`
        );
      }
      container.innerHTML = htmlParts.join("");
    } else if (state.tlSort === "score") {
      container.innerHTML =
        `<div class="timeline-group-header"><h3>按豆瓣评分从高到低排序（截至 2026-12-12）</h3><span class="badge">${list.length} 部</span></div>` +
        `<div class="timeline-grid">${list.map((w, i) => cardHtml(w, i)).join("")}</div>`;
    } else {
      container.innerHTML =
        `<div class="timeline-group-header"><h3>片内时间线顺序（从二战 1942 至 2028+）</h3><span class="badge">${list.length} 部</span></div>` +
        `<div class="timeline-grid">${list.map((w, i) => cardHtml(w, i)).join("")}</div>`;
    }

    container.querySelectorAll("[data-tl-watch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wid = btn.getAttribute("data-tl-watch");
        if (state.watchedWorks.has(wid)) state.watchedWorks.delete(wid);
        else state.watchedWorks.add(wid);
        saveWatchedWorks();
        renderTimeline();
        if (state.spoilerSafeMode) {
          renderGraph();
          renderTourView();
        }
      });
    });
    container.querySelectorAll("[data-tl-char]").forEach((btn) => {
      btn.addEventListener("click", () => openGalleryModal(btn.getAttribute("data-tl-char")));
    });
    container.querySelectorAll("[data-tl-graph]").forEach((btn) => {
      btn.addEventListener("click", () => jumpFromTimelineToGraph(btn.getAttribute("data-tl-graph")));
    });
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === tabName);
    });
    document.querySelectorAll(".view-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `panel-${tabName}`);
    });
    if (tabName === "timeline") renderTimeline();
    if (tabName === "gallery") renderGallery();
    if (tabName === "tour") renderTourView();
    if (tabName === "engineering") renderEngineeringMode();
  }

  function syncFilterControls() {
    document.querySelectorAll(".work-pill[data-work]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-work") === state.workFilter);
    });
    document.querySelectorAll(".infinity-film-chip[data-inf-work]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-inf-work") === state.workFilter);
    });
    const infToggle = document.getElementById("infinitySagaToggleBtn");
    const activeW = isSingleWorkFilter(state.workFilter) ? workMap.get(state.workFilter) : null;
    if (infToggle) {
      const isOpen = document.getElementById("infinitySagaDrawer").classList.contains("open");
      infToggle.classList.toggle("active", Boolean(activeW) || isOpen);
      infToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      const arrow = isOpen ? "▴" : "▾";
      infToggle.textContent = activeW
        ? `🎬 ${activeW.zh} (${activeW.release_year}) ${arrow}`
        : `🎬 按作品浏览 ${arrow}`;
    }
    document.getElementById("searchInput").value = state.searchQuery;
    document.getElementById("regionSelect").value = state.regionFilter;
    document.getElementById("universeSelect").value = state.universeFilter;
    document.getElementById("edgeTypeSelect").value = state.edgeTypeFilter;
    document.getElementById("promoToggle").checked = state.showPromoLayer;
    const sp1 = document.getElementById("spoilerSafeToggle");
    const sp2 = document.getElementById("tourSpoilerSafeToggle");
    if (sp1) sp1.checked = state.spoilerSafeMode;
    if (sp2) sp2.checked = state.spoilerSafeMode;
    const sa = document.getElementById("scopeAllBtn");
    const sh = document.getElementById("scopeHeroBtn");
    if (sa) sa.classList.toggle("active", !state.heroesOnly);
    if (sh) sh.classList.toggle("active", state.heroesOnly);
    const dt = document.getElementById("showDescToggle");
    const dl = document.getElementById("showDescLabel");
    if (dt) dt.checked = state.showNodeDesc;
    if (dl) dl.classList.toggle("active", state.showNodeDesc);
    const et = document.getElementById("showEdgeLabelsToggle");
    const el = document.getElementById("showEdgeLabelsLabel");
    if (et) et.checked = state.showEdgeLabels;
    if (el) el.classList.toggle("active", state.showEdgeLabels);
  }


  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️ 浅色模式" : "🌙 暗黑模式";
    if (typeof engState !== "undefined" && engState && engState.initialized && state.activeTab === "engineering") renderEngineeringMode();
    try {
      localStorage.setItem("mcu_atlas_theme_v04", state.theme);
    } catch (_e) {}
  }

  function loadTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("mcu_atlas_theme_v04");
    } catch (_e) {}
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  }

  function setSpoilerSafeMode(enabled) {
    state.spoilerSafeMode = Boolean(enabled);
    syncFilterControls();
    resetView();
    renderGraph();
    renderTourView();
    showToast(state.spoilerSafeMode ? "已开启防剧透模式（仅显示已看作品）" : "已关闭防剧透模式");
  }

  function bfsShortestPath(fromId, toId, edgesPool) {
    if (fromId === toId) return { nodes: [fromId], edges: [] };
    const adj = new Map();
    for (const e of edgesPool) {
      const [u, v] = e.nodes;
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push({ next: v, edge: e });
      adj.get(v).push({ next: u, edge: e });
    }
    const queue = [fromId];
    const visited = new Set([fromId]);
    const prev = new Map();
    while (queue.length > 0) {
      const cur = queue.shift();
      for (const step of adj.get(cur) || []) {
        if (visited.has(step.next)) continue;
        visited.add(step.next);
        prev.set(step.next, { from: cur, edge: step.edge });
        if (step.next === toId) {
          const pNodes = [toId];
          const pEdges = [];
          let curr = toId;
          while (curr !== fromId) {
            const info = prev.get(curr);
            pEdges.push(info.edge);
            curr = info.from;
            pNodes.push(curr);
          }
          pNodes.reverse();
          pEdges.reverse();
          return { nodes: pNodes, edges: pEdges };
        }
        queue.push(step.next);
      }
    }
    return null;
  }

  function runPathFinder() {
    const fromId = document.getElementById("pathFromSelect").value;
    const toId = document.getElementById("pathToSelect").value;
    const strip = document.getElementById("pathResultStrip");
    if (!fromId || !toId) {
      showToast("请先选择起点与终点角色");
      return;
    }
    if (fromId === toId) {
      showToast("起点和终点不能是同一位角色");
      return;
    }
    // Search in currently visible edges first
    const { visibleEdges } = getFilteredData();
    let res = bfsShortestPath(fromId, toId, visibleEdges);
    let note = "";
    if (!res) {
      // Fallback: check full graph (respecting promo layer)
      const fullPool = DATA.edges.filter((e) => e.layer !== "promo" || state.showPromoLayer);
      const fullRes = bfsShortestPath(fromId, toId, fullPool);
      if (fullRes) {
        state.workFilter = "all";
        state.regionFilter = "all";
        state.universeFilter = "all";
        state.edgeTypeFilter = "all";
        state.searchQuery = "";
        state.spoilerSafeMode = false;
        syncFilterControls();
        resetView();
        res = fullRes;
        note = "（已自动切换至「总览」以展示完整跨阵营路径）";
      } else if (!state.showPromoLayer) {
        const promoRes = bfsShortestPath(fromId, toId, DATA.edges);
        if (promoRes) {
          strip.classList.add("visible");
          strip.innerHTML =
            `当前正片层中两位角色暂无直接连线；开启「复联5预告观察层」后可找到 <strong>${promoRes.edges.length} 步</strong>路径。` +
            `<button id="pathEnablePromoBtn" class="btn-outline" style="margin-left:8px;padding:2px 8px;font-size:12px;" type="button">开启预告层并查看</button>`;
          document.getElementById("pathEnablePromoBtn").addEventListener("click", () => {
            state.showPromoLayer = true;
            syncFilterControls();
            runPathFinder();
          });
          return;
        }
      }
    }

    if (!res) {
      state.activePathNodes = null;
      state.activePathEdges = null;
      renderGraph();
      strip.classList.add("visible");
      strip.innerHTML = `<strong>${esc(nodeMap.get(fromId).label)}</strong> 与 <strong>${esc(nodeMap.get(toId).label)}</strong> 在当前已核实数据中暂无连通路径（例如分属不同独立宇宙或尚无已证实剧情交集）。`;
      return;
    }

    state.selectedNodeId = null;
    state.selectedEdgeId = null;
    state.activePathNodes = new Set(res.nodes);
    state.activePathEdges = new Set(res.edges.map((e) => e.id));
    renderGraph();

    const chainParts = [];
    for (let i = 0; i < res.nodes.length; i++) {
      const n = nodeMap.get(res.nodes[i]);
      chainParts.push(`<button class="path-chip" data-path-node="${esc(n.id)}" type="button">${esc(n.label)}</button>`);
      if (i < res.edges.length) {
        const e = res.edges[i];
        chainParts.push(`<span class="path-edge-pill">── ${esc(e.label)} ──</span>`);
      }
    }
    strip.classList.add("visible");
    strip.innerHTML =
      `<div style="margin-bottom:4px;"><strong>最短路径（共 ${res.edges.length} 步）</strong>${esc(note)}</div>` +
      `<div>${chainParts.join("")}</div>`;
    strip.querySelectorAll("[data-path-node]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nid = btn.getAttribute("data-path-node");
        selectNode(nid);
        centerOnNode(nid);
      });
    });
  }

  function renderSearchDropdown(query) {
    const dd = document.getElementById("searchDropdown");
    if (!dd) return;
    const q = (query || "").trim();
    if (!q) {
      dd.classList.remove("open");
      dd.innerHTML = "";
      state.searchDdIndex = -1;
      return;
    }
    const matches = DATA.nodes.filter((n) => matchesSearch(n, q)).slice(0, 8);
    if (!matches.length) {
      dd.classList.add("open");
      dd.innerHTML = `<div style="padding:8px 10px;font-size:12.5px;color:var(--ink-muted);">未找到匹配角色</div>`;
      state.searchDdIndex = -1;
      return;
    }
    state.searchDdIndex = 0;
    dd.innerHTML = matches
      .map((n, idx) => {
        const uri = getAvatarDataUri(n.id);
        const reg = DATA.regions.find((r) => r.id === n.regions[0]);
        return (
          `<button class="search-dd-item${idx === 0 ? " active" : ""}" data-dd-node="${esc(n.id)}" role="option" type="button">` +
            (uri ? `<img class="search-dd-avatar" src="${uri}" alt="">` : `<span class="search-dd-avatar"></span>`) +
            `<div class="search-dd-main">` +
              `<div class="search-dd-name">${esc(n.label)}</div>` +
              `<div class="search-dd-sub">${esc(n.english)}</div>` +
            `</div>` +
            `<span class="search-dd-tag">${esc(reg ? reg.title.slice(0, 6) : "")}</span>` +
          `</button>`
        );
      })
      .join("");
    dd.classList.add("open");

    dd.querySelectorAll("[data-dd-node]").forEach((btn) => {
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        pickSearchNode(btn.getAttribute("data-dd-node"));
      });
    });
  }

  function pickSearchNode(nodeId) {
    const dd = document.getElementById("searchDropdown");
    if (dd) dd.classList.remove("open");
    state.searchQuery = "";
    document.getElementById("searchInput").value = "";
    if (state.spoilerSafeMode) {
      const n = nodeMap.get(nodeId);
      if (n && !n.appearances.some((a) => state.watchedWorks.has(a.work_id))) {
        showToast("该角色仅出现在未看作品中，请关闭防剧透或先勾选已看");
        return;
      }
    }
    // Ensure node is visible under current work/region/universe filters
    const { visibleNodeIds } = getFilteredData();
    if (!visibleNodeIds.has(nodeId)) {
      state.workFilter = "all";
      state.regionFilter = "all";
      state.universeFilter = "all";
      syncFilterControls();
    }
    selectNode(nodeId);
    centerOnNode(nodeId);
  }

  function openProgressModal() {
    const area = document.getElementById("progressCodeArea");
    const arr = Array.from(state.watchedWorks);
    area.value = "MCU-WATCHED:v1:" + JSON.stringify(arr);
    document.getElementById("progressModal").classList.add("open");
  }

  function closeProgressModal() {
    document.getElementById("progressModal").classList.remove("open");
  }

  function importWatchedProgress(replaceAll) {
    const raw = (document.getElementById("progressCodeArea").value || "").trim();
    if (!raw) {
      showToast("请先粘贴进度码");
      return;
    }
    let jsonPart = raw;
    if (jsonPart.startsWith("MCU-WATCHED:v1:")) {
      jsonPart = jsonPart.slice("MCU-WATCHED:v1:".length).trim();
    }
    try {
      const parsed = JSON.parse(jsonPart);
      if (!Array.isArray(parsed)) throw new Error("not array");
      const validIds = parsed.filter((id) => typeof id === "string" && workMap.has(id));
      if (replaceAll) state.watchedWorks = new Set(validIds);
      else validIds.forEach((id) => state.watchedWorks.add(id));
      saveWatchedWorks();
      renderTimeline();
      if (state.spoilerSafeMode) {
        renderGraph();
        renderTourView();
      }
      closeProgressModal();
      showToast(`已${replaceAll ? "覆盖" : "合并"}导入 ${validIds.length} 部已看记录`);
    } catch (_e) {
      showToast("进度码格式无效，请检查是否完整复制");
    }
  }

  function initControls() {
    // Unified single-row MCU Story Universe scope bar + collapsible film directory
    const scopePills = [
      { id: "all", label: "全宇宙总览" },
      { id: "saga:infinity", label: "无限传奇 P1–P3" },
      { id: "saga:multiverse", label: "多元宇宙 P4–P6" },
      { id: "saga:xmen", label: "X 战警宇宙" },
    ];
    const wp = document.getElementById("workPills");
    wp.innerHTML =
      scopePills
        .map(
          (p) =>
            `<button class="work-pill${p.id === "all" ? " active" : ""}" data-work="${p.id}" type="button">${esc(p.label)}</button>`
        )
        .join("") +
      `<span class="nav-divider" aria-hidden="true"></span>` +
      `<button id="infinitySagaToggleBtn" class="work-pill saga-toggle-pill" type="button" aria-expanded="false">🎬 按作品浏览 ▾</button>`;

    const infDrawer = document.getElementById("infinitySagaDrawer");
    const infToggleBtn = document.getElementById("infinitySagaToggleBtn");

    wp.querySelectorAll(".work-pill[data-work]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextWork = btn.getAttribute("data-work");
        state.workFilter = nextWork;
        state.activeTourIndex = null;
        if (nextWork === "all") {
          state.regionFilter = "all";
          state.universeFilter = "all";
          state.edgeTypeFilter = "all";
          state.searchQuery = "";
        }
        infDrawer.classList.remove("open");
        document.getElementById("tourStrip").classList.remove("active");
        syncFilterControls();
        resetView();
        clearSelection();
      });
    });

    // Build unified MCU Story Universe directory grouped by Saga & Phase
    const workNodeCounts = new Map();
    for (const n of DATA.nodes) {
      for (const a of n.appearances || []) {
        workNodeCounts.set(a.work_id, (workNodeCounts.get(a.work_id) || 0) + 1);
      }
    }
    const dirGroups = [
      {
        label: "阶段一 · 集结",
        works: DATA.works
          .filter((w) => w.saga === "infinity" && w.phase === 1)
          .sort((a, b) => (a.release_order || 99) - (b.release_order || 99)),
      },
      {
        label: "阶段二 · 扩张",
        works: DATA.works
          .filter((w) => w.saga === "infinity" && w.phase === 2)
          .sort((a, b) => (a.release_order || 99) - (b.release_order || 99)),
      },
      {
        label: "阶段三 · 终局",
        works: DATA.works
          .filter((w) => w.saga === "infinity" && w.phase === 3)
          .sort((a, b) => (a.release_order || 99) - (b.release_order || 99)),
      },
      {
        label: "多元宇宙 · P4–P6",
        works: DATA.works
          .filter((w) => w.saga === "multiverse" && (workNodeCounts.get(w.id) || 0) >= 2)
          .sort((a, b) => (a.release_order || 999) - (b.release_order || 999)),
      },
      {
        label: "X 战警宇宙",
        works: DATA.works
          .filter((w) => w.saga === "legacy" && (workNodeCounts.get(w.id) || 0) >= 2)
          .sort((a, b) => (a.release_year || 2000) - (b.release_year || 2000)),
      },
    ].filter((g) => g.works.length > 0);

    infDrawer.innerHTML =
      `<div class="infinity-drawer-head">` +
        `<span><strong>MCU 故事宇宙作品目录</strong>（点击任意影片查看独立人物关系图谱，★ 为复联主线集结作）</span>` +
        `<button id="closeDirDrawerBtn" class="btn-outline" style="padding:2px 8px;font-size:12px;" type="button">收起 ✕</button>` +
      `</div>` +
      dirGroups
        .map(
          (grp) =>
            `<div class="infinity-phase-row">` +
              `<span class="infinity-phase-label">${esc(grp.label)}</span>` +
              grp.works
                .map((w) => {
                  const isAv = Boolean(w.series_no);
                  const isPromo = w.id === "avengers-doomsday";
                  const cls = `infinity-film-chip${isAv ? " milestone-chip" : ""}${isPromo ? " promo-chip" : ""}`;
                  return (
                    `<button class="${cls}" data-inf-work="${esc(w.id)}" type="button" title="${esc(w.en)} (${esc(w.release_year)})">` +
                      (isAv ? `<span class="chip-star">★</span>` : "") +
                      `<span>${esc(w.zh)}</span>` +
                      (isPromo
                        ? `<span class="chip-score">预告</span>`
                        : w.douban_label
                          ? `<span class="chip-score">${esc(w.douban_label)}</span>`
                          : "") +
                    `</button>`
                  );
                })
                .join("") +
            `</div>`
        )
        .join("");

    infToggleBtn.addEventListener("click", () => {
      infDrawer.classList.toggle("open");
      syncFilterControls();
    });
    const closeDirBtn = document.getElementById("closeDirDrawerBtn");
    if (closeDirBtn) {
      closeDirBtn.addEventListener("click", () => {
        infDrawer.classList.remove("open");
        syncFilterControls();
      });
    }
    infDrawer.querySelectorAll("[data-inf-work]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.workFilter = btn.getAttribute("data-inf-work");
        state.activeTourIndex = null;
        state.selectedNodeId = null;
        state.selectedEdgeId = null;
        state.activePathNodes = null;
        state.activePathEdges = null;
        infDrawer.classList.remove("open");
        document.getElementById("tourStrip").classList.remove("active");
        syncFilterControls();
        resetView();
        renderGraph();
        renderDetailDrawer();
      });
    });

    // Selects
    const regionOpts = `<option value="all">全部阵营 / 分区</option>` + DATA.regions.map((r) => `<option value="${esc(r.id)}">${esc(r.title)}</option>`).join("");
    document.getElementById("regionSelect").innerHTML = regionOpts;
    document.getElementById("galleryRegion").innerHTML = regionOpts;

    const univOpts = `<option value="all">全部宇宙 / 时间线</option>` + DATA.universes.map((u) => `<option value="${esc(u.id)}">${esc(u.label)}</option>`).join("");
    document.getElementById("universeSelect").innerHTML = univOpts;
    document.getElementById("galleryUniverse").innerHTML = univOpts;

    document.getElementById("edgeTypeSelect").innerHTML =
      `<option value="all">全部关系类型</option>` +
      Object.entries(DATA.edgeTypes)
        .map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`)
        .join("");

    // Nav tabs
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    // Theme toggle
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    }

    // Path finder selects & controls
    const sortedNodes = DATA.nodes.slice().sort((a, b) => a.label.localeCompare(b.label, "zh-Hans"));
    const nodeOpts =
      `<option value="">选择角色...</option>` +
      sortedNodes.map((n) => `<option value="${esc(n.id)}">${esc(n.label)}（${esc(n.english)}）</option>`).join("");
    document.getElementById("pathFromSelect").innerHTML = nodeOpts;
    document.getElementById("pathToSelect").innerHTML = nodeOpts;
    document.getElementById("pathFromSelect").value = "tony-stark";
    document.getElementById("pathToSelect").value = "sam-wilson";
    document.getElementById("pathFinderToggleBtn").addEventListener("click", () => {
      document.getElementById("pathFinderBar").classList.toggle("open");
    });
    document.getElementById("pathFindBtn").addEventListener("click", runPathFinder);
    document.getElementById("pathClearBtn").addEventListener("click", () => {
      state.activePathNodes = null;
      state.activePathEdges = null;
      const prs = document.getElementById("pathResultStrip");
      prs.classList.remove("visible");
      prs.innerHTML = "";
      renderGraph();
    });

    // Spoiler-safe toggles & banner actions
    document.getElementById("spoilerSafeToggle").addEventListener("change", (e) => setSpoilerSafeMode(e.target.checked));
    document.getElementById("tourSpoilerSafeToggle").addEventListener("change", (e) => setSpoilerSafeMode(e.target.checked));
    document.getElementById("goTimelineForSpoilerBtn").addEventListener("click", () => switchTab("timeline"));
    document.getElementById("disableSpoilerSafeBtn").addEventListener("click", () => setSpoilerSafeMode(false));

    // Graph search with autocomplete dropdown
    const searchInputEl = document.getElementById("searchInput");
    searchInputEl.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderSearchDropdown(e.target.value);
      renderGraph();
    });
    searchInputEl.addEventListener("focus", (e) => {
      if (e.target.value.trim()) renderSearchDropdown(e.target.value);
    });
    searchInputEl.addEventListener("blur", () => {
      setTimeout(() => {
        const dd = document.getElementById("searchDropdown");
        if (dd) dd.classList.remove("open");
      }, 150);
    });
    searchInputEl.addEventListener("keydown", (e) => {
      const dd = document.getElementById("searchDropdown");
      if (!dd || !dd.classList.contains("open")) return;
      const items = Array.from(dd.querySelectorAll("[data-dd-node]"));
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.searchDdIndex = (state.searchDdIndex + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === state.searchDdIndex));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.searchDdIndex = (state.searchDdIndex - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === state.searchDdIndex));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const target = items[Math.max(0, state.searchDdIndex)];
        if (target) pickSearchNode(target.getAttribute("data-dd-node"));
      } else if (e.key === "Escape") {
        dd.classList.remove("open");
      }
    });
    document.getElementById("regionSelect").addEventListener("change", (e) => {
      state.regionFilter = e.target.value;
      if (state.regionFilter !== "all" && getFilteredData().visibleNodeIds.size === 0 && state.workFilter !== "all") {
        state.workFilter = "all";
        syncFilterControls();
      }
      resetView();
      renderGraph();
    });
    document.getElementById("universeSelect").addEventListener("change", (e) => {
      state.universeFilter = e.target.value;
      if (state.universeFilter !== "all" && getFilteredData().visibleNodeIds.size === 0 && state.workFilter !== "all") {
        state.workFilter = "all";
        syncFilterControls();
      }
      resetView();
      renderGraph();
    });
    document.getElementById("edgeTypeSelect").addEventListener("change", (e) => {
      state.edgeTypeFilter = e.target.value;
      renderGraph();
    });
    document.getElementById("promoToggle").addEventListener("change", (e) => {
      state.showPromoLayer = e.target.checked;
      renderGraph();
      renderDetailDrawer();
    });
    document.getElementById("bannerPromoBtn").addEventListener("click", () => {
      state.showPromoLayer = !state.showPromoLayer;
      syncFilterControls();
      renderGraph();
      renderDetailDrawer();
    });
    document.getElementById("modePortraitBtn").addEventListener("click", () => {
      state.viewMode = "portrait";
      document.getElementById("modePortraitBtn").classList.add("active");
      document.getElementById("modeBadgeBtn").classList.remove("active");
      renderGraph();
    });
    document.getElementById("modeBadgeBtn").addEventListener("click", () => {
      state.viewMode = "badge";
      document.getElementById("modeBadgeBtn").classList.add("active");
      document.getElementById("modePortraitBtn").classList.remove("active");
      renderGraph();
    });
    document.getElementById("scopeAllBtn").addEventListener("click", () => {
      state.heroesOnly = false;
      syncFilterControls();
      resetView();
      renderGraph();
    });
    document.getElementById("scopeHeroBtn").addEventListener("click", () => {
      state.heroesOnly = true;
      syncFilterControls();
      resetView();
      renderGraph();
    });
    document.getElementById("showDescToggle").addEventListener("change", (e) => {
      state.showNodeDesc = e.target.checked;
      syncFilterControls();
      renderGraph();
    });
    document.getElementById("showEdgeLabelsToggle").addEventListener("change", (e) => {
      state.showEdgeLabels = e.target.checked;
      syncFilterControls();
      renderGraph();
    });
    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
      state.workFilter = "all";
      state.regionFilter = "all";
      state.universeFilter = "all";
      state.edgeTypeFilter = "all";
      state.searchQuery = "";
      state.showPromoLayer = false;
      state.spoilerSafeMode = false;
      state.heroesOnly = false;
      state.activeTourIndex = null;
      document.getElementById("tourStrip").classList.remove("active");
      syncFilterControls();
      clearSelection();
      resetView();
      renderTourView();
    });

    // Timeline controls
    function setTlSort(mode) {
      state.tlSort = mode;
      document.getElementById("tlSortReleaseBtn").classList.toggle("active", mode === "release");
      document.getElementById("tlSortChronoBtn").classList.toggle("active", mode === "chrono");
      document.getElementById("tlSortScoreBtn").classList.toggle("active", mode === "score");
      renderTimeline();
    }
    document.getElementById("tlSortReleaseBtn").addEventListener("click", () => setTlSort("release"));
    document.getElementById("tlSortChronoBtn").addEventListener("click", () => setTlSort("chrono"));
    document.getElementById("tlSortScoreBtn").addEventListener("click", () => setTlSort("score"));
    document.getElementById("tlScoreSelect").addEventListener("change", (e) => {
      state.tlScore = e.target.value;
      renderTimeline();
    });
    document.getElementById("exportWatchedBtn").addEventListener("click", openProgressModal);
    document.getElementById("closeProgressModalBtn").addEventListener("click", closeProgressModal);
    document.getElementById("progressModal").addEventListener("click", (e) => {
      if (e.target.id === "progressModal") closeProgressModal();
    });
    document.getElementById("copyProgressCodeBtn").addEventListener("click", () => {
      copyText(document.getElementById("progressCodeArea").value);
    });
    document.getElementById("importMergeBtn").addEventListener("click", () => importWatchedProgress(false));
    document.getElementById("importReplaceBtn").addEventListener("click", () => importWatchedProgress(true));
    document.getElementById("tlSearchInput").addEventListener("input", (e) => {
      state.tlSearch = e.target.value;
      renderTimeline();
    });
    document.getElementById("tlSagaSelect").addEventListener("change", (e) => {
      state.tlSaga = e.target.value;
      renderTimeline();
    });
    document.getElementById("tlPhaseSelect").addEventListener("change", (e) => {
      state.tlPhase = e.target.value;
      renderTimeline();
    });
    document.getElementById("tlTierSelect").addEventListener("change", (e) => {
      state.tlTier = e.target.value;
      renderTimeline();
    });
    document.getElementById("tlTypeSelect").addEventListener("change", (e) => {
      state.tlType = e.target.value;
      renderTimeline();
    });
    document.getElementById("clearWatchedBtn").addEventListener("click", () => {
      state.watchedWorks.clear();
      saveWatchedWorks();
      renderTimeline();
      if (state.spoilerSafeMode) {
        renderGraph();
        renderTourView();
      }
      showToast("已清空本地观影打卡记录");
    });

    // Tour controls
    document.getElementById("tourPrevBtn").addEventListener("click", () => {
      if (state.activeTourIndex !== null) startTourStep((state.activeTourIndex - 1 + getActiveTourSteps().length) % getActiveTourSteps().length);
    });
    document.getElementById("tourNextBtn").addEventListener("click", () => {
      if (state.activeTourIndex !== null) startTourStep((state.activeTourIndex + 1) % getActiveTourSteps().length);
    });
    document.getElementById("tourExitBtn").addEventListener("click", exitTour);
    document.getElementById("tourModeArcsBtn").addEventListener("click", () => {
      state.tourMode = "arcs";
      renderTourView();
    });
    document.getElementById("tourModeArtifactsBtn").addEventListener("click", () => {
      state.tourMode = "artifacts";
      renderTourView();
    });
    document.getElementById("spoilerToggle").addEventListener("change", (e) => {
      state.revealSpoilers = e.target.checked;
      renderTourView();
    });

    // Gallery controls
    document.getElementById("gallerySearch").addEventListener("input", (e) => {
      state.gallerySearch = e.target.value;
      renderGallery();
    });
    document.getElementById("galleryRegion").addEventListener("change", (e) => {
      state.galleryRegion = e.target.value;
      renderGallery();
    });
    document.getElementById("galleryUniverse").addEventListener("change", (e) => {
      state.galleryUniverse = e.target.value;
      renderGallery();
    });

    document.getElementById("motionOnBtn").addEventListener("click", () => {
      state.galleryMotion = true;
      document.getElementById("motionOnBtn").classList.add("active");
      document.getElementById("motionOffBtn").classList.remove("active");
      renderGallery();
    });
    document.getElementById("motionOffBtn").addEventListener("click", () => {
      state.galleryMotion = false;
      document.getElementById("motionOffBtn").classList.add("active");
      document.getElementById("motionOnBtn").classList.remove("active");
      renderGallery();
    });
    document.getElementById("bgLightBtn").addEventListener("click", () => {
      state.galleryBg = "light";
      document.getElementById("bgLightBtn").classList.add("active");
      document.getElementById("bgDarkBtn").classList.remove("active");
      renderGallery();
    });
    document.getElementById("bgDarkBtn").addEventListener("click", () => {
      state.galleryBg = "dark";
      document.getElementById("bgDarkBtn").classList.add("active");
      document.getElementById("bgLightBtn").classList.remove("active");
      renderGallery();
    });

    // Modal controls
    function triggerModalAction() {
      const stage = document.getElementById("modalStage");
      if (!state.modalNodeId || !SVGS[state.modalNodeId]) return;
      stage.classList.add("motion-enabled", "action-burst");
      clearTimeout(triggerModalAction._t);
      triggerModalAction._t = setTimeout(() => {
        stage.classList.remove("action-burst");
        if (!state.galleryMotion) stage.classList.remove("motion-enabled");
      }, 1500);
    }
    document.getElementById("modalActionBtn").addEventListener("click", triggerModalAction);
    document.getElementById("modalStage").addEventListener("click", triggerModalAction);
    document.getElementById("closeModalBtn").addEventListener("click", closeGalleryModal);
    document.getElementById("galleryModal").addEventListener("click", (e) => {
      if (e.target.id === "galleryModal") closeGalleryModal();
    });
    document.getElementById("modalBgToggle").addEventListener("click", () => {
      state.modalDark = !state.modalDark;
      const stage = document.getElementById("modalStage");
      stage.classList.toggle("dark", state.modalDark);
    });
    document.getElementById("modalDownloadBtn").addEventListener("click", () => {
      if (state.modalNodeId) downloadSvg(state.modalNodeId);
    });
    document.getElementById("modalGifBtn").addEventListener("click", (e) => {
      if (state.modalNodeId) exportAnimatedGif(state.modalNodeId, state.modalDark, e.currentTarget);
    });

    // Zoom & Pan & Pinch-to-zoom on SVG stage
    document.getElementById("zoomInBtn").addEventListener("click", () => zoomBy(1.2));
    document.getElementById("zoomOutBtn").addEventListener("click", () => zoomBy(0.83));
    document.getElementById("zoomResetBtn").addEventListener("click", resetView);
    const saveLayoutBtn = document.getElementById("saveLayoutBtn");
    if (saveLayoutBtn) saveLayoutBtn.addEventListener("click", saveGraphLayoutAndAnnotations);

    const exportGraphBtn = document.getElementById("exportGraphBtn");
    const exportGraphMenu = document.getElementById("exportGraphMenu");
    const exportPngBtn = document.getElementById("exportPngBtn");
    const exportSvgBtn = document.getElementById("exportSvgBtn");
    function closeExportMenu() {
      if (exportGraphMenu) {
        exportGraphMenu.classList.remove("open");
        exportGraphMenu.setAttribute("aria-hidden", "true");
      }
    }
    if (exportGraphBtn && exportGraphMenu) {
      exportGraphBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !exportGraphMenu.classList.contains("open");
        exportGraphMenu.classList.toggle("open", willOpen);
        exportGraphMenu.setAttribute("aria-hidden", String(!willOpen));
      });
      document.addEventListener("click", (e) => {
        if (!exportGraphMenu.contains(e.target) && e.target !== exportGraphBtn) {
          closeExportMenu();
        }
      });
    }
    if (exportPngBtn) exportPngBtn.addEventListener("click", () => { closeExportMenu(); exportGraphAsPng(); });
    if (exportSvgBtn) exportSvgBtn.addEventListener("click", () => { closeExportMenu(); exportGraphAsSvg(); });

    const annoPop = document.getElementById("annotationEditPopover");
    const annoTitle = document.getElementById("annotationEditTitle");
    const annoInput = document.getElementById("annotationEditInput");
    const annoApply = document.getElementById("annotationApplyBtn");
    const annoReset = document.getElementById("annotationResetBtn");
    const annoClose = document.getElementById("annotationCloseBtn");

    function closeAnnotationEditor() {
      activeAnnotationEdit = null;
      if (annoPop) {
        annoPop.classList.remove("visible");
        annoPop.setAttribute("aria-hidden", "true");
      }
    }

    function openAnnotationEditor(kind, id) {
      if (!annoPop || !annoInput || !annoTitle) return;
      activeAnnotationEdit = { kind, id };
      if (kind === "node") {
        const n = nodeMap.get(id);
        if (!n) return;
        annoTitle.textContent = `编辑角色标注 · ${n.label}`;
        annoInput.value = getShortBio(n);
      } else {
        const ed = edgeMap.get(id);
        if (!ed) return;
        const n1 = nodeMap.get(ed.nodes[0]);
        const n2 = nodeMap.get(ed.nodes[1]);
        annoTitle.textContent = `编辑连线标注 · ${n1 ? n1.label : ed.nodes[0]} ↔ ${n2 ? n2.label : ed.nodes[1]}`;
        annoInput.value = getEdgeDisplayLabel(ed);
      }
      annoPop.classList.add("visible");
      annoPop.setAttribute("aria-hidden", "false");
      annoInput.focus();
      annoInput.select();
    }

    function applyAnnotationEdit() {
      if (!activeAnnotationEdit || !annoInput) return;
      const val = annoInput.value.trim();
      if (activeAnnotationEdit.kind === "node") {
        customNodeBios.set(activeAnnotationEdit.id, val);
        state.showNodeDesc = true;
      } else {
        customEdgeLabels.set(activeAnnotationEdit.id, val);
        state.showEdgeLabels = true;
      }
      const descToggle = document.getElementById("showDescToggle");
      if (descToggle) descToggle.checked = state.showNodeDesc;
      const edgeToggle = document.getElementById("showEdgeLabelsToggle");
      if (edgeToggle) edgeToggle.checked = state.showEdgeLabels;
      markGraphDirty(true);
      renderGraph();
      closeAnnotationEditor();
      showToast("标注已更新，点击「💾 保存」可永久保存");
    }

    if (annoApply) annoApply.addEventListener("click", applyAnnotationEdit);
    if (annoInput) {
      annoInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); applyAnnotationEdit(); }
        if (e.key === "Escape") { e.preventDefault(); closeAnnotationEditor(); }
      });
    }
    if (annoReset) {
      annoReset.addEventListener("click", () => {
        if (!activeAnnotationEdit) return;
        if (activeAnnotationEdit.kind === "node") customNodeBios.delete(activeAnnotationEdit.id);
        else customEdgeLabels.delete(activeAnnotationEdit.id);
        markGraphDirty(true);
        renderGraph();
        closeAnnotationEditor();
        showToast("已恢复默认标注");
      });
    }
    if (annoClose) annoClose.addEventListener("click", closeAnnotationEditor);

    // Fullscreen & 3:4 Portrait Ratio toggles for Graph Canvas
    const canvasCard = document.getElementById("graphCanvasCard");
    const svgStageEl = document.getElementById("svgStage");
    const fsBtn = document.getElementById("fullscreenBtn");
    const ratio34Btn = document.getElementById("ratio34Btn");
    function setCanvasFullscreen(on) {
      state.isFullscreen = Boolean(on);
      if (canvasCard) canvasCard.classList.toggle("canvas-fullscreen", state.isFullscreen);
      document.body.style.overflow = state.isFullscreen ? "hidden" : "";
      if (fsBtn) {
        fsBtn.classList.toggle("active", state.isFullscreen);
        fsBtn.textContent = state.isFullscreen ? "✕ 退出全屏" : "⛶ 全屏";
      }
      if (!state.isFullscreen && document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      if (state.isRatio34) {
        state.transform = { x: 0, y: 0, scale: 1 };
        renderGraph();
      }
    }

    function toggleGraphFullscreen() {
      const next = !state.isFullscreen;
      setCanvasFullscreen(next);
      if (next && canvasCard && canvasCard.requestFullscreen) {
        canvasCard.requestFullscreen().catch(() => {});
      }
    }

    if (fsBtn) fsBtn.addEventListener("click", toggleGraphFullscreen);

    // Canvas Browse vs Edit Mode switcher
    const browseBtn = document.getElementById("canvasBrowseBtn");
    const editBtn = document.getElementById("canvasEditBtn");
    function setCanvasMode(mode) {
      state.canvasMode = mode === "edit" ? "edit" : "browse";
      if (browseBtn) browseBtn.classList.toggle("active", state.canvasMode === "browse");
      if (editBtn) editBtn.classList.toggle("active", state.canvasMode === "edit");
      if (svgStageEl) {
        svgStageEl.classList.toggle("mode-browse", state.canvasMode === "browse");
        svgStageEl.classList.toggle("mode-edit", state.canvasMode === "edit");
      }
    }
    if (browseBtn) browseBtn.addEventListener("click", () => { setCanvasMode("browse"); closeAnnotationEditor(); showToast("已切换为浏览模式：点击角色直接查看角色图鉴"); });
    if (editBtn) editBtn.addEventListener("click", () => { setCanvasMode("edit"); showToast("已切换为编辑模式：拖拽调整位置，点击角色或连线可修改标注"); });
    setCanvasMode("browse");

    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement && state.isFullscreen) {
        setCanvasFullscreen(false);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.isFullscreen) setCanvasFullscreen(false);
    });

    if (ratio34Btn && svgStageEl) {
      ratio34Btn.addEventListener("click", () => {
        state.isRatio34 = !state.isRatio34;
        svgStageEl.classList.toggle("ratio-34", state.isRatio34);
        ratio34Btn.classList.toggle("active", state.isRatio34);
        ratio34Btn.textContent = state.isRatio34 ? "🖥️ 恢复宽屏" : "📱 竖屏 3:4";
        state.transform = { x: 0, y: 0, scale: 1 };
        renderGraph();
        showToast(state.isRatio34 ? "已切换为竖屏 3:4 均匀排版" : "已恢复默认宽屏画幅");
      });
    }


    const stage = document.getElementById("svgStage");
    const svg = document.getElementById("graphSvg");
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    const pointers = new Map();
    let pinchDist = null;

    const edgeTip = document.getElementById("edgeTooltip");
    svg.addEventListener("pointermove", (e) => {
      if (dragging || !edgeTip) return;
      const edgeEl = e.target.closest("[data-edge-id]");
      if (!edgeEl) {
        edgeTip.classList.remove("visible");
        edgeTip.setAttribute("aria-hidden", "true");
        return;
      }
      const ed = edgeMap.get(edgeEl.getAttribute("data-edge-id"));
      if (!ed) return;
      const n1 = nodeMap.get(ed.nodes[0]);
      const n2 = nodeMap.get(ed.nodes[1]);
      const arrow = ed.directed ? " → " : " ↔ ";
      const typeLabel = DATA.edgeTypes[ed.type] || ed.type;
      edgeTip.innerHTML =
        `<div class="edge-tooltip-head">${esc(n1 ? n1.label : ed.nodes[0])}${arrow}${esc(n2 ? n2.label : ed.nodes[1])}</div>` +
        `<div class="edge-tooltip-label">${esc(typeLabel)} · ${esc(getEdgeDisplayLabel(ed))}</div>` +
        `<div>${esc(ed.summary || "")}</div>`;
      const stageRect = stage.getBoundingClientRect();
      let left = e.clientX - stageRect.left + 14;
      let top = e.clientY - stageRect.top + 14;
      if (left + 305 > stageRect.width) left = Math.max(8, e.clientX - stageRect.left - 310);
      if (top + 110 > stageRect.height) top = Math.max(8, e.clientY - stageRect.top - 115);
      edgeTip.style.left = `${left}px`;
      edgeTip.style.top = `${top}px`;
      edgeTip.classList.add("visible");
      edgeTip.setAttribute("aria-hidden", "false");
    });
    svg.addEventListener("pointerleave", () => {
      if (edgeTip) {
        edgeTip.classList.remove("visible");
        edgeTip.setAttribute("aria-hidden", "true");
      }
    });

    svg.addEventListener("click", (e) => {
      if (moved) return;
      const nodeEl = e.target.closest("[data-node-id]");
      if (nodeEl) {
        const nid = nodeEl.getAttribute("data-node-id");
        if (state.canvasMode === "browse") {
          selectNode(nid);
          openGalleryModal(nid);
          return;
        }
        selectNode(nid);
        if (state.canvasMode === "edit") openAnnotationEditor("node", nid);
        return;
      }
      const edgeEl = e.target.closest("[data-edge-id]");
      if (edgeEl) {
        const eid = edgeEl.getAttribute("data-edge-id");
        selectEdge(eid);
        if (state.canvasMode === "edit") openAnnotationEditor("edge", eid);
        return;
      }
      closeAnnotationEditor();
      if (state.selectedNodeId || state.selectedEdgeId || state.activePathNodes) {
        clearSelection();
      }
    });

    svg.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const nodeEl = e.target.closest("[data-node-id]");
        if (nodeEl) {
          e.preventDefault();
          selectNode(nodeEl.getAttribute("data-node-id"));
        }
      }
    });

    stage.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        zoomBy(factor);
      },
      { passive: false }
    );

    let dragNodeId = null;
    let dragNodeEl = null;
    let dragStartX = 0;
    let dragStartY = 0;

    function clientToWorld(clientX, clientY) {
      const vg = document.getElementById("viewportGroup");
      if (vg && svg.createSVGPoint && vg.getScreenCTM) {
        const ctm = vg.getScreenCTM();
        if (ctm) {
          const pt = svg.createSVGPoint();
          pt.x = clientX;
          pt.y = clientY;
          const res = pt.matrixTransform(ctm.inverse());
          return { x: res.x, y: res.y };
        }
      }
      const rect = svg.getBoundingClientRect();
      const sx = state.activeViewBox.w / Math.max(1, rect.width);
      const sy = state.activeViewBox.h / Math.max(1, rect.height);
      const scale = Math.max(sx, sy);
      return {
        x: ((clientX - rect.left) * scale - state.transform.x) / state.transform.scale,
        y: ((clientY - rect.top) * scale - state.transform.y) / state.transform.scale,
      };
    }

    function updateConnectedEdgesLive(movedNodeId) {
      const posMap = state.currentPositions;
      if (!posMap) return;
      const pairCount = new Map();
      const trim = state.viewMode === "portrait" ? 42 : 30;
      for (const ed of lastRenderedEdges) {
        const key = [ed.nodes[0], ed.nodes[1]].sort().join("|");
        const idx = pairCount.get(key) || 0;
        pairCount.set(key, idx + 1);
        if (ed.nodes[0] !== movedNodeId && ed.nodes[1] !== movedNodeId) continue;
        const p1 = posMap[ed.nodes[0]];
        const p2 = posMap[ed.nodes[1]];
        if (!p1 || !p2) continue;
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dist = Math.hypot(dx, dy) || 1;
        const isLongHoriz = Math.abs(dy) < 22 && Math.abs(dx) > 260;
        const baseCurve = isLongHoriz ? 64 : 18;
        const offset = (idx % 2 === 0 ? 1 : -1) * (baseCurve + Math.floor(idx / 2) * 28);
        const mx = (p1.x + p2.x) / 2 - (dy / dist) * offset;
        const my = (p1.y + p2.y) / 2 + (dx / dist) * offset;
        const sx = p1.x + (dx / dist) * Math.min(trim, dist * 0.3);
        const sy = p1.y + (dy / dist) * Math.min(trim, dist * 0.3);
        const ex = p2.x - (dx / dist) * Math.min(trim, dist * 0.3);
        const ey = p2.y - (dy / dist) * Math.min(trim, dist * 0.3);
        const dPath = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
        const gEl = svg.querySelector(`[data-edge-id="${ed.id}"]`);
        if (!gEl) continue;
        gEl.querySelectorAll("path").forEach((p) => p.setAttribute("d", dPath));
        const lbl = gEl.querySelector("text.graph-edge-label");
        if (lbl) {
          const bx = 0.25 * sx + 0.5 * mx + 0.25 * ex;
          const by = 0.25 * sy + 0.5 * my + 0.25 * ey;
          lbl.setAttribute("x", bx.toFixed(1));
          lbl.setAttribute("y", (by - 3).toFixed(1));
        }
      }
    }

    let dragOffsetX = 0;
    let dragOffsetY = 0;

    stage.addEventListener("pointerdown", (e) => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        moved = false;
        lastX = e.clientX;
        lastY = e.clientY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        const nodeEl = e.target.closest ? e.target.closest("[data-node-id]") : null;
        if (state.canvasMode === "edit" && nodeEl && state.currentPositions) {
          const nid = nodeEl.getAttribute("data-node-id");
          const curPos = state.currentPositions[nid];
          if (curPos) {
            dragNodeId = nid;
            dragNodeEl = nodeEl;
            const worldPt = clientToWorld(e.clientX, e.clientY);
            dragOffsetX = curPos.x - worldPt.x;
            dragOffsetY = curPos.y - worldPt.y;
            dragging = true;
            nodeEl.classList.add("is-dragging");
            if (stage.setPointerCapture) {
              try { stage.setPointerCapture(e.pointerId); } catch (_) {}
            }
            return;
          }
        }
        dragging = true;
      } else if (pointers.size === 2) {
        dragNodeId = null;
        if (dragNodeEl) dragNodeEl.classList.remove("is-dragging");
        dragNodeEl = null;
        const pts = Array.from(pointers.values());
        pinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      }
    });

    stage.addEventListener("pointermove", (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2 && pinchDist) {
        const pts = Array.from(pointers.values());
        const nextDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (nextDist > 10) {
          zoomBy(nextDist / pinchDist);
          pinchDist = nextDist;
          moved = true;
        }
        return;
      }
      if (!dragging) return;
      if (Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) > 5) moved = true;

      if (dragNodeId && dragNodeEl && state.currentPositions && state.currentPositions[dragNodeId]) {
        if (!moved) return;
        const worldPt = clientToWorld(e.clientX, e.clientY);
        const nx = Math.round((worldPt.x + dragOffsetX) * 10) / 10;
        const ny = Math.round((worldPt.y + dragOffsetY) * 10) / 10;
        state.currentPositions[dragNodeId].x = nx;
        state.currentPositions[dragNodeId].y = ny;
        customNodePositions.set(`${getCurrentLayoutKey()}::${dragNodeId}`, { x: nx, y: ny });
        markGraphDirty(true);
        dragNodeEl.setAttribute("transform", `translate(${nx}, ${ny})`);
        updateConnectedEdgesLive(dragNodeId);
        return;
      }

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const rect = svg.getBoundingClientRect();
      const sx = state.activeViewBox.w / Math.max(1, rect.width);
      const sy = state.activeViewBox.h / Math.max(1, rect.height);
      state.transform.x += dx * sx;
      state.transform.y += dy * sy;
      lastX = e.clientX;
      lastY = e.clientY;
      applyTransform();
    });

    function endPointer(e) {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchDist = null;
      if (pointers.size === 0) {
        if (dragNodeEl) dragNodeEl.classList.remove("is-dragging");
        dragNodeId = null;
        dragNodeEl = null;
        dragging = false;
        setTimeout(() => { moved = false; }, 20);
      }
    }
    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) {
        if (e.key === "Escape") e.target.blur();
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        switchTab("graph");
        document.getElementById("searchInput").focus();
      } else if (e.key === "Escape") {
        closeGalleryModal();
        closeProgressModal();
        clearSelection();
      } else if (e.key === "+" || e.key === "=") {
        zoomBy(1.15);
      } else if (e.key === "-") {
        zoomBy(0.87);
      } else if (e.key === "0") {
        resetView();
      }
    });
  }

  function handleInitialHash() {
    const h = window.location.hash || "";
    const m = h.match(/^#node=([^&]+)/);
    if (m) {
      const nid = decodeURIComponent(m[1]);
      if (nodeMap.has(nid)) {
        selectNode(nid);
      }
    }
  }

  // =========================================================================
  // Narrative Engineering Mode (v1.0.0 - Productive Entertainment Workbench)
  // =========================================================================
  const ENG_LANES = [
    { id: "earth", label: "地球复联核心线", color: "#2563eb", y: 110, desc: "钢铁侠 / 美队双核奠基 → 复联集结与内战 → 终局交接 → 雷霆特攻队重组" },
    { id: "cosmic", label: "宇宙探索线", color: "#0d9488", y: 205, desc: "阿斯加德 / 银河护卫队 / 惊奇队长 / 永恒族 / 神奇4侠复古宇宙" },
    { id: "magic", label: "魔法与多元宇宙线", color: "#7c3aed", y: 300, desc: "奇异博士 / 旺达幻视 / 洛基 TVA → 康线腰斩换轨 → 毁灭博士对撞" },
    { id: "street", label: "纽约街头成长线", color: "#ea580c", y: 395, desc: "蜘蛛侠校园三部曲 / 鹰眼 / 夜魔侠重生 → 《崭新之日》孤身守护纽约" },
    { id: "xmen", label: "X 战警跨宇宙遗产线", color: "#ca8a04", y: 490, desc: "福斯 X 战警经典线 / 金刚狼 / 死侍 → 打通 TVA 并入《复联5》三宇宙对撞" },
  ];

  // Curated station positions & engineering anatomy mapped 1-to-1 to DATA.works IDs
  const ENG_METRO_STATIONS = [
    // Phase 1 (x: 110..350)
    { workId: "iron-man-2008", lane: "earth", x: 115, genre: "科技反恐动作", anchor: "托尼·斯塔克", hook: "尼克·弗瑞彩蛋提出“复仇者计划”", barrier: "零门槛", note: "MCU 工业范式起点：用扎实单人起源立住角色，片尾 30 秒开启共享宇宙概念。", tags: ["zero", "genre"] },
    { workId: "thor-2011", lane: "cosmic", x: 195, genre: "莎剧神话冒险", anchor: "索尔 / 洛基", hook: "洛基与宇宙魔方引出阿斯加德世界观", barrier: "零门槛", note: "首次把神话题材接入科幻现实世界，洛基成为第一阶段最成功的反派资产。", tags: ["zero"] },
    { workId: "cap-first-avenger-2011", lane: "earth", x: 245, genre: "二战复古冒险", anchor: "史蒂夫·罗杰斯", hook: "空间宝石（宇宙魔方）+ 苏醒于现代纽约", barrier: "零门槛", note: "确立与钢铁侠互为镜像的道德锚点，为《复联》双核张力埋下根基。", tags: ["zero", "genre"] },
    { workId: "avengers-2012", lane: "earth", x: 335, isHub: true, convergeFrom: ["cosmic"], genre: "群像集结大片", anchor: "初代六人组", hook: "片尾灭霸首次露面（无限传奇总暗线）", barrier: "轻联动", note: "阶段一收口枢纽：证明独立电影角色跨片集结的商业奇迹，奠定“每阶段收口”铁律。", tags: ["genre"] },

    // Phase 2 (x: 425..665)
    { workId: "iron-man-3-2013", lane: "earth", x: 430, genre: "创伤心理动作", anchor: "托尼·斯塔克", hook: "消化纽约之战 PTSD，展示战甲集群", barrier: "轻联动", note: "大事件后的“余波叙事”范本，让共享宇宙拥有真实的情感连续性。", tags: [] },
    { workId: "cap-winter-soldier-2014", lane: "earth", x: 505, genre: "70年代政治惊悚", anchor: "美队 / 黑寡妇 / 巴基", hook: "九头蛇渗透导致神盾局彻底解体", barrier: "零门槛", note: "类型混搭巅峰：哪怕不懂漫画也能当作顶级谍战片看，同时颠覆整个 MCU 组织设定。", tags: ["zero", "genre"] },
    { workId: "guardians-2014", lane: "cosmic", x: 545, genre: "太空歌剧喜剧", anchor: "星爵与银护五人", hook: "正式科普六颗无限宝石起源", barrier: "零门槛", note: "零前置门槛开拓全新宇宙支线，证明“强风格作者+轻主线接口”的高回报。", tags: ["zero", "genre"] },
    { workId: "avengers-age-of-ultron", lane: "earth", x: 615, isHub: true, convergeFrom: ["cosmic"], genre: "AI 危机群像", anchor: "复联全员 / 旺达 / 幻视", hook: "心灵宝石诞生幻视，埋下内战与灭霸亲征伏笔", barrier: "轻联动", note: "阶段二收口枢纽：承担了过多为阶段三铺路的职能，节奏略显拥挤但完成关键扩编。", tags: [] },
    { workId: "ant-man-2015", lane: "earth", x: 675, genre: "轻快侠盗劫盗", anchor: "斯科特·朗", hook: "引入量子领域（最终成为终局时间劫持钥匙）", barrier: "零门槛", note: "大事件后的轻量调剂，用劫盗类型片降低审美疲劳。", tags: ["zero", "genre"] },

    // Phase 3 (x: 755..1065)
    { workId: "cap-civil-war-2016", lane: "earth", x: 760, isHub: true, convergeFrom: ["street"], genre: "理念分裂政治动作", anchor: "美队 vs 钢铁侠", hook: "复联解体；黑豹与蜘蛛侠高光入局", barrier: "轻联动", note: "“迷你复联”式中期枢纽：不靠外星反派，而是用双核理念冲突把情感张力推至顶峰。", tags: ["genre"] },
    { workId: "doctor-strange-2016", lane: "magic", x: 800, genre: "奇幻视觉悬疑", anchor: "史蒂芬·斯特兰奇", hook: "开启神秘魔法体系与时间宝石", barrier: "零门槛", note: "精准补齐魔法维度的世界观拼图，为后续多元宇宙线打下底座。", tags: ["zero"] },
    { workId: "spider-man-homecoming-2017", lane: "street", x: 845, genre: "青春校园成长", anchor: "彼得·帕克 / 托尼", hook: "索尼版权弹性接入，确立托尼-彼得师徒弧光", barrier: "轻联动", note: "费奇“弹性纠偏”经典案例：中期临时谈妥索尼合作，无缝嫁接进阶段三主线。", tags: ["genre"] },
    { workId: "thor-ragnarok-2017", lane: "cosmic", x: 885, genre: "复古霓虹喜剧", anchor: "索尔 / 浩克 / 洛基", hook: "阿斯加德毁灭，片尾直撞灭霸圣殿二号", barrier: "轻联动", note: "成功用喜剧风格盘活雷神系列，但也埋下后续《雷神4》过度滑稽化的隐患。", tags: ["genre"] },
    { workId: "avengers-infinity-war", lane: "earth", x: 960, isHub: true, convergeFrom: ["cosmic", "magic", "street"], genre: "史诗反派悲剧", anchor: "灭霸 + 四路英雄", hook: "响指抹除半数生灵，史上最强悬念收尾", barrier: "中联动", note: "10 年 4 条线首次全面合流：以反派灭霸为主角视角推进，群像调度教科书。", tags: [] },
    { workId: "avengers-endgame", lane: "earth", x: 1045, isHub: true, convergeFrom: ["cosmic", "magic", "street"], genre: "时间劫持史诗终章", anchor: "钢铁侠 / 美队谢幕", hook: "无限传奇完美收官，同时留下双核退场真空", barrier: "高联动", note: "豆瓣 8.5 最高分：11 年情感投资一次性兑现，但一次性送走两大支柱也成为 P4 阵痛源头。", tags: [] },

    // Phase 4 (x: 1135..1345) — Notice NO Avengers Hub!
    { workId: "wandavision-2021", lane: "magic", x: 1140, genre: "情景喜剧心理悬疑", anchor: "旺达 / 幻视", hook: "绯红女巫觉醒与黑暗神书", barrier: "轻联动", note: "豆瓣 9.0：证明长篇剧集极适合深挖角色心理创伤，剧集口碑反超同期电影。", tags: ["series_win", "genre"] },
    { workId: "loki-series", lane: "magic", x: 1195, genre: "复古科幻时间官僚", anchor: "洛基 / 莫比乌斯", hook: "引入 TVA、神圣时间线崩解与多元宇宙开启", barrier: "轻联动", note: "两季豆瓣 8.5/9.0：多元宇宙传奇真正的主线脊梁，但把核心世界观放在流媒体抬高了院线门槛。", tags: ["series_win", "genre"] },
    { workId: "shang-chi-2021", lane: "earth", x: 1225, genre: "东方功夫奇幻", anchor: "尚气 / 文武", hook: "十环神器发出未知宇宙信号", barrier: "零门槛", note: "漫威议会制片人认领机制的代表作，但上映后长达 5 年未再登场导致角色热度断档。", tags: ["zero", "genre"] },
    { workId: "eternals-2021", lane: "cosmic", x: 1255, genre: "史诗群像科幻", anchor: "瑟西与永恒族", hook: "天神族审判与黑骑士彩蛋（长期未回收）", barrier: "零门槛", note: "单片塞入 10 位新主角导致叙事稀释，豆瓣 5.8 成为阶段四口碑滑坡标志之一。", tags: ["fail"] },
    { workId: "spider-man-no-way-home-2021", lane: "street", x: 1290, convergeFrom: ["magic"], genre: "三代同框情怀动作", anchor: "三代蜘蛛侠", hook: "全员遗忘彼得，重启孤身街头线", barrier: "高情怀", note: "全球近 19 亿美元救市，但高度依赖旧版情怀与多元宇宙设定。", tags: [] },
    { workId: "doctor-strange-mom-2022", lane: "magic", x: 1330, genre: "恐怖风格多元冒险", anchor: "奇异博士 / 旺达", hook: "提出 616 编号与多元宇宙“入侵”概念", barrier: "强绑定剧集", note: "未看《旺达幻视》的观众会对旺达黑化感到突兀，暴露电影强绑剧集的断层问题。", tags: ["fail"] },
    { workId: "thor-love-thunder-2022", lane: "cosmic", x: 1365, genre: "过度喜剧化冒险", anchor: "索尔 / 简", hook: "无关键主线推进", barrier: "轻联动", note: "豆瓣 5.4：类型混搭失控的反面教材——密集玩梗彻底消解了反派屠神者的悲剧张力。", tags: ["fail"] },

    // Phase 5 (x: 1420..1585)
    { workId: "quantumania-2023", lane: "magic", x: 1425, fractureAfter: true, genre: "量子太空冒险", anchor: "蚁人 / 征服者康", hook: "原定康线核心铺垫（后因演员危机整条腰斩）", barrier: "中联动", note: "豆瓣 5.8：绿幕工业化失控 + 铺垫反派被主角团轻易击败，最终因黑天鹅事件被迫废弃主线。", tags: ["fail"] },
    { workId: "guardians-3-2023", lane: "cosmic", x: 1460, genre: "情感动物保护太空剧", anchor: "火箭浣熊 / 银护", hook: "初代银护体面谢幕，几乎零主线包袱", barrier: "零门槛", note: "豆瓣 8.3（多元宇宙最高分电影）：在低谷期证明“独立完整的情感闭环”才是最高壁垒。", tags: ["zero", "genre"] },
    { workId: "the-marvels-2023", lane: "cosmic", x: 1495, genre: "轻喜剧太空动作", anchor: "惊奇队长 / 莫妮卡 / 卡玛拉", hook: "片尾引入平行宇宙 X 战警野兽", barrier: "强绑定剧集", note: "豆瓣 4.9 + 票房惨败：要求观众先看两部 Disney+ 剧集的“作业感”彻底击穿路人盘。", tags: ["fail"] },
    { workId: "deadpool-wolverine-2024", lane: "xmen", x: 1530, convergeFrom: ["magic"], genre: "R级元喜剧动作", anchor: "死侍 / 金刚狼", hook: "正式打通福斯 Earth-10005 与 TVA", barrier: "中情怀", note: "2024 现象级救市：证明观众并非厌倦超英，而是渴望鲜明风格与高情绪价值。", tags: ["genre"] },
    { workId: "cap-brave-new-world-2025", lane: "earth", x: 1560, genre: "政治动作惊悚", anchor: "山姆·威尔逊", hook: "山姆重启复仇者；红浩克危机", barrier: "强绑定剧集", note: "豆瓣 4.8（院线历史最低）：直接把剧集过渡角色推上大银幕，缺乏大银幕情感铺垫与剧本定力。", tags: ["fail"] },
    { workId: "daredevil-born-again-2025", lane: "street", x: 1585, genre: "暗黑律政街头犯罪", anchor: "马特·默多克 / 金并", hook: "纽约街头反义警法案，正式并入 MCU 主线", barrier: "零门槛", note: "两季豆瓣 7.6 → 8.3：回归扎实人物戏与写实动作，成为流媒体口碑支柱。", tags: ["series_win", "zero"] },
    { workId: "thunderbolts-2025", lane: "earth", x: 1615, genre: "反英雄心理疗愈动作", anchor: "叶莲娜 / 巴基 / 哨兵", hook: "集结为“新复仇者”团队", barrier: "轻联动", note: "烂番茄 88% / 豆瓣 6.5：鲍勃·艾格点名的“质量优先”转型标杆，虽票房受前期透支拖累但扭转影评风向。", tags: ["divergence"] },

    // Phase 6 (x: 1665..1780)
    { workId: "f4-first-steps-2025", lane: "cosmic", x: 1665, genre: "1960复古未来家庭科幻", anchor: "神奇4侠一家", hook: "确立 Earth-828 宇宙，直连毁灭博士", barrier: "零门槛", note: "典型中美评价剪刀差：北美烂番茄 88%、票房 5.22 亿美元，豆瓣仅 5.7（中国观众嫌冲突偏平缓）。", tags: ["divergence", "zero"] },
    { workId: "spider-man-brand-new-day-2026", lane: "street", x: 1700, genre: "写实街头成长动作", anchor: "孤身彼得·帕克", hook: "联动惩罚者与全新变种人伏笔，彩蛋直通《毁灭日》", barrier: "零门槛", note: "2026 决定性拐点：豆瓣 7.7 + 全球票房 25.35 亿美元（影史第三），验证限产与回归角色本体的威力。", tags: ["zero", "genre"] },
    { workId: "vision-quest-2026", lane: "magic", x: 1720, genre: "AI 哲学悬疑剧集", anchor: "白幻视", hook: "收束《旺达幻视》三部曲", barrier: "轻联动", note: "豆瓣 8.6：2026 剧集口碑巅峰，再次印证精简产能后剧集品质显著回升。", tags: ["series_win"] },
    { workId: "avengers-doomsday", lane: "earth", x: 1785, isHub: true, convergeFrom: ["cosmic", "magic", "street", "xmen"], genre: "三宇宙对撞史诗", anchor: "毁灭博士(唐尼) + 三宇宙英雄", hook: "Earth-616 / 828 / 10005 碰撞，回收 P4–P5 沉没角色", barrier: "高联动", note: "2026.12 公映：罗素兄弟回归 + 康线硬切毁灭博士，承担止损与强力收束使命。", tags: [] },
    { workId: "avengers-secret-wars-2027", lane: "earth", x: 1855, isHub: true, convergeFrom: ["cosmic", "magic", "street", "xmen"], genre: "多元宇宙软重启终章", anchor: "全宇宙集结", hook: "合并时间线，开启低门槛 X 战警新时代", barrier: "高联动", note: "2027.12 定档：决定 MCU 能否卸下 40 部旧作包袱、重启下一个十年的终极一战。", tags: [] },

    // Legacy X-Men markers on xmen lane
    { workId: "xmen-first-class-2011", lane: "xmen", x: 220, genre: "冷战谍战变种人", anchor: "青年 X 教授 / 万磁王", hook: "奠定变种人理念对立母题", barrier: "零门槛", note: "豆瓣 8.3：旧福斯宇宙极高水准的类型化叙事，成为未来并入 MCU 的情怀护城河。", tags: ["zero", "genre"] },
    { workId: "xmen-days-of-future-past-2014", lane: "xmen", x: 525, genre: "双时间线末日穿越", anchor: "金刚狼 / 两代 X 战警", hook: "首创超英“软重启”时间线范本", barrier: "轻联动", note: "豆瓣 8.2：漫威《秘密战争》软重启思路的最佳历史参照。", tags: ["genre"] },
    { workId: "logan-2017", lane: "xmen", x: 865, genre: "R级公路西部悲剧", anchor: "暮年金刚狼", hook: "超英作者电影天花板", barrier: "零门槛", note: "豆瓣 8.3：彻底打破合家欢套路，为后来《死侍与金刚狼》的情怀爆点蓄满势能。", tags: ["zero", "genre"] },
  ];

  // Annual output & Douban film avg (2008-2026) grounded in verified MCU slate
  const ENG_PACING_DATA = [
    { year: 2008, films: 2, series: 0, avg: 7.75, note: "《钢铁侠》(8.4) + 《无敌浩克》(7.1)：独立制片起家，以小博大验证共享宇宙。" },
    { year: 2010, films: 1, series: 0, avg: 7.70, note: "《钢铁侠2》(7.7)：稳健扩充神盾局与黑寡妇，节奏克制。" },
    { year: 2011, films: 2, series: 0, avg: 7.20, note: "《雷神》(7.2) + 《美队1》(7.2)：一年两片完成初代复联拼图。" },
    { year: 2012, films: 1, series: 0, avg: 8.30, note: "《复仇者联盟》(8.3)：4 年铺垫首次收口，口碑与商业双爆。" },
    { year: 2013, films: 2, series: 0, avg: 7.65, note: "《钢铁侠3》(7.9) + 《雷神2》(7.4)：平稳过渡至阶段二。" },
    { year: 2014, films: 2, series: 0, avg: 8.10, note: "《美队2》(8.1) + 《银河护卫队》(8.1)：类型混搭双巅峰。" },
    { year: 2015, films: 2, series: 0, avg: 7.60, note: "《复联2》(7.5) + 《蚁人》(7.7)；同年 8 月费奇脱离创意委员会，组建“漫威议会”。" },
    { year: 2016, films: 2, series: 0, avg: 7.75, note: "《美队3》(7.9) + 《奇异博士》(7.6)：漫威议会掌舵后进入最稳健创作期。" },
    { year: 2017, films: 3, series: 0, avg: 7.57, note: "《银护2》(8.0) + 《蜘蛛侠1》(7.3) + 《雷神3》(7.4)：提速至一年三片但质量极稳。" },
    { year: 2018, films: 3, series: 0, avg: 7.27, note: "《黑豹》(6.5) + 《复联3》(8.1) + 《蚁人2》(7.2)：情绪势能推向最高点。" },
    { year: 2019, films: 3, series: 0, avg: 7.63, note: "《惊队》(6.8) + 《复联4》(8.5) + 《蜘蛛侠2》(7.6)：无限传奇封神，但双核同时退场。" },
    { year: 2021, films: 4, series: 5, avg: 6.15, note: "Disney+ 冲量爆发：一年 4 片 + 5 剧（共 9 部），费奇精力被稀释，院线均分骤降 1.48 分。" },
    { year: 2022, films: 3, series: 3, avg: 5.70, note: "《奇异博士2》(6.3) + 《雷神4》(5.4) + 《黑豹2》(5.4) + 3 剧：强绑剧集与喜剧失控引发疲劳。" },
    { year: 2023, films: 3, series: 2, avg: 6.33, note: "极度分化：《银护3》(8.3) 独木难支，《蚁人3》(5.8) 与《惊队2》(4.9) 暴露作业感危机。" },
    { year: 2024, films: 1, series: 2, avg: 6.90, note: "鲍勃·艾格宣布永久限产（年均 2–3 片 + 2 剧）；《死侍与金刚狼》(6.9) 止血救市。" },
    { year: 2025, films: 3, series: 2, avg: 5.67, note: "转型阵痛与中美分化：《美队4》(4.8) 历史谷底，但《雷霆特攻队*》(RT 88%) 与《神奇4侠》(RT 88%) 扭转北美口碑。" },
    { year: 2026, films: 2, series: 3, avg: 7.70, note: "质量回暖兑现：《蜘蛛侠4》(7.7 / $25.35亿)、《夜魔侠S2》(8.3)、《幻视任务》(8.6) 齐发，蓄力《复联5》。" },
  ];

  const ENG_MILESTONES = [
    { year: 2015, label: "2015 漫威议会成立", color: "#15803d", detail: "2015 年 8 月凯文·费奇向鲍勃·艾格摊牌，推动漫威影业脱离佩尔穆特与创意委员会，建立制片人“漫威议会（Parliament）”，开启阶段三 11 片全员高口碑的黄金期。" },
    { year: 2019, label: "2019 双核同时退场", color: "#b45309", detail: "《复联4：终局之战》（8.5）创下商业与情感巅峰，但钢铁侠与美国队长同时退场，叠加博斯曼离世，导致后续 5 年失去稳固的情感中轴。" },
    { year: 2021, label: "2021 Disney+ 扩产", color: "#b91c1c", detail: "查佩克时期为流媒体冲量，2021–2023 年爆发式输出 10 部剧集 + 9 部电影；费奇核心大脑带宽过载，院线均分从 7.63 断崖跌至 5.70–6.15，观众产生严重“作业感”。" },
    { year: 2024, label: "2024 艾格永久限产", color: "#1d4ed8", detail: "2024 年 5 月与 2025 年 5 月财报会上，鲍勃·艾格公开反思“做得太多失去焦点”，确立每年最多 2–3 部电影 + 约 2 部剧集的质量铁律，并放弃强迫补剧策略。" },
    { year: 2026, label: "2026 毁灭日硬切纠偏", color: "#7c3aed", detail: "《蜘蛛侠：崭新之日》（7.7 / 25.35 亿美元）率先引爆市场；12 月《复联5：毁灭日》以唐尼回归演毁灭博士 + 三宇宙对撞完成止损，铺路 2027 软重启。" },
  ];

  const ENG_RULES = [
    { tag: "组织治理", title: "制片人议会与带宽上限", body: "“漫威议会”靠核心制片人自下而上认领热爱题材并互相托底，但最终拍板仍高度依赖费奇。一旦年产能超过 3 片 + 2 剧，品质必然断崖衰减。", cases: ["cap-civil-war-2016", "shang-chi-2021"] },
    { tag: "铁律 1 · 情感锚点", title: "核心锚点交接不能断档", body: "无限传奇靠托尼与史蒂夫互为镜像撑起 11 年情感主轴；终局后双核同时离场、新角色（如尚气）长达 5 年未再露面，直接导致观众情感失焦。", cases: ["avengers-endgame", "cap-brave-new-world-2025"] },
    { tag: "铁律 2 · 跨媒介边界", title: "联动是加分项，不能变前置作业", body: "《银护3》(8.3) 与《蜘蛛侠4》(7.7) 几乎零前置门槛依然封神；《惊奇队长2》(4.9) 强绑两部剧集则彻底吓退路人观众。", cases: ["guardians-3-2023", "the-marvels-2023"] },
    { tag: "铁律 3 · 阶段节奏", title: "每 5–7 部作品必须有一次收口大事件", body: "P1–P3 每 2–3 年必有《复联》或《内战》把支线拧成一股绳；P4–P5 长达 5 年没有复联集结，导致观众看不到主线方向。", cases: ["avengers-2012", "avengers-infinity-war"] },
    { tag: "铁律 4 · 类型混搭", title: "单部靠成熟类型立住，不靠彩蛋撑场", body: "《美队2》是政治惊悚、《蚁人》是劫盗喜剧、《旺达幻视》是情景悬疑——先是一部好类型片，再是一块宇宙拼图。", cases: ["cap-winter-soldier-2014", "wandavision-2021"] },
    { tag: "铁律 5 · 弹性纠偏", title: "不锁死十年剧本，预留黑天鹅硬切接口", body: "从临时接入索尼蜘蛛侠到“征服者康”腰斩后迅速换轨毁灭博士，共享宇宙必须用模块化接口应对演员、版权与市场突变。", cases: ["quantumania-2023", "avengers-doomsday"] },
  ];

  const engState = {
    subtab: "metro",
    laneFilter: "all",
    selectedStationId: "avengers-infinity-war",
    selectedMilestoneYear: 2021,
    xrayFilter: "all",
    initialized: false,
  };

  function getScoreClass(score) {
    if (score == null) return "score-tbd";
    if (score >= 7.5) return "score-high";
    if (score >= 6.0) return "score-mid";
    return "score-low";
  }

  function getScoreColor(score) {
    if (score == null) return "#7c3aed";
    if (score >= 7.5) return "#16a34a";
    if (score >= 6.0) return "#2563eb";
    return "#dc2626";
  }

  function initEngineeringMode() {
    if (engState.initialized) return;
    engState.initialized = true;

    document.querySelectorAll(".eng-subtab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-eng-tab");
        engState.subtab = target;
        document.querySelectorAll(".eng-subtab").forEach((b) => {
          const isAct = b.getAttribute("data-eng-tab") === target;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-selected", isAct ? "true" : "false");
        });
        document.querySelectorAll(".eng-subview").forEach((v) => {
          v.classList.toggle("active", v.id === `eng-view-${target}`);
        });
        renderEngineeringMode();
      });
    });

    // Blueprint presets & live listeners
    const PRESETS = {
      infinity: { name: "无限传奇标杆模型", years: 10, works: 18, anchors: 3, hubInterval: 5, seriesPct: 10, barrier: "low", genres: ["动作冒险", "政治惊悚", "太空歌剧", "侠盗喜剧"] },
      overload: { name: "多元宇宙过载反例", years: 4, works: 20, anchors: 1, hubInterval: 9, seriesPct: 55, barrier: "high", genres: ["动作冒险", "太空歌剧"] },
      indie: { name: "轻量原创 IP 起步蓝图", years: 5, works: 8, anchors: 2, hubInterval: 4, seriesPct: 25, barrier: "low", genres: ["动作冒险", "心理悬疑", "东方武侠/奇幻"] },
    };

    document.querySelectorAll(".eng-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PRESETS[btn.getAttribute("data-bp-preset")];
        if (!p) return;
        document.getElementById("bpNameInput").value = p.name;
        document.getElementById("bpYearsRange").value = p.years;
        document.getElementById("bpWorksRange").value = p.works;
        document.getElementById("bpAnchorsRange").value = p.anchors;
        document.getElementById("bpHubIntervalRange").value = p.hubInterval;
        document.getElementById("bpSeriesPctRange").value = p.seriesPct;
        document.getElementById("bpBarrierSelect").value = p.barrier;
        document.querySelectorAll("#bpGenreChecks input[type=checkbox]").forEach((cb) => {
          cb.checked = p.genres.includes(cb.value);
        });
        renderBlueprintBuilder();
        showToast(`已套用预设：${p.name}`);
      });
    });

    ["bpNameInput", "bpYearsRange", "bpWorksRange", "bpAnchorsRange", "bpHubIntervalRange", "bpSeriesPctRange", "bpBarrierSelect"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", renderBlueprintBuilder);
    });
    document.querySelectorAll("#bpGenreChecks input[type=checkbox]").forEach((cb) => {
      cb.addEventListener("change", renderBlueprintBuilder);
    });

    const expMdBtn = document.getElementById("bpExportMdBtn");
    if (expMdBtn) expMdBtn.addEventListener("click", exportBlueprintMarkdown);
    const copyJsonBtn = document.getElementById("bpCopyJsonBtn");
    if (copyJsonBtn) copyJsonBtn.addEventListener("click", copyBlueprintJson);

    renderEngineeringMode();
  }

  function renderEngineeringMode() {
    if (engState.subtab === "metro") {
      renderMetroLanePills();
      renderMetroSvg();
      renderMetroDetail();
    } else if (engState.subtab === "analytics") {
      renderPacingSvg();
      renderMilestoneBanner();
      renderRulesGrid();
      renderXrayFilters();
      renderXrayGrid();
    } else if (engState.subtab === "blueprint") {
      renderBlueprintBuilder();
    }
  }

  function renderMetroLanePills() {
    const wrap = document.getElementById("engLanePills");
    if (!wrap) return;
    const pills = [{ id: "all", label: "全部 5 条故事线", color: "#141923" }, ...ENG_LANES];
    wrap.innerHTML = pills
      .map((p) => {
        const active = engState.laneFilter === p.id ? " active" : "";
        const dot = p.id === "all" ? "" : `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${p.color};margin-right:5px;"></span>`;
        return `<button class="work-pill${active}" data-eng-lane="${p.id}" type="button">${dot}${esc(p.label)}</button>`;
      })
      .join("");
    wrap.querySelectorAll("[data-eng-lane]").forEach((btn) => {
      btn.addEventListener("click", () => {
        engState.laneFilter = btn.getAttribute("data-eng-lane");
        renderMetroLanePills();
        renderMetroSvg();
      });
    });
  }

  function renderMetroSvg() {
    const svg = document.getElementById("engMetroSvg");
    if (!svg) return;
    const isDark = state.theme === "dark";
    const textInk = isDark ? "#e2e8f0" : "#1e293b";
    const subInk = isDark ? "#94a3b8" : "#64748b";
    const phaseBgEven = isDark ? "rgba(30,41,59,0.55)" : "rgba(226,232,240,0.42)";
    const phaseBgOdd = isDark ? "rgba(15,23,42,0.35)" : "rgba(255,255,255,0.65)";

    const phases = [
      { label: "阶段 1 · 初代集结 (2008–2012)", x: 85, w: 285 },
      { label: "阶段 2 · 裂痕扩张 (2013–2015)", x: 370, w: 335 },
      { label: "阶段 3 · 内战与终局 (2016–2019)", x: 705, w: 385 },
      { label: "阶段 4 · 扩产失焦 · 无复联收口 (2021–2022)", x: 1090, w: 305 },
      { label: "阶段 5 · 分化与限产 (2023–2025)", x: 1395, w: 245 },
      { label: "阶段 6 · 软重启 (2025–2027)", x: 1640, w: 260 },
    ];

    const laneMap = new Map(ENG_LANES.map((l) => [l.id, l]));
    let out = "";

    // Phase columns
    phases.forEach((p, idx) => {
      const fill = idx % 2 === 0 ? phaseBgEven : phaseBgOdd;
      const warnTag = idx === 3 ? (isDark ? "rgba(185,28,28,0.16)" : "rgba(254,226,226,0.55)") : fill;
      out += `<rect x="${p.x}" y="12" width="${p.w}" height="534" rx="8" fill="${warnTag}" stroke="${isDark ? '#334155' : '#cbd5e1'}" stroke-width="1"/>`;
      out += `<text x="${p.x + 10}" y="34" font-size="11.5" font-weight="800" fill="${idx === 3 ? '#dc2626' : subInk}">${esc(p.label)}</text>`;
    });

    // Lane tracks & left labels
    ENG_LANES.forEach((lane) => {
      const dimmed = engState.laneFilter !== "all" && engState.laneFilter !== lane.id;
      out += `<rect x="8" y="${lane.y - 16}" width="72" height="32" rx="6" fill="${lane.color}" opacity="${dimmed ? 0.25 : 0.92}"/>`;
      out += `<text x="44" y="${lane.y + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${esc(lane.label.slice(0, 4))}</text>`;

      if (lane.id === "magic") {
        // Solid up to Quantumania (x=1425), then dashed red fracture & re-route into Doomsday (x=1755, y=110)
        out += `<line class="metro-track${dimmed ? ' dimmed' : ''}" x1="85" y1="${lane.y}" x2="1425" y2="${lane.y}" stroke="${lane.color}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
        out += `<line class="metro-track${dimmed ? ' dimmed' : ''}" x1="1425" y1="${lane.y}" x2="1720" y2="${lane.y}" stroke="#dc2626" stroke-width="3" stroke-dasharray="7,5" opacity="0.75"/>`;
        out += `<text x="1505" y="${lane.y - 10}" font-size="10.5" font-weight="800" fill="#dc2626" opacity="${dimmed ? 0.2 : 1}">✕ 康线腰斩 → 换轨毁灭博士</text>`;
      } else {
        out += `<line class="metro-track${dimmed ? ' dimmed' : ''}" x1="85" y1="${lane.y}" x2="1880" y2="${lane.y}" stroke="${lane.color}" stroke-width="4" stroke-linecap="round" opacity="0.62"/>`;
      }
    });

    // Convergence bezier curves into Hub stations
    ENG_METRO_STATIONS.forEach((st) => {
      if (!st.convergeFrom) return;
      const targetLane = laneMap.get(st.lane);
      st.convergeFrom.forEach((fromId) => {
        const srcLane = laneMap.get(fromId);
        if (!srcLane || !targetLane) return;
        const dimmed = engState.laneFilter !== "all" && engState.laneFilter !== fromId && engState.laneFilter !== st.lane;
        const x1 = st.x - 36;
        const y1 = srcLane.y;
        const x2 = st.x;
        const y2 = targetLane.y;
        const cx1 = x1 + 22;
        const cx2 = x2 - 10;
        out += `<path class="metro-track${dimmed ? ' dimmed' : ''}" d="M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}" stroke="${srcLane.color}" stroke-width="2.6" stroke-dasharray="${st.isHub ? '' : '4,3'}" opacity="0.72"/>`;
      });
    });

    // Station nodes (alternate label top/bottom per lane to prevent overlaps)
    const laneCounts = {};
    ENG_METRO_STATIONS.forEach((st) => {
      const w = workMap.get(st.workId);
      if (!w) return;
      const lane = laneMap.get(st.lane);
      const dimmed = engState.laneFilter !== "all" && engState.laneFilter !== st.lane && !(st.convergeFrom && st.convergeFrom.includes(engState.laneFilter));
      const isSelected = engState.selectedStationId === st.workId;
      const col = getScoreColor(w.douban_score);
      const isSeries = w.media_type === "series";
      const r = st.isHub ? 12 : 8.5;
      const laneIdx = (laneCounts[st.lane] || 0); laneCounts[st.lane] = laneIdx + 1;
      const labelOffset = laneIdx % 2 === 0 ? -18 : 24;
      const shortTitle = w.zh.replace("复仇者联盟", "复联").replace("美国队长", "美队").replace("银河护卫队", "银护").replace("蜘蛛侠：", "蜘蛛侠·").replace("奇异博士", "奇异").replace("蚁人与黄蜂女：", "蚁人·").replace("X战警：", "X战警·").slice(0, 8);

      out += `<g class="metro-station${dimmed ? ' dimmed' : ''}${isSelected ? ' active' : ''}" data-metro-work="${esc(st.workId)}" transform="translate(${st.x}, ${lane.y})">`;
      if (isSelected) {
        out += `<circle class="metro-node-halo" cx="0" cy="0" r="${r + 7}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="3,2"/>`;
      }
      if (st.isHub) {
        out += `<circle cx="0" cy="0" r="${r + 3.5}" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="2"/>`;
      }
      if (isSeries) {
        out += `<rect class="metro-node-ring" x="${-r}" y="${-r}" width="${r * 2}" height="${r * 2}" rx="2" transform="rotate(45)" fill="${isDark ? '#0f172a' : '#ffffff'}" stroke="${col}" stroke-width="3"/>`;
      } else {
        out += `<circle class="metro-node-ring" cx="0" cy="0" r="${r}" fill="${isDark ? '#0f172a' : '#ffffff'}" stroke="${col}" stroke-width="3"/>`;
      }
      if (w.douban_score != null) {
        out += `<text x="0" y="3.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="${col}">${w.douban_score.toFixed(1)}</text>`;
      } else {
        out += `<text x="0" y="3.5" text-anchor="middle" font-size="8" font-weight="900" fill="${col}">映前</text>`;
      }
      out += `<text x="0" y="${labelOffset}" text-anchor="middle" font-size="10.5" font-weight="${st.isHub ? 800 : 600}" fill="${textInk}">${esc(shortTitle)}</text>`;
      out += `</g>`;
    });

    svg.innerHTML = out;
    svg.querySelectorAll("[data-metro-work]").forEach((el) => {
      el.addEventListener("click", () => {
        engState.selectedStationId = el.getAttribute("data-metro-work");
        renderMetroSvg();
        renderMetroDetail();
      });
    });
  }

  function renderMetroDetail() {
    const box = document.getElementById("engMetroDetail");
    if (!box) return;
    const st = ENG_METRO_STATIONS.find((s) => s.workId === engState.selectedStationId) || ENG_METRO_STATIONS[0];
    const w = workMap.get(st.workId);
    const lane = ENG_LANES.find((l) => l.id === st.lane);
    if (!w) return;
    const scoreTxt = w.douban_score != null ? `豆瓣 ${w.douban_score.toFixed(1)}` : "尚未公映";
    const mediaTxt = w.media_type === "series" ? "Disney+ 剧集" : (w.media_type === "legacy" ? "跨宇宙经典电影" : "院线电影");

    box.innerHTML = `
      <div class="eng-detail-grid">
        <div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px;">
            <span class="eng-rule-tag" style="background:${lane.color}20;color:${lane.color};">${esc(lane.label)}</span>
            <span class="eng-score-pill ${getScoreClass(w.douban_score)}">${scoreTxt}</span>
            <span style="font-size:12px;color:var(--ink-muted);">${w.release_year} · ${w.phase ? `阶段 ${w.phase}` : "跨宇宙"} · ${mediaTxt}</span>
            ${st.isHub ? '<span class="eng-score-pill" style="background:#fef3c7;color:#b45309;">★ 多线合流枢纽</span>' : ""}
          </div>
          <h3 style="margin:0 0 6px;font-size:18px;">${esc(w.zh)} <span style="font-weight:500;font-size:13px;color:var(--ink-muted);">${esc(w.en || "")}</span></h3>
          <p style="margin:0 0 10px;font-size:13.5px;line-height:1.6;"><strong>叙事工程解剖：</strong>${esc(st.note)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-primary" id="engJumpGraphBtn" type="button">🕸️ 在关系图中打开本作</button>
            <button class="btn-outline" id="engJumpTimelineBtn" type="button">📅 去时间轴查看详情</button>
          </div>
        </div>
        <div class="eng-blocks-row">
          <div class="eng-block"><div class="eng-block-lbl">🎬 类型外壳</div><div class="eng-block-val">${esc(st.genre)}</div></div>
          <div class="eng-block"><div class="eng-block-lbl">⚓ 情感锚点</div><div class="eng-block-val">${esc(st.anchor)}</div></div>
          <div class="eng-block"><div class="eng-block-lbl">🪝 埋入钩子</div><div class="eng-block-val">${esc(st.hook)}</div></div>
          <div class="eng-block"><div class="eng-block-lbl">🚧 补课门槛</div><div class="eng-block-val">${esc(st.barrier)}</div></div>
        </div>
      </div>
    `;
    const jGraph = document.getElementById("engJumpGraphBtn");
    if (jGraph) jGraph.addEventListener("click", () => jumpFromTimelineToGraph(st.workId));
    const jTl = document.getElementById("engJumpTimelineBtn");
    if (jTl) {
      jTl.addEventListener("click", () => {
        state.tlSearch = w.zh;
        const inp = document.getElementById("tlSearchInput");
        if (inp) inp.value = w.zh;
        switchTab("timeline");
      });
    }
  }

  function renderPacingSvg() {
    const svg = document.getElementById("engPacingSvg");
    if (!svg) return;
    const isDark = state.theme === "dark";
    const gridCol = isDark ? "#334155" : "#cbd5e1";
    const inkCol = isDark ? "#cbd5e1" : "#334155";
    const padL = 54, padR = 54, padT = 62, padB = 40;
    const W = 1120, H = 340;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const n = ENG_PACING_DATA.length;
    const stepX = plotW / n;

    let out = "";
    // Horizontal grid lines for Douban score (4.0 to 9.0)
    [4, 5, 6, 7, 8, 9].forEach((sc) => {
      const y = padT + plotH - ((sc - 4) / 5) * plotH;
      out += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${gridCol}" stroke-dasharray="${sc === 6 ? '5,3' : '2,3'}" stroke-width="${sc === 6 ? 1.4 : 1}"/>`;
      out += `<text x="${W - padR + 8}" y="${y + 4}" font-size="11" fill="${sc === 6 ? '#dc2626' : inkCol}">${sc.toFixed(1)}</text>`;
    });
    // Left axis ticks (count 0..10)
    [0, 2, 4, 6, 8, 10].forEach((cnt) => {
      const y = padT + plotH - (cnt / 10) * plotH;
      out += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="${inkCol}">${cnt}部</text>`;
    });

    // Overload zone highlight (2021-2023)
    const idx2021 = ENG_PACING_DATA.findIndex((d) => d.year === 2021);
    const ox = padL + idx2021 * stepX;
    out += `<rect x="${ox}" y="${padT}" width="${stepX * 3}" height="${plotH}" fill="rgba(220,38,38,0.09)" rx="4"/>`;
    out += `<text x="${ox + stepX * 1.5}" y="${padT + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">产能过载区（10剧+9片）</text>`;

    // Bars + Line points
    const pts = [];
    ENG_PACING_DATA.forEach((d, i) => {
      const cx = padL + i * stepX + stepX / 2;
      const barW = Math.min(28, stepX * 0.56);
      const filmH = (d.films / 10) * plotH;
      const seriesH = (d.series / 10) * plotH;
      const yFilm = padT + plotH - filmH;
      const ySeries = yFilm - seriesH;
      const isSel = engState.selectedMilestoneYear === d.year;

      if (isSel) {
        out += `<rect x="${cx - stepX / 2 + 2}" y="${padT}" width="${stepX - 4}" height="${plotH}" fill="rgba(29,78,216,0.10)" rx="4"/>`;
      }
      out += `<rect x="${cx - barW / 2}" y="${yFilm}" width="${barW}" height="${filmH}" rx="3" fill="#3b82f6" opacity="0.82"/>`;
      if (d.series > 0) {
        out += `<rect x="${cx - barW / 2}" y="${ySeries}" width="${barW}" height="${seriesH}" rx="3" fill="#8b5cf6" opacity="0.88"/>`;
      }
      out += `<text x="${cx}" y="${H - 14}" text-anchor="middle" font-size="11" font-weight="${isSel ? 800 : 600}" fill="${isSel ? '#2563eb' : inkCol}">${d.year}</text>`;

      const scoreY = padT + plotH - ((d.avg - 4) / 5) * plotH;
      pts.push({ cx, y: scoreY, d });
    });

    // Polyline for Douban average
    const poly = pts.map((p) => `${p.cx},${p.y}`).join(" ");
    out += `<polyline points="${poly}" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/>`;
    pts.forEach((p) => {
      const dotCol = p.d.avg < 6.0 ? "#dc2626" : "#f59e0b";
      out += `<circle cx="${p.cx}" cy="${p.y}" r="5" fill="${isDark ? '#0f172a' : '#ffffff'}" stroke="${dotCol}" stroke-width="2.6"/>`;
      out += `<text x="${p.cx}" y="${p.y - 10}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${dotCol}">${p.d.avg.toFixed(1)}</text>`;
      // Transparent hit column
      out += `<rect class="pacing-year-hit" data-pacing-year="${p.d.year}" x="${p.cx - stepX / 2}" y="${padT}" width="${stepX}" height="${plotH + 24}" fill="transparent"/>`;
    });

    // Milestone flags on top
    ENG_MILESTONES.forEach((m, idx) => {
      const i = ENG_PACING_DATA.findIndex((d) => d.year === m.year);
      if (i < 0) return;
      const cx = padL + i * stepX + stepX / 2;
      const active = engState.selectedMilestoneYear === m.year;
      const fy = idx % 2 === 0 ? 10 : 32;
      out += `<g class="pacing-flag" data-pacing-year="${m.year}">`;
      out += `<line x1="${cx}" y1="${fy + 18}" x2="${cx}" y2="${padT}" stroke="${m.color}" stroke-width="1.5" stroke-dasharray="3,2"/>`;
      out += `<rect x="${cx - 56}" y="${fy}" width="112" height="20" rx="10" fill="${active ? m.color : (isDark ? '#1e293b' : '#ffffff')}" stroke="${m.color}" stroke-width="1.6"/>`;
      out += `<text x="${cx}" y="${fy + 13.5}" text-anchor="middle" font-size="10" font-weight="800" fill="${active ? '#ffffff' : m.color}">${esc(m.label)}</text>`;
      out += `</g>`;
    });

    svg.innerHTML = out;
    svg.querySelectorAll("[data-pacing-year]").forEach((el) => {
      el.addEventListener("click", () => {
        engState.selectedMilestoneYear = Number(el.getAttribute("data-pacing-year"));
        renderPacingSvg();
        renderMilestoneBanner();
      });
    });
  }

  function renderMilestoneBanner() {
    const el = document.getElementById("engMilestoneBanner");
    if (!el) return;
    const y = engState.selectedMilestoneYear;
    const ms = ENG_MILESTONES.find((m) => m.year === y);
    const pd = ENG_PACING_DATA.find((d) => d.year === y);
    if (!pd) return;
    el.innerHTML = `
      <div>
        <strong>${y} 年诊断 · 产出 ${pd.films} 部电影${pd.series ? ` + ${pd.series} 部剧集` : ""} · 院线豆瓣均分 ${pd.avg.toFixed(2)}</strong>
        <div style="margin-top:4px;color:var(--ink-muted);">${esc(ms ? ms.detail : pd.note)}</div>
      </div>
    `;
  }

  function renderRulesGrid() {
    const grid = document.getElementById("engRulesGrid");
    if (!grid) return;
    grid.innerHTML = ENG_RULES.map((r) => {
      const chips = r.cases
        .map((wid) => {
          const w = workMap.get(wid);
          return w ? `<button class="work-pill" style="font-size:11.5px;padding:3px 9px;" data-rule-work="${esc(wid)}" type="button">↗ ${esc(w.zh)}</button>` : "";
        })
        .join("");
      return `
        <article class="eng-rule-card">
          <span class="eng-rule-tag">${esc(r.tag)}</span>
          <h4 class="eng-rule-title">${esc(r.title)}</h4>
          <p class="eng-rule-body">${esc(r.body)}</p>
          <div class="eng-rule-cases">${chips}</div>
        </article>
      `;
    }).join("");
    grid.querySelectorAll("[data-rule-work]").forEach((btn) => {
      btn.addEventListener("click", () => jumpFromTimelineToGraph(btn.getAttribute("data-rule-work")));
    });
  }

  function renderXrayFilters() {
    const wrap = document.getElementById("engXrayFilters");
    if (!wrap) return;
    const filters = [
      { id: "all", label: "全部代表案例" },
      { id: "zero", label: "🟢 零门槛高分范本" },
      { id: "fail", label: "🔴 强绑定/翻车警示" },
      { id: "genre", label: "🎬 类型混搭标杆" },
      { id: "series_win", label: "📺 剧集反超电影" },
      { id: "divergence", label: "🌏 中美评价剪刀差" },
    ];
    wrap.innerHTML = filters
      .map((f) => `<button class="work-pill${engState.xrayFilter === f.id ? " active" : ""}" data-xray-filter="${f.id}" type="button">${esc(f.label)}</button>`)
      .join("");
    wrap.querySelectorAll("[data-xray-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        engState.xrayFilter = btn.getAttribute("data-xray-filter");
        renderXrayFilters();
        renderXrayGrid();
      });
    });
  }

  function renderXrayGrid() {
    const grid = document.getElementById("engXrayGrid");
    if (!grid) return;
    const list = ENG_METRO_STATIONS.filter((st) => engState.xrayFilter === "all" || (st.tags && st.tags.includes(engState.xrayFilter)));
    grid.innerHTML = list
      .map((st) => {
        const w = workMap.get(st.workId);
        if (!w) return "";
        const scoreTxt = w.douban_score != null ? `豆瓣 ${w.douban_score.toFixed(1)}` : "尚未公映";
        return `
          <article class="eng-xray-card">
            <div class="eng-xray-head">
              <div>
                <div style="font-weight:800;font-size:14.5px;">${esc(w.zh)}</div>
                <div style="font-size:11.5px;color:var(--ink-muted);">${w.release_year} · ${w.phase ? `阶段 ${w.phase}` : "跨宇宙"} · ${w.media_type === "series" ? "剧集" : "电影"}</div>
              </div>
              <span class="eng-score-pill ${getScoreClass(w.douban_score)}">${scoreTxt}</span>
            </div>
            <div class="eng-xray-bricks">
              <div class="eng-brick b-genre"><strong>类型外壳</strong>${esc(st.genre)}</div>
              <div class="eng-brick b-anchor"><strong>情感锚点</strong>${esc(st.anchor)}</div>
              <div class="eng-brick b-hook"><strong>埋入钩子</strong>${esc(st.hook)}</div>
              <div class="eng-brick b-barrier"><strong>补课门槛</strong>${esc(st.barrier)}</div>
            </div>
            <p style="margin:0;font-size:12px;color:var(--ink-muted);line-height:1.5;">${esc(st.note)}</p>
            <div style="margin-top:auto;padding-top:4px;display:flex;justify-content:flex-end;">
              <button class="btn-outline" style="font-size:11.5px;padding:4px 9px;" data-xray-graph="${esc(st.workId)}" type="button">🕸️ 在图谱中查看</button>
            </div>
          </article>
        `;
      })
      .join("");
    grid.querySelectorAll("[data-xray-graph]").forEach((btn) => {
      btn.addEventListener("click", () => jumpFromTimelineToGraph(btn.getAttribute("data-xray-graph")));
    });
  }

  function getBlueprintConfig() {
    const name = (document.getElementById("bpNameInput")?.value || "我的共享故事宇宙").trim();
    const years = Number(document.getElementById("bpYearsRange")?.value || 6);
    const works = Number(document.getElementById("bpWorksRange")?.value || 12);
    const anchors = Number(document.getElementById("bpAnchorsRange")?.value || 3);
    const hubInterval = Number(document.getElementById("bpHubIntervalRange")?.value || 5);
    const seriesPct = Number(document.getElementById("bpSeriesPctRange")?.value || 25);
    const barrier = document.getElementById("bpBarrierSelect")?.value || "mid";
    const genres = Array.from(document.querySelectorAll("#bpGenreChecks input[type=checkbox]:checked")).map((c) => c.value);
    return { name, years, works, anchors, hubInterval, seriesPct, barrier, genres };
  }

  function evaluateBlueprint(cfg) {
    let score = 100;
    const diags = [];
    const annualLoad = cfg.works / cfg.years;

    if (annualLoad > 4.2) {
      score -= 26;
      diags.push({ level: "danger", title: `产能严重过载（年均 ${annualLoad.toFixed(1)} 部）`, body: "触发 MCU 2021–2023 年 Disney+ 冲量预警（年均 6+ 部导致豆瓣均分跌至 5.70）。建议压缩至每年 2–3 部核心作品，守住核心制片人把关带宽。" });
    } else if (annualLoad > 3.2) {
      score -= 10;
      diags.push({ level: "warn", title: `产能偏高（年均 ${annualLoad.toFixed(1)} 部）`, body: "接近漫威阶段三冲刺上限，需要成熟的“制片人议会”分工与前置视觉开发兜底，否则易出现特效和剧本缩水。" });
    } else {
      diags.push({ level: "ok", title: `产能节奏健康（年均 ${annualLoad.toFixed(1)} 部）`, body: "落在鲍勃·艾格 2024 限产红线（每年 2–3 片 + 1–2 剧）以内，有利于维持观众期待值与工业品质。" });
    }

    if (cfg.hubInterval > 7) {
      score -= 22;
      diags.push({ level: "danger", title: `收口间隔过长（每 ${cfg.hubInterval} 部才合流一次）`, body: "触发 MCU 阶段四–五“无《复联》散沙预警”：连续超过 7 部单人作无大事件收束，新角色极易掉线，观众会失去追更主线感。" });
    } else if (cfg.hubInterval >= 6) {
      score -= 8;
      diags.push({ level: "warn", title: `收口周期略偏长（每 ${cfg.hubInterval} 部）`, body: "建议在中期插入一部类似《美队3：内战》的小型双线交汇事件，维持主线势能。" });
    } else {
      diags.push({ level: "ok", title: `收口节奏紧凑（每 ${cfg.hubInterval} 部合流）`, body: "符合无限传奇每 4–6 部必有一次大事件收口的黄金节拍。" });
    }

    if (cfg.barrier === "high" && cfg.seriesPct >= 35) {
      score -= 25;
      diags.push({ level: "danger", title: "高危“补课作业感”叠加（强绑定 + 高剧集占比）", body: "直接命中《惊奇队长2》(4.9) 与《美队4》(4.8) 翻车模式：强迫大银幕观众先补流媒体剧集，会迅速劝退非核心路人盘。" });
    } else if (cfg.barrier === "high") {
      score -= 14;
      diags.push({ level: "warn", title: "前置补课门槛偏高", body: "建议借鉴《银河护卫队3》(8.3) 与《蜘蛛侠：崭新之日》(7.7)，确保单部作品情感闭环独立完整，把联动留给彩蛋。" });
    } else {
      diags.push({ level: "ok", title: "入场门槛控制良好", body: "新观众随时可从单部作品切入，降低长期运营的拉新成本。" });
    }

    if (cfg.anchors < 2) {
      score -= 15;
      diags.push({ level: "warn", title: "单核锚点风险（仅 1 位核心主角）", body: "一旦该演员档期变动或角色退场，整个宇宙将瞬间失重（参考《终局之战》后双核退场真空）。建议至少培养 2–3 位互为镜像的支柱角色。" });
    }

    if (cfg.genres.length < 3) {
      score -= 12;
      diags.push({ level: "warn", title: `题材类型偏单一（仅 ${cfg.genres.length} 种）`, body: "建议参考 MCU 阶段二（政治惊悚 + 太空歌剧 + 劫盗喜剧），至少配置 3 种成熟商业片类型外壳以对冲审美疲劳。" });
    }

    return { score: Math.max(15, Math.min(100, score)), diags, annualLoad };
  }

  function renderBlueprintBuilder() {
    const cfg = getBlueprintConfig();
    const setTxt = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
    setTxt("bpYearsVal", `${cfg.years} 年`);
    setTxt("bpWorksVal", `${cfg.works} 部`);
    setTxt("bpAnchorsVal", `${cfg.anchors} 位`);
    setTxt("bpHubIntervalVal", `每 ${cfg.hubInterval} 部`);
    setTxt("bpSeriesPctVal", `${cfg.seriesPct}%`);

    const { score, diags, annualLoad } = evaluateBlueprint(cfg);
    setTxt("bpPreviewTitle", `${cfg.name} · 架构体检`);
    const seriesCnt = Math.round((cfg.works * cfg.seriesPct) / 100);
    const filmCnt = cfg.works - seriesCnt;
    setTxt("bpPreviewSub", `${cfg.years} 年周期 · ${filmCnt} 部主载体 + ${seriesCnt} 部衍生剧集（年均 ${annualLoad.toFixed(1)} 部）· ${cfg.anchors} 位核心锚点`);

    const ring = document.getElementById("bpScoreBadge");
    const numEl = document.getElementById("bpScoreNum");
    if (numEl) numEl.textContent = String(score);
    if (ring) {
      ring.className = "eng-score-ring" + (score < 60 ? " danger" : score < 80 ? " warn" : "");
    }

    // Render live mini swimlane SVG
    const svg = document.getElementById("bpTimelineSvg");
    if (svg) {
      const isDark = state.theme === "dark";
      const laneColors = ["#2563eb", "#0d9488", "#7c3aed", "#ea580c"];
      const laneCount = Math.min(4, Math.max(2, cfg.anchors));
      const padL = 78, padR = 24, W = 760, H = 220;
      const plotW = W - padL - padR;
      const stepX = plotW / Math.max(1, cfg.works);
      const laneGap = (H - 56) / laneCount;
      let out = "";

      for (let l = 0; l < laneCount; l++) {
        const y = 38 + l * laneGap + laneGap / 2;
        out += `<text x="10" y="${y + 4}" font-size="11" font-weight="700" fill="${laneColors[l]}">锚点线 ${l + 1}</text>`;
        out += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${laneColors[l]}" stroke-width="3" opacity="0.45"/>`;
      }

      for (let i = 0; i < cfg.works; i++) {
        const x = padL + i * stepX + stepX / 2;
        const isHub = (i + 1) % cfg.hubInterval === 0 || i === cfg.works - 1;
        const isSeries = !isHub && (i % Math.max(2, Math.round(100 / Math.max(1, cfg.seriesPct))) === 1) && seriesCnt > 0;
        const laneIdx = isHub ? 0 : i % laneCount;
        const y = 38 + laneIdx * laneGap + laneGap / 2;
        const gLabel = cfg.genres.length ? cfg.genres[i % cfg.genres.length].slice(0, 2) : "主线";

        if (isHub) {
          for (let l = 1; l < laneCount; l++) {
            const ly = 38 + l * laneGap + laneGap / 2;
            out += `<path d="M ${x - 18} ${ly} C ${x - 6} ${ly}, ${x - 6} ${y}, ${x} ${y}" fill="none" stroke="${laneColors[l]}" stroke-width="2" opacity="0.65"/>`;
          }
          out += `<circle cx="${x}" cy="${y}" r="11" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="2.4"/>`;
          out += `<circle cx="${x}" cy="${y}" r="6.5" fill="#f59e0b"/>`;
          out += `<text x="${x}" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706">大事件 #${Math.ceil((i + 1) / cfg.hubInterval)}</text>`;
        } else if (isSeries) {
          out += `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" rx="2" transform="rotate(45 ${x} ${y})" fill="${isDark ? '#0f172a' : '#ffffff'}" stroke="#8b5cf6" stroke-width="2.5"/>`;
        } else {
          out += `<circle cx="${x}" cy="${y}" r="6.5" fill="${isDark ? '#0f172a' : '#ffffff'}" stroke="${laneColors[laneIdx]}" stroke-width="2.5"/>`;
        }
        out += `<text x="${x}" y="${y + 20}" text-anchor="middle" font-size="9.5" fill="${isDark ? '#94a3b8' : '#64748b'}">${isHub ? "收口" : gLabel}</text>`;
      }
      svg.innerHTML = out;
    }

    const dList = document.getElementById("bpDiagnosticsList");
    if (dList) {
      dList.innerHTML = diags
        .map((d) => {
          const icon = d.level === "danger" ? "🔴" : d.level === "warn" ? "🟡" : "🟢";
          const cls = d.level === "ok" ? "" : ` ${d.level}`;
          return `<div class="eng-diag-item${cls}"><strong>${icon} ${esc(d.title)}</strong><div>${esc(d.body)}</div></div>`;
        })
        .join("");
    }
  }

  function exportBlueprintMarkdown() {
    const cfg = getBlueprintConfig();
    const { score, diags, annualLoad } = evaluateBlueprint(cfg);
    const seriesCnt = Math.round((cfg.works * cfg.seriesPct) / 100);
    const filmCnt = cfg.works - seriesCnt;
    const barrierMap = { low: "零门槛独立成篇", mid: "轻度彩蛋联动", high: "强绑定前置剧情" };
    const md = [
      `# ${cfg.name} · 故事宇宙架构蓝图`,
      ``,
      `> 由「MCU 漫威故事宇宙 · 叙事工程工作台」生成 | 健康度评估：**${score} / 100**`,
      ``,
      `## 一、核心架构参数`,
      `- **规划周期**：${cfg.years} 年（年均产出 ${annualLoad.toFixed(1)} 部）`,
      `- **作品配比**：共 ${cfg.works} 部（主载体 ${filmCnt} 部 + 跨媒介剧集/衍生 ${seriesCnt} 部，占比 ${cfg.seriesPct}%）`,
      `- **核心情感锚点**：${cfg.anchors} 位支柱主角`,
      `- **大事件收口节拍**：每 ${cfg.hubInterval} 部作品完成一次多线合流`,
      `- **单部补课门槛**：${barrierMap[cfg.barrier]}`,
      `- **类型混搭池**：${cfg.genres.join(" / ") || "未指定"}`,
      ``,
      `## 二、MCU 经验规则引擎风险体检`,
      ...diags.map((d) => `- **[${d.level.toUpperCase()}] ${d.title}**：${d.body}`),
      ``,
      `## 三、建议排期节奏清单`,
      ...Array.from({ length: cfg.works }, (_, i) => {
        const isHub = (i + 1) % cfg.hubInterval === 0 || i === cfg.works - 1;
        const g = cfg.genres.length ? cfg.genres[i % cfg.genres.length] : "核心类型";
        return `${i + 1}. **第 ${i + 1} 部** — ${isHub ? "★ 阶段合流大事件（多锚点交汇收口）" : `锚点线 ${(i % cfg.anchors) + 1} · ${g}`}`;
      }),
    ].join("\n");

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${cfg.name.replace(/[^\w\u4e00-\u9fa5-]+/g, "-")}-blueprint.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("已导出故事宇宙 Markdown 策划案");
  }

  function copyBlueprintJson() {
    const cfg = getBlueprintConfig();
    const res = evaluateBlueprint(cfg);
    const payload = JSON.stringify({ ...cfg, health_score: res.score, diagnostics: res.diags }, null, 2);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(() => showToast("已复制蓝图 JSON 配置到剪贴板"));
    } else {
      showToast("当前浏览器不支持自动复制，请使用导出 Markdown");
    }
  }



  // =========================================================================
  // v2.0 Upgrades: Dual-Version SVG Export, 3-Skin Switcher & Cmd+K Palette
  // =========================================================================
  const MG_STAND_CSS = `
    .mg-live [data-part="torso"] { transform-box: fill-box; transform-origin: center bottom; animation: mgBreathe calc(3.2s / var(--mg-speed, 1)) ease-in-out infinite; }
    .mg-live [data-part="head"] { transform-box: fill-box; transform-origin: center bottom; animation: mgBob calc(3.2s / var(--mg-speed, 1)) ease-in-out infinite; }
    .mg-live [data-part="arm-l"] { transform-box: fill-box; transform-origin: right top; animation: mgArmL calc(3.6s / var(--mg-speed, 1)) ease-in-out infinite; }
    .mg-live [data-part="arm-r"] { transform-box: fill-box; transform-origin: left top; animation: mgArmR calc(3.6s / var(--mg-speed, 1)) ease-in-out infinite; }
    .mg-live [data-part="cape"], .mg-live [data-part="wings"] { transform-box: fill-box; transform-origin: center top; animation: mgCape calc(2.8s / var(--mg-speed, 1)) ease-in-out infinite; }
    .mg-live.mg-paused * { animation-play-state: paused !important; }
    @keyframes mgBreathe { 0%,100%{ transform: scaleY(1); } 50%{ transform: scaleY(1.018); } }
    @keyframes mgBob { 0%,100%{ transform: translateY(0); } 50%{ transform: translateY(-3px); } }
    @keyframes mgArmL { 0%,100%{ transform: rotate(0deg); } 50%{ transform: rotate(2.4deg); } }
    @keyframes mgArmR { 0%,100%{ transform: rotate(0deg); } 50%{ transform: rotate(-2.4deg); } }
    @keyframes mgCape { 0%,100%{ transform: skewX(0deg); } 50%{ transform: skewX(2.2deg); } }
  `;

  function buildAnimatedSvgString(nodeId) {
    const raw = SVGS[nodeId];
    if (!raw) return null;
    const stripped = raw.replace(/<style[\s\S]*?<\/style>/gi, "");
    const withClass = stripped.replace(/<svg\b([^>]*)>/i, (m, attrs) => {
      if (/class=/i.test(attrs)) return m.replace(/class="([^"]*)"/i, 'class="$1 mg-live"');
      return `<svg${attrs} class="mg-live">`;
    });
    return withClass.replace(/<svg\b[^>]*>/i, (open) => `${open}\n<style><![CDATA[${MG_STAND_CSS}]]></style>`);
  }

  function downloadAnimatedSvg(nodeId) {
    const animSvg = buildAnimatedSvgString(nodeId);
    if (!animSvg) return;
    const blob = new Blob([animSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${nodeId}-animated.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`已导出 ${nodeId}-animated.svg（含 --mg-speed 动效）`);
  }

  function applySkin(skin) {
    const valid = ["light", "dark", "comic"].includes(skin) ? skin : "light";
    document.documentElement.setAttribute("data-skin", valid);
    document.querySelectorAll(".skin-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-skin") === valid);
    });
    applyTheme(valid === "dark" ? "dark" : "light");
    try { localStorage.setItem("mcu_atlas_skin", valid); } catch (e) {}
  }

  function openCmdK() {
    const m = document.getElementById("cmdKModal");
    if (!m) return;
    m.classList.add("open");
    const inp = document.getElementById("cmdKInput");
    if (inp) {
      inp.value = "";
      renderCmdKResults("");
      setTimeout(() => inp.focus(), 20);
    }
  }

  function closeCmdK() {
    const m = document.getElementById("cmdKModal");
    if (m) m.classList.remove("open");
  }

  function renderCmdKResults(rawQuery) {
    const box = document.getElementById("cmdKResults");
    if (!box) return;
    const q = (rawQuery || "").trim().toLowerCase();
    const actions = [
      { label: "🕸️ 切换到：人物关系图（全宇宙）", sub: "104 位角色 · 179 条关系", run: () => { switchTab("graph"); } },
      { label: "🚇 叙事工程：多线地铁图", sub: "5 条故事线合流与康线换轨", run: () => { switchTab("engineering"); document.querySelector('[data-eng-tab="metro"]')?.click(); } },
      { label: "📊 叙事工程：产能口碑与 X 光复盘", sub: "双轴心电图 · 费奇 5 条铁律", run: () => { switchTab("engineering"); document.querySelector('[data-eng-tab="analytics"]')?.click(); } },
      { label: "📐 叙事工程：故事宇宙蓝图工坊", sub: "实时风险体检 · 导出策划案", run: () => { switchTab("engineering"); document.querySelector('[data-eng-tab="blueprint"]')?.click(); } },
      { label: "💎 故事导览：无限宝石与神器流转", sub: "6 颗宝石跨片归属追踪", run: () => { switchTab("tour"); document.getElementById("tourModeArtifactsBtn")?.click(); } },
    ];
    const matchedActions = actions.filter((a) => !q || a.label.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q));
    const matchedNodes = DATA.nodes
      .filter((n) => !q || n.label.toLowerCase().includes(q) || (n.en || "").toLowerCase().includes(q) || (n.short_bio || "").toLowerCase().includes(q))
      .slice(0, q ? 12 : 6);
    const matchedWorks = DATA.works
      .filter((w) => !q || w.zh.toLowerCase().includes(q) || (w.en || "").toLowerCase().includes(q) || String(w.release_year).includes(q))
      .slice(0, q ? 8 : 4);

    let htmlOut = "";
    const handlers = [];
    if (matchedActions.length) {
      htmlOut += `<div class="cmdk-group-lbl">快捷视图跳转</div>`;
      matchedActions.forEach((a) => {
        const idx = handlers.push(a.run) - 1;
        htmlOut += `<button class="cmdk-item" data-cmdk-idx="${idx}" type="button"><span class="cmdk-item-title">${esc(a.label)}</span><span class="cmdk-item-sub">${esc(a.sub)}</span></button>`;
      });
    }
    if (matchedNodes.length) {
      htmlOut += `<div class="cmdk-group-lbl">角色节点（${matchedNodes.length}）</div>`;
      matchedNodes.forEach((n) => {
        const idx = handlers.push(() => { switchTab("graph"); selectNode(n.id); }) - 1;
        htmlOut += `<button class="cmdk-item" data-cmdk-idx="${idx}" type="button"><span class="cmdk-item-title">👤 ${esc(n.label)}</span><span class="cmdk-item-sub">${esc(n.short_bio || n.en || "")}</span></button>`;
      });
    }
    if (matchedWorks.length) {
      htmlOut += `<div class="cmdk-group-lbl">电影与剧集（${matchedWorks.length}）</div>`;
      matchedWorks.forEach((w) => {
        const idx = handlers.push(() => jumpFromTimelineToGraph(w.id)) - 1;
        const sc = w.douban_score != null ? `豆瓣 ${w.douban_score}` : "尚未公映";
        htmlOut += `<button class="cmdk-item" data-cmdk-idx="${idx}" type="button"><span class="cmdk-item-title">🎬 ${esc(w.zh)} (${w.release_year})</span><span class="cmdk-item-sub">${esc(sc)}</span></button>`;
      });
    }
    if (!htmlOut) htmlOut = `<div style="padding:18px;text-align:center;color:var(--ink-muted);font-size:13px;">未找到匹配的角色、作品或功能</div>`;
    box.innerHTML = htmlOut;
    box.querySelectorAll("[data-cmdk-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fn = handlers[Number(btn.getAttribute("data-cmdk-idx"))];
        closeCmdK();
        if (fn) fn();
      });
    });
  }

  function initV2Upgrades() {
    // 3-skin buttons
    document.querySelectorAll(".skin-btn").forEach((btn) => {
      btn.addEventListener("click", () => applySkin(btn.getAttribute("data-skin")));
    });
    try {
      const savedSkin = localStorage.getItem("mcu_atlas_skin");
      if (savedSkin && ["light", "dark", "comic"].includes(savedSkin)) applySkin(savedSkin);
    } catch (e) {}

    // Dual-version animated SVG export button in gallery modal
    const animBtn = document.getElementById("modalDownloadAnimBtn");
    if (animBtn) {
      animBtn.addEventListener("click", () => {
        if (state.modalNodeId) downloadAnimatedSvg(state.modalNodeId);
      });
    }

    // Cmd+K bindings
    const cmdBtn = document.getElementById("cmdKTriggerBtn");
    if (cmdBtn) cmdBtn.addEventListener("click", openCmdK);
    const cmdClose = document.getElementById("cmdKCloseBtn");
    if (cmdClose) cmdClose.addEventListener("click", closeCmdK);
    const cmdModal = document.getElementById("cmdKModal");
    if (cmdModal) cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmdK(); });
    const cmdInput = document.getElementById("cmdKInput");
    if (cmdInput) cmdInput.addEventListener("input", () => renderCmdKResults(cmdInput.value));

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdK();
      } else if (e.key === "Escape") {
        closeCmdK();
      }
    });
  }

  // Boot
  loadTheme();
  loadWatchedWorks();
  initControls();
  loadSavedGraphLayoutAndAnnotations();
  renderTimeline();
  renderGraph();
  renderDetailDrawer();
  renderTourView();
  renderGallery();
  renderEvidenceView();
  initEngineeringMode();
  initV2Upgrades();
  handleInitialHash();
})();
