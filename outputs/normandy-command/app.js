const regions = [
  { id: "utah", name: "犹他海滩", x: 245, y: 372, shape: "176,330 258,314 334,350 318,412 246,446 178,408", terrain: "海滩", value: 3, defense: 38, supply: 68, control: "axis", beach: true, neighbors: ["carentan", "cherbourg"] },
  { id: "omaha", name: "奥马哈海滩", x: 452, y: 388, shape: "358,340 470,326 572,364 560,435 454,466 360,430", terrain: "海滩", value: 4, defense: 48, supply: 52, control: "axis", beach: true, neighbors: ["bayeux", "stlo", "carentan"] },
  { id: "gold", name: "金滩", x: 646, y: 356, shape: "560,320 660,300 750,335 735,395 646,418 558,385", terrain: "海滩", value: 3, defense: 40, supply: 60, control: "axis", beach: true, neighbors: ["bayeux", "caen"] },
  { id: "juno", name: "朱诺海滩", x: 778, y: 340, shape: "708,300 806,282 888,318 865,386 778,408 704,365", terrain: "海滩", value: 3, defense: 40, supply: 60, control: "axis", beach: true, neighbors: ["caen", "gold"] },
  { id: "sword", name: "剑滩", x: 915, y: 315, shape: "852,282 938,252 1020,276 1025,344 940,388 855,355", terrain: "海滩", value: 3, defense: 42, supply: 58, control: "axis", beach: true, neighbors: ["caen", "orne"] },
  { id: "cherbourg", name: "瑟堡方向", x: 178, y: 178, shape: "112,72 185,50 260,72 302,132 284,210 238,285 178,316 118,274 86,204 82,126", terrain: "港口", value: 6, defense: 64, supply: 72, control: "axis", neighbors: ["utah"] },
  { id: "carentan", name: "卡朗唐", x: 310, y: 470, shape: "226,410 318,396 412,440 392,520 310,562 230,520", terrain: "湿地", value: 5, defense: 58, supply: 50, control: "axis", neighbors: ["utah", "omaha", "stlo"] },
  { id: "bayeux", name: "贝叶", x: 580, y: 455, shape: "500,395 626,384 735,430 714,520 590,556 490,500", terrain: "村镇", value: 5, defense: 55, supply: 54, control: "axis", neighbors: ["omaha", "gold", "stlo", "caen"] },
  { id: "stlo", name: "圣洛", x: 420, y: 580, shape: "300,510 420,494 540,536 520,640 406,674 304,626", terrain: "道路枢纽", value: 7, defense: 68, supply: 60, control: "axis", neighbors: ["carentan", "omaha", "bayeux"] },
  { id: "caen", name: "卡昂", x: 792, y: 502, shape: "690,410 806,388 914,430 908,545 806,610 698,545", terrain: "城市", value: 8, defense: 78, supply: 66, control: "axis", neighbors: ["gold", "juno", "sword", "bayeux", "orne"] },
  { id: "orne", name: "奥恩桥", x: 970, y: 440, shape: "904,350 1000,330 1070,385 1040,500 948,532 900,450", terrain: "桥梁", value: 5, defense: 62, supply: 50, control: "axis", neighbors: ["sword", "caen"] }
];

const initialUnits = [
  { id: "us7", name: "VII军", side: "allied", type: "步兵", region: "utah", strength: 94, org: 72, morale: 74, attack: 48, defense: 38, supply: 78 },
  { id: "us5", name: "V军", side: "allied", type: "步兵", region: "omaha", strength: 94, org: 66, morale: 70, attack: 52, defense: 38, supply: 72 },
  { id: "uk30", name: "英30军", side: "allied", type: "步兵", region: "gold", strength: 92, org: 70, morale: 72, attack: 49, defense: 38, supply: 74 },
  { id: "ca3", name: "加3师", side: "allied", type: "步兵", region: "juno", strength: 90, org: 68, morale: 72, attack: 47, defense: 37, supply: 72 },
  { id: "uk1", name: "英1军", side: "allied", type: "步兵", region: "sword", strength: 92, org: 70, morale: 73, attack: 48, defense: 39, supply: 72 },
  { id: "ab82", name: "82空降", side: "allied", type: "空降", region: "carentan", strength: 70, org: 66, morale: 80, attack: 40, defense: 44, supply: 58 },
  { id: "ger709", name: "709师", side: "axis", type: "步兵", region: "utah", strength: 74, org: 60, morale: 60, attack: 32, defense: 48, supply: 54 },
  { id: "ger352", name: "352师", side: "axis", type: "步兵", region: "omaha", strength: 82, org: 72, morale: 69, attack: 38, defense: 58, supply: 60 },
  { id: "ger716", name: "716师", side: "axis", type: "步兵", region: "gold", strength: 70, org: 62, morale: 58, attack: 30, defense: 48, supply: 54 },
  { id: "ger21p", name: "21装甲", side: "axis", type: "装甲", region: "caen", strength: 80, org: 74, morale: 72, attack: 58, defense: 48, supply: 58 },
  { id: "gerpanzer", name: "装甲教导师", side: "axis", type: "装甲", region: "stlo", strength: 78, org: 70, morale: 70, attack: 60, defense: 46, supply: 55 },
  { id: "battery", name: "岸炮群", side: "axis", type: "工事", region: "bayeux", strength: 64, org: 78, morale: 65, attack: 46, defense: 62, supply: 60 }
];

const initialAssets = [
  { id: "taf2", name: "盟军第2战术航空队", side: "allied", type: "air", x: 1015, y: 620, strength: 90, readiness: 86, target: "caen", mission: "空中支援" },
  { id: "us9af", name: "美第9航空队", side: "allied", type: "air", x: 100, y: 610, strength: 86, readiness: 84, target: "stlo", mission: "遮断打击" },
  { id: "tfwest", name: "西部舰炮群", side: "allied", type: "naval", x: 370, y: 140, strength: 92, readiness: 82, target: "omaha", mission: "舰炮压制" },
  { id: "tfeast", name: "东部舰炮群", side: "allied", type: "naval", x: 760, y: 110, strength: 88, readiness: 80, target: "sword", mission: "舰炮压制" },
  { id: "lw3", name: "德军第3航空队", side: "axis", type: "air", x: 1018, y: 78, strength: 48, readiness: 58, target: "sword", mission: "反登陆空袭" },
  { id: "sboat", name: "德军近岸快艇群", side: "axis", type: "naval", x: 905, y: 92, strength: 44, readiness: 56, target: "juno", mission: "近岸袭扰" }
];

const factionData = {
  allied: {
    name: "盟军远征军",
    brief: "建立多海滩登陆场，向圣洛、卡昂与瑟堡方向突破。",
    supports: { naval: 5, air: 4, airborne: 1, artillery: 3 },
    objectives: [
      ["扩大登陆场", "控制至少 4 个海滩或相邻内陆节点。"],
      ["夺取卡昂/圣洛", "控制任一高价值纵深目标。"],
      ["保持补给", "至少 5 支盟军单位补给高于 35。"]
    ]
  },
  axis: {
    name: "德军西线司令部",
    brief: "迟滞登陆，保留装甲预备队并切断盟军滩头补给。",
    supports: { coastal: 3, artillery: 3, armor: 2, night: 1 },
    objectives: [
      ["守住纵深节点", "卡昂、圣洛、瑟堡中至少守住 2 个。"],
      ["反登陆", "夺回或压制至少 2 个海滩。"],
      ["保存装甲", "装甲单位平均兵力保持在 45 以上。"]
    ]
  }
};

const supportDefinitions = {
  naval: { name: "舰炮", detail: "仅海滩：敌军兵力 -10", target: "enemy", strength: -10, org: -10, defense: -6, beachOnly: true },
  artillery: { name: "炮兵", detail: "全图：敌军兵力 -5", target: "enemy", strength: -5, org: -8, defense: -4 },
  airborne: { name: "空降", detail: "己方：兵力 +10", target: "own", strength: 10, org: 8, supply: 6 },
  air: { name: "空袭", detail: "全图：敌军组织 -16 / 兵力 -4", target: "enemy", strength: -4, org: -16, supply: -8 },
  coastal: { name: "岸炮", detail: "仅海滩：敌军兵力 -8", target: "enemy", strength: -8, org: -10, defense: -5, beachOnly: true },
  armor: { name: "装甲反击", detail: "己方：组织 +12 / 兵力 +6", target: "own", strength: 6, org: 12, supply: 4 },
  night: { name: "夜间机动", detail: "己方：组织 +10 / 补给 +10", target: "own", org: 10, supply: 10 }
};

const state = {
  faction: null,
  enemy: null,
  paused: true,
  speed: 1,
  tick: 0,
  dayMinutes: 330,
  selectedRegion: null,
  selectedUnits: [],
  selectedAsset: null,
  selectedSupport: null,
  mode: "view",
  plans: [],
  battles: [],
  result: null,
  playerOrders: 0,
  log: [],
  supports: {},
  regions: structuredClone(regions),
  units: structuredClone(initialUnits),
  assets: structuredClone(initialAssets)
};

