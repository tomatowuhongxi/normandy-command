const regions = [
  { id: "utah", name: "犹他海滩", x: 226, y: 374, shape: "142,332 220,316 286,332 334,388 296,444 202,438 152,390", terrain: "海滩", value: 3, defense: 38, supply: 68, control: "axis", beach: true, neighbors: ["carentan", "cherbourg"] },
  { id: "omaha", name: "奥马哈海滩", x: 420, y: 382, shape: "286,332 420,332 540,356 566,408 504,454 334,388", terrain: "海滩", value: 4, defense: 48, supply: 52, control: "axis", beach: true, neighbors: ["bayeux", "stlo", "carentan"] },
  { id: "gold", name: "金滩", x: 618, y: 376, shape: "540,356 648,342 724,360 718,408 650,438 566,408", terrain: "海滩", value: 3, defense: 40, supply: 60, control: "axis", beach: true, neighbors: ["bayeux", "caen"] },
  { id: "juno", name: "朱诺海滩", x: 748, y: 376, shape: "724,360 802,350 862,372 846,418 776,430 718,408", terrain: "海滩", value: 3, defense: 40, supply: 60, control: "axis", beach: true, neighbors: ["caen", "gold"] },
  { id: "sword", name: "剑滩", x: 850, y: 388, shape: "862,372 922,360 966,390 940,438 846,418", terrain: "海滩", value: 3, defense: 42, supply: 58, control: "axis", beach: true, neighbors: ["caen", "orne"] },
  { id: "cherbourg", name: "瑟堡方向", x: 216, y: 256, shape: "132,252 168,196 254,196 300,252 254,318 168,318", terrain: "港口", value: 6, defense: 64, supply: 72, control: "axis", neighbors: ["utah"] },
  { id: "carentan", name: "卡朗唐", x: 278, y: 472, shape: "152,390 202,438 296,444 334,388 398,468 374,540 248,548 170,496", terrain: "湿地", value: 5, defense: 58, supply: 50, control: "axis", neighbors: ["utah", "omaha", "stlo"] },
  { id: "bayeux", name: "贝叶", x: 520, y: 472, shape: "334,388 504,454 566,408 650,438 638,514 500,548 398,468", terrain: "村镇", value: 5, defense: 55, supply: 54, control: "axis", neighbors: ["omaha", "gold", "stlo", "caen"] },
  { id: "stlo", name: "圣洛", x: 390, y: 566, shape: "170,496 248,548 374,540 500,548 526,620 392,628 260,608", terrain: "道路枢纽", value: 7, defense: 68, supply: 60, control: "axis", neighbors: ["carentan", "omaha", "bayeux"] },
  { id: "caen", name: "卡昂", x: 734, y: 506, shape: "638,514 650,438 776,430 846,418 858,504 760,588", terrain: "城市", value: 8, defense: 78, supply: 66, control: "axis", neighbors: ["gold", "juno", "sword", "bayeux", "orne"] },
  { id: "orne", name: "奥恩桥", x: 882, y: 490, shape: "846,418 940,438 972,510 886,566 858,504", terrain: "桥梁", value: 5, defense: 62, supply: 50, control: "axis", neighbors: ["sword", "caen"] }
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
  { id: "lw3", name: "德军第3航空队", side: "axis", type: "air", x: 955, y: 92, strength: 48, readiness: 58, target: "sword", mission: "反登陆空袭" },
  { id: "sboat", name: "德军近岸快艇群", side: "axis", type: "naval", x: 850, y: 138, strength: 44, readiness: 56, target: "juno", mission: "近岸袭扰" }
];

const dragoonRegions = [
  { id: "alpha-red", name: "Alpha Red", x: 210, y: 430, shape: "118,392 190,372 268,396 278,452 198,478 126,454", terrain: "海滩", value: 3, defense: 40, supply: 64, control: "axis", beach: true, neighbors: ["cavalaire", "cap-negre", "alpha-yellow"] },
  { id: "alpha-yellow", name: "Alpha Yellow", x: 330, y: 408, shape: "268,396 348,372 430,388 428,446 346,470 278,452", terrain: "海滩", value: 3, defense: 42, supply: 62, control: "axis", beach: true, neighbors: ["alpha-red", "cavalaire", "saint-tropez", "delta-red"] },
  { id: "delta-red", name: "Delta Red", x: 492, y: 388, shape: "430,388 520,356 598,374 592,430 506,458 428,446", terrain: "海滩", value: 3, defense: 38, supply: 66, control: "axis", beach: true, neighbors: ["alpha-yellow", "saint-tropez", "sainte-maxime", "delta-green"] },
  { id: "delta-green", name: "Delta Green", x: 642, y: 370, shape: "598,374 676,344 752,362 742,420 664,446 592,430", terrain: "海滩", value: 3, defense: 38, supply: 66, control: "axis", beach: true, neighbors: ["delta-red", "sainte-maxime", "le-muy", "camel-blue"] },
  { id: "camel-blue", name: "Camel Blue", x: 792, y: 348, shape: "752,362 824,322 898,338 890,396 814,420 742,420", terrain: "海滩", value: 4, defense: 48, supply: 60, control: "axis", beach: true, neighbors: ["delta-green", "frejus", "saint-raphael", "camel-green"] },
  { id: "camel-green", name: "Camel Green", x: 910, y: 330, shape: "898,338 958,300 1032,316 1020,376 950,404 890,396", terrain: "海滩", value: 4, defense: 52, supply: 58, control: "axis", beach: true, neighbors: ["camel-blue", "saint-raphael", "esterel", "cannes"] },
  { id: "port-cros", name: "Port-Cros", x: 160, y: 548, shape: "104,518 160,500 220,520 216,570 154,594 104,570", terrain: "岛屿", value: 3, defense: 46, supply: 44, control: "axis", beach: true, neighbors: ["alpha-red", "levant"] },
  { id: "levant", name: "Levant", x: 286, y: 540, shape: "238,506 310,492 368,522 346,574 278,592 226,560", terrain: "岛屿", value: 2, defense: 42, supply: 42, control: "axis", beach: true, neighbors: ["port-cros", "cap-negre", "alpha-yellow"] },
  { id: "cap-negre", name: "Cap Nègre", x: 262, y: 332, shape: "172,284 258,260 348,294 356,356 266,384 182,348", terrain: "岬角", value: 4, defense: 58, supply: 54, control: "axis", neighbors: ["alpha-red", "cavalaire", "levant", "maures"] },
  { id: "cavalaire", name: "Cavalaire", x: 342, y: 306, shape: "286,244 390,238 470,292 436,356 356,356 348,294", terrain: "港湾", value: 5, defense: 52, supply: 66, control: "axis", beach: true, neighbors: ["alpha-red", "alpha-yellow", "cap-negre", "saint-tropez", "maures"] },
  { id: "saint-tropez", name: "圣特罗佩", x: 520, y: 300, shape: "470,292 548,250 638,278 626,342 552,366 436,356", terrain: "港湾", value: 5, defense: 50, supply: 66, control: "axis", beach: true, neighbors: ["alpha-yellow", "delta-red", "cavalaire", "sainte-maxime", "maures"] },
  { id: "sainte-maxime", name: "圣马克西姆", x: 660, y: 286, shape: "638,278 722,238 802,266 794,330 704,358 626,342", terrain: "村镇", value: 4, defense: 46, supply: 64, control: "axis", neighbors: ["delta-red", "delta-green", "saint-tropez", "le-muy", "frejus"] },
  { id: "le-muy", name: "Le Muy", x: 680, y: 202, shape: "596,164 692,132 778,172 760,238 668,258 596,224", terrain: "空降区", value: 7, defense: 48, supply: 58, control: "axis", neighbors: ["sainte-maxime", "delta-green", "frejus", "draguignan", "argens"] },
  { id: "draguignan", name: "Draguignan", x: 590, y: 112, shape: "500,64 610,42 714,82 700,142 596,164 514,130", terrain: "道路枢纽", value: 7, defense: 56, supply: 62, control: "axis", neighbors: ["le-muy", "argens", "maures", "n7-west"] },
  { id: "argens", name: "Argens Valley", x: 810, y: 184, shape: "760,150 854,118 948,160 930,230 830,258 760,238", terrain: "河谷", value: 5, defense: 44, supply: 60, control: "axis", neighbors: ["le-muy", "draguignan", "frejus", "esterel", "n7-east"] },
  { id: "frejus", name: "Fréjus", x: 846, y: 266, shape: "794,252 882,230 960,266 946,328 858,342 802,302", terrain: "城镇", value: 5, defense: 54, supply: 62, control: "axis", neighbors: ["camel-blue", "sainte-maxime", "le-muy", "argens", "saint-raphael"] },
  { id: "saint-raphael", name: "Saint-Raphaël", x: 950, y: 258, shape: "930,230 1008,212 1070,252 1042,316 960,332 960,266", terrain: "港湾", value: 6, defense: 64, supply: 58, control: "axis", beach: true, neighbors: ["camel-blue", "camel-green", "frejus", "esterel"] },
  { id: "esterel", name: "Estérel Ridge", x: 1000, y: 154, shape: "948,92 1040,72 1092,136 1070,220 1008,212 948,160", terrain: "山地", value: 5, defense: 72, supply: 44, control: "axis", neighbors: ["camel-green", "saint-raphael", "argens", "cannes", "n7-east"] },
  { id: "cannes", name: "Cannes", x: 1052, y: 80, shape: "1000,20 1096,8 1096,94 1040,126 982,86", terrain: "港口", value: 6, defense: 58, supply: 64, control: "axis", beach: true, neighbors: ["camel-green", "esterel", "n7-east"] },
  { id: "maures", name: "Massif des Maures", x: 410, y: 188, shape: "302,136 416,104 514,130 596,224 548,250 390,238 286,244", terrain: "山地", value: 5, defense: 76, supply: 40, control: "axis", neighbors: ["cap-negre", "cavalaire", "saint-tropez", "draguignan", "n7-west"] },
  { id: "n7-west", name: "N7 西线", x: 410, y: 84, shape: "306,30 500,64 514,130 416,104 302,136 250,82", terrain: "道路", value: 4, defense: 44, supply: 58, control: "axis", neighbors: ["maures", "draguignan", "toulon-exit"] },
  { id: "n7-east", name: "N7 东线", x: 872, y: 86, shape: "714,82 860,42 1000,20 982,86 948,160 854,118 760,150 700,142", terrain: "道路", value: 4, defense: 42, supply: 58, control: "axis", neighbors: ["draguignan", "argens", "esterel", "cannes", "rhone-exit"] },
  { id: "toulon-exit", name: "土伦方向", x: 178, y: 164, shape: "34,98 146,62 250,82 302,136 172,210 46,188", terrain: "港口出口", value: 7, defense: 66, supply: 62, control: "axis", neighbors: ["n7-west", "maures", "cap-negre"] },
  { id: "rhone-exit", name: "罗讷谷出口", x: 786, y: 36, shape: "628,0 860,0 860,42 714,82 610,42", terrain: "撤退线", value: 8, defense: 48, supply: 70, control: "axis", neighbors: ["n7-east", "draguignan"] }
];

const dragoonUnits = [
  { id: "us3id", name: "美3师", side: "allied", type: "步兵", region: "alpha-red", strength: 92, org: 72, morale: 74, attack: 50, defense: 38, supply: 78 },
  { id: "us45id", name: "美45师", side: "allied", type: "步兵", region: "delta-red", strength: 90, org: 70, morale: 72, attack: 48, defense: 38, supply: 76 },
  { id: "us36id", name: "美36师", side: "allied", type: "步兵", region: "camel-blue", strength: 88, org: 68, morale: 70, attack: 47, defense: 38, supply: 74 },
  { id: "fabtf", name: "第1空降特遣队", side: "allied", type: "空降", region: "le-muy", strength: 68, org: 70, morale: 82, attack: 42, defense: 44, supply: 58 },
  { id: "fssf", name: "第1特勤队", side: "allied", type: "步兵", region: "port-cros", strength: 46, org: 72, morale: 82, attack: 44, defense: 40, supply: 60 },
  { id: "frcmd", name: "法军突击队", side: "allied", type: "步兵", region: "cap-negre", strength: 42, org: 70, morale: 80, attack: 43, defense: 38, supply: 58 },
  { id: "frarmy", name: "法军B集团军", side: "allied", type: "装甲", region: "toulon-exit", strength: 62, org: 60, morale: 76, attack: 54, defense: 42, supply: 68 },
  { id: "de242", name: "242师", side: "axis", type: "步兵", region: "toulon-exit", strength: 78, org: 64, morale: 60, attack: 34, defense: 54, supply: 56 },
  { id: "de148", name: "148预备师", side: "axis", type: "步兵", region: "cannes", strength: 76, org: 62, morale: 60, attack: 34, defense: 52, supply: 56 },
  { id: "de189", name: "189预备队", side: "axis", type: "步兵", region: "draguignan", strength: 72, org: 64, morale: 62, attack: 36, defense: 48, supply: 58 },
  { id: "degarrison", name: "圣拉斐尔守备队", side: "axis", type: "步兵", region: "saint-raphael", strength: 62, org: 62, morale: 56, attack: 30, defense: 56, supply: 52 },
  { id: "debattery1", name: "内格尔岸炮", side: "axis", type: "工事", region: "cap-negre", strength: 58, org: 74, morale: 62, attack: 44, defense: 62, supply: 54 },
  { id: "debattery2", name: "拉斐尔岸炮", side: "axis", type: "工事", region: "saint-raphael", strength: 62, org: 76, morale: 64, attack: 48, defense: 66, supply: 54 },
  { id: "de11p", name: "机动战斗群", side: "axis", type: "装甲", region: "argens", strength: 58, org: 66, morale: 68, attack: 54, defense: 44, supply: 52 }
];

const dragoonAssets = [
  { id: "dragoon-air1", name: "盟军战术航空群", side: "allied", type: "air", x: 920, y: 560, strength: 88, readiness: 84, target: "saint-raphael", mission: "空中支援" },
  { id: "dragoon-air2", name: "地中海航空队", side: "allied", type: "air", x: 160, y: 600, strength: 82, readiness: 80, target: "le-muy", mission: "遮断打击" },
  { id: "dragoon-naval1", name: "西部火力支援群", side: "allied", type: "naval", x: 230, y: 620, strength: 88, readiness: 82, target: "alpha-red", mission: "舰炮压制" },
  { id: "dragoon-naval2", name: "东部火力支援群", side: "allied", type: "naval", x: 820, y: 560, strength: 86, readiness: 80, target: "camel-blue", mission: "舰炮压制" },
  { id: "dragoon-lw", name: "德军南法航空队", side: "axis", type: "air", x: 970, y: 80, strength: 42, readiness: 54, target: "camel-blue", mission: "反登陆空袭" },
  { id: "dragoon-sboat", name: "德军近岸艇队", side: "axis", type: "naval", x: 1040, y: 210, strength: 40, readiness: 52, target: "saint-raphael", mission: "近岸袭扰" }
];

const unitPieceArt = {
  allied: {
    步兵: "infantry",
    装甲: "armor",
    空降: "airborne",
    工事: "fortification"
  },
  axis: {
    步兵: "infantry",
    装甲: "armor",
    空降: "airborne",
    工事: "fortification"
  }
};

const assetPieceArt = {
  allied: {
    air: "air",
    naval: "naval"
  },
  axis: {
    air: "air",
    naval: "naval"
  }
};

const unitSelectSamples = {
  infantry: "./assets/audio/infantry-select.wav?v=20260726-boots-1s",
  armor: "./assets/audio/vehicle-select.wav?v=20260726-engine-15s",
  fortification: "./assets/audio/vehicle-select.wav?v=20260726-engine-15s",
  naval: "./assets/audio/vehicle-select.wav?v=20260726-engine-15s",
  airborne: "./assets/audio/infantry-select.wav?v=20260726-boots-1s",
  air: "./assets/audio/air-select.wav?v=20260726-airplane-1s"
};

const supportEffectSamples = {
  blast: "./assets/audio/support-blast.wav?v=20260726-blast-single"
};

