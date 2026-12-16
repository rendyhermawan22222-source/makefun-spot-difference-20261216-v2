// The eight cloud-bakery scenes: hand-placed props plus seven fair changes each.
// A prop is P(id, type, x, y, scale, colour, variant, text) in a 560x420 panel.
// A difference names the prop the night baker changed in the twin panel and how:
// set:{c} recolours, set:{hide} removes, set:{v} restyles, set:{s} resizes,
// set:{text} re-letters a sign, and add:{...} plants a whole extra prop.
const P = (id, type, x, y, s, c, v = 0, text = "") => ({ id, type, x, y, s, c, v, text });

export const PANEL_W = 560;
export const PANEL_H = 420;

export const SCENES = [
  {
    name: "Sunrise Croissant Dock", par: 90, mood: "first light over the flour docks",
    sky: ["#ffd9a0", "#ff9e7d"], far: "#e88ca0", ground: "#fff1dd", accent: "#c94f6d",
    props: [
      P("sun", "sun", 478, 66, 1, "#ffb347"), P("cloud1", "cloud", 96, 58, 1, "#ffffff"),
      P("cloud2", "cloud", 300, 42, 0.8, "#ffe9ec"), P("cloud3", "cloud", 420, 118, 0.7, "#ffffff"),
      P("bird1", "bird", 196, 84, 1, "#5b2a63", 2), P("bird2", "bird", 238, 64, 0.8, "#5b2a63", 1),
      P("balloon", "balloon", 70, 150, 1, "#e2703a"), P("kite", "kite", 352, 104, 1, "#c94f6d"),
      P("bakery", "bakery", 252, 252, 1.15, "#fff3d6", 3, "CROISSANT"),
      P("windmill", "windmill", 452, 238, 1, "#f7d9b0"),
      P("stall", "stall", 96, 300, 1, "#c94f6d"), P("tree", "tree", 386, 306, 1, "#e88ca0"),
      P("lamp", "lamp", 168, 322, 1, "#ffd166"), P("sign", "sign", 330, 344, 1, "#8a4b2a", 0, "DOCK 7"),
      P("teapot", "teapot", 96, 268, 0.9, "#4f86c6"), P("cake", "cake", 452, 330, 1, "#ffb3c8", 3),
      P("croissant", "croissant", 196, 372, 1, "#e09a3e"), P("jar", "jar", 286, 378, 1, "#c94f6d", 4),
      P("cat", "cat", 392, 378, 1, "#3d2b4f"), P("cupcake", "cupcake", 70, 382, 1, "#7fb069"),
      P("bunting", "bunting", 252, 150, 1.2, "#c94f6d", 5), P("boat", "boat", 492, 392, 0.9, "#8a4b2a"),
    ],
    diffs: [
      { prop: "teapot", x: 96, y: 268, r: 34, label: "The teapot turned mint green!", set: { c: "#3fae8a" } },
      { prop: "bird1", x: 196, y: 84, r: 32, label: "A third gull joined the flock!", set: { v: 3 } },
      { prop: "sign", x: 330, y: 344, r: 36, label: "The dock sign now reads DOCK 9!", set: { text: "DOCK 9" } },
      { prop: "cake", x: 452, y: 330, r: 36, label: "A cherry vanished from the cake!", set: { v: 2 } },
      { prop: "balloon", x: 70, y: 150, r: 38, label: "The balloon changed its stripes!", set: { c: "#4f86c6" } },
      { prop: "cat", x: 392, y: 378, r: 34, label: "The dock cat slipped away!", set: { hide: true } },
      { prop: "bakery", x: 252, y: 196, r: 40, label: "One bakery window went dark!", set: { v: 2 } },
    ],
  },
  {
    name: "Meringue Cloud Market", par: 90, mood: "pink noon, sugar in the air",
    sky: ["#bde0fe", "#ffc8dd"], far: "#a2d2ff", ground: "#fff5f7", accent: "#ff5d8f",
    props: [
      P("sun", "sun", 72, 62, 0.9, "#ffd166"), P("cloud1", "cloud", 250, 52, 1.1, "#ffffff"),
      P("cloud2", "cloud", 470, 70, 0.9, "#ffffff"), P("rainbow", "rainbow", 392, 150, 1, "#ff8fab"),
      P("balloon", "balloon", 486, 168, 0.9, "#ff5d8f"), P("bird1", "bird", 150, 96, 1, "#4361ee", 3),
      P("bakery", "bakery", 180, 258, 1.1, "#fff0f3", 4, "MERINGUE"),
      P("stall", "stall", 384, 292, 1.1, "#4361ee"), P("stall2", "stall", 492, 306, 0.85, "#ff5d8f"),
      P("tree", "tree", 66, 308, 1, "#ffafcc"), P("lamp", "lamp", 300, 326, 1, "#ffd166"),
      P("bunting", "bunting", 300, 168, 1.3, "#ff5d8f", 6), P("sign", "sign", 96, 356, 1, "#7f4f24", 0, "SUGAR"),
      P("cake", "cake", 384, 252, 0.9, "#a2d2ff", 4), P("cupcake", "cupcake", 300, 378, 1, "#ff5d8f"),
      P("jar", "jar", 176, 384, 1, "#4361ee", 5), P("teapot", "teapot", 486, 268, 0.85, "#ff8fab"),
      P("kite", "kite", 96, 168, 0.9, "#4361ee"), P("cat", "cat", 238, 384, 0.95, "#5a189a"),
      P("croissant", "croissant", 430, 382, 1, "#e09a3e"), P("bell", "bell", 330, 222, 1, "#f2a007"),
    ],
    diffs: [
      { prop: "rainbow", x: 392, y: 118, r: 40, label: "The rainbow lost its outer band!", set: { v: 1 } },
      { prop: "jar", x: 176, y: 384, r: 32, label: "One blueberry left the jar!", set: { v: 4 } },
      { prop: "sign", x: 96, y: 356, r: 36, label: "SUGAR became SPICE!", set: { text: "SPICE" } },
      { prop: "bell", x: 330, y: 222, r: 32, label: "The market bell is gone!", set: { hide: true } },
      { prop: "stall", x: 384, y: 262, r: 38, label: "The blue awning turned teal!", set: { c: "#2a9d8f" } },
      { prop: "kite", x: 96, y: 168, r: 34, label: "The kite flipped its tail!", set: { v: 1 } },
      { prop: "cupcake", x: 300, y: 378, r: 34, label: "The cupcake grew a cherry!", set: { v: 1 } },
    ],
  },
  {
    name: "Blueberry Dusk Depot", par: 80, mood: "violet dusk, last train for jam",
    sky: ["#3a2a6d", "#9d4edd"], far: "#5a189a", ground: "#e0c3fc", accent: "#ffd166",
    props: [
      P("moon", "moon", 486, 64, 1, "#ffe9b8"), P("star1", "star", 80, 56, 1, "#ffd166"),
      P("star2", "star", 210, 40, 0.8, "#ffffff"), P("star3", "star", 340, 72, 0.9, "#ffd166"),
      P("cloud1", "cloud", 150, 92, 0.9, "#cdb4db"), P("cloud2", "cloud", 400, 110, 0.8, "#b8a9d9"),
      P("bakery", "bakery", 262, 256, 1.2, "#f3e8ff", 5, "BLUEBERRY"),
      P("clock", "clock", 262, 158, 1, "#ffd166"), P("lamp", "lamp", 96, 318, 1, "#ffd166"),
      P("lamp2", "lamp", 436, 318, 1, "#ffd166"), P("tree", "tree", 66, 300, 0.95, "#7b2cbf"),
      P("stall", "stall", 452, 300, 0.95, "#3a86ff"), P("sign", "sign", 150, 356, 1, "#3d2b4f", 0, "DEPOT"),
      P("jar", "jar", 348, 378, 1.05, "#5a189a", 6), P("cake", "cake", 96, 380, 0.9, "#cdb4db", 3),
      P("cat", "cat", 452, 382, 1, "#1d1230"), P("teapot", "teapot", 452, 262, 0.85, "#ffd166"),
      P("bunting", "bunting", 262, 196, 1.25, "#ffd166", 5), P("bird1", "bird", 150, 140, 0.9, "#1d1230", 2),
      P("croissant", "croissant", 238, 386, 1, "#e09a3e"), P("boat", "boat", 60, 398, 0.8, "#5a189a"),
    ],
    diffs: [
      { prop: "clock", x: 262, y: 158, r: 34, label: "The depot clock jumped an hour!", set: { v: 1 } },
      { prop: "star1", x: 80, y: 56, r: 30, label: "The bright star winked out!", set: { hide: true } },
      { prop: "jar", x: 348, y: 378, r: 34, label: "Two blueberries rolled away!", set: { v: 4 } },
      { prop: "lamp2", x: 436, y: 300, r: 34, label: "The right lamp went out!", set: { v: 1 } },
      { prop: "sign", x: 150, y: 356, r: 36, label: "DEPOT now reads DEP0T? No — JAM!", set: { text: "JAM" } },
      { prop: "moon", x: 486, y: 64, r: 36, label: "The moon turned full!", set: { v: 1 } },
      { prop: "teapot", x: 452, y: 262, r: 32, label: "The golden teapot turned silver!", set: { c: "#c0c8d8" } },
    ],
  },
  {
    name: "Pistachio Windmill Bakery", par: 80, mood: "mint morning, flour on the breeze",
    sky: ["#caf0f8", "#d8f3dc"], far: "#95d5b2", ground: "#f4fff6", accent: "#2d6a4f",
    props: [
      P("sun", "sun", 500, 58, 0.85, "#ffd166"), P("cloud1", "cloud", 120, 54, 1, "#ffffff"),
      P("cloud2", "cloud", 330, 44, 0.85, "#ffffff"), P("windmill", "windmill", 128, 232, 1.35, "#fefae0"),
      P("bakery", "bakery", 356, 262, 1.1, "#fafff5", 4, "PISTACHIO"),
      P("tree", "tree", 500, 304, 1, "#74c69d"), P("tree2", "tree", 238, 318, 0.85, "#40916c"),
      P("stall", "stall", 470, 330, 0.8, "#2d6a4f"), P("lamp", "lamp", 292, 330, 1, "#ffd166"),
      P("sign", "sign", 128, 366, 1, "#5f4b32", 0, "FLOUR"), P("cake", "cake", 356, 372, 0.95, "#b7e4c7", 4),
      P("jar", "jar", 238, 382, 1, "#2d6a4f", 5), P("cupcake", "cupcake", 452, 386, 1, "#74c69d"),
      P("bird1", "bird", 240, 96, 1, "#2d6a4f", 2), P("kite", "kite", 420, 120, 0.95, "#e76f51"),
      P("bunting", "bunting", 356, 176, 1.15, "#2d6a4f", 5), P("cat", "cat", 66, 388, 0.95, "#283618"),
      P("teapot", "teapot", 470, 292, 0.8, "#e76f51"), P("croissant", "croissant", 180, 398, 0.95, "#e09a3e"),
      P("balloon", "balloon", 66, 140, 0.8, "#74c69d"),
    ],
    diffs: [
      { prop: "windmill", x: 128, y: 168, r: 42, label: "A windmill sail changed colour!", set: { v: 1 } },
      { prop: "cake", x: 356, y: 372, r: 34, label: "The pistachio cake lost a cherry!", set: { v: 3 } },
      { prop: "sign", x: 128, y: 366, r: 36, label: "FLOUR became SUGAR!", set: { text: "SUGAR" } },
      { prop: "bird1", x: 240, y: 96, r: 32, label: "One bird flew off!", set: { v: 1 } },
      { prop: "balloon", x: 66, y: 140, r: 36, label: "The balloon shrank!", set: { s: 0.58 } },
      { prop: "jar", x: 238, y: 382, r: 32, label: "The nut jar turned amber!", set: { c: "#e76f51" } },
      { prop: "bakery", x: 356, y: 206, r: 40, label: "A bakery window lit up!", set: { v: 5 } },
    ],
  },
  {
    name: "Caramel Balloon Port", par: 75, mood: "amber afternoon, balloons loading",
    sky: ["#ffe5b4", "#ffb703"], far: "#fb8500", ground: "#fff3d6", accent: "#9c6644",
    props: [
      P("sun", "sun", 66, 60, 0.9, "#fb8500"), P("cloud1", "cloud", 280, 50, 1, "#ffffff"),
      P("cloud2", "cloud", 478, 96, 0.85, "#ffe9ec"), P("balloon", "balloon", 150, 138, 1.05, "#d62828"),
      P("balloon2", "balloon", 392, 118, 0.9, "#003049"), P("balloon3", "balloon", 492, 196, 0.75, "#f77f00"),
      P("bakery", "bakery", 272, 272, 1.1, "#fff8e7", 3, "CARAMEL"),
      P("stall", "stall", 96, 312, 0.95, "#9c6644"), P("tree", "tree", 452, 314, 0.95, "#e09a3e"),
      P("lamp", "lamp", 180, 334, 1, "#ffd166"), P("sign", "sign", 368, 352, 1, "#5f4b32", 0, "PORT 3"),
      P("cake", "cake", 96, 272, 0.85, "#ffb703", 3), P("jar", "jar", 452, 376, 1, "#d62828", 4),
      P("teapot", "teapot", 180, 384, 0.9, "#003049"), P("cat", "cat", 300, 388, 0.95, "#432818"),
      P("bunting", "bunting", 272, 188, 1.2, "#d62828", 6), P("bird1", "bird", 300, 96, 0.9, "#432818", 3),
      P("croissant", "croissant", 70, 390, 1, "#b5651d"), P("cupcake", "cupcake", 512, 382, 0.95, "#d62828"),
      P("bell", "bell", 272, 206, 0.9, "#f2a007"),
    ],
    diffs: [
      { prop: "balloon2", x: 392, y: 118, r: 38, label: "The navy balloon turned plum!", set: { c: "#7b2cbf" } },
      { prop: "sign", x: 368, y: 352, r: 36, label: "PORT 3 became PORT 8!", set: { text: "PORT 8" } },
      { prop: "bell", x: 272, y: 206, r: 32, label: "The port bell vanished!", set: { hide: true } },
      { prop: "cake", x: 96, y: 272, r: 34, label: "A cherry appeared on the cake!", set: { v: 4 } },
      { prop: "bird1", x: 300, y: 96, r: 32, label: "A fourth bird joined in!", set: { v: 4 } },
      { prop: "jar", x: 452, y: 376, r: 32, label: "The caramel jar lost a drop!", set: { v: 3 } },
      { prop: "stall", x: 96, y: 282, r: 38, label: "The stall awning turned red!", set: { c: "#d62828" } },
    ],
  },
  {
    name: "Plum Jam Observatory", par: 75, mood: "indigo night, jam under the stars",
    sky: ["#141b3d", "#4a2a6d"], far: "#2c1e4f", ground: "#d9c7ec", accent: "#ffd166",
    props: [
      P("moon", "moon", 78, 62, 1, "#ffe9b8"), P("star1", "star", 200, 44, 0.9, "#ffd166"),
      P("star2", "star", 330, 66, 0.8, "#ffffff"), P("star3", "star", 452, 40, 1, "#ffd166"),
      P("star4", "star", 520, 110, 0.75, "#ffffff"), P("cloud1", "cloud", 260, 96, 0.85, "#6d5a8f"),
      P("dome", "dome", 150, 250, 1.15, "#e8def8"), P("bakery", "bakery", 392, 266, 1.05, "#f6efff", 5, "PLUM JAM"),
      P("lamp", "lamp", 286, 330, 1, "#ffd166"), P("tree", "tree", 60, 318, 0.9, "#5a189a"),
      P("stall", "stall", 500, 316, 0.85, "#7b2cbf"), P("sign", "sign", 150, 362, 1, "#2c1e4f", 0, "STARS"),
      P("jar", "jar", 286, 384, 1, "#7b2cbf", 6), P("cake", "cake", 500, 378, 0.9, "#cdb4db", 3),
      P("cat", "cat", 392, 388, 0.95, "#141b3d"), P("teapot", "teapot", 500, 278, 0.8, "#ffd166"),
      P("bunting", "bunting", 392, 182, 1.1, "#ffd166", 5), P("kite", "kite", 470, 150, 0.85, "#ff8fab"),
      P("cupcake", "cupcake", 76, 388, 0.95, "#9d4edd", 1), P("croissant", "croissant", 210, 396, 0.95, "#e09a3e"),
    ],
    diffs: [
      { prop: "dome", x: 150, y: 196, r: 42, label: "The telescope swung to a new star!", set: { v: 1 } },
      { prop: "star3", x: 452, y: 40, r: 30, label: "The top star went out!", set: { hide: true } },
      { prop: "sign", x: 150, y: 362, r: 36, label: "STARS became MOONS!", set: { text: "MOONS" } },
      { prop: "jar", x: 286, y: 384, r: 32, label: "Two plums left the jar!", set: { v: 4 } },
      { prop: "kite", x: 470, y: 150, r: 34, label: "The night kite turned gold!", set: { c: "#ffd166" } },
      { prop: "lamp", x: 286, y: 312, r: 34, label: "The observatory lamp went dark!", set: { v: 1 } },
      { prop: "cupcake", x: 76, y: 388, r: 34, label: "The cupcake lost its cherry!", set: { v: 0 } },
    ],
  },
  {
    name: "Strawberry Rain Arcade", par: 70, mood: "rose rain over the arcade",
    sky: ["#8ecae6", "#ffb3c8"], far: "#6a9cc6", ground: "#fff0f3", accent: "#d90429",
    props: [
      P("cloud1", "cloud", 110, 56, 1.15, "#ffffff"), P("cloud2", "cloud", 360, 48, 1, "#f1fa8c"),
      P("rainbow", "rainbow", 470, 140, 0.95, "#ff8fab"), P("bird1", "bird", 240, 84, 0.9, "#023047", 2),
      P("bakery", "bakery", 196, 262, 1.15, "#fff5f7", 4, "STRAWBERRY"),
      P("arcade", "arcade", 428, 286, 1.05, "#ffe5ec"), P("stall", "stall", 76, 318, 0.9, "#d90429"),
      P("tree", "tree", 316, 320, 0.9, "#ff8fab"), P("lamp", "lamp", 356, 338, 0.95, "#ffd166"),
      P("sign", "sign", 120, 368, 1, "#6a040f", 0, "RAIN"), P("cake", "cake", 428, 238, 0.85, "#ffb3c8", 4),
      P("jar", "jar", 252, 386, 1, "#d90429", 5), P("teapot", "teapot", 76, 280, 0.85, "#219ebc"),
      P("cat", "cat", 492, 388, 0.95, "#370617"), P("bunting", "bunting", 300, 172, 1.25, "#d90429", 6),
      P("cupcake", "cupcake", 356, 390, 0.95, "#ff8fab", 1), P("croissant", "croissant", 180, 396, 0.95, "#e09a3e"),
      P("kite", "kite", 120, 150, 0.9, "#ffb703"), P("bell", "bell", 300, 222, 0.9, "#f2a007"),
      P("balloon", "balloon", 520, 210, 0.7, "#219ebc"),
    ],
    diffs: [
      { prop: "cloud2", x: 360, y: 48, r: 40, label: "The lemon cloud turned white!", set: { c: "#ffffff" } },
      { prop: "cake", x: 428, y: 238, r: 34, label: "A cherry left the arcade cake!", set: { v: 3 } },
      { prop: "sign", x: 120, y: 368, r: 36, label: "RAIN became SHINE!", set: { text: "SHINE" } },
      { prop: "teapot", x: 76, y: 280, r: 32, label: "The blue teapot turned green!", set: { c: "#2a9d8f" } },
      { prop: "bunting", x: 300, y: 186, r: 40, label: "A bunting flag went missing!", set: { v: 5 } },
      { prop: "cupcake", x: 356, y: 390, r: 34, label: "The cupcake cherry vanished!", set: { v: 0 } },
      { prop: "arcade", x: 428, y: 322, r: 38, label: "An arcade arch went dark!", set: { v: 1 } },
    ],
  },
  {
    name: "Golden Crust Finale", par: 65, mood: "the grand sunset bake-off",
    sky: ["#7b2cbf", "#ff8500"], far: "#9d4edd", ground: "#ffe8c9", accent: "#ffd166",
    props: [
      P("sun", "sun", 280, 108, 1.25, "#ffd166"), P("cloud1", "cloud", 90, 60, 0.95, "#ffc8dd"),
      P("cloud2", "cloud", 470, 56, 0.95, "#ffc8dd"), P("bird1", "bird", 150, 110, 0.9, "#370617", 3),
      P("bird2", "bird", 420, 118, 0.85, "#370617", 2), P("balloon", "balloon", 66, 170, 0.85, "#ffd166"),
      P("balloon2", "balloon", 500, 176, 0.85, "#d90429"), P("bakery", "bakery", 280, 268, 1.25, "#fff8e7", 6, "GOLDEN CRUST"),
      P("windmill", "windmill", 96, 262, 0.95, "#ffe5b4"), P("dome", "dome", 472, 272, 0.9, "#f3e8ff"),
      P("stall", "stall", 150, 332, 0.85, "#d90429"), P("stall2", "stall", 416, 332, 0.85, "#4361ee"),
      P("lamp", "lamp", 212, 344, 0.95, "#ffd166"), P("lamp2", "lamp", 352, 344, 0.95, "#ffd166"),
      P("sign", "sign", 280, 378, 1, "#5f4b32", 0, "FINALE"), P("cake", "cake", 96, 384, 0.9, "#ffd166", 5),
      P("jar", "jar", 180, 392, 0.95, "#d90429", 5), P("teapot", "teapot", 392, 390, 0.85, "#4361ee"),
      P("cat", "cat", 472, 392, 0.9, "#370617"), P("bunting", "bunting", 280, 176, 1.35, "#ffd166", 7),
      P("cupcake", "cupcake", 66, 398, 0.9, "#ff8fab", 1), P("croissant", "croissant", 512, 398, 0.9, "#b5651d"),
      P("bell", "bell", 280, 196, 0.9, "#f2a007"), P("tree", "tree", 150, 300, 0.8, "#ff8fab"),
    ],
    diffs: [
      { prop: "sun", x: 280, y: 108, r: 44, label: "The finale sun lost its rays!", set: { v: 1 } },
      { prop: "cake", x: 96, y: 384, r: 34, label: "A cherry left the golden cake!", set: { v: 4 } },
      { prop: "sign", x: 280, y: 378, r: 36, label: "FINALE became ENCORE!", set: { text: "ENCORE" } },
      { prop: "balloon2", x: 500, y: 176, r: 36, label: "The red balloon turned teal!", set: { c: "#2a9d8f" } },
      { prop: "lamp2", x: 352, y: 326, r: 34, label: "The right lamp went out!", set: { v: 1 } },
      { prop: "bird1", x: 150, y: 110, r: 32, label: "A bird left the sunset flock!", set: { v: 2 } },
      { prop: "bakery", x: 280, y: 208, r: 42, label: "One grand window went dark!", set: { v: 5 } },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);

// Props for one panel: the original as authored, or the twin with the
// night baker's seven changes applied.
export function panelProps(scene, twin) {
  const props = scene.props.map((p) => ({ ...p }));
  if (!twin) return props;
  for (const d of scene.diffs) {
    if (d.add) { props.push({ ...d.add }); continue; }
    const p = props.find((q) => q.id === d.prop);
    if (p && d.set) Object.assign(p, d.set);
  }
  return props.filter((p) => !p.hide);
}