const byId = (id) => document.getElementById(id);
const regionById = (id) => state.regions.find((region) => region.id === id);
const assetById = (id) => state.assets.find((asset) => asset.id === id);
const unitsIn = (regionId) => state.units.filter((unit) => unit.region === regionId && unit.strength > 0);
const ownUnitsIn = (regionId) => unitsIn(regionId).filter((unit) => unit.side === state.faction);
const enemyUnitsIn = (regionId) => unitsIn(regionId).filter((unit) => unit.side !== state.faction);
const makePlanId = () => `plan-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const makeUnitId = (base) => `${base}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;

function init() {
  document.querySelectorAll(".faction-card").forEach((button) => {
    button.addEventListener("click", () => startGame(button.dataset.faction));
  });

  byId("pauseButton").addEventListener("click", togglePause);
  byId("returnSetupButton").addEventListener("click", resetToSetup);
  byId("tutorialButton").addEventListener("click", openTutorial);
  byId("tutorialCloseButton").addEventListener("click", closeTutorial);
  byId("tutorialModal").addEventListener("click", (event) => {
    if (event.target.id === "tutorialModal") closeTutorial();
  });

  byId("speedButton").addEventListener("click", () => {
    state.speed = state.speed === 1 ? 2 : state.speed === 2 ? 4 : 1;
    updateControls();
  });
  byId("supportSelect").addEventListener("change", (event) => selectSupport(event.target.value));

  byId("resultCloseButton").addEventListener("click", () => {
    byId("resultModal").classList.add("hidden");
  });
  byId("resultRestartButton").addEventListener("click", resetToSetup);

  document.querySelectorAll(".mode-button").forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });
  document.querySelectorAll(".panel-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".panel-section").classList.toggle("collapsed");
    });
  });

  byId("splitUnitButton").addEventListener("click", splitSelectedUnit);
  byId("mergeUnitButton").addEventListener("click", mergeSelectedUnits);
  byId("retreatUnitButton").addEventListener("click", retreatSelectedUnits);
  byId("assignAssetButton").addEventListener("click", assignSelectedAssetToRegion);
  byId("clearAssetButton").addEventListener("click", clearSelectedAssetTarget);
  byId("deselectAssetButton").addEventListener("click", deselectAsset);
  byId("map").addEventListener("click", (event) => {
    if (event.target.id === "map" || event.target.classList.contains("sea")) {
      deselectAsset();
    }
  });
  document.addEventListener("contextmenu", (event) => {
    if (!state.selectedAsset && !state.selectedUnits.length) return;
    event.preventDefault();
    clearUnitSelection();
    deselectAsset();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !byId("tutorialModal").classList.contains("hidden")) closeTutorial();
    if (event.key === "Escape") deselectAsset();
    if (event.code === "Space" && !isTypingTarget(event.target)) {
      event.preventDefault();
      togglePause();
    }
  });

  renderMap();
  setInterval(gameLoop, 950);
}

function openTutorial() {
  byId("tutorialModal").classList.remove("hidden");
}

function closeTutorial() {
  byId("tutorialModal").classList.add("hidden");
}

function togglePause() {
  if (!state.faction || state.result) return;
  state.paused = !state.paused;
  updateControls();
}

function isTypingTarget(target) {
  const tag = target?.tagName?.toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable;
}

function startGame(faction) {
  state.faction = faction;
  state.enemy = faction === "allied" ? "axis" : "allied";
  state.supports = { ...factionData[faction].supports };
  state.selectedSupport = firstAvailableSupport();
  state.paused = false;

  if (faction === "allied") {
    ["utah", "omaha", "gold", "juno", "sword"].forEach((id) => {
      regionById(id).control = "contested";
    });
  }

  byId("setup").classList.add("hidden");
  byId("game").classList.remove("hidden");
  byId("factionName").textContent = factionData[faction].name;
  byId("factionBrief").textContent = factionData[faction].brief;
  addLog(`${factionData[faction].name}接管战区指挥。`);
  renderAll();
}

function setMode(mode) {
  state.mode = mode;
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  const hints = {
    view: "点击区块查看控制、驻军、战斗和补给情况。",
    offensive: "勾选己方部队后，点击目标区域绘制进攻箭头。",
    support: "先选择支援类型，再点击目标区域执行支援指令。"
  };
  byId("modeHint").textContent = hints[mode];
}

function renderMap() {
  const connections = byId("connections");
  const rendered = new Set();
  connections.innerHTML = "";
  state.regions.forEach((region) => {
    region.neighbors.forEach((neighborId) => {
      const key = [region.id, neighborId].sort().join("-");
      if (rendered.has(key)) return;
      rendered.add(key);
      const neighbor = regionById(neighborId);
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", region.x);
      line.setAttribute("y1", region.y);
      line.setAttribute("x2", neighbor.x);
      line.setAttribute("y2", neighbor.y);
      line.setAttribute("class", "connection");
      connections.appendChild(line);
    });
  });
}

function renderAll() {
  renderRegions();
  renderAssets();
  renderUnits();
  renderPlans();
  renderBattleMarkers();
  renderPanels();
  updateControls();
}

function renderAssets() {
  const group = byId("airSeaAssets");
  group.innerHTML = "";
  state.assets.forEach((asset) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", "g");
    node.setAttribute("class", `asset ${asset.side}-asset ${asset.type}-asset ${state.selectedAsset === asset.id ? "selected" : ""}`);
    node.setAttribute("data-asset-id", asset.id);
    node.addEventListener("click", (event) => {
      event.stopPropagation();
      handleAssetClick(asset.id);
    });

    const body = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    body.setAttribute("x", asset.x - 48);
    body.setAttribute("y", asset.y - 18);
    body.setAttribute("width", 96);
    body.setAttribute("height", 36);
    body.setAttribute("rx", 3);

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", asset.x);
    label.setAttribute("y", asset.y - 3);
    label.textContent = `${sideCode(asset.side)} ${asset.type === "air" ? "AIR" : "NAV"}`;

    const detail = document.createElementNS("http://www.w3.org/2000/svg", "text");
    detail.setAttribute("x", asset.x);
    detail.setAttribute("y", asset.y + 12);
    detail.textContent = `${Math.round(asset.strength)}/${Math.round(asset.readiness)}`;

    node.append(body, label, detail);

    if (asset.target) {
      const target = regionById(asset.target);
      if (target) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", asset.x);
        line.setAttribute("y1", asset.y);
        line.setAttribute("x2", target.x);
        line.setAttribute("y2", target.y);
        line.setAttribute("class", "asset-line");
        group.appendChild(line);
      }
    }
    group.appendChild(node);
  });
}

function renderRegions() {
  const group = byId("regions");
  const labelGroup = byId("regionLabels");
  group.innerHTML = "";
  labelGroup.innerHTML = "";
  state.regions.forEach((region) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", "g");
    node.setAttribute("class", [
      "region",
      state.selectedRegion === region.id ? "selected" : "",
      hasSelectedUnitInRegion(region.id) ? "order-source" : ""
    ].join(" "));
    node.setAttribute("data-region-id", region.id);
    node.addEventListener("click", () => handleRegionClick(region.id));

    const halo = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    halo.setAttribute("points", region.shape);
    halo.setAttribute("fill", controlColor(region.control));
    halo.setAttribute("class", "control-halo");

    const area = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    area.setAttribute("points", region.shape);
    area.setAttribute("fill", controlColor(region.control));
    area.setAttribute("class", "region-area");

    node.append(halo, area);
    group.appendChild(node);

    const labelNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
    labelNode.setAttribute("class", "region-label-group");

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", region.x);
    label.setAttribute("y", region.y + 5);
    label.textContent = region.name;

    const badge = document.createElementNS("http://www.w3.org/2000/svg", "g");
    badge.setAttribute("class", "control-badge");

    const badgeRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    badgeRect.setAttribute("x", region.x - 24);
    badgeRect.setAttribute("y", region.y - 54);
    badgeRect.setAttribute("width", 48);
    badgeRect.setAttribute("height", 18);
    badgeRect.setAttribute("rx", 2);
    badgeRect.setAttribute("fill", controlColor(region.control));

    const badgeText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    badgeText.setAttribute("x", region.x);
    badgeText.setAttribute("y", region.y - 45);
    badgeText.textContent = controlCode(region.control);

    badge.append(badgeRect, badgeText);
    labelNode.append(label, badge);
    labelGroup.appendChild(labelNode);
  });
}