const radioTracks = [
  {
    id: "expedition",
    title: "远征军司令部",
    mood: "舒缓壮丽 / 指挥室主题",
    source: "./assets/audio/radio-expedition-hq.wav?v=20260727-radio"
  },
  {
    id: "fireline",
    title: "登陆火线",
    mood: "激昂推进 / 多线战斗",
    source: "./assets/audio/radio-landing-fireline.wav?v=20260727-radio"
  },
  {
    id: "sandtable",
    title: "沙盘与时钟",
    mood: "克制沉思 / 部署暂停",
    source: "./assets/audio/radio-sandtable-clock.wav?v=20260727-radio"
  },
  {
    id: "timepiece",
    title: "怀表序章",
    mood: "故事页面主题 / 时间倒流",
    source: "./assets/audio/timepiece-prologue.wav?v=20260726-original"
  }
];

const aiReinforcements = {
  allied: [
    { id: "ai-uk7arm", name: "英7装甲旅", side: "allied", type: "装甲", region: "sword", strength: 48, org: 58, morale: 72, attack: 53, defense: 40, supply: 68 }
  ],
  axis: [
    { id: "ai-12ss", name: "12SS装甲预备队", side: "axis", type: "装甲", region: "orne", strength: 44, org: 58, morale: 70, attack: 54, defense: 42, supply: 56 }
  ]
};

const aiDifficulty = {
  strengthBonus: 0,
  orgBonus: 3,
  supplyBonus: 4,
  assetStrengthBonus: 4,
  assetReadinessBonus: 6
};

const factionData = {
  allied: {
    name: "盟军远征军",
    brief: "建立多海滩登陆场，向圣洛、卡昂与瑟堡方向突破。",
    supports: { naval: 5, air: 4, airborne: 1, artillery: 3 },
    objectives: [
      ["扩大登陆场", "控制 6 个关键节点；或控制 4 个登陆/相邻节点且至少 2 个海滩。"],
      ["夺取卡昂/圣洛", "控制圣洛或卡昂任一高价值纵深目标。"],
      ["保持有生力量", "己方剩余兵力必须高于开局兵力的 20%。"]
    ]
  },
  axis: {
    name: "德军西线司令部",
    brief: "迟滞登陆，保留装甲预备队并切断盟军滩头补给。",
    supports: { coastal: 3, artillery: 3, armor: 2, night: 1 },
    objectives: [
      ["守住纵深节点", "卡昂、圣洛、瑟堡、贝叶中至少守住 2 个。"],
      ["粉碎登陆场", "累计下达 3 次作战命令后，确保至少 4 个海滩，并将盟军有效登陆场压至 1 个以内，持续 2 个结算回合。"],
      ["保存战力", "己方剩余兵力必须高于开局兵力的 20%。"]
    ]
  }
};

const operationData = {
  normandy: {
    id: "normandy",
    title: "诺曼底：最高指挥部",
    kicker: "Operation Overlord",
    code: "OVERLORD / COMMAND TERMINAL",
    date: "1944-06-06",
    startMinutes: 330,
    mapLabel: "诺曼底战区地图",
    regions,
    units: initialUnits,
    assets: initialAssets,
    factions: factionData,
    aiReinforcements,
    defaultViewBox: { x: 0, y: 0, width: 1100, height: 690 }
  },
  dragoon: {
    id: "dragoon",
    title: "南法：龙骑兵行动",
    kicker: "Operation Dragoon",
    code: "DRAGOON / MEDITERRANEAN TERMINAL",
    date: "1944-08-15",
    startMinutes: 480,
    mapLabel: "南法登陆战区地图",
    regions: dragoonRegions,
    units: dragoonUnits,
    assets: dragoonAssets,
    aiReinforcements: {
      allied: [
        { id: "dragoon-ai-french-armor", name: "法军装甲先遣队", side: "allied", type: "装甲", region: "alpha-yellow", strength: 42, org: 58, morale: 76, attack: 52, defense: 40, supply: 66 }
      ],
      axis: [
        { id: "dragoon-ai-security", name: "内陆警备群", side: "axis", type: "步兵", region: "n7-east", strength: 42, org: 56, morale: 60, attack: 32, defense: 42, supply: 56 }
      ]
    },
    factions: {
      allied: {
        name: "盟军第七集团军",
        brief: "在 Alpha、Delta、Camel 多区登陆，以空降封锁 Le Muy 并打开土伦/罗讷谷通路。",
        supports: { naval: 5, air: 4, airborne: 2, artillery: 3 },
        objectives: [
          ["建立南法登陆场", "控制至少 4 个登陆海滩或岛屿节点。"],
          ["空降封锁", "控制 Le Muy 或 Draguignan 任一纵深枢纽。"],
          ["打开港口通道", "控制土伦方向或罗讷谷出口。"]
        ]
      },
      axis: {
        name: "德军第19集团军",
        brief: "迟滞地中海登陆，守住山地通道，保留兵力向罗讷谷撤退。",
        supports: { coastal: 4, artillery: 3, armor: 2, night: 2 },
        objectives: [
          ["压制登陆场", "守住或夺回至少 4 个海滩/岛屿节点。"],
          ["守住撤退线", "控制 Draguignan、N7 东线或罗讷谷出口至少 2 个。"],
          ["保存战力", "己方剩余兵力必须高于开局兵力的 24%。"]
        ]
      }
    },
    defaultViewBox: { x: 0, y: 0, width: 1100, height: 690 }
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

const explosiveSupportTypes = new Set(["naval", "artillery", "coastal"]);
const SUPPORT_COMMAND_COOLDOWN_MS = 1500;
const SUPPORT_SOUND_COOLDOWN_MS = 650;
const STORY_ENTER_HOLD_MS = 3000;
const STORY_FAST_SCROLL_RATE = 3.2;
const MASTER_UNLOCK_STORAGE_KEY = "normandy-master-unlocked";
const ACHIEVEMENT_STORAGE_KEY = "normandy-achievements";
const AXIS_DEEP_NODE_REQUIREMENT = 2;
const AXIS_BEACH_REQUIREMENT = 4;
const AXIS_BEACHHEAD_LIMIT = 1;
const AXIS_VICTORY_HOLD_REQUIREMENT = 2;
const MASTER_AI_GLOBAL_DAMAGE_SUPPORTS = new Set(["air", "artillery"]);
const MAP_UNIT_BOUNDS = { left: 36, right: 1064, top: 70, bottom: 640 };
const MAP_ASSET_BOUNDS = { left: 32, right: 1068, top: 70, bottom: 620 };
const ASSET_DISPLAY_OVERRIDES = {
  us9af: { x: 88, y: 565 },
  taf2: { x: 1010, y: 565 }
};
const achievementDefinitions = [
  { id: "first_rewind", code: "001", title: "第一次回溯", description: "进入一次作战终端，接管诺曼底战区指挥。" },
  { id: "new_timeline", code: "002", title: "新的时间线", description: "赢得任意一场战役。" },
  { id: "five_beaches", code: "003", title: "五滩齐进", description: "作为盟军同时控制五个登陆海滩。" },
  { id: "caen_breakthrough", code: "004", title: "卡昂突破", description: "作为盟军在 D-Day 当天夺取卡昂。" },
  { id: "airborne_spearhead", code: "005", title: "空降尖刀", description: "作为盟军让空降部队进入并控制一个纵深节点。" },
  { id: "secure_lodgement", code: "006", title: "登陆场稳固", description: "作为盟军胜利时保留超过 60% 开局兵力。" },
  { id: "atlantic_wall", code: "007", title: "大西洋壁垒", description: "作为德军确保至少 4 个海滩。" },
  { id: "armor_counter", code: "008", title: "装甲反击", description: "作为德军使用装甲部队夺回盟军控制区。" },
  { id: "cut_supply", code: "009", title: "切断补给", description: "作为德军把盟军有效登陆场压至 1 个以内。" },
  { id: "no_support_victory", code: "010", title: "无支援胜利", description: "不使用任何玩家支援并赢得战役。" },
  { id: "allied_master", code: "011", title: "真正的最高指挥部", description: "作为盟军赢得大师模式。" },
  { id: "axis_master", code: "012", title: "逆转海岸线", description: "作为德军赢得大师模式。" }
];
const trainingSteps = [
  {
    title: "查看区块",
    text: "点击沙盘上的“奥马哈海滩”，先了解地形、控制权和守军位置。",
    code: "01"
  },
  {
    title: "点选单位",
    text: "点击蓝色的“VII军”军牌。正式战局里也可以直接在地图上点选己方部队。",
    code: "02"
  },
  {
    title: "绘制进攻箭头",
    text: "箭头工具已进入待命。点击“圣洛”，把已选部队派往目标区域。",
    code: "03"
  },
  {
    title: "呼叫支援",
    text: "支援工具已进入待命。点击“舰炮 x1”，再点击“奥马哈海滩”观察支援落点。",
    code: "04"
  },
  {
    title: "暂停与倍速",
    text: "点击“暂停”和“速度 x1”完成节奏控制练习。正式战局里空格键也能暂停/继续。",
    code: "05"
  }
];

const trainingState = {
  step: 0,
  selectedUnit: null,
  selectedRegion: null,
  tool: "view",
  supportReady: false,
  paused: false,
  speed: 1,
  paceActions: new Set(),
  done: new Set(),
  autoAdvancing: false,
  log: []
};

const state = {
  operation: "normandy",
  faction: null,
  enemy: null,
  masterUnlocked: false,
  masterMode: false,
  paused: true,
  speed: 1,
  tick: 0,
  dayMinutes: 330,
  selectedRegion: null,
  selectedUnits: [],
  focusedUnit: null,
  selectedAsset: null,
  selectedSupport: null,
  mode: "view",
  plans: [],
  battles: [],
  supportEffects: [],
  result: null,
  playerOrders: 0,
  playerSupportsUsed: 0,
  axisVictoryHold: 0,
  axisVictoryHoldTick: null,
  log: [],
  supports: {},
  aiSupports: {},
  aiGlobalDamageSupportTick: null,
  aiGlobalDamageSupportLastTickByType: {},
  openingStrengths: {},
  mapViewBox: { ...operationData.normandy.defaultViewBox },
  mapDrag: null,
  lastSupportCommandAt: 0,
  regions: structuredClone(regions),
  units: structuredClone(initialUnits),
  assets: structuredClone(initialAssets)
};

let unlockedAchievements = new Set();
let achievementToastTimer = null;

const byId = (id) => document.getElementById(id);
const regionById = (id) => state.regions.find((region) => region.id === id);
const assetById = (id) => state.assets.find((asset) => asset.id === id);
const unitsIn = (regionId) => state.units.filter((unit) => unit.region === regionId && unit.strength > 0);
const ownUnitsIn = (regionId) => unitsIn(regionId).filter((unit) => unit.side === state.faction);
const enemyUnitsIn = (regionId) => unitsIn(regionId).filter((unit) => unit.side !== state.faction);
const makePlanId = () => `plan-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const makeUnitId = (base) => `${base}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
const currentOperation = () => operationData[state.operation] || operationData.normandy;
const currentFactionData = (side = state.faction) => currentOperation().factions[side];

const audioState = {
  context: null,
  lastUiAt: 0,
  lastUnitAt: 0,
  lastSupportAt: 0,
  lastUnitType: null,
  samples: {}
};
const BACKGROUND_MUSIC_VOLUME = 0.42;
const STORY_MUSIC_VOLUME = 0.36;
const musicState = {
  enabled: true,
  playBlocked: false,
  trackIndex: 0,
  loopMode: "list",
  radioOpen: false,
  radioWasPaused: true
};
let suppressNextContextMenu = false;
let storyEnterHold = null;
let trainingAdvanceTimer = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  if (!audioState.context) audioState.context = new AudioContext();
  if (audioState.context.state === "suspended") {
    audioState.context.resume().then(() => {
      document.documentElement.dataset.audioEngine = audioState.context.state;
    }).catch(() => {
      document.documentElement.dataset.audioEngine = audioState.context.state;
    });
  }
  return audioState.context;
}

function playClickSound(kind = "ui") {
  const context = getAudioContext();
  if (!context) return;
  const now = context.currentTime;
  if (kind === "ui" && now - audioState.lastUiAt < 0.04) return;
  if (kind === "ui") audioState.lastUiAt = now;

  if (kind === "order") {
    playTone(context, now, 520, 0.075, 0.075, "square");
    playTone(context, now + 0.045, 700, 0.045, 0.045, "triangle");
    playNoise(context, now, 0.035, 0.035, 1800);
    return;
  }
  if (kind === "map") {
    playTone(context, now, 330, 0.05, 0.045, "triangle");
    playNoise(context, now, 0.025, 0.03, 1400);
    return;
  }
  if (kind === "deny") {
    playTone(context, now, 145, 0.12, 0.085, "sine");
    return;
  }
  playTone(context, now, 620, 0.035, 0.04, "square");
  playNoise(context, now, 0.018, 0.018, 2200);
}

function playUnitSelectSound(type) {
  const soundKey = {
    步兵: "infantry",
    装甲: "armor",
    空降: "airborne",
    工事: "fortification",
    air: "air",
    naval: "naval"
  }[type] || "generic";
  document.documentElement.dataset.lastUnitSound = soundKey;
  if (soundKey === audioState.lastUnitType && Date.now() - audioState.lastUnitAt < 180) return;
  audioState.lastUnitType = soundKey;
  audioState.lastUnitAt = Date.now();
  playUnitSample(soundKey);
}

function playUnitSample(soundKey) {
  const source = unitSelectSamples[soundKey];
  if (!source || typeof Audio === "undefined") return;
  const sample = audioState.samples[soundKey] || new Audio(source);
  audioState.samples[soundKey] = sample;
  sample.volume = 0.82;
  sample.currentTime = 0;
  const attempt = sample.play();
  if (attempt?.catch) {
    attempt
      .then(() => {
        delete document.documentElement.dataset.lastUnitSoundBlocked;
      })
      .catch((error) => {
        document.documentElement.dataset.lastUnitSoundBlocked = `${soundKey}:${error?.name || "play-blocked"}`;
      });
  }
}

function playSupportEffectSound(soundKey = "blast") {
  const source = supportEffectSamples[soundKey];
  if (!source || typeof Audio === "undefined") return;
  const now = Date.now();
  if (now - audioState.lastSupportAt < SUPPORT_SOUND_COOLDOWN_MS) return;
  audioState.lastSupportAt = now;
  const sample = audioState.samples[`support-${soundKey}`] || new Audio(source);
  audioState.samples[`support-${soundKey}`] = sample;
  sample.volume = 0.78;
  sample.currentTime = 0;
  if (typeof document !== "undefined") {
    document.documentElement.dataset.supportSoundPlays = String((Number(document.documentElement.dataset.supportSoundPlays) || 0) + 1);
    document.documentElement.dataset.lastSupportSoundAt = String(now);
  }
  const attempt = sample.play();
  if (attempt?.catch) {
    attempt
      .then(() => {
        delete document.documentElement.dataset.lastSupportSoundBlocked;
      })
      .catch((error) => {
        document.documentElement.dataset.lastSupportSoundBlocked = `${soundKey}:${error?.name || "play-blocked"}`;
      });
  }
}

function playTone(context, start, frequency, duration, volume, type) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, frequency * 0.72), start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function playNoise(context, start, duration, volume, frequency) {
  const sampleCount = Math.max(1, Math.floor(context.sampleRate * duration));
  const buffer = context.createBuffer(1, sampleCount, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
  }
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(frequency, start);
  filter.Q.setValueAtTime(0.9, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);
  source.start(start);
}