function renderUnits() {
  const group = byId("units");
  group.innerHTML = "";
  state.regions.forEach((region) => {
    const visibleUnits = unitsIn(region.id).slice(0, 4);
    visibleUnits.forEach((unit, index) => {
      const x = region.x - 86 + (index % 2) * 92;
      const y = region.y + 58 + Math.floor(index / 2) * 48;
      const token = document.createElementNS("http://www.w3.org/2000/svg", "g");
      token.setAttribute("class", `unit-token ${state.selectedUnits.includes(unit.id) ? "selected" : ""} ${unit.side !== state.faction ? "enemy-token" : "own-token"}`);
      token.setAttribute("data-map-unit-id", unit.id);
      token.addEventListener("click", (event) => {
        event.stopPropagation();
        selectMapUnit(unit.id);
      });
      token.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        event.stopPropagation();
        clearUnitSelection();
        deselectAsset();
      });

      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", x);
      rect.setAttribute("y", y);
      rect.setAttribute("width", 78);
      rect.setAttribute("height", 38);
      rect.setAttribute("rx", 2);
      rect.setAttribute("class", `unit-box ${unit.side}-unit ${unit.side !== state.faction ? "enemy-unit" : "own-unit"}`);

      const icon = renderUnitIcon(unit, x + 39, y - 13);

      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", x + 39);
      text.setAttribute("y", y + 16);
      text.setAttribute("class", "unit-label");
      text.textContent = `${sideCode(unit.side)} ${unitTypeCode(unit.type)}`;

      const strength = document.createElementNS("http://www.w3.org/2000/svg", "text");
      strength.setAttribute("x", x + 39);
      strength.setAttribute("y", y + 31);
      strength.setAttribute("class", "unit-strength");
      strength.textContent = `${Math.round(unit.strength)} ${unitShortName(unit.name)}`;
      token.append(icon, rect, text, strength);
      group.appendChild(token);
    });
  });
}

function renderUnitIcon(unit, cx, cy) {
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.setAttribute("class", `unit-type-icon ${unit.side}-icon`);

  const frame = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  frame.setAttribute("x", cx - 24);
  frame.setAttribute("y", cy - 11);
  frame.setAttribute("width", 48);
  frame.setAttribute("height", 22);
  frame.setAttribute("rx", 2);
  frame.setAttribute("fill", unit.side === "allied" ? "#d7ebff" : "#ffd3cb");
  frame.setAttribute("stroke", "#10140f");
  frame.setAttribute("stroke-width", "2");

  const glyph = document.createElementNS("http://www.w3.org/2000/svg", "text");
  glyph.setAttribute("x", cx);
  glyph.setAttribute("y", cy + 5);
  glyph.setAttribute("class", "unit-type-glyph");
  glyph.setAttribute("fill", "#10140f");
  glyph.setAttribute("font-size", "12");
  glyph.setAttribute("font-weight", "900");
  glyph.setAttribute("text-anchor", "middle");
  glyph.setAttribute("dominant-baseline", "middle");
  glyph.textContent = unitTypeBadge(unit.type);

  group.append(frame, glyph);

  return group;
}

function renderPlans() {
  const group = byId("plans");
  group.innerHTML = "";
  state.plans.forEach((plan) => {
    const from = regionById(plan.from);
    const to = regionById(plan.to);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2 - 40;
    path.setAttribute("d", `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`);
    path.setAttribute("class", `plan-arrow ${plan.side === "axis" ? "axis-plan" : ""} ${plan.side === state.faction ? "own-plan" : ""}`);
    if (plan.side === state.faction) {
      path.addEventListener("click", () => cancelPlan(plan.id));
    }
    group.appendChild(path);
  });
}

function renderBattleMarkers() {
  const group = byId("battleMarkers");
  group.innerHTML = "";
  state.battles.forEach((battle) => {
    const region = regionById(battle.region);
    if (!region) return;
    const marker = document.createElementNS("http://www.w3.org/2000/svg", "g");
    marker.setAttribute("class", "battle-marker");

    const pulse = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    pulse.setAttribute("cx", region.x);
    pulse.setAttribute("cy", region.y);
    pulse.setAttribute("r", region.beach ? 72 : 76);

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", region.x - 36);
    rect.setAttribute("y", region.y + 78);
    rect.setAttribute("width", 72);
    rect.setAttribute("height", 22);
    rect.setAttribute("rx", 2);

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", region.x);
    text.setAttribute("y", region.y + 89);
    text.textContent = "战斗中";

    marker.append(pulse, rect, text);
    group.appendChild(marker);
  });
}

function handleRegionClick(regionId) {
  if (state.mode !== "offensive") {
    state.selectedRegion = regionId;
  }
  if (state.mode === "view") {
    state.selectedUnits = state.selectedUnits.filter((unitId) => {
      const unit = state.units.find((item) => item.id === unitId);
      return unit && unit.region === regionId && unit.side === state.faction;
    });
  }
  const region = regionById(regionId);

  const selectedAsset = assetById(state.selectedAsset);
  if (selectedAsset && selectedAsset.side === state.faction) {
    state.selectedRegion = regionId;
    assignAssetToRegion(selectedAsset.id, regionId);
    renderAll();
    return;
  }

  if (state.mode === "view") {
    addLog(`查看${region.name}。`);
  } else if (state.mode === "offensive") {
    createPlansFromSelection(regionId);
  } else if (state.mode === "support") {
    if (state.selectedAsset) {
      assignAssetToRegion(state.selectedAsset, regionId);
    } else {
      useSupport(regionId);
    }
  }

  renderAll();
}

function handleAssetClick(assetId) {
  state.selectedAsset = assetId;
  const asset = assetById(assetId);
  addLog(`选中${asset.name}。`);
  renderAll();
}

function assignSelectedAssetToRegion() {
  if (!state.selectedAsset || !state.selectedRegion) return;
  assignAssetToRegion(state.selectedAsset, state.selectedRegion);
  renderAll();
}

function clearSelectedAssetTarget() {
  const asset = assetById(state.selectedAsset);
  if (!asset) return;
  asset.target = null;
  asset.mission = "待命";
  addLog(`${asset.name}撤回待命。`);
  renderAll();
}

function deselectAsset() {
  if (!state.selectedAsset) return;
  state.selectedAsset = null;
  renderAll();
}

function assignAssetToRegion(assetId, regionId) {
  const asset = assetById(assetId);
  const region = regionById(regionId);
  if (!asset || !region || asset.side !== state.faction) return;
  if (asset.type === "naval" && !region.beach && region.terrain !== "港口") {
    addLog("海军只能支援沿岸或港口区域。");
    return;
  }
  asset.target = regionId;
  asset.mission = asset.type === "air" ? "空中支援" : "舰炮压制";
  state.playerOrders += 1;
  addLog(`${asset.name}指派至${region.name}。`);
}

function createPlan(from, to, assignedUnits = null) {
  const stance = byId("stanceSelect").value;
  const units = assignedUnits || state.selectedUnits.filter((unitId) => {
    const unit = state.units.find((item) => item.id === unitId);
    return unit && unit.region === from && unit.side === state.faction;
  });
  if (!units.length) {
    explainNoOwnUnits(from);
    return;
  }
  const duplicate = state.plans.find((plan) => plan.side === state.faction && plan.from === from && plan.to === to && !plan.completed);
  if (duplicate) {
    duplicate.stance = stance;
    duplicate.progress = 0;
    duplicate.units = units;
    state.playerOrders += 1;
    addLog(`已调整箭头：${regionById(from).name} → ${regionById(to).name}，投入 ${units.length} 支部队。`);
    return;
  }
  state.plans.push({ id: makePlanId(), from, to, side: state.faction, stance, progress: 0, units, completed: false });
  state.playerOrders += 1;
  addLog(`进攻箭头：${regionById(from).name} → ${regionById(to).name}，投入 ${units.length} 支部队。`);
}

function createPlansFromSelection(targetRegionId) {
  const selectedOwn = state.selectedUnits
    .map((unitId) => state.units.find((unit) => unit.id === unitId))
    .filter((unit) => unit && unit.side === state.faction && unit.strength > 0);
  if (!selectedOwn.length) {
    addLog("请先在左侧驻军列表勾选要指挥的己方部队。");
    renderAll();
    return;
  }

  const byRegion = new Map();
  selectedOwn.forEach((unit) => {
    if (unit.region === targetRegionId) return;
    if (!byRegion.has(unit.region)) byRegion.set(unit.region, []);
    byRegion.get(unit.region).push(unit.id);
  });

  if (!byRegion.size) {
    addLog("所选部队已经在目标区域。");
    renderAll();
    return;
  }

  byRegion.forEach((unitIds, fromRegionId) => {
    createPlan(fromRegionId, targetRegionId, unitIds);
  });
  renderAll();
}