function isMasterModeUnlocked() {
  try {
    return localStorage.getItem(MASTER_UNLOCK_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function unlockMasterMode() {
  state.masterUnlocked = true;
  try {
    localStorage.setItem(MASTER_UNLOCK_STORAGE_KEY, "1");
  } catch {
    // Local storage can be unavailable in some private contexts; keep the session unlock.
  }
  renderMasterModeOption();
}

function loadAchievements() {
  try {
    const raw = localStorage.getItem(ACHIEVEMENT_STORAGE_KEY);
    const ids = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(ids) ? ids.filter((id) => achievementDefinitions.some((item) => item.id === id)) : []);
  } catch {
    return new Set();
  }
}

function saveAchievements() {
  try {
    localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify([...unlockedAchievements]));
  } catch {
    // Keep unlocks for this page session when local storage is unavailable.
  }
}

function unlockAchievement(id) {
  const achievement = achievementDefinitions.find((item) => item.id === id);
  if (!achievement || unlockedAchievements.has(id)) return false;
  unlockedAchievements.add(id);
  saveAchievements();
  renderAchievementButton();
  renderAchievements();
  showAchievementToast(achievement);
  playAchievementSound();
  return true;
}

function showAchievementToast(achievement) {
  const toast = byId("achievementToast");
  if (!toast) return;
  toast.innerHTML = `
    <div class="achievement-toast-icon" aria-hidden="true">
      <span>${achievement.code}</span>
    </div>
    <div class="achievement-toast-copy">
      <span>成就解锁</span>
      <strong>${achievement.title}</strong>
      <small>${achievement.description}</small>
    </div>
    <i class="achievement-toast-sweep" aria-hidden="true"></i>
    <b class="achievement-toast-timer" aria-hidden="true"></b>
  `;
  toast.classList.remove("hidden", "unlocking");
  void toast.offsetWidth;
  toast.classList.add("unlocking");
  toast.classList.remove("hidden");
  window.clearTimeout(achievementToastTimer);
  achievementToastTimer = window.setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("unlocking");
  }, 4300);
}

function playAchievementSound() {
  const context = getAudioContext();
  if (!context) return;
  const now = context.currentTime;
  playNoise(context, now, 0.045, 0.028, 2600);
  playTone(context, now, 440, 0.11, 0.055, "triangle");
  playTone(context, now + 0.08, 660, 0.12, 0.052, "triangle");
  playTone(context, now + 0.16, 880, 0.18, 0.046, "sine");
  playTone(context, now + 0.18, 1320, 0.12, 0.025, "sine");
  playNoise(context, now + 0.2, 0.08, 0.018, 4200);
}

function renderAchievementButton() {
  const button = byId("achievementButton");
  if (!button) return;
  button.textContent = `成就 ${unlockedAchievements.size}/${achievementDefinitions.length}`;
}

function openAchievements() {
  renderAchievements();
  byId("achievementModal").classList.remove("hidden");
  playClickSound("ui");
}

function closeAchievements() {
  byId("achievementModal").classList.add("hidden");
  playClickSound("ui");
}

function renderAchievements() {
  const list = byId("achievementList");
  if (!list) return;
  byId("achievementProgress").textContent = `${unlockedAchievements.size}/${achievementDefinitions.length}`;
  list.innerHTML = achievementDefinitions.map((achievement) => {
    const unlocked = unlockedAchievements.has(achievement.id);
    return `
      <article class="achievement-item ${unlocked ? "unlocked" : "locked"}">
        <span class="achievement-code">${achievement.code}</span>
        <div>
          <strong>${unlocked ? achievement.title : "未解锁档案"}</strong>
          <small>${achievement.description}</small>
        </div>
        <b>${unlocked ? "已解锁" : "锁定"}</b>
      </article>
    `;
  }).join("");
}

function checkAchievements() {
  if (!state.faction) return;
  if (state.operation !== "normandy") return;
  const beachIds = ["utah", "omaha", "gold", "juno", "sword"];
  const deepIds = ["caen", "stlo", "cherbourg", "bayeux"];

  if (state.faction === "allied") {
    if (beachIds.every((id) => regionById(id).control === "allied")) unlockAchievement("five_beaches");
    if (regionById("caen").control === "allied" && state.dayMinutes < 1440) unlockAchievement("caen_breakthrough");
    const airborneBreakthrough = state.units.some((unit) => {
      const region = regionById(unit.region);
      return unit.side === "allied" && unit.type === "空降" && deepIds.includes(unit.region) && region?.control === "allied" && unit.strength > 0;
    });
    if (airborneBreakthrough) unlockAchievement("airborne_spearhead");
  }

  if (state.faction === "axis") {
    const securedBeaches = beachIds.filter((id) => regionById(id).control === "axis").length;
    if (securedBeaches >= 4) unlockAchievement("atlantic_wall");
    if (state.playerOrders > 0 && effectiveAlliedBeachheads() <= 1) unlockAchievement("cut_supply");
  }
}

function renderMasterModeOption() {
  const control = byId("masterModeControl");
  const toggle = byId("masterModeToggle");
  const hint = byId("masterModeHint");
  if (!control || !toggle || !hint) return;
  const unlocked = state.masterUnlocked || isMasterModeUnlocked();
  state.masterUnlocked = unlocked;
  control.classList.toggle("locked", !unlocked);
  toggle.disabled = !unlocked;
  if (!unlocked) toggle.checked = false;
  hint.textContent = unlocked
    ? "已解锁：玩家无支援，开局从预备队自由部署；敌军拥有更多支援。"
    : "通关一次后解锁：无玩家支援、自由部署、敌军支援强化。";
}

function boostedAISupportPool(pool) {
  return Object.fromEntries(Object.entries(pool).map(([key, value]) => [key, Math.max(value + 2, value * 2)]));
}

function recordOpeningStrengths() {
  state.openingStrengths = {
    allied: sideStrength("allied"),
    axis: sideStrength("axis")
  };
}

function selectOperation(operationId) {
  if (!operationData[operationId] || state.faction) return;
  state.operation = operationId;
  resetOperationState();
  renderSetupOperation();
  renderMap();
  playClickSound("ui");
}

function resetOperationState() {
  const operation = currentOperation();
  state.tick = 0;
  state.dayMinutes = operation.startMinutes;
  state.log = [];
  state.selectedRegion = null;
  state.selectedUnits = [];
  state.focusedUnit = null;
  state.selectedAsset = null;
  state.selectedSupport = null;
  state.mode = "view";
  state.plans = [];
  state.battles = [];
  state.supportEffects = [];
  state.result = null;
  state.playerOrders = 0;
  state.playerSupportsUsed = 0;
  state.axisVictoryHold = 0;
  state.axisVictoryHoldTick = null;
  state.aiGlobalDamageSupportTick = null;
  state.aiGlobalDamageSupportLastTickByType = {};
  state.openingStrengths = {};
  state.regions = structuredClone(operation.regions);
  state.units = structuredClone(operation.units);
  state.assets = structuredClone(operation.assets);
  state.mapViewBox = { ...operation.defaultViewBox };
  state.mapDrag = null;
  applyMapViewBox();
}

function renderSetupOperation() {
  const operation = currentOperation();
  document.title = operation.title;
  byId("map")?.setAttribute("aria-label", operation.mapLabel);
  document.querySelector(".brand .kicker").textContent = operation.kicker;
  document.querySelector(".brand h1").textContent = operation.title;
  document.querySelector(".operation-code").textContent = operation.code;
  const setupDate = document.querySelector(".setup-time-indicator strong");
  const setupTime = document.querySelector(".setup-time-indicator span:last-child");
  if (setupDate) setupDate.textContent = operation.date;
  if (setupTime) setupTime.textContent = formatMinutes(operation.startMinutes).split(" ")[1];
  document.querySelectorAll("[data-operation]").forEach((button) => {
    button.classList.toggle("active", button.dataset.operation === state.operation);
  });
  document.querySelector(".faction-card.allied small").textContent = operation.factions.allied.brief;
  document.querySelector(".faction-card.axis small").textContent = operation.factions.axis.brief;
  updateControls();
}

function init() {
  document.addEventListener("pointerdown", handlePointerSound, true);
  document.addEventListener("pointerdown", handleRightClickCancel, true);
  state.masterUnlocked = isMasterModeUnlocked();
  unlockedAchievements = loadAchievements();
  renderMasterModeOption();
  renderAchievementButton();

  document.querySelectorAll(".faction-card").forEach((button) => {
    button.addEventListener("click", () => startGame(button.dataset.faction));
  });
  document.querySelectorAll("[data-operation]").forEach((button) => {
    button.addEventListener("click", () => selectOperation(button.dataset.operation));
  });

  bindStoryControls();
  bindTrainingControls();
  byId("pauseButton").addEventListener("click", togglePause);
  byId("musicButton").addEventListener("click", openRadio);
  byId("radioCloseButton").addEventListener("click", closeRadio);
  byId("radioModal").addEventListener("click", (event) => {
    if (event.target.id === "radioModal") closeRadio();
  });
  byId("radioPlayButton").addEventListener("click", toggleRadioPlayback);
  byId("radioLoopButton").addEventListener("click", toggleRadioLoopMode);
  byId("radioMuteButton").addEventListener("click", toggleMusic);
  byId("radioTrackList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-radio-track]");
    if (button) selectRadioTrack(Number(button.dataset.radioTrack));
  });
  byId("bgMusic").addEventListener("ended", handleRadioTrackEnded);
  byId("returnSetupButton").addEventListener("click", resetToSetup);
  byId("tutorialButton").addEventListener("click", openTutorial);
  byId("tutorialCloseButton").addEventListener("click", closeTutorial);
  byId("tutorialModal").addEventListener("click", (event) => {
    if (event.target.id === "tutorialModal") closeTutorial();
  });
  byId("achievementButton").addEventListener("click", openAchievements);
  byId("achievementCloseButton").addEventListener("click", closeAchievements);
  byId("achievementModal").addEventListener("click", (event) => {
    if (event.target.id === "achievementModal") closeAchievements();
  });

  byId("speedButton").addEventListener("click", () => {
    state.speed = state.speed === 1 ? 2 : state.speed === 2 ? 4 : 1;
    updateControls();
  });
  byId("supportSelect").addEventListener("change", (event) => selectSupport(event.target.value));
  byId("deploymentPanel").addEventListener("click", (event) => {
    const button = event.target.closest("[data-deploy-unit]");
    if (button) deployReserveUnit(button.dataset.deployUnit);
  });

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
  byId("zoomInButton").addEventListener("click", () => zoomMapAtCenter(0.82));
  byId("zoomOutButton").addEventListener("click", () => zoomMapAtCenter(1.22));
  byId("zoomResetButton").addEventListener("click", resetMapView);
  bindMapNavigation();
  byId("map").addEventListener("click", (event) => {
    if (event.target.id === "map" || event.target.classList.contains("sea")) {
      deselectAsset();
    }
  });
  document.addEventListener("contextmenu", (event) => {
    if (suppressNextContextMenu) {
      event.preventDefault();
      suppressNextContextMenu = false;
      return;
    }
    cancelCurrentSelection(event);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !byId("achievementModal").classList.contains("hidden")) {
      closeAchievements();
      return;
    }
    if (event.key === "Escape" && !byId("tutorialModal").classList.contains("hidden")) closeTutorial();
    if (event.key === "Escape" && !byId("radioModal").classList.contains("hidden")) closeRadio();
    if (event.key === "Escape") cancelCurrentSelection();
    if (event.code === "Space" && !isTypingTarget(event.target)) {
      event.preventDefault();
      togglePause();
    }
  });

  renderSetupOperation();
  resetOperationState();
  renderMap();
  syncBackgroundMusic();
  setInterval(gameLoop, 950);
}

function handlePointerSound(event) {
  if (event.button && event.button !== 0) return;
  preloadSupportEffectSounds();
  const target = event.target.closest?.("button, select, .faction-card, .operation-card");
  if (target) playClickSound("ui");
}

function preloadSupportEffectSounds() {
  if (typeof Audio === "undefined") return;
  Object.entries(supportEffectSamples).forEach(([key, source]) => {
    const sampleKey = `support-${key}`;
    if (audioState.samples[sampleKey]) return;
    const sample = new Audio(source);
    sample.preload = "auto";
    sample.volume = 0.78;
    audioState.samples[sampleKey] = sample;
    sample.load();
  });
}

function handleRightClickCancel(event) {
  if (event.button !== 2) return;
  if (cancelCurrentSelection(event)) {
    suppressNextContextMenu = true;
    window.setTimeout(() => {
      suppressNextContextMenu = false;
    }, 500);
  }
}

function toggleMusic() {
  musicState.enabled = !musicState.enabled;
  musicState.playBlocked = false;
  playClickSound("ui");
  syncBackgroundMusic();
}

function openRadio() {
  if (musicState.radioOpen) return;
  musicState.radioOpen = true;
  musicState.radioWasPaused = state.paused;
  if (state.faction) state.paused = true;
  byId("radioModal").classList.remove("hidden");
  playClickSound("ui");
  renderRadio();
  updateControls();
  syncBackgroundMusic();
}

function closeRadio() {
  if (!musicState.radioOpen) return;
  musicState.radioOpen = false;
  byId("radioModal").classList.add("hidden");
  if (state.faction && !state.result) state.paused = musicState.radioWasPaused;
  playClickSound("ui");
  updateControls();
  syncBackgroundMusic();
}

function toggleRadioPlayback() {
  if (!musicState.enabled) {
    musicState.enabled = true;
  } else {
    const battleMusic = byId("bgMusic");
    musicState.enabled = !!battleMusic?.paused;
  }
  musicState.playBlocked = false;
  playClickSound("ui");
  syncBackgroundMusic();
}

function toggleRadioLoopMode() {
  musicState.loopMode = musicState.loopMode === "list" ? "single" : "list";
  playClickSound("ui");
  syncBackgroundMusic();
  renderRadio();
}

function selectRadioTrack(index) {
  if (!radioTracks[index]) return;
  musicState.trackIndex = index;
  musicState.enabled = true;
  musicState.playBlocked = false;
  const battleMusic = byId("bgMusic");
  if (battleMusic) battleMusic.currentTime = 0;
  playClickSound("order");
  syncBackgroundMusic();
}

function handleRadioTrackEnded() {
  const battleMusic = byId("bgMusic");
  if (!battleMusic) return;
  if (musicState.loopMode === "single") {
    battleMusic.currentTime = 0;
    battleMusic.play().catch(() => {
      musicState.playBlocked = true;
      renderRadio();
    });
    return;
  }
  musicState.trackIndex = (musicState.trackIndex + 1) % radioTracks.length;
  syncBackgroundMusic();
}

function syncBackgroundMusic() {
  const battleMusic = byId("bgMusic");
  const storyMusic = byId("storyMusic");
  if (!battleMusic && !storyMusic) return;

  const storyVisible = !byId("story")?.classList.contains("hidden");
  const gameVisible = !byId("game")?.classList.contains("hidden");
  const activeMusic = storyVisible ? storyMusic : gameVisible && state.faction ? battleMusic : null;
  [battleMusic, storyMusic].forEach((music) => {
    if (music && music !== activeMusic) music.pause();
  });
  if (!activeMusic) {
    updateMusicButton();
    renderRadio();
    return;
  }
  activeMusic.volume = storyVisible ? STORY_MUSIC_VOLUME : BACKGROUND_MUSIC_VOLUME;
  activeMusic.loop = storyVisible || musicState.loopMode === "single";

  if (activeMusic === battleMusic) {
    const track = radioTracks[musicState.trackIndex] || radioTracks[0];
    const nextSource = new URL(track.source, window.location.href).href;
    if (battleMusic.src !== nextSource) {
      battleMusic.src = track.source;
      battleMusic.load();
    }
  }

  if (!musicState.enabled) {
    activeMusic.pause();
    updateMusicButton();
    renderRadio();
    return;
  }

  const playAttempt = activeMusic.play();
  if (playAttempt?.catch) {
    playAttempt
      .then(() => {
        musicState.playBlocked = false;
        updateMusicButton();
        renderRadio();
      })
      .catch(() => {
        musicState.playBlocked = true;
        updateMusicButton();
        renderRadio();
      });
  }
  updateMusicButton();
  renderRadio();
}

function updateMusicButton() {
  const button = byId("musicButton");
  if (!button) return;
  button.textContent = "电台";
  button.classList.toggle("active", musicState.enabled);
  button.classList.toggle("muted", !musicState.enabled || musicState.playBlocked);
  button.title = musicState.playBlocked ? "打开电台并启动音乐" : "打开司令部电台";
}