function explainNoOwnUnits(regionId) {
  const region = regionById(regionId);
  const units = unitsIn(regionId);
  if (!units.length) {
    addLog(`${region.name}没有可指挥部队，不能作为命令来源。`);
    return;
  }
  const sides = [...new Set(units.map((unit) => sideName(unit.side)))].join("、");
  addLog(`${region.name}有部队，但属于${sides}；你当前指挥${sideName(state.faction)}，不能直接命令这些部队。`);
}

function toggleUnitSelection(unitId, selected) {
  const unit = state.units.find((item) => item.id === unitId);
  if (!unit || unit.side !== state.faction) return;
  if (selected) {
    state.selectedUnits = [...new Set([...state.selectedUnits, unitId])];
  } else {
    state.selectedUnits = state.selectedUnits.filter((id) => id !== unitId);
  }
  renderAll();
}

function selectMapUnit(unitId) {
  const unit = state.units.find((item) => item.id === unitId);
  if (!unit) return;
  state.selectedRegion = unit.region;
  if (unit.side !== state.faction) {
    state.selectedUnits = [];
    addLog(`${unit.name}属于${sideName(unit.side)}，只能查看，不能直接指挥。`);
    renderAll();
    return;
  }
  state.selectedUnits = [unit.id];
  state.selectedAsset = null;
  addLog(`选中${unit.name}。`);
  renderAll();
}

function clearUnitSelection() {
  if (!state.selectedUnits.length) return;
  state.selectedUnits = [];
  renderAll();
}

function hasSelectedUnitInRegion(regionId) {
  return state.selectedUnits.some((unitId) => {
    const unit = state.units.find((item) => item.id === unitId);
    return unit && unit.region === regionId && unit.side === state.faction;
  });
}

function splitSelectedUnit() {
  if (!state.selectedRegion) return;
  const selectedOwn = selectedOwnUnitsInRegion();
  if (selectedOwn.length !== 1) {
    addLog("请选择 1 支己方部队进行拆分。");
    return;
  }
  const unit = selectedOwn[0];
  if (unit.strength < 24) {
    addLog(`${unit.name}兵力不足，无法继续拆分。`);
    return;
  }
  const ratio = 0.5;
  const childStrength = Math.floor(unit.strength * ratio);
  unit.strength -= childStrength;
  const child = {
    ...unit,
    id: makeUnitId(unit.id),
    name: `${unitShortName(unit.name)}分遣队`,
    strength: childStrength,
    org: Math.max(20, Math.round(unit.org * 0.9)),
    morale: Math.max(20, Math.round(unit.morale * 0.95))
  };
  state.units.push(child);
  state.selectedUnits = [unit.id, child.id];
  addLog(`${unit.name}拆分出${child.name}。`);
  renderAll();
}

function mergeSelectedUnits() {
  if (!state.selectedRegion) return;
  const selectedOwn = selectedOwnUnitsInRegion();
  if (selectedOwn.length < 2) {
    addLog("请选择至少 2 支同地块己方部队进行合并。");
    return;
  }
  const firstType = selectedOwn[0].type;
  if (!selectedOwn.every((unit) => unit.type === firstType)) {
    addLog("只能合并同一军种的部队。");
    return;
  }
  const base = selectedOwn[0];
  const totalStrength = selectedOwn.reduce((sum, unit) => sum + unit.strength, 0);
  const weighted = (key) => selectedOwn.reduce((sum, unit) => sum + unit[key] * unit.strength, 0) / totalStrength;
  const mergedStats = {
    strength: totalStrength,
    org: Math.round(weighted("org")),
    morale: Math.round(weighted("morale")),
    supply: Math.round(weighted("supply")),
    attack: Math.round(weighted("attack")),
    defense: Math.round(weighted("defense"))
  };
  Object.assign(base, mergedStats);
  base.name = `${unitShortName(base.name)}合成群`;
  const mergedIds = new Set(selectedOwn.slice(1).map((unit) => unit.id));
  state.units = state.units.filter((unit) => !mergedIds.has(unit.id));
  state.plans.forEach((plan) => {
    plan.units = [...new Set(plan.units.map((id) => mergedIds.has(id) ? base.id : id))];
  });
  state.selectedUnits = [base.id];
  addLog(`${selectedOwn.length} 支${firstType}部队合并为${base.name}。`);
  renderAll();
}

function selectedOwnUnitsInRegion() {
  return state.selectedUnits
    .map((unitId) => state.units.find((unit) => unit.id === unitId))
    .filter((unit) => unit && unit.side === state.faction && unit.region === state.selectedRegion);
}

function retreatSelectedUnits() {
  const selectedOwn = state.selectedUnits
    .map((unitId) => state.units.find((unit) => unit.id === unitId))
    .filter((unit) => unit && unit.side === state.faction && unit.strength > 0);
  if (!selectedOwn.length) {
    addLog("请选择至少 1 支己方部队执行撤退。");
    renderAll();
    return;
  }

  const moved = [];
  const failed = [];
  let lastTarget = null;
  selectedOwn.forEach((unit) => {
    const target = findRetreatRegion(unit);
    if (!target) {
      failed.push(unit.name);
      return;
    }
    const from = regionById(unit.region);
    unit.region = target.id;
    unit.org = Math.max(0, unit.org - 12);
    unit.morale = Math.max(0, unit.morale - 15);
    unit.supply = Math.max(0, unit.supply - 18);
    lastTarget = target.id;
    state.plans.forEach((plan) => {
      if (!plan.units) return;
      plan.units = plan.units.filter((unitId) => unitId !== unit.id);
    });
    moved.push(`${unit.name}：${from.name} → ${target.name}`);
  });

  state.plans = state.plans.filter((plan) => !plan.units || plan.units.length > 0 || plan.side !== state.faction);
  state.regions.forEach((region) => refreshRegionControlAfterRetreat(region.id));
  if (moved.length) {
    state.selectedRegion = lastTarget;
    state.playerOrders += 1;
    addLog(`撤退完成，士气 -15 / 补给 -18：${moved.join("；")}。`);
  }
  if (failed.length) {
    addLog(`${failed.join("、")}附近没有可撤入区域。`);
  }
  renderAll();
}

function findRetreatRegion(unit) {
  const visited = new Set([unit.region]);
  const queue = regionById(unit.region).neighbors.map((id) => ({ id, distance: 1 }));
  let fallback = null;
  while (queue.length) {
    const current = queue.shift();
    if (visited.has(current.id)) continue;
    visited.add(current.id);
    const region = regionById(current.id);
    if (!region) continue;
    const hasEnemy = unitsIn(region.id).some((item) => item.side !== unit.side);
    if (!hasEnemy) {
      if (region.control === unit.side) return region;
      if (!fallback) fallback = region;
    }
    region.neighbors.forEach((id) => {
      if (!visited.has(id)) queue.push({ id, distance: current.distance + 1 });
    });
  }
  return fallback;
}

function refreshRegionControlAfterRetreat(regionId) {
  const region = regionById(regionId);
  const sides = [...new Set(unitsIn(regionId).map((unit) => unit.side))];
  if (sides.length > 1) region.control = "contested";
  if (sides.length === 1) region.control = sides[0];
}

function cancelPlan(planId) {
  const plan = state.plans.find((item) => item.id === planId);
  if (!plan) return;
  state.plans = state.plans.filter((item) => item.id !== planId);
  if (plan.side === state.faction) {
    setMode("offensive");
  }
  addLog(`取消箭头：${regionById(plan.from).name} → ${regionById(plan.to).name}。`);
  renderAll();
}

function useSupport(regionId) {
  const supportKey = state.selectedSupport || firstAvailableSupport();
  if (!supportKey) {
    addLog("当前没有可用支援资源。");
    return;
  }
  const support = supportDefinitions[supportKey];
  const region = regionById(regionId);
  if (!support || !region) return;
  if ((state.supports[supportKey] || 0) <= 0) {
    addLog(`${supportName(supportKey)}次数已经用尽。`);
    state.selectedSupport = firstAvailableSupport();
    return;
  }
  if (support.beachOnly && !region.beach) {
    addLog(`${supportName(supportKey)}只能作用于海滩地区。`);
    return;
  }
  const targetUnits = unitsIn(regionId).filter((unit) => {
    return support.target === "own" ? unit.side === state.faction : unit.side !== state.faction;
  });
  if (!targetUnits.length) {
    addLog(support.target === "own" ? `${region.name}没有己方部队可接受${supportName(supportKey)}。` : `${region.name}没有敌方部队可供${supportName(supportKey)}打击。`);
    return;
  }

  state.supports[supportKey] -= 1;
  targetUnits.forEach((unit) => {
    if (support.strength) {
      unit.strength = support.strength > 0
        ? Math.min(100, unit.strength + support.strength)
        : Math.max(0, unit.strength + support.strength);
    }
    if (support.org) unit.org = Math.max(0, Math.min(100, unit.org + support.org));
    if (support.supply) unit.supply = Math.max(0, Math.min(100, unit.supply + support.supply));
  });
  if (support.defense) region.defense = Math.max(15, region.defense + support.defense);
  state.playerOrders += 1;
  if ((state.supports[supportKey] || 0) <= 0 && state.selectedSupport === supportKey) {
    state.selectedSupport = firstAvailableSupport();
  }
  addLog(`${supportName(supportKey)}作用于${region.name}：${support.detail}。`);
  checkVictory();
}