function renderRadio() {
  const modal = byId("radioModal");
  if (!modal || modal.classList.contains("hidden")) return;
  const track = radioTracks[musicState.trackIndex] || radioTracks[0];
  const battleMusic = byId("bgMusic");
  byId("radioTrackTitle").textContent = track.title;
  byId("radioTrackMood").textContent = track.mood;
  byId("radioStatus").textContent = musicState.playBlocked
    ? "等待浏览器允许播放"
    : musicState.enabled && !battleMusic?.paused ? "正在播送" : "已暂停";
  byId("radioPlayButton").textContent = musicState.enabled && !battleMusic?.paused ? "暂停" : "播放";
  byId("radioLoopButton").textContent = musicState.loopMode === "single" ? "单曲循环" : "列表循环";
  byId("radioMuteButton").textContent = musicState.enabled ? "音乐 开" : "音乐 关";
  byId("radioMuteButton").classList.toggle("muted", !musicState.enabled);
  byId("radioTrackList").innerHTML = radioTracks.map((item, index) => `
    <button class="radio-track ${index === musicState.trackIndex ? "active" : ""}" data-radio-track="${index}" type="button">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <strong>${item.title}</strong>
      <small>${item.mood}</small>
    </button>
  `).join("");
}

function openTutorial() {
  byId("tutorialModal").classList.remove("hidden");
}

function closeTutorial() {
  byId("tutorialModal").classList.add("hidden");
}

function bindTrainingControls() {
  byId("trainingSkipButton").addEventListener("click", showSetupScreen);
  byId("trainingNextButton").addEventListener("click", advanceTrainingStep);
  byId("trainingPauseButton").addEventListener("click", () => {
    trainingState.paused = !trainingState.paused;
    trainingState.paceActions.add("pause");
    addTrainingLog(trainingState.paused ? "训练沙盘已暂停。" : "训练沙盘继续推演。");
    completeTrainingStep("pace");
    renderTraining();
  });
  byId("trainingSpeedButton").addEventListener("click", () => {
    trainingState.speed = trainingState.speed === 1 ? 2 : 1;
    trainingState.paceActions.add("speed");
    addTrainingLog(`训练沙盘速度调整为 x${trainingState.speed}。`);
    completeTrainingStep("pace");
    renderTraining();
  });
  document.querySelectorAll("[data-training-region]").forEach((button) => {
    button.addEventListener("click", () => handleTrainingRegionClick(button.dataset.trainingRegion));
  });
  document.querySelectorAll("[data-training-unit]").forEach((button) => {
    button.addEventListener("click", () => handleTrainingUnitClick(button.dataset.trainingUnit));
  });
  document.querySelectorAll("[data-training-tool]").forEach((button) => {
    button.addEventListener("click", () => selectTrainingTool(button.dataset.trainingTool));
  });
  document.querySelector("[data-training-support='naval']").addEventListener("click", () => {
    trainingState.tool = "support";
    trainingState.supportReady = true;
    addTrainingLog("舰炮支援已装订，点击奥马哈海滩指定落点。");
    renderTraining();
  });
}

function resetTrainingState() {
  clearTrainingAdvanceTimer();
  trainingState.step = 0;
  trainingState.selectedUnit = null;
  trainingState.selectedRegion = null;
  trainingState.tool = "view";
  trainingState.supportReady = false;
  trainingState.paused = false;
  trainingState.speed = 1;
  trainingState.paceActions = new Set();
  trainingState.done = new Set();
  trainingState.autoAdvancing = false;
  trainingState.log = ["训练终端启动：先从查看区块开始。"];
  byId("trainingArrow").classList.remove("visible");
  byId("trainingBlast").classList.remove("playing");
}

function showTrainingScreen() {
  cancelStoryEnterHold();
  setStoryScrollSpeed(false);
  byId("story").classList.add("hidden");
  byId("setup").classList.add("hidden");
  byId("game").classList.add("hidden");
  byId("training").classList.remove("hidden");
  resetTrainingState();
  playClickSound("ui");
  syncBackgroundMusic();
  renderTraining();
}

function handleTrainingRegionClick(regionId) {
  if (trainingState.autoAdvancing) return;
  trainingState.selectedRegion = regionId;
  document.querySelectorAll("[data-training-region]").forEach((button) => {
    button.classList.toggle("active", button.dataset.trainingRegion === regionId);
  });

  if (trainingState.step === 0 && regionId === "omaha") {
    addTrainingLog("已查看奥马哈海滩：海滩地形，德军守备，适合先用火力压制。");
    completeTrainingStep("view");
  } else if (trainingState.step === 2 && trainingState.tool === "arrow" && trainingState.selectedUnit && regionId === "stlo") {
    byId("trainingArrow").classList.add("visible");
    addTrainingLog(`进攻箭头已建立：${trainingUnitName(trainingState.selectedUnit)}将从海滩向圣洛方向突破。`);
    trainingState.selectedUnit = null;
    document.querySelectorAll("[data-training-unit]").forEach((button) => {
      button.classList.remove("selected");
    });
    completeTrainingStep("arrow");
  } else if (trainingState.step === 3 && trainingState.tool === "support" && trainingState.supportReady && regionId === "omaha") {
    trainingState.supportReady = false;
    playTrainingBlast();
    addTrainingLog("舰炮支援抵达奥马哈海滩：守军组织和兵力受到压制。");
    completeTrainingStep("support");
  } else {
    addTrainingLog(`已选中${trainingRegionName(regionId)}。`);
  }
  playClickSound("map");
  renderTraining();
}

function handleTrainingUnitClick(unitId) {
  if (trainingState.autoAdvancing) return;
  trainingState.selectedUnit = unitId;
  document.querySelectorAll("[data-training-unit]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.trainingUnit === unitId);
  });
  playUnitSelectSound("步兵");
  if (trainingState.step === 1) {
    addTrainingLog(`${trainingUnitName(unitId)}已选中。下一项会自动切换到箭头工具。`);
    completeTrainingStep("unit");
  } else {
    addTrainingLog(`已选中${trainingUnitName(unitId)}。`);
  }
  renderTraining();
}

function selectTrainingTool(tool) {
  if (trainingState.autoAdvancing) return;
  if (trainingState.tool === tool) return;
  trainingState.tool = tool;
  if (tool !== "support") trainingState.supportReady = false;
  addTrainingLog(`工具切换为：${tool === "view" ? "查看" : tool === "arrow" ? "箭头" : "支援"}。`);
  renderTraining();
}

function completeTrainingStep(kind) {
  const matches = [
    ["view", 0],
    ["unit", 1],
    ["arrow", 2],
    ["support", 3],
    ["pace", 4]
  ];
  const match = matches.find(([key]) => key === kind);
  if (!match || trainingState.step !== match[1]) return;
  if (kind === "pace" && trainingState.paceActions.size < 2) return;
  if (trainingState.done.has(trainingState.step)) return;
  trainingState.done.add(trainingState.step);
  trainingState.autoAdvancing = true;
  addTrainingLog(trainingState.step >= trainingSteps.length - 1 ? "训练完成，正在进入选边终端。" : "动作确认，正在载入下一项训练。");
  renderTraining();
  clearTrainingAdvanceTimer();
  trainingAdvanceTimer = setTimeout(advanceTrainingStep, trainingState.step >= trainingSteps.length - 1 ? 950 : 760);
}

function advanceTrainingStep() {
  if (!trainingState.done.has(trainingState.step)) return;
  clearTrainingAdvanceTimer();
  if (trainingState.step >= trainingSteps.length - 1) {
    showSetupScreen();
    return;
  }
  trainingState.step += 1;
  trainingState.autoAdvancing = false;
  if (trainingState.step === 2) trainingState.tool = "arrow";
  if (trainingState.step === 3) trainingState.tool = "support";
  addTrainingLog(`训练项 ${trainingState.step + 1} 已载入：${trainingSteps[trainingState.step].title}。`);
  renderTraining();
}

function clearTrainingAdvanceTimer() {
  if (!trainingAdvanceTimer) return;
  clearTimeout(trainingAdvanceTimer);
  trainingAdvanceTimer = null;
}

function renderTraining() {
  const step = trainingSteps[trainingState.step];
  byId("trainingStepCode").textContent = step.code;
  byId("trainingStepTitle").textContent = step.title;
  byId("trainingStepText").textContent = step.text;
  document.querySelectorAll("[data-training-region]").forEach((button) => {
    const id = button.dataset.trainingRegion;
    const enabled =
      (trainingState.step === 0 && id === "omaha") ||
      (trainingState.step === 2 && id === "stlo") ||
      (trainingState.step === 3 && id === "omaha");
    button.disabled = !enabled || trainingState.autoAdvancing;
    button.classList.toggle("target", enabled && !trainingState.done.has(trainingState.step));
  });
  document.querySelectorAll("[data-training-unit]").forEach((button) => {
    button.disabled = trainingState.step !== 1 || trainingState.autoAdvancing;
    button.classList.toggle("target", trainingState.step === 1 && !trainingState.autoAdvancing);
  });
  byId("trainingProgress").innerHTML = trainingSteps.map((item, index) => {
    const classes = [
      "training-step-row",
      index === trainingState.step ? "active" : "",
      trainingState.done.has(index) ? "done" : ""
    ].join(" ");
    return `<div class="${classes}" data-index="${String(index + 1).padStart(2, "0")}">${item.title}</div>`;
  }).join("");

  document.querySelectorAll("[data-training-tool]").forEach((button) => {
    button.classList.toggle("active", button.dataset.trainingTool === trainingState.tool);
    button.disabled = !(
      (trainingState.step === 0 && button.dataset.trainingTool === "view") ||
      (trainingState.step === 2 && button.dataset.trainingTool === "arrow") ||
      (trainingState.step === 3 && button.dataset.trainingTool === "support")
    );
  });
  const supportButton = document.querySelector("[data-training-support='naval']");
  supportButton.disabled = trainingState.step !== 3 || trainingState.done.has(3);
  supportButton.classList.toggle("active", trainingState.supportReady);
  supportButton.classList.toggle("completed", trainingState.done.has(3));
  byId("trainingPauseButton").disabled = trainingState.step !== 4;
  byId("trainingSpeedButton").disabled = trainingState.step !== 4;
  byId("trainingPauseButton").classList.toggle("active", trainingState.paused);
  byId("trainingPauseButton").textContent = trainingState.paused ? "继续" : "暂停";
  byId("trainingSpeedButton").textContent = `速度 x${trainingState.speed}`;
  byId("trainingNextButton").disabled = true;
  byId("trainingNextButton").textContent = trainingState.autoAdvancing
    ? trainingState.step >= trainingSteps.length - 1 ? "进入选边中" : "载入下一项"
    : "自动检测";
  byId("trainingLog").innerHTML = trainingState.log.slice(0, 9).map((entry) => `<div class="training-log-entry">${entry}</div>`).join("");
}

function addTrainingLog(entry) {
  trainingState.log.unshift(entry);
}

function trainingRegionName(regionId) {
  return {
    utah: "犹他海滩",
    omaha: "奥马哈海滩",
    stlo: "圣洛"
  }[regionId] || "训练区块";
}

function trainingUnitName(unitId) {
  return {
    vii: "VII军",
    fifth: "V军"
  }[unitId] || "己方部队";
}

function playTrainingBlast() {
  const blast = byId("trainingBlast");
  blast.classList.remove("playing");
  void blast.offsetWidth;
  blast.classList.add("playing");
  playSupportEffectSound("blast");
}

function bindStoryControls() {
  const speedButton = byId("storySpeedButton");
  const continueButton = byId("storyContinueButton");

  speedButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    speedButton.setPointerCapture?.(event.pointerId);
    setStoryScrollSpeed(true);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((eventName) => {
    speedButton.addEventListener(eventName, () => setStoryScrollSpeed(false));
  });

  continueButton.addEventListener("click", (event) => event.preventDefault());
  continueButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    continueButton.setPointerCapture?.(event.pointerId);
    startStoryEnterHold();
  });
  ["pointerup", "pointerleave", "pointercancel", "lostpointercapture"].forEach((eventName) => {
    continueButton.addEventListener(eventName, cancelStoryEnterHold);
  });
}

function setStoryScrollSpeed(isFast) {
  const speedButton = byId("storySpeedButton");
  const storyWindow = document.querySelector(".story-window");
  const storyScroll = document.querySelector(".story-scroll");
  speedButton.classList.toggle("active", isFast);
  storyWindow?.classList.toggle("speeding", isFast);
  storyScroll?.getAnimations?.().forEach((animation) => {
    animation.updatePlaybackRate?.(isFast ? STORY_FAST_SCROLL_RATE : 1);
  });
}

function startStoryEnterHold() {
  cancelStoryEnterHold();
  const button = byId("storyContinueButton");
  const startedAt = performance.now();
  button.classList.add("arming");
  button.style.setProperty("--story-enter-progress", "0");

  const step = (now) => {
    const progress = Math.min(1, (now - startedAt) / STORY_ENTER_HOLD_MS);
    button.style.setProperty("--story-enter-progress", progress.toFixed(3));
    if (progress >= 1) {
      storyEnterHold = null;
      button.classList.remove("arming");
      showTrainingScreen();
      return;
    }
    storyEnterHold = requestAnimationFrame(step);
  };
  storyEnterHold = requestAnimationFrame(step);
}

function cancelStoryEnterHold() {
  const button = byId("storyContinueButton");
  if (storyEnterHold) cancelAnimationFrame(storyEnterHold);
  storyEnterHold = null;
  button.classList.remove("arming");
  button.style.setProperty("--story-enter-progress", "0");
}

function showSetupScreen() {
  clearTrainingAdvanceTimer();
  cancelStoryEnterHold();
  setStoryScrollSpeed(false);
  byId("story").classList.add("hidden");
  byId("training").classList.add("hidden");
  byId("game").classList.add("hidden");
  byId("setup").classList.remove("hidden");
  renderSetupOperation();
  renderMasterModeOption();
  playClickSound("ui");
  syncBackgroundMusic();
}

function togglePause() {
  if (!state.faction || state.result) return;
  state.paused = !state.paused;
  playClickSound("ui");
  updateControls();
}

function isTypingTarget(target) {
  const tag = target?.tagName?.toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable;
}

function startGame(faction) {
  resetOperationState();
  state.faction = faction;
  state.enemy = faction === "allied" ? "axis" : "allied";
  state.masterMode = !!byId("masterModeToggle")?.checked && state.masterUnlocked;
  state.playerSupportsUsed = 0;
  state.axisVictoryHold = 0;
  state.axisVictoryHoldTick = null;
  state.aiGlobalDamageSupportTick = null;
  state.aiGlobalDamageSupportLastTickByType = {};
  state.openingStrengths = {};
  state.supports = state.masterMode ? {} : { ...currentFactionData(faction).supports };
  state.aiSupports = state.masterMode
    ? boostedAISupportPool(currentFactionData(state.enemy).supports)
    : { ...currentFactionData(state.enemy).supports };
  state.selectedSupport = firstAvailableSupport();
  state.paused = state.masterMode;
  applyAIDifficulty(state.enemy);
  balanceAxisOpeningStrength();
  if (state.masterMode) {
    placePlayerUnitsInReserve();
    refreshControlsFromDeployedUnits();
  }
  recordOpeningStrengths();

  if (state.operation === "normandy" && faction === "allied" && !state.masterMode) {
    ["utah", "omaha", "gold", "juno", "sword"].forEach((id) => {
      regionById(id).control = "contested";
    });
  } else if (state.operation === "dragoon" && faction === "allied" && !state.masterMode) {
    ["alpha-red", "delta-red", "camel-blue", "port-cros", "le-muy", "cap-negre"].forEach((id) => {
      const region = regionById(id);
      if (region) region.control = "contested";
    });
  }

  byId("setup").classList.add("hidden");
  byId("game").classList.remove("hidden");
  byId("factionName").textContent = currentFactionData(faction).name;
  byId("factionBrief").textContent = currentFactionData(faction).brief;
  addLog(`${currentFactionData(faction).name}接管战区指挥。`);
  if (state.masterMode) addLog("大师模式启动：己方部队等待自由部署，玩家支援已禁用，敌军支援增强。");
  unlockAchievement("first_rewind");
  checkAchievements();
  syncBackgroundMusic();
  renderAll();
}

function placePlayerUnitsInReserve() {
  state.units.forEach((unit) => {
    if (unit.side !== state.faction) return;
    unit.region = null;
    unit.org = Math.min(100, unit.org + 6);
    unit.supply = Math.min(100, unit.supply + 8);
  });
  state.selectedUnits = [];
  state.focusedUnit = null;
}

function refreshControlsFromDeployedUnits() {
  state.regions.forEach((region) => {
    const sides = [...new Set(unitsIn(region.id).map((unit) => unit.side))];
    if (sides.length > 1) region.control = "contested";
    if (sides.length === 1) region.control = sides[0];
  });
}

function applyAIDifficulty(side) {
  state.units.forEach((unit) => {
    if (unit.side !== side) return;
    unit.strength = Math.min(100, unit.strength + aiDifficulty.strengthBonus);
    unit.org = Math.min(100, unit.org + aiDifficulty.orgBonus);
    unit.supply = Math.min(100, unit.supply + aiDifficulty.supplyBonus);
  });
  state.assets.forEach((asset) => {
    if (asset.side !== side) return;
    asset.strength = Math.min(100, asset.strength + aiDifficulty.assetStrengthBonus);
    asset.readiness = Math.min(100, asset.readiness + aiDifficulty.assetReadinessBonus);
  });
  const reserves = structuredClone(currentOperation().aiReinforcements?.[side] || []);
  state.units.push(...reserves);
  if (reserves.length) {
    addLog(`${sideName(side)}预备队抵达：${reserves.map((unit) => unit.name).join("、")}。`);
  }
}

function balanceAxisOpeningStrength() {
  const alliedStrength = sideStrength("allied");
  const axisStrength = sideStrength("axis");
  const targetStrength = Math.round(alliedStrength * 0.98);
  if (axisStrength >= targetStrength) return;

  let remainingBoost = targetStrength - axisStrength;
  const axisUnits = state.units.filter((unit) => unit.side === "axis" && unit.strength > 0);
  while (remainingBoost > 0.05) {
    const available = axisUnits.filter((unit) => unit.strength < 100);
    if (!available.length) break;
    const share = remainingBoost / available.length;
    available.forEach((unit) => {
      const boost = Math.min(100 - unit.strength, share);
      unit.strength += boost;
      remainingBoost -= boost;
    });
  }
}

function setMode(mode) {
  if (mode === "support" && state.masterMode) {
    playClickSound("deny");
    addLog("大师模式下玩家不能使用支援指令。");
    mode = "view";
  }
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
  const map = byId("map");
  map.classList.toggle("operation-dragoon", state.operation === "dragoon");
  map.classList.toggle("operation-normandy", state.operation === "normandy");
  renderOperationMapBase();
  applyMapViewBox();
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

function renderOperationMapBase() {
  const group = byId("operationMapBase");
  if (!group) return;
  group.innerHTML = "";
  if (state.operation !== "dragoon") return;

  const mapImage = svgEl("image", {
    href: "./assets/dragoon-map-reference.jpg?v=20260728-anvil",
    x: 0,
    y: -122,
    width: 1100,
    height: 1083,
    preserveAspectRatio: "xMidYMid meet",
    class: "dragoon-reference-map"
  });
  const readabilityWash = svgEl("rect", {
    x: 0,
    y: 0,
    width: 1100,
    height: 690,
    class: "dragoon-reference-wash"
  });
  group.append(mapImage, readabilityWash);
}

function svgEl(tag, attrs = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

function bindMapNavigation() {
  const map = byId("map");
  if (!map) return;
  map.addEventListener("wheel", (event) => {
    event.preventDefault();
    const point = svgPointFromEvent(event);
    zoomMap(point.x, point.y, event.deltaY < 0 ? 0.86 : 1.16);
  }, { passive: false });

  map.addEventListener("pointerdown", (event) => {
    if (event.button !== 1) return;
    event.preventDefault();
    event.stopPropagation();
    state.mapDrag = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      viewBox: { ...state.mapViewBox }
    };
    map.setPointerCapture?.(event.pointerId);
    map.classList.add("panning");
  });

  map.addEventListener("mousedown", (event) => {
    if (event.button !== 1) return;
    event.preventDefault();
    event.stopPropagation();
  });

  map.addEventListener("pointermove", (event) => {
    if (!state.mapDrag || state.mapDrag.pointerId !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    const rect = map.getBoundingClientRect();
    const drag = state.mapDrag;
    const nextX = drag.viewBox.x - (event.clientX - drag.startClientX) / rect.width * drag.viewBox.width;
    const nextY = drag.viewBox.y - (event.clientY - drag.startClientY) / rect.height * drag.viewBox.height;
    state.mapViewBox.x = clamp(nextX, 0, 1100 - drag.viewBox.width);
    state.mapViewBox.y = clamp(nextY, 0, 690 - drag.viewBox.height);
    state.mapViewBox.width = drag.viewBox.width;
    state.mapViewBox.height = drag.viewBox.height;
    applyMapViewBox();
  });

  ["pointerup", "pointercancel", "lostpointercapture"].forEach((eventName) => {
    map.addEventListener(eventName, (event) => {
      if (state.mapDrag?.pointerId && event.pointerId && state.mapDrag.pointerId !== event.pointerId) return;
      state.mapDrag = null;
      map.classList.remove("panning");
    });
  });

  map.addEventListener("auxclick", (event) => {
    if (event.button === 1) event.preventDefault();
  });

  map.addEventListener("dblclick", (event) => {
    event.preventDefault();
    resetMapView();
  });
}

function svgPointFromEvent(event) {
  const map = byId("map");
  const rect = map.getBoundingClientRect();
  const viewBox = state.mapViewBox;
  return {
    x: viewBox.x + (event.clientX - rect.left) / rect.width * viewBox.width,
    y: viewBox.y + (event.clientY - rect.top) / rect.height * viewBox.height
  };
}

function zoomMapAtCenter(factor) {
  const viewBox = state.mapViewBox;
  zoomMap(viewBox.x + viewBox.width / 2, viewBox.y + viewBox.height / 2, factor);
}

function zoomMap(centerX, centerY, factor) {
  const minWidth = 430;
  const maxWidth = 1100;
  const nextWidth = clamp(state.mapViewBox.width * factor, minWidth, maxWidth);
  const nextHeight = nextWidth * 690 / 1100;
  const ratioX = (centerX - state.mapViewBox.x) / state.mapViewBox.width;
  const ratioY = (centerY - state.mapViewBox.y) / state.mapViewBox.height;
  state.mapViewBox.width = nextWidth;
  state.mapViewBox.height = nextHeight;
  state.mapViewBox.x = clamp(centerX - nextWidth * ratioX, 0, 1100 - nextWidth);
  state.mapViewBox.y = clamp(centerY - nextHeight * ratioY, 0, 690 - nextHeight);
  applyMapViewBox();
}

function resetMapView() {
  state.mapViewBox = { ...currentOperation().defaultViewBox };
  applyMapViewBox();
}

function applyMapViewBox() {
  const map = byId("map");
  if (!map) return;
  const viewBox = state.mapViewBox || currentOperation().defaultViewBox;
  map.setAttribute("viewBox", `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`);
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
    const width = asset.type === "air" ? 88 : 94;
    const height = asset.type === "air" ? 66 : 58;
    const { x: displayX, y: displayY } = assetDisplayPosition(asset, width, height);
    const healthWidth = 54;
    const health = Math.max(0, Math.min(1, asset.strength / 100));
    const readiness = Math.max(0, Math.min(1, asset.readiness / 100));
    const facing = assetFacing(asset, displayX, displayY);
    const node = document.createElementNS("http://www.w3.org/2000/svg", "g");
    node.setAttribute("class", `asset ${asset.side}-asset ${asset.type}-asset ${state.selectedAsset === asset.id ? "selected" : ""}`);
    node.setAttribute("data-asset-id", asset.id);
    node.addEventListener("click", (event) => {
      event.stopPropagation();
      handleAssetClick(asset.id);
    });
    node.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      event.stopPropagation();
      cancelCurrentSelection();
    });

    const hitbox = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    hitbox.setAttribute("x", displayX - width / 2);
    hitbox.setAttribute("y", displayY - height / 2 - 4);
    hitbox.setAttribute("width", width);
    hitbox.setAttribute("height", height + 16);
    hitbox.setAttribute("rx", 12);
    hitbox.setAttribute("class", "asset-hitbox");

    const body = document.createElementNS("http://www.w3.org/2000/svg", "image");
    body.setAttribute("href", pieceArtSrc(asset.side, assetPieceArt[asset.side]?.[asset.type] || asset.type, facing.view));
    body.setAttribute("x", displayX - width / 2);
    body.setAttribute("y", displayY - height / 2);
    body.setAttribute("width", width);
    body.setAttribute("height", height);
    body.setAttribute("preserveAspectRatio", "xMidYMid meet");
    body.setAttribute("class", "asset-piece-art");
    const artWrap = document.createElementNS("http://www.w3.org/2000/svg", "g");
    artWrap.setAttribute("class", "piece-art-wrap");
    if (facing.mirror) artWrap.setAttribute("transform", mirrorTransform(displayX));
    artWrap.appendChild(body);

    const halo = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    halo.setAttribute("cx", displayX);
    halo.setAttribute("cy", displayY + height / 2 - 3);
    halo.setAttribute("rx", width * 0.34);
    halo.setAttribute("ry", 7);
    halo.setAttribute("class", `piece-shadow ${asset.side}-shadow`);

    const healthTrack = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    healthTrack.setAttribute("x", displayX - healthWidth / 2);
    healthTrack.setAttribute("y", displayY + height / 2 + 3);
    healthTrack.setAttribute("width", healthWidth);
    healthTrack.setAttribute("height", 5);
    healthTrack.setAttribute("rx", 2);
    healthTrack.setAttribute("class", "unit-health-track");

    const healthFill = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    healthFill.setAttribute("x", displayX - healthWidth / 2);
    healthFill.setAttribute("y", displayY + height / 2 + 3);
    healthFill.setAttribute("width", healthWidth * health);
    healthFill.setAttribute("height", 5);
    healthFill.setAttribute("rx", 2);
    healthFill.setAttribute("class", `unit-health-fill ${asset.side}-health`);

    const readyFill = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    readyFill.setAttribute("x", displayX - healthWidth / 2);
    readyFill.setAttribute("y", displayY + height / 2 + 10);
    readyFill.setAttribute("width", healthWidth * readiness);
    readyFill.setAttribute("height", 3);
    readyFill.setAttribute("rx", 1.5);
    readyFill.setAttribute("class", "asset-readiness-fill");

    node.append(hitbox, halo, artWrap, healthTrack, healthFill, readyFill);

    if (state.selectedAsset === asset.id) {
      const name = renderUnitNameplate(displayX, displayY - height / 2 - 8, asset.name);
      node.appendChild(name);
    }

    if (asset.target) {
      const target = regionById(asset.target);
      if (target) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", displayX);
        line.setAttribute("y1", displayY);
        line.setAttribute("x2", target.x);
        line.setAttribute("y2", target.y);
        line.setAttribute("class", "asset-line");
        group.appendChild(line);
      }
    }
    group.appendChild(node);
  });
}

function assetDisplayPosition(asset, width, height) {
  const preferred = ASSET_DISPLAY_OVERRIDES[asset.id] || asset;
  const bottomPadding = asset.type === "air" ? 18 : 16;
  const topPadding = asset.type === "air" ? 8 : 8;
  return {
    x: clamp(preferred.x, MAP_ASSET_BOUNDS.left + width / 2, MAP_ASSET_BOUNDS.right - width / 2),
    y: clamp(preferred.y, MAP_ASSET_BOUNDS.top + height / 2 + topPadding, MAP_ASSET_BOUNDS.bottom - height / 2 - bottomPadding)
  };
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
    const visibleUnits = orderedVisibleUnits(region.id);
    visibleUnits.forEach((unit, index) => {
      const isWidePiece = unit.type === "装甲" || unit.type === "工事";
      const width = isWidePiece ? 78 : 66;
      const height = isWidePiece ? 62 : 72;
      const { x: cellX, y: cellY } = unitSlotForRegion(region, unit, index, visibleUnits, width, height);
      const x = cellX - width / 2;
      const y = cellY - height / 2;
      const healthWidth = 52;
      const health = Math.max(0, Math.min(1, unit.strength / 100));
      const isFocused = state.focusedUnit === unit.id;
      const isSelected = isFocused || state.selectedUnits.includes(unit.id);
      const isEngaged = isUnitEngaged(unit.id);
      const facing = unitFacing(unit);
      const token = document.createElementNS("http://www.w3.org/2000/svg", "g");
      token.setAttribute("class", `unit-token ${isSelected ? "selected" : ""} ${isEngaged ? "engaged" : ""} ${unit.side !== state.faction ? "enemy-token" : "own-token"}`);
      token.setAttribute("data-map-unit-id", unit.id);
      token.addEventListener("click", (event) => {
        event.stopPropagation();
        selectMapUnit(unit.id);
      });
      token.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        event.stopPropagation();
        cancelCurrentSelection();
      });

      const hitbox = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      hitbox.setAttribute("x", cellX - width / 2 - 7);
      hitbox.setAttribute("y", cellY - height / 2 - 6);
      hitbox.setAttribute("width", width + 14);
      hitbox.setAttribute("height", height + 22);
      hitbox.setAttribute("rx", 12);
      hitbox.setAttribute("class", "unit-hitbox");

      const shadow = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
      shadow.setAttribute("cx", cellX);
      shadow.setAttribute("cy", cellY + height / 2 - 4);
      shadow.setAttribute("rx", width * 0.34);
      shadow.setAttribute("ry", 7);
      shadow.setAttribute("class", `piece-shadow ${unit.side}-shadow`);

      const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
      image.setAttribute("href", pieceArtSrc(unit.side, unitPieceArt[unit.side]?.[unit.type] || "infantry", facing.view));
      image.setAttribute("x", x);
      image.setAttribute("y", y);
      image.setAttribute("width", width);
      image.setAttribute("height", height);
      image.setAttribute("preserveAspectRatio", "xMidYMid meet");
      image.setAttribute("class", "unit-piece-art");
      const artWrap = document.createElementNS("http://www.w3.org/2000/svg", "g");
      artWrap.setAttribute("class", "piece-art-wrap");
      if (facing.mirror) artWrap.setAttribute("transform", mirrorTransform(cellX));
      artWrap.appendChild(image);

      const healthTrack = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      healthTrack.setAttribute("x", cellX - healthWidth / 2);
      healthTrack.setAttribute("y", cellY + height / 2 + 2);
      healthTrack.setAttribute("width", healthWidth);
      healthTrack.setAttribute("height", 5);
      healthTrack.setAttribute("rx", 2);
      healthTrack.setAttribute("class", "unit-health-track");

      const healthFill = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      healthFill.setAttribute("x", cellX - healthWidth / 2);
      healthFill.setAttribute("y", cellY + height / 2 + 2);
      healthFill.setAttribute("width", healthWidth * health);
      healthFill.setAttribute("height", 5);
      healthFill.setAttribute("rx", 2);
      healthFill.setAttribute("class", `unit-health-fill ${unit.side}-health`);

      token.append(hitbox, shadow, artWrap, healthTrack, healthFill);

      if (isEngaged) {
        token.appendChild(renderUnitCombatTag(cellX, cellY - height / 2 + 8));
      }

      if (isFocused) {
        token.appendChild(renderUnitNameplate(cellX, cellY - height / 2 - 10, unit.name));
      }
      group.appendChild(token);
    });
  });
}

function orderedVisibleUnits(regionId) {
  return unitsIn(regionId)
    .slice(0, 6)
    .sort((a, b) => unitRenderPriority(a) - unitRenderPriority(b))
    .slice(-4);
}

function unitRenderPriority(unit) {
  if (state.focusedUnit === unit.id) return 40;
  if (state.selectedUnits.includes(unit.id)) return 35;
  if (isUnitEngaged(unit.id)) return 30;
  if (unit.side === state.faction) return 25;
  return 10;
}

function isUnitEngaged(unitId) {
  return state.battles.some((battle) => {
    return battle.attackers?.includes(unitId) || battle.defenders?.includes(unitId);
  });
}