function selectSupport(key) {
  if (!key || !(key in state.supports)) return;
  state.selectedSupport = key;
  renderAll();
}

function firstAvailableSupport() {
  return Object.keys(state.supports).find((key) => state.supports[key] > 0) || null;
}

function gameLoop() {
  if (!state.faction || state.paused || state.result) return;
  for (let i = 0; i < state.speed; i += 1) {
    state.tick += 1;
    state.dayMinutes += 30;
    processAirSeaAssets();
    executePlans();
    enemyAI();
    recoverUnits();
    checkVictory();
    if (state.result) break;
  }
  renderAll();
}

function processAirSeaAssets() {
  state.assets.forEach((asset) => {
    if (!asset.target || asset.readiness <= 5 || asset.strength <= 5) return;
    const region = regionById(asset.target);
    if (!region) return;
    const enemies = unitsIn(asset.target).filter((unit) => unit.side !== asset.side);
    const effect = asset.type === "air" ? 0.45 : region.beach || region.terrain === "港口" ? 0.7 : 0;
    enemies.forEach((unit) => {
      unit.org = Math.max(0, unit.org - effect * 1.8);
      unit.strength = Math.max(0, unit.strength - effect * 0.22);
      unit.supply = Math.max(0, unit.supply - effect * 0.8);
    });
    asset.readiness = Math.max(0, asset.readiness - (asset.type === "air" ? 1.4 : 1.1));
  });

  state.assets.forEach((asset) => {
    if (!asset.target || asset.readiness <= 0 || asset.strength <= 0) return;
    const opponents = state.assets.filter((other) => other.side !== asset.side && other.target === asset.target && other.strength > 0);
    opponents.forEach((opponent) => {
      const navalClash = asset.type === "naval" || opponent.type === "naval";
      const loss = navalClash ? 0.75 : 0.45;
      asset.strength = Math.max(0, asset.strength - loss * opponent.readiness / 100);
      opponent.strength = Math.max(0, opponent.strength - loss * asset.readiness / 100);
      asset.readiness = Math.max(0, asset.readiness - loss);
      opponent.readiness = Math.max(0, opponent.readiness - loss);
    });
  });
}

function executePlans() {
  state.battles = [];
  resolveLocalBattles();
  state.plans.forEach((plan) => {
    if (plan.completed) return;
    const from = regionById(plan.from);
    const to = regionById(plan.to);
    if (!from || !to) return;
    const planUnitIds = new Set(plan.units || []);
    const attackers = unitsIn(plan.from).filter((unit) => unit.side === plan.side && unit.strength > 0 && (!planUnitIds.size || planUnitIds.has(unit.id)));
    if (!attackers.length) return;
    const sourceBlocked = unitsIn(plan.from).some((unit) => unit.side !== plan.side && unit.strength > 0);
    if (sourceBlocked) return;

    const defenders = unitsIn(plan.to).filter((unit) => unit.side !== plan.side && unit.strength > 0);
    if (!defenders.length) {
      advanceUnopposed(plan, attackers);
      return;
    }
    const stanceMod = plan.stance === "assault" ? 1.28 : plan.stance === "cautious" ? 0.82 : 1;
    const support = supportModifier(plan.to, plan.side);
    const attackPower = attackers.reduce((sum, unit) => sum + unit.attack * unit.org / 100 * unit.supply / 100, 0) * stanceMod * support.attackBonus;
    const defensePower = ((defenders.reduce((sum, unit) => sum + unit.defense * unit.org / 100, 0) + to.defense) * terrainMod(to.terrain)) * support.defensePenalty;
    const totalPower = Math.max(1, attackPower + defensePower);
    const attackRatio = attackPower / totalPower;
    const defenseRatio = defensePower / totalPower;
    const supportDelta = Math.max(0.35, attackPower / Math.max(1, defensePower));
    const progressGain = defenders.length ? supportDelta * (plan.stance === "assault" ? 3.2 : plan.stance === "cautious" ? 1.4 : 2.1) : 12;
    const attackerStrengthLoss = Math.max(0.7, defenseRatio * (plan.stance === "assault" ? 5.2 : 3.6));
    const defenderStrengthLoss = Math.max(0.7, attackRatio * stanceMod * 4.2);
    const attackerOrgLoss = Math.max(4, defenseRatio * (plan.stance === "assault" ? 11 : 7.5));
    const defenderOrgLoss = Math.max(4, attackRatio * stanceMod * 10);

    plan.progress += progressGain;
    applyLosses(attackers, attackerStrengthLoss, attackerOrgLoss, plan.stance === "assault" ? 5 : 3);
    applyLosses(defenders, defenderStrengthLoss, defenderOrgLoss, 2.2);

    state.battles.push({
      id: plan.id,
      region: plan.to,
      from: plan.from,
      side: plan.side,
      stance: plan.stance,
      progress: plan.progress,
      attackers: attackers.map((unit) => unit.id),
      defenders: defenders.map((unit) => unit.id),
      attackPower,
      defensePower,
      attackerStrengthLoss,
      defenderStrengthLoss,
      attackerOrgLoss,
      defenderOrgLoss
    });

    if (plan.progress >= 100 || defenders.every((unit) => unit.org < 12 || unit.strength < 15)) {
      captureRegion(plan, attackers);
    }
  });

  state.plans = state.plans.filter((plan) => !plan.completed);
}

function supportModifier(regionId, side) {
  const ownAssets = state.assets.filter((asset) => asset.side === side && asset.target === regionId && asset.readiness > 5 && asset.strength > 5);
  const enemyAssets = state.assets.filter((asset) => asset.side !== side && asset.target === regionId && asset.readiness > 5 && asset.strength > 5);
  const air = ownAssets.filter((asset) => asset.type === "air").length;
  const naval = ownAssets.filter((asset) => asset.type === "naval").length;
  const enemyAir = enemyAssets.filter((asset) => asset.type === "air").length;
  const attackBonus = 1 + air * 0.12 + naval * 0.1 - enemyAir * 0.04;
  const defensePenalty = Math.max(0.72, 1 - air * 0.06 - naval * 0.12);
  return { attackBonus, defensePenalty };
}

function resolveLocalBattles() {
  state.regions.forEach((region) => {
    const allied = unitsIn(region.id).filter((unit) => unit.side === "allied");
    const axis = unitsIn(region.id).filter((unit) => unit.side === "axis");
    if (!allied.length || !axis.length) return;

    const alliedPower = combatPower(allied, "attack");
    const axisPower = combatPower(axis, "defense") + region.defense * 0.3;
    const totalPower = Math.max(1, alliedPower + axisPower);
    const alliedRatio = alliedPower / totalPower;
    const axisRatio = axisPower / totalPower;
    const alliedStrengthLoss = Math.max(0.45, axisRatio * 2.2);
    const axisStrengthLoss = Math.max(0.45, alliedRatio * 2.2);
    const alliedOrgLoss = Math.max(2.4, axisRatio * 5.5);
    const axisOrgLoss = Math.max(2.4, alliedRatio * 5.5);

    applyLosses(allied, alliedStrengthLoss, alliedOrgLoss, 3);
    applyLosses(axis, axisStrengthLoss, axisOrgLoss, 2.4);

    state.battles.push({
      id: `local-${region.id}`,
      region: region.id,
      from: region.id,
      side: "allied",
      stance: "engagement",
      progress: region.control === "allied" ? 65 : region.control === "axis" ? 35 : 50,
      attackers: allied.map((unit) => unit.id),
      defenders: axis.map((unit) => unit.id),
      attackPower: alliedPower,
      defensePower: axisPower,
      attackerStrengthLoss: alliedStrengthLoss,
      defenderStrengthLoss: axisStrengthLoss,
      attackerOrgLoss: alliedOrgLoss,
      defenderOrgLoss: axisOrgLoss,
      kind: "local"
    });

    resolveBattleControl(region, allied, axis);
  });
}

function advanceUnopposed(plan, attackers) {
  const from = regionById(plan.from);
  const to = regionById(plan.to);
  const gain = plan.stance === "assault" ? 28 : plan.stance === "cautious" ? 14 : 20;
  plan.progress += gain;
  attackers.forEach((unit) => {
    unit.org = Math.max(10, unit.org - 1.8);
    unit.supply = Math.max(0, unit.supply - 1.2);
  });
  if (plan.progress < 100) return;
  to.control = plan.side;
  attackers.forEach((unit) => {
    unit.region = plan.to;
    unit.org = Math.max(16, unit.org - 3);
  });
  plan.completed = true;
  addLog(`${sideName(plan.side)}完成机动：${from.name} → ${to.name}。`);
}

function applyLosses(units, strengthLoss, orgLoss, supplyLoss) {
  const divisor = Math.max(1, units.length);
  units.forEach((unit) => {
    unit.strength = Math.max(0, unit.strength - strengthLoss / divisor);
    unit.org = Math.max(0, unit.org - orgLoss);
    unit.supply = Math.max(0, unit.supply - supplyLoss);
    if (unit.strength <= 0.5) unit.strength = 0;
  });
}

function combatPower(units, mode) {
  const key = mode === "defense" ? "defense" : "attack";
  return units.reduce((sum, unit) => {
    const orgMod = Math.max(0.1, unit.org / 100);
    const supplyMod = Math.max(0.2, unit.supply / 100);
    return sum + unit[key] * orgMod * supplyMod * Math.max(0.25, unit.strength / 100);
  }, 0);
}

function resolveBattleControl(region, allied, axis) {
  const alliedActive = allied.some((unit) => unit.strength >= 12 && unit.org >= 10);
  const axisActive = axis.some((unit) => unit.strength >= 12 && unit.org >= 10);
  if (alliedActive && axisActive) {
    region.control = "contested";
    return;
  }
  if (alliedActive && !axisActive) {
    region.control = "allied";
    retreatOrDestroy(axis, region.id, "axis");
    addLog(`盟军赢得${region.name}遭遇战。`);
  } else if (axisActive && !alliedActive) {
    region.control = "axis";
    retreatOrDestroy(allied, region.id, "allied");
    addLog(`德军赢得${region.name}遭遇战。`);
  }
}

function retreatOrDestroy(units, regionId, side) {
  const region = regionById(regionId);
  const retreatTarget = region.neighbors.map(regionById).find((candidate) => candidate && candidate.control === side);
  units.forEach((unit) => {
    if (unit.strength <= 0) return;
    if (retreatTarget) {
      unit.region = retreatTarget.id;
      unit.org = Math.max(4, unit.org);
    } else {
      unit.strength = Math.max(0, unit.strength - 8);
      unit.org = 0;
    }
  });
}

function captureRegion(plan, attackers) {
  const target = regionById(plan.to);
  target.control = plan.side;
  attackers.forEach((unit) => {
    unit.region = plan.to;
    unit.org = Math.max(18, unit.org - 8);
  });
  plan.completed = true;
  addLog(`${sideName(plan.side)}控制了${target.name}。`);
}

function enemyAI() {
  if (state.tick % 2 !== 0) return;
  const enemy = state.enemy;
  const hotspots = getAIHotspots(enemy);
  if (!hotspots.length) return;

  const reinforced = reinforceAIFront(enemy, hotspots);
  if (reinforced) return;

  const counterattack = findAICounterattack(enemy, hotspots);
  if (counterattack && !planExists(enemy, counterattack.from.id, counterattack.to.id)) {
    state.plans.push({
      id: makePlanId(),
      from: counterattack.from.id,
      to: counterattack.to.id,
      side: enemy,
      stance: counterattack.stance,
      progress: 0,
      units: counterattack.units.map((unit) => unit.id),
      completed: false
    });
    addLog(`${sideName(enemy)}从${counterattack.from.name}向${counterattack.to.name}发起${stanceName(counterattack.stance)}。`);
  }
}

function getAIHotspots(side) {
  const playerSide = side === "allied" ? "axis" : "allied";
  return state.regions
    .map((region) => {
      const playerStrength = unitsIn(region.id)
        .filter((unit) => unit.side === playerSide)
        .reduce((sum, unit) => sum + unit.strength + unit.org * 0.35, 0);
      const sideStrength = unitsIn(region.id)
        .filter((unit) => unit.side === side)
        .reduce((sum, unit) => sum + unit.strength + unit.org * 0.35, 0);
      const adjacentSide = region.neighbors.some((id) => isSideHeldRegion(regionById(id), side));
      const activeBattle = state.battles.some((battle) => battle.region === region.id);
      const pressure = playerStrength + region.value * 8 + (region.control === "contested" ? 35 : 0) + (activeBattle ? 24 : 0) - sideStrength * 0.25;
      return { region, pressure, playerStrength, sideStrength, adjacentSide };
    })
    .filter((item) => item.adjacentSide && item.pressure > 20)
    .sort((a, b) => b.pressure - a.pressure);
}

function reinforceAIFront(side, hotspots) {
  for (const hotspot of hotspots) {
    const front = hotspot.region.neighbors
      .map(regionById)
      .filter((region) => region && isSideHeldRegion(region, side))
      .sort((a, b) => regionDefenseNeed(b, side) - regionDefenseNeed(a, side))[0];
    if (!front) continue;

    const frontStrength = sideStrengthInRegion(front.id, side);
    const playerPressure = hotspot.playerStrength;
    if (frontStrength > playerPressure * 0.85 + 35) continue;

    const reserve = findAIReserve(side, front.id);
    if (!reserve || planExists(side, reserve.region.id, front.id)) continue;

    state.plans.push({
      id: makePlanId(),
      from: reserve.region.id,
      to: front.id,
      side,
      stance: "cautious",
      progress: 0,
      units: reserve.units.map((unit) => unit.id),
      completed: false
    });
    addLog(`${sideName(side)}调${reserve.units.map((unit) => unit.name).join("、")}增援${front.name}。`);
    return true;
  }
  return false;
}

function findAIReserve(side, frontRegionId) {
  const candidates = regionById(frontRegionId).neighbors
    .map(regionById)
    .filter((region) => region && isSideHeldRegion(region, side) && region.id !== frontRegionId)
    .map((region) => {
      const units = availableAIUnits(region.id, side);
      const reserveScore = units.reduce((sum, unit) => sum + unit.strength + unit.org * 0.25 + (unit.type === "装甲" ? 18 : 0), 0);
      const exposed = ownAdjacentEnemy(region, side) ? 20 : 0;
      return { region, units, score: reserveScore - exposed };
    })
    .filter((item) => item.units.length && item.score > 20)
    .sort((a, b) => b.score - a.score);

  if (!candidates.length) return null;
  const best = candidates[0];
  return { region: best.region, units: best.units.slice(0, 1) };
}

function findAICounterattack(side, hotspots) {
  for (const hotspot of hotspots) {
    const target = hotspot.region;
    const origins = target.neighbors
      .map(regionById)
      .filter((region) => region && isSideHeldRegion(region, side))
      .map((region) => {
        const units = availableAIUnits(region.id, side);
        const power = units.reduce((sum, unit) => sum + unit.attack * Math.max(0.2, unit.org / 100) + (unit.type === "装甲" ? 16 : 0), 0);
        return { region, units, power };
      })
      .filter((item) => item.units.length && item.power > hotspot.playerStrength * 0.28)
      .sort((a, b) => b.power - a.power);
    if (!origins.length) continue;
    const origin = origins[0];
    return {
      from: origin.region,
      to: target,
      units: origin.units.slice(0, 2),
      stance: origin.power > hotspot.playerStrength * 0.45 ? "standard" : "cautious"
    };
  }
  return null;
}

function availableAIUnits(regionId, side) {
  const committed = new Set(state.plans.filter((plan) => plan.side === side && !plan.completed).flatMap((plan) => plan.units || []));
  return unitsIn(regionId)
    .filter((unit) => unit.side === side && unit.strength >= 18 && unit.org >= 15 && !committed.has(unit.id))
    .sort((a, b) => (b.strength + b.org * 0.3) - (a.strength + a.org * 0.3));
}

function regionDefenseNeed(region, side) {
  const enemySide = side === "allied" ? "axis" : "allied";
  const enemyPressure = region.neighbors.reduce((sum, id) => sum + sideStrengthInRegion(id, enemySide), 0);
  return enemyPressure + region.value * 6 - sideStrengthInRegion(region.id, side);
}

function sideStrengthInRegion(regionId, side) {
  return unitsIn(regionId)
    .filter((unit) => unit.side === side)
    .reduce((sum, unit) => sum + unit.strength + unit.org * 0.25, 0);
}

function planExists(side, from, to) {
  return state.plans.some((plan) => plan.side === side && plan.from === from && plan.to === to && !plan.completed);
}

function isSideHeldRegion(region, side) {
  return !!region && (region.control === side || unitsIn(region.id).some((unit) => unit.side === side));
}

function recoverUnits() {
  const engaged = new Set(state.battles.flatMap((battle) => [...battle.attackers, ...battle.defenders]));
  state.units.forEach((unit) => {
    if (engaged.has(unit.id)) return;
    const region = regionById(unit.region);
    const inSupply = region.control === unit.side || region.control === "contested";
    unit.org = Math.min(100, unit.org + (inSupply ? 0.8 : 0.2));
    unit.supply = Math.min(100, unit.supply + (inSupply ? 0.6 : -1.2));
  });
}