function renderUnitCombatTag(cx, cy) {
  const tag = document.createElementNS("http://www.w3.org/2000/svg", "g");
  tag.setAttribute("class", "unit-combat-tag");

  const plate = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  plate.setAttribute("x", cx - 25);
  plate.setAttribute("y", cy - 10);
  plate.setAttribute("width", 50);
  plate.setAttribute("height", 18);
  plate.setAttribute("rx", 2);

  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", cx);
  text.setAttribute("y", cy);
  text.textContent = "战斗中";

  tag.append(plate, text);
  return tag;
}

function pieceArtSrc(side, kind, view = "front") {
  return `./assets/unit-pieces/${side}-${kind}-${view}.png`;
}

function mirrorTransform(cx) {
  return `translate(${cx * 2}, 0) scale(-1, 1)`;
}

function unitFacing(unit) {
  const current = regionById(unit.region);
  if (!current) return { view: "front", mirror: false };

  const battle = state.battles.find((item) => item.attackers?.includes(unit.id) || item.defenders?.includes(unit.id));
  if (battle) {
    if (battle.kind === "local") {
      return { view: "side", mirror: unit.side === "allied" };
    }
    const target = battle.attackers?.includes(unit.id) ? regionById(battle.region) : regionById(battle.from);
    return facingFromRegions(current, target);
  }

  const ownPlan = state.plans.find((plan) => !plan.completed && plan.units?.includes(unit.id));
  if (ownPlan) return facingFromRegions(current, regionById(ownPlan.to));

  const incomingPlan = state.plans.find((plan) => {
    if (plan.completed || plan.to !== unit.region || plan.side === unit.side) return false;
    return unitsIn(plan.from).some((other) => other.side === plan.side && other.strength > 0);
  });
  if (incomingPlan) return facingFromRegions(current, regionById(incomingPlan.from));

  const sameRegionEnemy = unitsIn(unit.region).find((other) => other.side !== unit.side);
  if (sameRegionEnemy) return { view: "side", mirror: unit.side === "allied" };

  return { view: "front", mirror: false };
}

function assetFacing(asset, displayX = asset.x, displayY = asset.y) {
  const target = regionById(asset.target);
  if (!target) return { view: "front", mirror: false };
  if (asset.type === "air" && displayY > 520) return { view: "front", mirror: false };
  return facingFromPoint({ x: displayX, y: displayY }, target);
}

function facingFromRegions(from, to) {
  if (!from || !to || from.id === to.id) return { view: "front", mirror: false };
  return facingFromPoint(from, to);
}

function facingFromPoint(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (Math.abs(dx) > Math.abs(dy) * 0.85) {
    return { view: "side", mirror: dx > 0 };
  }
  if (dy < 0) return { view: "back", mirror: false };
  return { view: "front", mirror: false };
}

function unitSlotForRegion(region, unit, index, visibleUnits, width, height) {
  const sideUnits = visibleUnits.filter((item) => item.side === unit.side);
  const sameSideIndex = sideUnits.findIndex((item) => item.id === unit.id);
  const mixedSides = new Set(visibleUnits.map((item) => item.side)).size > 1;
  let offsetX = 0;
  let offsetY = 0;

  if (mixedSides) {
    const alliedLane = unit.side === "allied" ? -1 : 1;
    const axisLane = unit.side === "axis" ? 1 : -1;
    const lane = unit.side === "allied" ? alliedLane : axisLane;
    const sideSpread = sideUnits.length === 1 ? [0] : sideUnits.length === 2 ? [-18, 18] : [-30, 0, 30];
    const laneX = region.beach ? 26 : 38;
    offsetX = lane * laneX + (sideSpread[sameSideIndex] || 0);
    offsetY = region.beach
      ? (unit.side === "allied" ? 10 : -22)
      : (unit.side === "allied" ? 26 : -8);
  } else {
    const layouts = {
      1: [[0, 0]],
      2: [[-42, 0], [42, 0]],
      3: [[-74, 0], [0, 0], [74, 0]],
      4: [[-105, 0], [-35, 0], [35, 0], [105, 0]]
    };
    const slots = layouts[Math.min(4, Math.max(1, visibleUnits.length))];
    [offsetX, offsetY] = slots[index] || [0, 0];
  }

  const pieceBottomPadding = 18;
  const pieceTopPadding = 36;
  const rawX = region.x + offsetX;
  const rawY = region.y + (region.beach ? 28 : 52) + offsetY;
  return {
    x: clamp(rawX, MAP_UNIT_BOUNDS.left + width / 2, MAP_UNIT_BOUNDS.right - width / 2),
    y: clamp(rawY, MAP_UNIT_BOUNDS.top + height / 2 + pieceTopPadding, MAP_UNIT_BOUNDS.bottom - height / 2 - pieceBottomPadding)
  };
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function renderUnitNameplate(cx, y, name) {
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.setAttribute("class", "unit-nameplate");
  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", cx);
  text.setAttribute("y", y);
  text.textContent = name;
  const approxWidth = Math.max(52, Math.min(116, name.length * 13 + 18));
  const plate = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  plate.setAttribute("x", cx - approxWidth / 2);
  plate.setAttribute("y", y - 18);
  plate.setAttribute("width", approxWidth);
  plate.setAttribute("height", 24);
  plate.setAttribute("rx", 3);
  group.append(plate, text);
  return group;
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
  const renderedRegions = new Set();
  state.battles.forEach((battle) => {
    const region = regionById(battle.region);
    if (!region || renderedRegions.has(region.id)) return;
    renderedRegions.add(region.id);
    const marker = document.createElementNS("http://www.w3.org/2000/svg", "g");
    marker.setAttribute("class", "battle-marker");

    const smoke = renderBattleSmoke(region, battle);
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

    marker.append(smoke, pulse, rect, text);
    group.appendChild(marker);
  });
}

function renderBattleSmoke(region, battle) {
  const smoke = document.createElementNS("http://www.w3.org/2000/svg", "g");
  smoke.setAttribute("class", "battle-smoke");
  const source = battle.from ? regionById(battle.from) : null;
  const dx = source ? (source.x - region.x) * 0.18 : 0;
  const dy = source ? (source.y - region.y) * 0.18 : -4;
  const puffs = [
    [-34 + dx, -16 + dy, 24, 15, "a"],
    [-8 + dx, -26 + dy, 30, 18, "b"],
    [25 + dx, -12 + dy, 26, 16, "c"],
    [-20 - dx * 0.4, 16 - dy * 0.3, 28, 17, "d"],
    [18 - dx * 0.35, 14 - dy * 0.25, 22, 14, "e"]
  ];

  puffs.forEach(([offsetX, offsetY, radiusX, radiusY, variant]) => {
    const puff = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    puff.setAttribute("class", `battle-smoke-puff smoke-${variant}`);
    puff.setAttribute("cx", region.x + offsetX);
    puff.setAttribute("cy", region.y + offsetY);
    puff.setAttribute("rx", radiusX);
    puff.setAttribute("ry", radiusY);
    smoke.appendChild(puff);
  });

  const haze = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  haze.setAttribute("class", "battle-smoke-haze");
  haze.setAttribute("cx", region.x);
  haze.setAttribute("cy", region.y);
  haze.setAttribute("rx", region.beach ? 78 : 70);
  haze.setAttribute("ry", region.beach ? 52 : 58);
  smoke.prepend(haze);
  return smoke;
}

function renderSupportEffects() {
  const group = byId("supportEffects");
  if (!group) return;
  const now = Date.now();
  state.supportEffects = state.supportEffects.filter((effect) => effect.expiresAt > now);
  group.innerHTML = "";

  state.supportEffects.forEach((effect) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const typeClass = effect.supportKey === "naval" ? "naval-blast" : effect.supportKey === "coastal" ? "coastal-blast" : "artillery-blast";
    node.setAttribute("class", `support-effect ${typeClass}`);
    node.setAttribute("transform", `translate(${effect.x} ${effect.y})`);

    const shockwave = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    shockwave.setAttribute("class", "blast-shockwave");
    shockwave.setAttribute("r", effect.radius * 0.18);

    const glow = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    glow.setAttribute("class", "blast-glow");
    glow.setAttribute("r", effect.radius * 0.34);

    const core = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    core.setAttribute("class", "blast-core");
    core.setAttribute("r", effect.radius * 0.24);

    const smoke = document.createElementNS("http://www.w3.org/2000/svg", "g");
    smoke.setAttribute("class", "blast-smoke");
    [
      [-0.28, -0.18, 0.22],
      [0.22, -0.12, 0.25],
      [-0.08, 0.2, 0.24],
      [0.32, 0.2, 0.18],
      [-0.36, 0.12, 0.17]
    ].forEach(([x, y, r], index) => {
      const puff = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      puff.setAttribute("class", `smoke-puff smoke-puff-${index + 1}`);
      puff.setAttribute("cx", effect.radius * x);
      puff.setAttribute("cy", effect.radius * y);
      puff.setAttribute("r", effect.radius * r);
      smoke.appendChild(puff);
    });

    const sparks = document.createElementNS("http://www.w3.org/2000/svg", "g");
    sparks.setAttribute("class", "blast-sparks");
    [
      [-0.54, -0.22, 0.12, -0.04],
      [0.5, -0.3, 0.08, 0.06],
      [-0.38, 0.38, 0.12, 0.12],
      [0.42, 0.34, 0.04, 0.14],
      [0.02, -0.58, 0.02, -0.12],
      [-0.1, 0.56, -0.08, 0.12]
    ].forEach(([x1, y1, x2, y2]) => {
      const spark = document.createElementNS("http://www.w3.org/2000/svg", "line");
      spark.setAttribute("x1", effect.radius * x1);
      spark.setAttribute("y1", effect.radius * y1);
      spark.setAttribute("x2", effect.radius * x2);
      spark.setAttribute("y2", effect.radius * y2);
      sparks.appendChild(spark);
    });

    node.append(shockwave, glow, smoke, core, sparks);
    group.appendChild(node);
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
    playClickSound("map");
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
  state.focusedUnit = null;
  const asset = assetById(assetId);
  playUnitSelectSound(asset.type);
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
  playClickSound("order");
  addLog(`${asset.name}撤回待命。`);
  renderAll();
}

function deselectAsset() {
  if (!state.selectedAsset) return;
  state.selectedAsset = null;
  renderAll();
}

function cancelCurrentSelection(event = null) {
  if (!state.selectedAsset && !state.selectedUnits.length && !state.focusedUnit) return false;
  event?.preventDefault();
  event?.stopPropagation?.();
  state.selectedAsset = null;
  state.selectedUnits = [];
  state.focusedUnit = null;
  playClickSound("ui");
  renderAll();
  return true;
}

function assignAssetToRegion(assetId, regionId) {
  const asset = assetById(assetId);
  const region = regionById(regionId);
  if (!asset || !region || asset.side !== state.faction) return;
  if (asset.type === "naval" && !region.beach && region.terrain !== "港口") {
    playClickSound("deny");
    addLog("海军只能支援沿岸或港口区域。");
    return;
  }
  asset.target = regionId;
  asset.mission = asset.type === "air" ? "空中支援" : "舰炮压制";
  state.playerOrders += 1;
  playClickSound("order");
  addLog(`${asset.name}指派至${region.name}。`);
}

function createPlan(from, to, assignedUnits = null) {
  const stance = byId("stanceSelect").value;
  const units = assignedUnits || state.selectedUnits.filter((unitId) => {
    const unit = state.units.find((item) => item.id === unitId);
    return unit && unit.region === from && unit.side === state.faction;
  });
  if (!units.length) {
    playClickSound("deny");
    explainNoOwnUnits(from);
    return;
  }
  const duplicate = state.plans.find((plan) => plan.side === state.faction && plan.from === from && plan.to === to && !plan.completed);
  if (duplicate) {
    duplicate.stance = stance;
    duplicate.progress = 0;
    duplicate.units = units;
    state.playerOrders += 1;
    playClickSound("order");
    addLog(`已调整箭头：${regionById(from).name} → ${regionById(to).name}，投入 ${units.length} 支部队。`);
    return;
  }
  state.plans.push({ id: makePlanId(), from, to, side: state.faction, stance, progress: 0, units, completed: false });
  state.playerOrders += 1;
  playClickSound("order");
  addLog(`进攻箭头：${regionById(from).name} → ${regionById(to).name}，投入 ${units.length} 支部队。`);
}

function createPlansFromSelection(targetRegionId) {
  const selectedOwn = state.selectedUnits
    .map((unitId) => state.units.find((unit) => unit.id === unitId))
    .filter((unit) => unit && unit.side === state.faction && unit.strength > 0);
  if (!selectedOwn.length) {
    playClickSound("deny");
    addLog("请先在左侧驻军列表勾选要指挥的己方部队。");
    renderAll();
    return;
  }

  const engagedOwn = selectedOwn.filter((unit) => isUnitEngaged(unit.id));
  if (engagedOwn.length) {
    playClickSound("deny");
    const names = engagedOwn.map((unit) => unit.name).join("、");
    addLog(engagedOwn.length === 1
      ? `该单位在战斗中，无法立即执行新指令。${names}需要先脱离接触或撤退。`
      : `所选部队中有单位在战斗中，无法立即执行新指令：${names}。`);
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
    playClickSound("deny");
    addLog("所选部队已经在目标区域。");
    renderAll();
    return;
  }

  byRegion.forEach((unitIds, fromRegionId) => {
    createPlan(fromRegionId, targetRegionId, unitIds);
  });
  state.selectedUnits = [];
  state.focusedUnit = null;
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
    state.focusedUnit = unitId;
    playUnitSelectSound(unit.type);
  } else {
    state.selectedUnits = state.selectedUnits.filter((id) => id !== unitId);
    if (state.focusedUnit === unitId) state.focusedUnit = state.selectedUnits.at(-1) || null;
  }
  renderAll();
}

function selectMapUnit(unitId) {
  const unit = state.units.find((item) => item.id === unitId);
  if (!unit) return;
  state.selectedRegion = unit.region;
  state.focusedUnit = unit.id;
  if (unit.side !== state.faction) {
    state.selectedUnits = [];
    state.selectedAsset = null;
    playClickSound("deny");
    addLog(`${unit.name}属于${sideName(unit.side)}，只能查看，不能直接指挥。`);
    renderAll();
    return;
  }
  state.selectedUnits = [unit.id];
  state.selectedAsset = null;
  state.focusedUnit = unit.id;
  playUnitSelectSound(unit.type);
  addLog(`选中${unit.name}。`);
  renderAll();
}

function deployReserveUnit(unitId) {
  if (!state.masterMode) return;
  const unit = unitById(unitId);
  const region = regionById(state.selectedRegion);
  if (!unit || unit.side !== state.faction || unit.region || !region || unit.strength <= 0) {
    playClickSound("deny");
    addLog("请选择一个区域后再部署可用预备队。");
    renderAll();
    return;
  }

  unit.region = region.id;
  unit.supply = Math.max(unit.supply, Math.min(100, region.supply + 8));
  unit.org = Math.max(unit.org, 42);
  refreshRegionControlAfterDeployment(region.id, unit.side);
  state.selectedUnits = [unit.id];
  state.selectedAsset = null;
  state.focusedUnit = unit.id;
  state.playerOrders += 1;
  playUnitSelectSound(unit.type);
  addLog(`${unit.name}部署至${region.name}。`);
  renderAll();
}

function refreshRegionControlAfterDeployment(regionId, side) {
  const region = regionById(regionId);
  if (!region) return;
  const sides = [...new Set(unitsIn(regionId).map((unit) => unit.side))];
  if (sides.length > 1) {
    region.control = "contested";
  } else if (sides.length === 1) {
    region.control = sides[0];
  } else {
    region.control = side;
  }
}

function clearUnitSelection() {
  if (!state.selectedUnits.length) return;
  state.selectedUnits = [];
  state.focusedUnit = null;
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
    playClickSound("deny");
    addLog("请选择 1 支己方部队进行拆分。");
    return;
  }
  const unit = selectedOwn[0];
  if (unit.strength < 24) {
    playClickSound("deny");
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
  playClickSound("order");
  addLog(`${unit.name}拆分出${child.name}。`);
  renderAll();
}

function mergeSelectedUnits() {
  if (!state.selectedRegion) return;
  const selectedOwn = selectedOwnUnitsInRegion();
  if (selectedOwn.length < 2) {
    playClickSound("deny");
    addLog("请选择至少 2 支同地块己方部队进行合并。");
    return;
  }
  const firstType = selectedOwn[0].type;
  if (!selectedOwn.every((unit) => unit.type === firstType)) {
    playClickSound("deny");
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
  playClickSound("order");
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
    playClickSound("deny");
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
    playClickSound("order");
    addLog(`撤退完成，士气 -15 / 补给 -18：${moved.join("；")}。`);
  }
  if (failed.length) {
    playClickSound("deny");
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
  playClickSound("ui");
  addLog(`取消箭头：${regionById(plan.from).name} → ${regionById(plan.to).name}。`);
  renderAll();
}

function useSupport(regionId) {
  if (state.masterMode) {
    addLog("大师模式下玩家不能使用支援指令。");
    return;
  }
  const supportKey = state.selectedSupport || firstAvailableSupport();
  if (!supportKey) {
    addLog("当前没有可用支援资源。");
    return;
  }
  const now = Date.now();
  if (now - state.lastSupportCommandAt < SUPPORT_COMMAND_COOLDOWN_MS) return;

  const result = applySupport(state.faction, supportKey, regionId, state.supports);
  if (!result.ok) {
    const region = regionById(regionId);
    if (result.reason === "empty") addLog(`${supportName(supportKey)}次数已经用尽。`);
    if (result.reason === "beach") addLog(`${supportName(supportKey)}只能作用于海滩地区。`);
    if (result.reason === "target" && region) {
      const support = supportDefinitions[supportKey];
      addLog(support.target === "own" ? `${region.name}没有己方部队可接受${supportName(supportKey)}。` : `${region.name}没有敌方部队可供${supportName(supportKey)}打击。`);
    }
    if (result.reason === "invalid") addLog("支援指令无效。");
    state.selectedSupport = firstAvailableSupport();
    return;
  }
  state.lastSupportCommandAt = now;
  state.playerOrders += 1;
  state.playerSupportsUsed += 1;
  if ((state.supports[supportKey] || 0) <= 0 && state.selectedSupport === supportKey) {
    state.selectedSupport = firstAvailableSupport();
  }
  if (!explosiveSupportTypes.has(result.support.key)) {
    playClickSound("order");
  }
  triggerSupportEffect(result.support.key, result.region);
  addLog(`${supportName(supportKey)}作用于${result.region.name}：${result.support.detail}。`);
  checkAchievements();
  renderPanels();
  window.setTimeout(() => {
    renderPanels();
  }, SUPPORT_COMMAND_COOLDOWN_MS + 40);
  checkVictory();
}

function applySupport(side, supportKey, regionId, pool) {
  const support = supportDefinitions[supportKey];
  const region = regionById(regionId);
  if (!support || !region) return { ok: false, reason: "invalid" };
  if ((pool[supportKey] || 0) <= 0) return { ok: false, reason: "empty" };
  if (support.beachOnly && !region.beach) {
    return { ok: false, reason: "beach", support, region };
  }
  const targetUnits = unitsIn(regionId).filter((unit) => {
    return support.target === "own" ? unit.side === side : unit.side !== side;
  });
  if (!targetUnits.length) {
    return { ok: false, reason: "target", support, region };
  }

  pool[supportKey] -= 1;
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
  return { ok: true, support: { ...support, key: supportKey }, region, targets: targetUnits };
}

function triggerSupportEffect(supportKey, region) {
  if (!explosiveSupportTypes.has(supportKey) || !region) return;
  playSupportEffectSound("blast");
  const radius = region.beach ? 92 : 82;
  state.supportEffects = [{
    id: `support-effect-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    supportKey,
    x: region.x,
    y: region.y,
    radius,
    expiresAt: Date.now() + 1520
  }];
  renderSupportEffects();
  window.setTimeout(() => {
    state.supportEffects = state.supportEffects.filter((effect) => effect.expiresAt > Date.now());
    renderSupportEffects();
  }, 1560);
}

function selectSupport(key) {
  if (state.masterMode) return;
  if (!key || !(key in state.supports)) return;
  if (supportCooldownRemaining() > 0) return;
  state.selectedSupport = key;
  renderAll();
}

function supportCooldownRemaining() {
  return Math.max(0, SUPPORT_COMMAND_COOLDOWN_MS - (Date.now() - state.lastSupportCommandAt));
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
    checkVictory();
    checkAchievements();
    if (state.result) break;
    enemyAI();
    recoverUnits();
    checkVictory();
    checkAchievements();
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

    const alliedSupport = supportModifier(region.id, "allied");
    const axisSupport = supportModifier(region.id, "axis");
    const alliedPower = combatPower(allied, "attack") * alliedSupport.attackBonus * axisSupport.defensePenalty;
    const axisPower = (combatPower(axis, "defense") + region.defense * 0.3) * terrainMod(region.terrain) * axisSupport.attackBonus * alliedSupport.defensePenalty;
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
  const previousControl = region.control;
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
    if (
      state.faction === "axis" &&
      previousControl === "allied" &&
      axis.some((unit) => unit.type === "装甲" && unit.strength > 0)
    ) {
      unlockAchievement("armor_counter");
    }
    addLog(`德军赢得${region.name}遭遇战。`);
  }
  checkAchievements();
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
  const previousControl = target.control;
  target.control = plan.side;
  attackers.forEach((unit) => {
    unit.region = plan.to;
    unit.org = Math.max(18, unit.org - 8);
  });
  if (
    state.faction === "axis" &&
    plan.side === "axis" &&
    previousControl === "allied" &&
    attackers.some((unit) => unit.type === "装甲")
  ) {
    unlockAchievement("armor_counter");
  }
  plan.completed = true;
  addLog(`${sideName(plan.side)}控制了${target.name}。`);
  checkAchievements();
}

function enemyAI() {
  if (state.tick < 6) return;
  if (state.tick % 2 !== 0) return;
  const enemy = state.enemy;
  const hotspots = getAIHotspots(enemy);
  if (!hotspots.length) return;

  useAISupport(enemy, hotspots);
  coordinateAIAssets(enemy, hotspots);
  reinforceAIFront(enemy, hotspots);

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

function useAISupport(side, hotspots) {
  const supportKeys = Object.keys(state.aiSupports).filter((key) => state.aiSupports[key] > 0);
  if (!supportKeys.length) return false;

  const preferred = supportKeys
    .filter((key) => canAIUseSupportThisTick(key))
    .map((key) => ({ key, target: chooseAISupportTarget(side, key, hotspots), score: supportPriority(key) }))
    .filter((item) => item.target)
    .sort((a, b) => b.score - a.score);

  for (const item of preferred) {
    const result = applySupport(side, item.key, item.target.id, state.aiSupports);
    if (!result.ok) continue;
    recordAISupportUse(item.key);
    triggerSupportEffect(result.support.key, result.region);
    addLog(`${sideName(side)}使用${supportName(item.key)}支援${item.target.name}：${result.support.detail}。`);
    return true;
  }
  return false;
}

function canAIUseSupportThisTick(key) {
  if (!state.masterMode || !MASTER_AI_GLOBAL_DAMAGE_SUPPORTS.has(key)) return true;
  if (state.aiGlobalDamageSupportTick === state.tick) return false;
  const lastSameTypeTick = state.aiGlobalDamageSupportLastTickByType[key];
  return lastSameTypeTick == null || state.tick - lastSameTypeTick > 1;
}

function recordAISupportUse(key) {
  if (!state.masterMode || !MASTER_AI_GLOBAL_DAMAGE_SUPPORTS.has(key)) return;
  state.aiGlobalDamageSupportTick = state.tick;
  state.aiGlobalDamageSupportLastTickByType[key] = state.tick;
}

function chooseAISupportTarget(side, supportKey, hotspots) {
  const support = supportDefinitions[supportKey];
  if (!support) return null;
  const candidates = state.regions
    .map((region) => {
      if (support.beachOnly && !region.beach) return null;
      const targetUnits = unitsIn(region.id).filter((unit) => {
        return support.target === "own" ? unit.side === side : unit.side !== side;
      });
      if (!targetUnits.length) return null;
      const hotspot = hotspots.find((item) => item.region.id === region.id);
      const enemyStrength = enemyPresenceIn(region.id, side);
      const ownStrength = sideStrengthInRegion(region.id, side);
      const contested = region.control === "contested" ? 30 : 0;
      const beachValue = region.beach ? 12 : 0;
      const lowOrgNeed = support.target === "own"
        ? targetUnits.reduce((sum, unit) => sum + Math.max(0, 55 - unit.org), 0) * 0.6
        : targetUnits.reduce((sum, unit) => sum + unit.strength + Math.max(0, 70 - unit.org), 0) * 0.35;
      const pressure = hotspot ? hotspot.pressure : enemyStrength + region.value * 4 - ownStrength * 0.2;
      return { region, score: pressure + contested + beachValue + lowOrgNeed };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score);
  return candidates[0]?.region || null;
}

function supportPriority(key) {
  return {
    air: 70,
    naval: 65,
    coastal: 65,
    artillery: 55,
    armor: 45,
    airborne: 40,
    night: 35
  }[key] || 20;
}

function coordinateAIAssets(side, hotspots) {
  if (state.tick % 4 !== 0) return;
  const candidateTargets = hotspots
    .map((item) => item.region)
    .filter((region) => region.control !== side || enemyPresenceIn(region.id, side) > 0);
  if (!candidateTargets.length) return;

  state.assets
    .filter((asset) => asset.side === side && asset.strength > 10 && asset.readiness > 12)
    .forEach((asset) => {
      const target = candidateTargets.find((region) => asset.type === "air" || region.beach || region.terrain === "港口");
      if (!target || asset.target === target.id) return;
      asset.target = target.id;
      asset.readiness = Math.max(0, asset.readiness - 0.8);
      addLog(`${sideName(side)}调整${asset.name}支援${target.name}。`);
    });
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
      const pressure = playerStrength + region.value * 9 + (region.control === "contested" ? 38 : 0) + (activeBattle ? 26 : 0) - sideStrength * 0.22;
      return { region, pressure, playerStrength, sideStrength, adjacentSide };
    })
    .filter((item) => item.adjacentSide && item.pressure > 12)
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
    if (frontStrength > playerPressure * 0.78 + 30) continue;

    const reserve = findAIReserve(side, front.id);
    if (!reserve || planExists(side, reserve.region.id, front.id)) continue;

    state.plans.push({
      id: makePlanId(),
      from: reserve.region.id,
      to: front.id,
      side,
      stance: "standard",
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
      const exposed = ownAdjacentEnemy(region, side) ? 12 : 0;
      return { region, units, score: reserveScore - exposed };
    })
    .filter((item) => item.units.length && item.score > 12)
    .sort((a, b) => b.score - a.score);

  if (!candidates.length) return null;
  const best = candidates[0];
  return { region: best.region, units: best.units.slice(0, 1) };
}

function findAICounterattack(side, hotspots) {
  for (const hotspot of hotspots) {
    const target = hotspot.region;
    if (target.beach && state.tick < 36) continue;
    const origins = target.neighbors
      .map(regionById)
      .filter((region) => region && isSideHeldRegion(region, side))
      .map((region) => {
        const units = availableAIUnits(region.id, side);
        const power = units.reduce((sum, unit) => sum + unit.attack * Math.max(0.2, unit.org / 100) + (unit.type === "装甲" ? 16 : 0), 0);
        return { region, units, power };
      })
      .filter((item) => item.units.length && item.power > hotspot.playerStrength * 0.24)
      .sort((a, b) => b.power - a.power);
    if (!origins.length) continue;
    const origin = origins[0];
    return {
      from: origin.region,
      to: target,
      units: origin.units.slice(0, 2),
      stance: origin.power > hotspot.playerStrength * 0.95
        ? "assault"
        : origin.power > hotspot.playerStrength * 0.42
          ? "standard"
          : "cautious"
    };
  }
  return null;
}

function availableAIUnits(regionId, side) {
  const committed = new Set(state.plans.filter((plan) => plan.side === side && !plan.completed).flatMap((plan) => plan.units || []));
  return unitsIn(regionId)
    .filter((unit) => unit.side === side && unit.strength >= 14 && unit.org >= 12 && !committed.has(unit.id))
    .sort((a, b) => (b.strength + b.org * 0.3) - (a.strength + a.org * 0.3));
}

function enemyPresenceIn(regionId, side) {
  return unitsIn(regionId).filter((unit) => unit.side !== side).reduce((sum, unit) => sum + unit.strength, 0);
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
    if (!region) return;
    const inSupply = region.control === unit.side || region.control === "contested";
    unit.org = Math.min(100, unit.org + (inSupply ? 0.8 : 0.2));
    unit.supply = Math.max(0, Math.min(100, unit.supply + (inSupply ? 0.6 : -1.2)));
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

  if (state.operation === "dragoon") {
    if (checkDragoonVictory(ownSide)) return;
    if (shouldDefeat(ownSide, ownStrength, enemyStrength)) {
      settleBattle("defeat", defeatReason(ownSide));
    }
    return;
  }

  if (state.operation === "normandy" && ownSide === "axis") {
    const axisVictory = axisVictoryStatus();
    if (axisVictory.ready && advanceAxisVictoryHold()) {
      settleBattle("victory", "德军已守住纵深、压制盟军有效登陆场，并保留足够兵力完成反登陆。");
      return;
    }
    if (!axisVictory.ready && state.axisVictoryHoldTick !== state.tick) resetAxisVictoryHold();
  }

  if (shouldDefeat(ownSide, ownStrength, enemyStrength)) {
    settleBattle("defeat", defeatReason(ownSide));
    return;
  }

  const beachIds = ["utah", "omaha", "gold", "juno", "sword"];
  const alliedMajor = ["utah", "omaha", "gold", "juno", "sword", "stlo", "caen"].filter((id) => regionById(id).control === "allied").length;
  const alliedLandingNodes = ["utah", "omaha", "gold", "juno", "sword", "carentan", "bayeux", "stlo", "caen"]
    .filter((id) => regionById(id).control === "allied").length;
  const alliedBeachheads = beachIds
    .filter((id) => regionById(id).control === "allied").length;
  const alliedBreakthrough = ["stlo", "caen"].some((id) => regionById(id).control === "allied");
  const alliedStrengthStatus = sideStrengthStatus("allied");

  if (ownSide === "allied" && alliedStrengthStatus.percent > 20 && (alliedMajor >= 6 || (alliedLandingNodes >= 4 && alliedBeachheads >= 2 && alliedBreakthrough))) {
    settleBattle("victory", "盟军已稳固多处滩头、夺取关键纵深目标，并保留了足够有生力量。");
  }
}

function checkDragoonVictory(ownSide) {
  const status = dragoonVictoryStatus();

  if (ownSide === "allied" && status.alliedStrengthPercent > 20 && status.alliedLandingNodes >= status.requiredLandingNodes && status.alliedDeep && status.alliedExit) {
    settleBattle("victory", "盟军已建立南法登陆场、切断 Le Muy 一线，并打开港口或罗讷谷通路。");
    return true;
  }

  if (ownSide === "axis" && status.axisStrengthPercent > 24 && status.axisLandingNodes >= status.requiredLandingNodes && status.axisRetreatLine >= 2) {
    settleBattle("victory", "德军已压制南法登陆场，并保持罗讷谷撤退线与足够战力。");
    return true;
  }

  return false;
}

function dragoonVictoryStatus() {
  const landingIds = ["alpha-red", "alpha-yellow", "delta-red", "delta-green", "camel-blue", "camel-green", "port-cros", "levant"];
  const alliedLandingNodes = landingIds.filter((id) => regionById(id)?.control === "allied").length;
  const axisLandingNodes = landingIds.filter((id) => {
    const region = regionById(id);
    const hasEffectiveAllied = unitsIn(id).some((unit) => unit.side === "allied" && unit.strength >= 15 && unit.org >= 10);
    return region?.control === "axis" && !hasEffectiveAllied;
  }).length;
  return {
    requiredLandingNodes: 4,
    alliedLandingNodes,
    axisLandingNodes,
    alliedDeep: ["le-muy", "draguignan"].some((id) => regionById(id)?.control === "allied"),
    alliedExit: ["toulon-exit", "rhone-exit"].some((id) => regionById(id)?.control === "allied"),
    axisRetreatLine: ["draguignan", "n7-east", "rhone-exit"].filter((id) => regionById(id)?.control === "axis").length,
    alliedStrengthPercent: sideStrengthStatus("allied").percent,
    axisStrengthPercent: sideStrengthStatus("axis").percent
  };
}

function sideStrengthStatus(side) {
  const openingStrength = initialSideStrength(side);
  const currentStrength = sideStrength(side);
  const percent = openingStrength > 0 ? currentStrength / openingStrength * 100 : 0;
  return { currentStrength, openingStrength, percent };
}

function effectiveAlliedBeachheads() {
  const beachIds = ["utah", "omaha", "gold", "juno", "sword"];
  return beachIds.filter((id) => {
    const region = regionById(id);
    const hasEffectiveUnit = unitsIn(id).some((unit) => unit.side === "allied" && unit.strength >= 15 && unit.org >= 10);
    const alliedStrength = sideStrengthInRegion(id, "allied");
    return hasEffectiveUnit && (region.control === "allied" || region.control === "contested" || alliedStrength >= 22);
  }).length;
}

function axisVictoryStatus() {
  const beachIds = ["utah", "omaha", "gold", "juno", "sword"];
  const deepIds = ["caen", "stlo", "cherbourg", "bayeux"];
  const axisSecuredBeaches = beachIds.filter((id) => {
    const region = regionById(id);
    const hasEffectiveAllied = unitsIn(id).some((unit) => unit.side === "allied" && unit.strength >= 15 && unit.org >= 10);
    return region.control === "axis" && !hasEffectiveAllied;
  }).length;
  const axisDeepNodes = deepIds.filter((id) => regionById(id).control === "axis").length;
  const alliedBeachheads = effectiveAlliedBeachheads();
  const { percent: strengthPercent } = sideStrengthStatus("axis");
  const ready = state.playerOrders >= 3 &&
    axisSecuredBeaches >= AXIS_BEACH_REQUIREMENT &&
    axisDeepNodes >= AXIS_DEEP_NODE_REQUIREMENT &&
    alliedBeachheads <= AXIS_BEACHHEAD_LIMIT &&
    strengthPercent > 20;
  return {
    axisSecuredBeaches,
    axisDeepNodes,
    alliedBeachheads,
    strengthPercent,
    playerOrders: state.playerOrders,
    ready,
    requiredDeepNodes: AXIS_DEEP_NODE_REQUIREMENT,
    requiredBeaches: AXIS_BEACH_REQUIREMENT,
    beachheadLimit: AXIS_BEACHHEAD_LIMIT,
    requiredHold: AXIS_VICTORY_HOLD_REQUIREMENT
  };
}

function advanceAxisVictoryHold() {
  if (state.axisVictoryHoldTick === state.tick) {
    return state.axisVictoryHold >= AXIS_VICTORY_HOLD_REQUIREMENT;
  }
  state.axisVictoryHoldTick = state.tick;
  state.axisVictoryHold += 1;
  return state.axisVictoryHold >= AXIS_VICTORY_HOLD_REQUIREMENT;
}

function resetAxisVictoryHold() {
  state.axisVictoryHold = 0;
  state.axisVictoryHoldTick = null;
}

function shouldDefeat(side, ownStrength, enemyStrength) {
  if (ownStrength < 45) return true;

  if (state.operation === "dragoon") {
    const controlledRegions = state.regions.filter((region) => region.control === side || region.control === "contested").length;
    const ownVp = state.regions
      .filter((region) => region.control === side || region.control === "contested")
      .reduce((sum, region) => sum + region.value, 0);
    if (side === "allied") {
      const landingIds = ["alpha-red", "alpha-yellow", "delta-red", "delta-green", "camel-blue", "camel-green", "port-cros", "levant"];
      const activeLandings = landingIds.filter((id) => {
        const region = regionById(id);
        const alliedStrength = unitsIn(id)
          .filter((unit) => unit.side === "allied")
          .reduce((sum, unit) => sum + unit.strength, 0);
        return region && alliedStrength >= 15 && (region.control === "allied" || region.control === "contested");
      }).length;
      return activeLandings < 2 && ownVp < 12 && ownStrength < enemyStrength * 0.55;
    }
    const axisRetreatLine = ["draguignan", "n7-east", "rhone-exit"].filter((id) => regionById(id)?.control === "axis").length;
    if (axisRetreatLine >= 1 || controlledRegions >= 4 || ownStrength >= enemyStrength * 0.38) return false;
    return true;
  }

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
  const unlockedMaster = outcome === "victory" && !state.masterUnlocked;
  if (outcome === "victory") {
    unlockAchievement("new_timeline");
    if (state.playerSupportsUsed === 0) unlockAchievement("no_support_victory");
    if (ownSide === "allied" && sideStrengthStatus("allied").percent > 60) unlockAchievement("secure_lodgement");
    if (state.masterMode && ownSide === "allied") unlockAchievement("allied_master");
    if (state.masterMode && ownSide === "axis") unlockAchievement("axis_master");
    unlockMasterMode();
  }

  state.result = { outcome, reason, rating, ownStrength, enemyStrength, ownVp, enemyVp, unlockedMaster };
  state.paused = true;
  addLog(`${rating}：${reason}`);
  showResult();
}

function showResult() {
  if (!state.result) return;
  byId("resultTitle").textContent = state.result.rating;
  byId("resultReason").textContent = state.result.unlockedMaster
    ? `${state.result.reason} 大师模式已解锁。`
    : state.result.reason;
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
  state.masterMode = false;
  state.masterUnlocked = isMasterModeUnlocked();
  state.paused = true;
  state.speed = 1;
  state.tick = 0;
  musicState.radioOpen = false;
  musicState.radioWasPaused = true;
  state.log = [];
  state.supports = {};
  state.aiSupports = {};
  state.lastSupportCommandAt = 0;
  resetOperationState();

  byId("resultModal").classList.add("hidden");
  byId("radioModal").classList.add("hidden");
  byId("story").classList.add("hidden");
  byId("training").classList.add("hidden");
  byId("game").classList.add("hidden");
  byId("setup").classList.remove("hidden");
  renderSupportEffects();
  renderSetupOperation();
  renderMasterModeOption();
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

function initialSideStrength(side) {
  if (state.openingStrengths?.[side] > 0) return state.openingStrengths[side];
  return currentOperation().units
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
  renderDeploymentPanel(region);

  if (state.masterMode) {
    byId("supportStats").innerHTML = `<div class="empty-state">大师模式下玩家不能使用支援；敌军拥有独立强化支援池。</div>`;
  } else {
    const supportCoolingDown = supportCooldownRemaining() > 0;
    byId("supportStats").innerHTML = Object.entries(state.supports).map(([key, value]) => {
      const selected = state.selectedSupport === key ? "selected" : "";
      const disabled = value <= 0 || supportCoolingDown ? "disabled" : "";
      const detail = supportDefinitions[key]?.detail || "战役支援";
      return `
        <button class="support-choice ${selected} ${supportCoolingDown ? "cooling" : ""}" data-support-key="${key}" ${disabled}>
          <span><strong>${supportName(key)}</strong><small>${supportCoolingDown ? "冷却中" : detail}</small></span>
          <b>${supportCoolingDown ? "冷却中" : value}</b>
        </button>`;
    }).join("");
    document.querySelectorAll("[data-support-key]").forEach((button) => {
      button.addEventListener("click", () => selectSupport(button.dataset.supportKey));
    });
  }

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

  byId("objectives").innerHTML = objectiveRowsForFaction().map(([title, body]) => {
    return `<div class="objective"><strong>${title}</strong><small>${body}</small></div>`;
  }).join("");

  const ownRegions = state.regions.filter((item) => item.control === state.faction);
  const vp = ownRegions.reduce((sum, item) => sum + item.value, 0);
  const ownStrength = state.units.filter((unit) => unit.side === state.faction).reduce((sum, unit) => sum + unit.strength, 0);
  const enemyStrength = state.units.filter((unit) => unit.side !== state.faction).reduce((sum, unit) => sum + unit.strength, 0);
  const scoreRows = [
    ["控制区域", `${ownRegions.length}/${state.regions.length}`],
    ["胜利点", Math.round(vp)],
    ["己方战力", Math.round(ownStrength)],
    ["敌方战力", Math.round(enemyStrength)]
  ];
  if (state.operation === "dragoon") {
    const dragoonStatus = dragoonVictoryStatus();
    if (state.faction === "axis") {
      scoreRows.push(
        ["守住登陆点", `${dragoonStatus.axisLandingNodes}/${dragoonStatus.requiredLandingNodes}`],
        ["撤退线", `${dragoonStatus.axisRetreatLine}/2`],
        ["有生力量", `${Math.round(dragoonStatus.axisStrengthPercent)}%`]
      );
    } else {
      scoreRows.push(
        ["登陆节点", `${dragoonStatus.alliedLandingNodes}/${dragoonStatus.requiredLandingNodes}`],
        ["纵深枢纽", dragoonStatus.alliedDeep ? "已完成" : "未完成"],
        ["通路", dragoonStatus.alliedExit ? "已打开" : "未打开"],
        ["有生力量", `${Math.round(dragoonStatus.alliedStrengthPercent)}%`]
      );
    }
  } else if (state.faction === "axis") {
    const axisStatus = axisVictoryStatus();
    scoreRows.push(
      ["纵深节点", `${axisStatus.axisDeepNodes}/${axisStatus.requiredDeepNodes}`],
      ["守住海滩", `${axisStatus.axisSecuredBeaches}/${axisStatus.requiredBeaches}`],
      ["有效登陆场", `${axisStatus.alliedBeachheads}/${axisStatus.beachheadLimit}`],
      ["稳定战线", `${Math.min(state.axisVictoryHold, axisStatus.requiredHold)}/${axisStatus.requiredHold}`]
    );
  }
  if (state.faction === "allied") {
    const alliedStrength = sideStrengthStatus("allied");
    scoreRows.push(["有生力量", `${Math.round(alliedStrength.percent)}%`]);
  }
  byId("scoreBoard").innerHTML = scoreRows.map(([label, value]) => `<div class="score-item"><span>${label}</span><strong>${value}</strong></div>`).join("");

  renderBattleList();

  byId("log").innerHTML = state.log.slice(0, 9).map((entry) => `<div class="log-entry">${entry}</div>`).join("");
}

function objectiveRowsForFaction() {
  if (state.operation === "dragoon") {
    const status = dragoonVictoryStatus();
    if (state.faction === "axis") {
      return [
        ["压制登陆场", `守住或夺回海滩/岛屿节点 ${status.axisLandingNodes}/${status.requiredLandingNodes}。`],
        ["守住撤退线", `Draguignan、N7 东线、罗讷谷出口至少 2 个：${status.axisRetreatLine}/2。`],
        ["保存战力", `己方剩余兵力高于开局 24%：${Math.round(status.axisStrengthPercent)}%。`]
      ];
    }
    return [
      ["建立南法登陆场", `控制海滩/岛屿节点 ${status.alliedLandingNodes}/${status.requiredLandingNodes}。`],
      ["空降封锁", `控制 Le Muy 或 Draguignan：${status.alliedDeep ? "已完成" : "未完成"}。`],
      ["打开港口通道", `控制土伦方向或罗讷谷出口：${status.alliedExit ? "已完成" : "未完成"}。`],
      ["保持有生力量", `己方剩余兵力高于开局 20%：${Math.round(status.alliedStrengthPercent)}%。`]
    ];
  }
  if (state.faction === "axis") {
    const axisStatus = axisVictoryStatus();
    return [
      ["守住纵深节点", `卡昂、圣洛、瑟堡、贝叶中至少 ${axisStatus.requiredDeepNodes} 个：${axisStatus.axisDeepNodes}/${axisStatus.requiredDeepNodes}。`],
      ["粉碎登陆场", `守住或夺回 ${axisStatus.requiredBeaches} 个海滩：${axisStatus.axisSecuredBeaches}/${axisStatus.requiredBeaches}；盟军有效登陆场 ${axisStatus.alliedBeachheads}/${axisStatus.beachheadLimit}。`],
      ["保存战力", `己方剩余兵力高于开局 20%：${Math.round(axisStatus.strengthPercent)}%。`],
      ["稳定战线", `累计下达作战命令 ${Math.min(axisStatus.playerOrders, 3)}/3；公开条件满足当回合计入，持续 ${axisStatus.requiredHold} 个结算回合：${Math.min(state.axisVictoryHold, axisStatus.requiredHold)}/${axisStatus.requiredHold}。`]
    ];
  }
  if (state.faction === "allied") {
    const beachIds = ["utah", "omaha", "gold", "juno", "sword"];
    const alliedMajor = ["utah", "omaha", "gold", "juno", "sword", "stlo", "caen"].filter((id) => regionById(id).control === "allied").length;
    const alliedLandingNodes = ["utah", "omaha", "gold", "juno", "sword", "carentan", "bayeux", "stlo", "caen"]
      .filter((id) => regionById(id).control === "allied").length;
    const alliedBeachheads = beachIds.filter((id) => regionById(id).control === "allied").length;
    const alliedBreakthrough = ["stlo", "caen"].some((id) => regionById(id).control === "allied");
    return [
      ["扩大登陆场", `关键节点 ${alliedMajor}/6；或登陆/相邻节点 ${alliedLandingNodes}/4 且海滩 ${alliedBeachheads}/2。`],
      ["夺取卡昂/圣洛", `控制圣洛或卡昂：${alliedBreakthrough ? "已完成" : "未完成"}。`],
      ["保持有生力量", `己方剩余兵力高于开局 20%：${Math.round(sideStrengthStatus("allied").percent)}%。`]
    ];
  }
  return currentFactionData()?.objectives || [];
}

function renderDeploymentPanel(region) {
  const panel = byId("deploymentPanel");
  if (!panel) return;
  if (!state.masterMode) {
    panel.innerHTML = `<div class="empty-state">大师模式下可用：通关一次后在选边页开启。</div>`;
    return;
  }
  const reserves = state.units.filter((unit) => unit.side === state.faction && !unit.region && unit.strength > 0);
  if (!reserves.length) {
    panel.innerHTML = `<div class="empty-state">己方预备队已全部部署。</div>`;
    return;
  }
  const targetHint = region ? `部署地点：${region.name}` : "先点击地图上的一个区块作为部署地点。";
  panel.innerHTML = `
    <div class="deployment-target">${targetHint}</div>
    ${reserves.map((unit) => `
      <button class="deployment-card" data-deploy-unit="${unit.id}" ${region ? "" : "disabled"}>
        <span>
          <strong>${unit.name}</strong>
          <small>${unit.type} / 兵力 ${Math.round(unit.strength)} / 组织 ${Math.round(unit.org)}</small>
        </span>
        <b>部署</b>
      </button>
    `).join("")}
  `;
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
  if (state.masterMode) {
    select.innerHTML = `<option value="">大师模式禁用</option>`;
    select.disabled = true;
    return;
  }
  const availableKeys = Object.keys(state.supports);
  if (!availableKeys.length) {
    select.innerHTML = `<option value="">无支援</option>`;
    select.disabled = true;
    return;
  }
  if (!state.selectedSupport || !(state.selectedSupport in state.supports)) {
    state.selectedSupport = firstAvailableSupport() || availableKeys[0];
  }
  const coolingDown = supportCooldownRemaining() > 0;
  if (coolingDown) {
    select.disabled = true;
    select.innerHTML = `<option value="">冷却中</option>`;
    return;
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
  updateMusicButton();
  byId("clock").textContent = formatOperationClock();
}

function formatOperationClock() {
  const operation = currentOperation();
  const [year, month, dayText] = operation.date.split("-").map(Number);
  const hour = Math.floor(state.dayMinutes / 60) % 24;
  const minute = state.dayMinutes % 60;
  const day = dayText + Math.floor(state.dayMinutes / 1440);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")} ${formatMinutes(state.dayMinutes)}`;
}

function formatMinutes(totalMinutes) {
  const hour = Math.floor(totalMinutes / 60) % 24;
  const minute = totalMinutes % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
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
    空降: "PAR",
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