function checkVictory() {
  if (state.result) return;
  const ownSide = state.faction;
  const enemySide = state.enemy;
  const ownEffective = effectiveUnits(ownSide);
  const enemyEffective = effectiveUnits(enemySide);
  const ownStrength = sideStrength(ownSide);
  const enemyStrength = sideStrength(enemySide);

  if (state.playerOrders > 0 && (!enemyEffective.length || enemyStrength < 8)) {
    settleBattle("victory", "敌方有效战斗部队已被歼灭或失去组织，战区抵抗崩溃。");
    return;
  }

  if (shouldDefeat(ownSide, ownStrength, enemyStrength)) {
    settleBattle("defeat", defeatReason(ownSide));
    return;
  }

  const alliedMajor = ["utah", "omaha", "gold", "juno", "sword", "stlo", "caen"].filter((id) => regionById(id).control === "allied").length;
  const axisSecuredBeaches = ["utah", "omaha", "gold", "juno", "sword"].filter((id) => {
    const region = regionById(id);
    const alliedPresence = unitsIn(id).some((unit) => unit.side === "allied" && unit.strength >= 10 && unit.org >= 8);
    return region.control === "axis" && !alliedPresence;
  }).length;
  const alliedLandingStrength = ["utah", "omaha", "gold", "juno", "sword", "carentan"].reduce((sum, id) => {
    return sum + unitsIn(id).filter((unit) => unit.side === "allied").reduce((inner, unit) => inner + unit.strength, 0);
  }, 0);

  if (ownSide === "allied" && alliedMajor >= 6) {
    settleBattle("victory", "盟军已稳固多处滩头并夺取关键纵深目标。");
  } else if (ownSide === "axis" && state.playerOrders >= 2 && axisSecuredBeaches >= 3 && alliedLandingStrength < 180) {
    settleBattle("victory", "德军通过主动反登陆行动夺回主要海滩，并重创盟军登陆力量。");
  }
}

function shouldDefeat(side, ownStrength, enemyStrength) {
  if (ownStrength < 45) return true;

  if (side === "allied") {
    const beachIds = ["utah", "omaha", "gold", "juno", "sword"];
    const landingAreaIds = ["utah", "omaha", "gold", "juno", "sword", "carentan", "bayeux", "stlo", "caen"];
    const controlledRegions = state.regions.filter((region) => region.control === "allied" || region.control === "contested").length;
    const alliedVp = state.regions
      .filter((region) => region.control === "allied" || region.control === "contested")
      .reduce((sum, region) => sum + region.value, 0);
    if (controlledRegions >= 3 || alliedVp >= 12 || ownStrength >= enemyStrength * 0.65) return false;

    const activeBeachheads = beachIds.filter((id) => {
      const region = regionById(id);
      const alliedStrength = unitsIn(id)
        .filter((unit) => unit.side === "allied")
        .reduce((sum, unit) => sum + unit.strength, 0);
      return (region.control === "allied" || region.control === "contested") || alliedStrength >= 18;
    }).length;
    const landingStrength = landingAreaIds.reduce((sum, id) => {
      return sum + unitsIn(id).filter((unit) => unit.side === "allied").reduce((inner, unit) => inner + unit.strength, 0);
    }, 0);
    return activeBeachheads === 0 && landingStrength < 90;
  }

  return ownStrength < 80 && enemyStrength > ownStrength * 2.2;
}

function defeatReason(side) {
  if (side === "allied") {
    return "盟军登陆场被压缩，主要滩头失守且登陆兵力不足以继续作战。";
  }
  return "己方战斗力量已被严重削弱，无法继续维持战役。";
}

function settleBattle(outcome, reason) {
  const ownSide = state.faction;
  const enemySide = state.enemy;
  const ownRegions = state.regions.filter((region) => region.control === ownSide);
  const enemyRegions = state.regions.filter((region) => region.control === enemySide);
  const ownStrength = Math.round(sideStrength(ownSide));
  const enemyStrength = Math.round(sideStrength(enemySide));
  const ownVp = ownRegions.reduce((sum, region) => sum + region.value, 0);
  const enemyVp = enemyRegions.reduce((sum, region) => sum + region.value, 0);
  const rating = outcome === "victory"
    ? enemyStrength <= 8 ? "决定性胜利" : ownVp >= enemyVp + 8 ? "战役胜利" : "战术胜利"
    : "战役失败";

  state.result = { outcome, reason, rating, ownStrength, enemyStrength, ownVp, enemyVp };
  state.paused = true;
  addLog(`${rating}：${reason}`);
  showResult();
}

function showResult() {
  if (!state.result) return;
  byId("resultTitle").textContent = state.result.rating;
  byId("resultReason").textContent = state.result.reason;
  byId("resultStats").innerHTML = [
    ["己方剩余战力", state.result.ownStrength],
    ["敌方剩余战力", state.result.enemyStrength],
    ["己方胜利点", state.result.ownVp],
    ["敌方胜利点", state.result.enemyVp],
    ["战役时间", byId("clock").textContent]
  ].map(([label, value]) => `<div class="score-item"><span>${label}</span><strong>${value}</strong></div>`).join("");
  byId("resultModal").classList.remove("hidden");
  updateControls();
}

function resetToSetup() {
  state.faction = null;
  state.enemy = null;
  state.paused = true;
  state.speed = 1;
  state.tick = 0;
  state.dayMinutes = 330;
  state.selectedRegion = null;
  state.selectedUnits = [];
  state.selectedAsset = null;
  state.selectedSupport = null;
  state.mode = "view";
  state.plans = [];
  state.battles = [];
  state.result = null;
  state.playerOrders = 0;
  state.log = [];
  state.supports = {};
  state.regions = structuredClone(regions);
  state.units = structuredClone(initialUnits);
  state.assets = structuredClone(initialAssets);

  byId("resultModal").classList.add("hidden");
  byId("game").classList.add("hidden");
  byId("setup").classList.remove("hidden");
  setMode("view");
  updateControls();
}

function effectiveUnits(side) {
  return state.units.filter((unit) => unit.side === side && unit.strength >= 5 && unit.org >= 5);
}

function sideStrength(side) {
  return state.units
    .filter((unit) => unit.side === side)
    .reduce((sum, unit) => sum + Math.max(0, unit.strength), 0);
}

function renderPanels() {
  const region = regionById(state.selectedRegion);
  const ownGarrison = region ? ownUnitsIn(region.id) : [];
  const enemyGarrison = region ? enemyUnitsIn(region.id) : [];
  byId("regionName").textContent = region ? region.name : "未选择";
  byId("regionStats").innerHTML = region ? [
    ["控制", controlName(region.control)],
    ["地形", region.terrain],
    ["防御", Math.round(region.defense)],
    ["补给", Math.round(region.supply)],
    ["胜利点", region.value]
  ].map(([label, value]) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`).join("") : "";

  renderUnitList(region);
  renderSelectedBattle(region);
  renderAssetPanel();

  byId("supportStats").innerHTML = Object.entries(state.supports).map(([key, value]) => {
    const selected = state.selectedSupport === key ? "selected" : "";
    const disabled = value <= 0 ? "disabled" : "";
    const detail = supportDefinitions[key]?.detail || "战役支援";
    return `
      <button class="support-choice ${selected}" data-support-key="${key}" ${disabled}>
        <span><strong>${supportName(key)}</strong><small>${detail}</small></span>
        <b>${value}</b>
      </button>`;
  }).join("");
  document.querySelectorAll("[data-support-key]").forEach((button) => {
    button.addEventListener("click", () => selectSupport(button.dataset.supportKey));
  });

  renderSupportSelect();

  const ownPlans = state.plans.filter((plan) => plan.side === state.faction);
  byId("planList").innerHTML = ownPlans.length ? ownPlans.map((plan) => {
    const from = regionById(plan.from);
    const to = regionById(plan.to);
    const progress = Math.min(99, Math.round(plan.progress));
    return `
      <div class="plan-card">
        <div>
          <strong>${from.name} → ${to.name}</strong>
          <small>${stanceName(plan.stance)} / ${plan.units?.length || "全部"} 支部队 / 推进 ${progress}%</small>
        </div>
        <button data-cancel-plan="${plan.id}" title="取消该进攻箭头">×</button>
      </div>`;
  }).join("") : `<div class="empty-state">暂无进攻箭头。勾选己方部队后切到“箭头”，点击目标区域即可创建。</div>`;

  document.querySelectorAll("[data-cancel-plan]").forEach((button) => {
    button.addEventListener("click", () => cancelPlan(button.dataset.cancelPlan));
  });

  byId("objectives").innerHTML = factionData[state.faction].objectives.map(([title, body]) => {
    return `<div class="objective"><strong>${title}</strong><small>${body}</small></div>`;
  }).join("");

  const ownRegions = state.regions.filter((item) => item.control === state.faction);
  const vp = ownRegions.reduce((sum, item) => sum + item.value, 0);
  const ownStrength = state.units.filter((unit) => unit.side === state.faction).reduce((sum, unit) => sum + unit.strength, 0);
  const enemyStrength = state.units.filter((unit) => unit.side !== state.faction).reduce((sum, unit) => sum + unit.strength, 0);
  byId("scoreBoard").innerHTML = [
    ["控制区域", `${ownRegions.length}/${state.regions.length}`],
    ["胜利点", Math.round(vp)],
    ["己方战力", Math.round(ownStrength)],
    ["敌方战力", Math.round(enemyStrength)]
  ].map(([label, value]) => `<div class="score-item"><span>${label}</span><strong>${value}</strong></div>`).join("");

  renderBattleList();

  byId("log").innerHTML = state.log.slice(0, 9).map((entry) => `<div class="log-entry">${entry}</div>`).join("");
}

function renderSelectedBattle(region) {
  let existing = byId("selectedBattle");
  if (existing) existing.remove();
  if (!region) return;
  const battle = state.battles.find((item) => item.region === region.id);
  if (!battle) return;
  const detail = document.createElement("div");
  detail.id = "selectedBattle";
  detail.className = "battle-detail";
  detail.innerHTML = battleDetailHtml(battle, true);
  byId("regionStats").insertAdjacentElement("afterend", detail);
}

function renderBattleList() {
  const list = byId("battleList");
  if (!state.battles.length) {
    list.innerHTML = `<div class="empty-state">当前没有正在结算的战斗。</div>`;
    return;
  }
  list.innerHTML = state.battles.map((battle) => {
    return `<button class="battle-card" data-battle-region="${battle.region}">${battleDetailHtml(battle, false)}</button>`;
  }).join("");
  document.querySelectorAll("[data-battle-region]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedRegion = button.dataset.battleRegion;
      renderAll();
    });
  });
}

function renderAssetPanel() {
  const asset = assetById(state.selectedAsset);
  byId("assetName").textContent = asset ? asset.name : "未选择";
  if (!asset) {
    byId("assetStats").innerHTML = `<div class="empty-state">点击地图上的 AIR / NAV 军牌选择空海军资产。</div>`;
    return;
  }
  const target = asset.target ? regionById(asset.target) : null;
  const canCommand = asset.side === state.faction ? "可指挥" : "敌方资产";
  byId("assetStats").innerHTML = [
    ["阵营", `${sideName(asset.side)} / ${canCommand}`],
    ["类型", asset.type === "air" ? "空军" : "海军"],
    ["任务", asset.mission],
    ["目标", target ? target.name : "待命"],
    ["战力", Math.round(asset.strength)],
    ["战备", Math.round(asset.readiness)]
  ].map(([label, value]) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`).join("");
}

function battleDetailHtml(battle, expanded) {
  const region = regionById(battle.region);
  const from = regionById(battle.from);
  const attackers = battle.attackers.map(unitById).filter(Boolean);
  const defenders = battle.defenders.map(unitById).filter(Boolean);
  const progress = Math.min(100, Math.round(battle.progress));
  const attackerText = unitBattleNames(attackers) || "无可用攻击部队";
  const defenderText = unitBattleNames(defenders) || "防线崩溃/无驻军";
  const lossText = `攻方损耗 ${battle.attackerStrengthLoss.toFixed(1)} / 守方损耗 ${battle.defenderStrengthLoss.toFixed(1)}`;
  return `
    <strong>${region.name} 战斗中</strong>
    <small>${from.name} → ${region.name} / ${sideName(battle.side)} / ${stanceName(battle.stance)}</small>
    <div class="battle-meter"><span style="width:${progress}%"></span></div>
    <small>推进 ${progress}% / 攻 ${Math.round(battle.attackPower)} vs 防 ${Math.round(battle.defensePower)}</small>
    ${expanded ? `<small>攻方：${attackerText}</small><small>守方：${defenderText}</small><small>${lossText}</small>` : `<small>${lossText}</small>`}
  `;
}

function unitById(unitId) {
  return state.units.find((unit) => unit.id === unitId);
}

function unitBattleNames(units) {
  return units.map((unit) => `${unit.name}(${Math.round(unit.strength)}/${Math.round(unit.org)})`).join("、");
}

function renderSupportSelect() {
  const select = byId("supportSelect");
  const availableKeys = Object.keys(state.supports);
  if (!availableKeys.length) {
    select.innerHTML = `<option value="">无支援</option>`;
    select.disabled = true;
    return;
  }
  if (!state.selectedSupport || !(state.selectedSupport in state.supports)) {
    state.selectedSupport = firstAvailableSupport() || availableKeys[0];
  }
  select.disabled = false;
  select.innerHTML = availableKeys.map((key) => {
    const count = state.supports[key] || 0;
    const disabled = count <= 0 ? "disabled" : "";
    const selected = state.selectedSupport === key ? "selected" : "";
    return `<option value="${key}" ${selected} ${disabled}>${supportName(key)} x${count}</option>`;
  }).join("");
}

function renderUnitList(region) {
  const list = byId("unitList");
  if (!region) {
    list.innerHTML = `<div class="empty-state">选择一个区域查看并控制驻军。</div>`;
    return;
  }

  const regionUnits = unitsIn(region.id);
  if (!regionUnits.length) {
    list.innerHTML = `<div class="empty-state">该区域没有可见部队。</div>`;
    return;
  }

  list.innerHTML = regionUnits.map((unit) => {
    const isOwn = unit.side === state.faction;
    const checked = state.selectedUnits.includes(unit.id) ? "checked" : "";
    const disabled = isOwn ? "" : "disabled";
    return `
      <label class="unit-card ${isOwn ? "own" : "enemy"}">
        <input type="checkbox" data-unit-id="${unit.id}" ${checked} ${disabled} />
        <div>
          <header>
            <strong>${sideCode(unit.side)} ${unit.name}</strong>
            <small>${unit.type}</small>
          </header>
          <div class="unit-bars">
            <span>兵力 ${Math.round(unit.strength)} / 组织 ${Math.round(unit.org)}</span>
            <span>士气 ${Math.round(unit.morale)} / 补给 ${Math.round(unit.supply)}</span>
          </div>
        </div>
      </label>`;
  }).join("");

  document.querySelectorAll("[data-unit-id]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => toggleUnitSelection(checkbox.dataset.unitId, checkbox.checked));
  });
}

function updateControls() {
  byId("pauseButton").textContent = state.paused ? "▶" : "Ⅱ";
  byId("speedButton").textContent = `速度 x${state.speed}`;
  const hour = Math.floor(state.dayMinutes / 60) % 24;
  const minute = state.dayMinutes % 60;
  const day = 6 + Math.floor(state.dayMinutes / 1440);
  byId("clock").textContent = `1944-06-${String(day).padStart(2, "0")} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function addLog(message) {
  state.log.unshift(`[${byId("clock").textContent}] ${message}`);
}

function controlColor(control) {
  if (control === "allied") return "#497fb2";
  if (control === "axis") return "#9b5048";
  if (control === "contested") return "#8d7d4e";
  return "#7c806f";
}

function controlName(control) {
  return { allied: "盟军", axis: "德军", contested: "争夺中", neutral: "中立" }[control] || control;
}

function controlCode(control) {
  return { allied: "盟军", axis: "德军", contested: "争夺", neutral: "中立" }[control] || control;
}

function sideName(side) {
  return side === "allied" ? "盟军" : "德军";
}

function sideCode(side) {
  return side === "allied" ? "AL" : "DE";
}

function unitTypeCode(type) {
  return {
    步兵: "INF",
    装甲: "ARM",
    空降: "AIR",
    工事: "FORT"
  }[type] || type.slice(0, 3).toUpperCase();
}

function unitTypeBadge(type) {
  return {
    步兵: "INF",
    装甲: "ARM",
    空降: "PAR",
    工事: "FORT"
  }[type] || unitTypeCode(type);
}

function unitShortName(name) {
  return name.length > 4 ? name.slice(0, 4) : name;
}

function supportName(key) {
  return supportDefinitions[key]?.name || key;
}

function stanceName(stance) {
  return {
    cautious: "谨慎",
    standard: "标准",
    assault: "强攻",
    engagement: "遭遇战"
  }[stance] || stance;
}

function terrainMod(terrain) {
  return {
    海滩: 1.08,
    港口: 1.12,
    湿地: 1.18,
    村镇: 1.14,
    道路枢纽: 1.05,
    城市: 1.28,
    桥梁: 1.18
  }[terrain] || 1;
}

function ownAdjacentEnemy(region, side) {
  return region.neighbors.some((neighborId) => {
    const neighbor = regionById(neighborId);
    return neighbor.control !== side;
  });
}

init();
