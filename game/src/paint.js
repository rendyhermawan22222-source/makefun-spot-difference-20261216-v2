// All art is drawn in code: sky, cloud ground and every bakery prop.
// drawPanel renders one 560x420 scene; main.js stamps markers on top.
import { PANEL_W, PANEL_H, panelProps } from "./scenes.js";

const INK = "rgba(59,32,74,.85)";
let skyTop = "#3a2a6d"; // remembered so the crescent moon can bite with sky colour

function circle(g, x, y, r, fill) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
}
function ellipse(g, x, y, rx, ry, fill) {
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
}
function roundRect(g, x, y, w, h, r, fill) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
}
function outline(g, w = 2.5) { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); }
function line(g, x1, y1, x2, y2, colour, w = 3) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
  g.lineWidth = w; g.strokeStyle = colour; g.lineCap = "round"; g.stroke();
}

function drawSky(g, scene) {
  const grad = g.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, scene.sky[0]); grad.addColorStop(1, scene.sky[1]);
  g.fillStyle = grad; g.fillRect(0, 0, PANEL_W, PANEL_H);
  // distant floating islands with tiny rooftops
  for (const [x, y, s] of [[70, 210, 0.8], [470, 225, 0.7], [300, 190, 0.55]]) {
    ellipse(g, x, y, 58 * s, 15 * s, scene.far);
    g.beginPath(); g.moveTo(x - 34 * s, y + 8 * s); g.lineTo(x, y + 42 * s); g.lineTo(x + 34 * s, y + 8 * s);
    g.closePath(); g.fillStyle = scene.far; g.fill();
    roundRect(g, x - 14 * s, y - 26 * s, 28 * s, 20 * s, 3, scene.far);
    g.beginPath(); g.moveTo(x - 18 * s, y - 24 * s); g.lineTo(x, y - 40 * s); g.lineTo(x + 18 * s, y - 24 * s);
    g.closePath(); g.fill();
  }
  // cloud ground the bakery stands on
  g.fillStyle = scene.ground;
  g.beginPath(); g.moveTo(0, PANEL_H);
  for (let x = 0; x <= PANEL_W; x += 40) g.arc(x + 20, 402, 34, Math.PI, 0);
  g.lineTo(PANEL_W, PANEL_H); g.closePath(); g.fill();
  ellipse(g, 90, 414, 120, 16, "rgba(255,255,255,.55)");
  ellipse(g, 430, 416, 140, 15, "rgba(255,255,255,.45)");
}

const painters = {
  sun(g, p) {
    if (p.v !== 1) for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(g, p.x + Math.cos(a) * 34 * p.s, p.y + Math.sin(a) * 34 * p.s,
        p.x + Math.cos(a) * 48 * p.s, p.y + Math.sin(a) * 48 * p.s, p.c, 5);
    }
    circle(g, p.x, p.y, 30 * p.s, p.c); outline(g);
    circle(g, p.x - 9 * p.s, p.y - 4 * p.s, 3.4, INK); circle(g, p.x + 9 * p.s, p.y - 4 * p.s, 3.4, INK);
    g.beginPath(); g.arc(p.x, p.y + 4 * p.s, 11 * p.s, 0.15 * Math.PI, 0.85 * Math.PI); outline(g, 3);
  },
  moon(g, p) {
    circle(g, p.x, p.y, 28 * p.s, p.c); outline(g);
    if (p.v !== 1) { // crescent: a sky-coloured disc takes the bite
      circle(g, p.x + 15 * p.s, p.y - 8 * p.s, 23 * p.s, skyTop);
      g.beginPath(); g.arc(p.x, p.y, 28 * p.s, 0.6, 5.4); outline(g);
    } else {
      circle(g, p.x - 10 * p.s, p.y - 6 * p.s, 5 * p.s, "rgba(180,140,60,.5)");
      circle(g, p.x + 8 * p.s, p.y + 10 * p.s, 4 * p.s, "rgba(180,140,60,.5)");
    }
  },
  star(g, p) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = (i % 2 ? 8 : 19) * p.s, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath(); g.fillStyle = p.c; g.fill(); outline(g, 2);
  },
  cloud(g, p) {
    g.fillStyle = p.c;
    for (const [dx, dy, r] of [[-34, 6, 20], [-12, -6, 27], [14, -8, 24], [36, 6, 19], [0, 10, 26]])
      circle(g, p.x + dx * p.s, p.y + dy * p.s, r * p.s, p.c);
    ellipse(g, p.x, p.y + 14 * p.s, 52 * p.s, 13 * p.s, p.c);
  },
  bird(g, p) {
    for (let i = 0; i < p.v; i++) {
      const x = p.x + (i - (p.v - 1) / 2) * 34 * p.s, y = p.y + (i % 2) * 12 * p.s;
      g.beginPath(); g.arc(x - 10 * p.s, y, 11 * p.s, Math.PI * 1.15, Math.PI * 1.95);
      g.arc(x + 10 * p.s, y, 11 * p.s, Math.PI * 1.05, Math.PI * 1.85);
      g.lineWidth = 3.5; g.strokeStyle = p.c; g.lineCap = "round"; g.stroke();
    }
  },
  balloon(g, p) {
    ellipse(g, p.x, p.y - 22 * p.s, 30 * p.s, 37 * p.s, p.c); outline(g);
    g.save(); g.beginPath(); g.ellipse(p.x, p.y - 22 * p.s, 30 * p.s, 37 * p.s, 0, 0, Math.PI * 2); g.clip();
    ellipse(g, p.x, p.y - 22 * p.s, 13 * p.s, 38 * p.s, "rgba(255,255,255,.75)");
    g.restore();
    line(g, p.x - 12 * p.s, p.y + 12 * p.s, p.x - 8 * p.s, p.y + 30 * p.s, INK, 2);
    line(g, p.x + 12 * p.s, p.y + 12 * p.s, p.x + 8 * p.s, p.y + 30 * p.s, INK, 2);
    roundRect(g, p.x - 11 * p.s, p.y + 30 * p.s, 22 * p.s, 16 * p.s, 3, "#8a4b2a"); outline(g, 2);
  },
  kite(g, p) {
    const f = p.v === 1 ? -1 : 1;
    g.beginPath();
    g.moveTo(p.x, p.y - 30 * p.s); g.lineTo(p.x + 22 * p.s * f, p.y);
    g.lineTo(p.x, p.y + 34 * p.s); g.lineTo(p.x - 22 * p.s * f, p.y); g.closePath();
    g.fillStyle = p.c; g.fill(); outline(g);
    line(g, p.x, p.y - 30 * p.s, p.x, p.y + 34 * p.s, "rgba(255,255,255,.8)", 2.5);
    g.beginPath(); g.moveTo(p.x, p.y + 34 * p.s);
    g.quadraticCurveTo(p.x + 16 * p.s * f, p.y + 52 * p.s, p.x + 4 * p.s * f, p.y + 68 * p.s);
    g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    for (let i = 1; i <= 3; i++)
      circle(g, p.x + (4 + i * 3) * p.s * f, p.y + (40 + i * 9) * p.s, 4.5 * p.s, i % 2 ? "#ffd166" : "#ffffff");
  },
  rainbow(g, p) {
    const bands = p.v === 1 ? ["#ffb703", "#8ecae6", "#95d5b2"] : ["#ff5d8f", "#ffb703", "#8ecae6", "#95d5b2"];
    bands.forEach((c, i) => {
      g.beginPath(); g.arc(p.x, p.y + 40 * p.s, (78 - i * 13) * p.s, Math.PI, 0);
      g.lineWidth = 12 * p.s; g.strokeStyle = c; g.stroke();
    });
  },
  bakery(g, p) {
    const w = 150 * p.s, h = 118 * p.s, x = p.x - w / 2, y = p.y - h / 2;
    // chimney with three smoke puffs
    roundRect(g, p.x + w * 0.3, y - 34 * p.s, 18 * p.s, 40 * p.s, 3, "#b5651d"); outline(g, 2);
    for (let i = 0; i < 3; i++) circle(g, p.x + w * 0.3 + 9 * p.s + i * 10 * p.s, y - 46 * p.s - i * 15 * p.s, (8 + i * 3) * p.s, "rgba(255,255,255,.9)");
    roundRect(g, x, y, w, h, 8, p.c); outline(g, 3);
    // roof
    g.beginPath(); g.moveTo(x - 14 * p.s, y + 4 * p.s); g.lineTo(p.x, y - 52 * p.s); g.lineTo(x + w + 14 * p.s, y + 4 * p.s);
    g.closePath(); g.fillStyle = "#a03d63"; g.fill(); outline(g, 3);
    circle(g, p.x, y - 52 * p.s, 7 * p.s, "#ffd166"); outline(g, 2);
    // sign board
    roundRect(g, p.x - 62 * p.s, y + 12 * p.s, 124 * p.s, 26 * p.s, 12 * p.s, "#5b2a63"); outline(g, 2);
    g.fillStyle = "#ffe9b8"; g.textAlign = "center"; g.textBaseline = "middle";
    const fit = Math.min(15 * p.s, 112 * p.s / Math.max(1, p.text.length * 0.66));
    g.font = `bold ${Math.max(10, fit)}px Georgia, serif`;
    g.fillText(p.text, p.x, y + 26 * p.s);
    // six windows, p.v of them lit
    for (let i = 0; i < 6; i++) {
      const wx = x + 16 * p.s + (i % 3) * 46 * p.s, wy = y + 50 * p.s + Math.floor(i / 3) * 36 * p.s;
      roundRect(g, wx, wy, 30 * p.s, 28 * p.s, 12 * p.s, i < p.v ? "#ffd166" : "#4a3a63"); outline(g, 2);
      line(g, wx + 15 * p.s, wy + 2, wx + 15 * p.s, wy + 26 * p.s, INK, 2);
    }
    // door
    roundRect(g, p.x - 15 * p.s, y + h - 44 * p.s, 30 * p.s, 44 * p.s, 14 * p.s, "#8a4b2a"); outline(g, 2);
    circle(g, p.x + 8 * p.s, y + h - 22 * p.s, 3, "#ffd166");
  },
  stall(g, p) {
    const w = 92 * p.s;
    roundRect(g, p.x - w / 2, p.y - 6 * p.s, w, 44 * p.s, 4, "#fff3d6"); outline(g, 2.5);
    for (let i = 0; i < 4; i++) circle(g, p.x - 30 * p.s + i * 20 * p.s, p.y + 14 * p.s, 8 * p.s, ["#ff8fab", "#ffd166", "#95d5b2", "#8ecae6"][i]);
    // striped awning
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      const ax = p.x - w / 2 - 8 * p.s + i * (w + 16 * p.s) / 6;
      g.moveTo(ax, p.y - 34 * p.s); g.lineTo(ax + (w + 16 * p.s) / 6, p.y - 34 * p.s);
      g.lineTo(ax + (w + 16 * p.s) / 6 - 4 * p.s, p.y - 8 * p.s); g.lineTo(ax + 4 * p.s, p.y - 8 * p.s);
      g.closePath(); g.fillStyle = i % 2 ? "#ffffff" : p.c; g.fill(); outline(g, 1.8);
    }
    line(g, p.x - w / 2 + 4, p.y - 8 * p.s, p.x - w / 2 + 4, p.y + 38 * p.s, INK, 3);
    line(g, p.x + w / 2 - 4, p.y - 8 * p.s, p.x + w / 2 - 4, p.y + 38 * p.s, INK, 3);
  },
  windmill(g, p) {
    g.beginPath(); g.moveTo(p.x - 30 * p.s, p.y + 78 * p.s); g.lineTo(p.x - 16 * p.s, p.y - 30 * p.s);
    g.lineTo(p.x + 16 * p.s, p.y - 30 * p.s); g.lineTo(p.x + 30 * p.s, p.y + 78 * p.s); g.closePath();
    g.fillStyle = p.c; g.fill(); outline(g, 3);
    roundRect(g, p.x - 11 * p.s, p.y + 40 * p.s, 22 * p.s, 38 * p.s, 10 * p.s, "#8a4b2a"); outline(g, 2);
    circle(g, p.x, p.y + 6 * p.s, 10 * p.s, "#ffd166"); outline(g, 2);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.5, ex = p.x + Math.cos(a) * 58 * p.s, ey = p.y - 44 * p.s + Math.sin(a) * 58 * p.s;
      line(g, p.x, p.y - 44 * p.s, ex, ey, INK, 4);
      g.save(); g.translate(ex, ey); g.rotate(a + Math.PI / 2);
      roundRect(g, -9 * p.s, -26 * p.s, 18 * p.s, 30 * p.s, 4, p.v === 1 && i === 0 ? "#e76f51" : "#ffffff");
      outline(g, 2); g.restore();
    }
    circle(g, p.x, p.y - 44 * p.s, 8 * p.s, "#a03d63"); outline(g, 2);
  },
  dome(g, p) {
    roundRect(g, p.x - 52 * p.s, p.y - 6 * p.s, 104 * p.s, 66 * p.s, 6, p.c); outline(g, 3);
    g.beginPath(); g.arc(p.x, p.y - 6 * p.s, 54 * p.s, Math.PI, 0); g.closePath();
    g.fillStyle = "#8ecae6"; g.fill(); outline(g, 3);
    const a = p.v === 1 ? -0.35 : -0.95; // telescope angle
    g.save(); g.translate(p.x, p.y - 34 * p.s); g.rotate(a);
    roundRect(g, 0, -8 * p.s, 74 * p.s, 16 * p.s, 7 * p.s, "#ffd166"); outline(g, 2.5);
    roundRect(g, 62 * p.s, -11 * p.s, 14 * p.s, 22 * p.s, 4, "#a03d63"); outline(g, 2);
    g.restore();
    for (let i = 0; i < 3; i++) {
      roundRect(g, p.x - 38 * p.s + i * 30 * p.s, p.y + 16 * p.s, 20 * p.s, 26 * p.s, 9 * p.s, "#ffd166"); outline(g, 2);
    }
  },
  arcade(g, p) {
    roundRect(g, p.x - 66 * p.s, p.y - 58 * p.s, 132 * p.s, 116 * p.s, 10, p.c); outline(g, 3);
    g.beginPath(); g.moveTo(p.x - 74 * p.s, p.y - 56 * p.s); g.lineTo(p.x, p.y - 92 * p.s); g.lineTo(p.x + 74 * p.s, p.y - 56 * p.s);
    g.closePath(); g.fillStyle = "#d90429"; g.fill(); outline(g, 3);
    for (let i = 0; i < 3; i++) {
      const ax = p.x - 48 * p.s + i * 36 * p.s;
      roundRect(g, ax, p.y - 34 * p.s, 28 * p.s, 88 * p.s, 14 * p.s,
        p.v === 1 && i === 2 ? "#4a3a63" : "#ffd166");
      outline(g, 2.5);
    }
  },
  tree(g, p) {
    roundRect(g, p.x - 6 * p.s, p.y + 6 * p.s, 12 * p.s, 44 * p.s, 5, "#8a4b2a"); outline(g, 2);
    for (const [dx, dy, r] of [[0, -34, 34], [-28, -12, 25], [28, -12, 25], [0, -6, 28]])
      { circle(g, p.x + dx * p.s, p.y + dy * p.s, r * p.s, p.c); }
    for (const [dx, dy] of [[-20, -30], [14, -44], [26, -8], [-8, -14], [4, -26]])
      circle(g, p.x + dx * p.s, p.y + dy * p.s, 5.5 * p.s, "#d90429");
  },
  lamp(g, p) {
    line(g, p.x, p.y + 44 * p.s, p.x, p.y - 30 * p.s, INK, 5);
    if (p.v !== 1) { circle(g, p.x, p.y - 40 * p.s, 26 * p.s, "rgba(255,209,102,.35)"); }
    circle(g, p.x, p.y - 40 * p.s, 13 * p.s, p.v === 1 ? "#6d6875" : p.c); outline(g, 2.5);
    g.beginPath(); g.moveTo(p.x - 16 * p.s, p.y - 48 * p.s); g.lineTo(p.x, p.y - 64 * p.s); g.lineTo(p.x + 16 * p.s, p.y - 48 * p.s);
    g.closePath(); g.fillStyle = "#5b2a63"; g.fill(); outline(g, 2);
    ellipse(g, p.x, p.y + 46 * p.s, 14 * p.s, 4 * p.s, INK);
  },
  sign(g, p) {
    line(g, p.x, p.y + 34 * p.s, p.x, p.y - 6 * p.s, "#5f4b32", 6);
    roundRect(g, p.x - 46 * p.s, p.y - 34 * p.s, 92 * p.s, 34 * p.s, 8, p.c); outline(g, 2.5);
    g.fillStyle = "#ffe9b8"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `bold ${17 * p.s}px Georgia, serif`; g.fillText(p.text, p.x, p.y - 16 * p.s);
  },
  clock(g, p) {
    circle(g, p.x, p.y, 30 * p.s, "#fff7e8"); outline(g, 4);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      circle(g, p.x + Math.cos(a) * 24 * p.s, p.y + Math.sin(a) * 24 * p.s, 2.2, INK);
    }
    const hour = p.v === 1 ? 8 : 7;
    line(g, p.x, p.y, p.x + Math.cos((hour / 12) * Math.PI * 2 - Math.PI / 2) * 15 * p.s,
      p.y + Math.sin((hour / 12) * Math.PI * 2 - Math.PI / 2) * 15 * p.s, INK, 4.5);
    line(g, p.x, p.y, p.x, p.y - 22 * p.s, "#a03d63", 3.5);
    circle(g, p.x, p.y, 4, "#a03d63");
  },
  bell(g, p) {
    line(g, p.x - 26 * p.s, p.y - 30 * p.s, p.x + 26 * p.s, p.y - 30 * p.s, INK, 5);
    g.beginPath(); g.arc(p.x, p.y - 4 * p.s, 22 * p.s, Math.PI, 0);
    g.lineTo(p.x + 26 * p.s, p.y + 16 * p.s); g.lineTo(p.x - 26 * p.s, p.y + 16 * p.s); g.closePath();
    g.fillStyle = p.c; g.fill(); outline(g, 2.5);
    circle(g, p.x, p.y + 22 * p.s, 6 * p.s, "#a03d63"); outline(g, 2);
  },
  bunting(g, p) {
    const w = 190 * p.s, cols = ["#ff5d8f", "#ffd166", "#8ecae6", "#95d5b2", "#ff8fab", "#cdb4db", "#ffb703"];
    g.beginPath(); g.moveTo(p.x - w / 2, p.y - 16 * p.s);
    g.quadraticCurveTo(p.x, p.y + 22 * p.s, p.x + w / 2, p.y - 16 * p.s);
    g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    for (let i = 0; i < p.v; i++) {
      const t = (i + 0.5) / p.v, x = p.x - w / 2 + t * w;
      const y = p.y - 16 * p.s + Math.sin(t * Math.PI) * 26 * p.s;
      g.beginPath(); g.moveTo(x - 13 * p.s, y); g.lineTo(x + 13 * p.s, y); g.lineTo(x, y + 26 * p.s);
      g.closePath(); g.fillStyle = cols[i % cols.length]; g.fill(); outline(g, 1.8);
    }
  },
  cake(g, p) {
    ellipse(g, p.x, p.y + 26 * p.s, 42 * p.s, 9 * p.s, "#e8def8"); outline(g, 2);
    roundRect(g, p.x - 34 * p.s, p.y - 2 * p.s, 68 * p.s, 28 * p.s, 6, "#fff3d6"); outline(g, 2.5);
    roundRect(g, p.x - 26 * p.s, p.y - 26 * p.s, 52 * p.s, 26 * p.s, 6, p.c); outline(g, 2.5);
    for (let i = 0; i < p.v; i++) {
      const cx = p.x + (i - (p.v - 1) / 2) * 17 * p.s;
      circle(g, cx, p.y - 32 * p.s, 7 * p.s, "#d90429"); outline(g, 1.8);
      line(g, cx, p.y - 38 * p.s, cx + 4 * p.s, p.y - 46 * p.s, "#2d6a4f", 2);
    }
  },
  cupcake(g, p) {
    g.beginPath(); g.moveTo(p.x - 22 * p.s, p.y); g.lineTo(p.x + 22 * p.s, p.y);
    g.lineTo(p.x + 15 * p.s, p.y + 30 * p.s); g.lineTo(p.x - 15 * p.s, p.y + 30 * p.s); g.closePath();
    g.fillStyle = "#e09a3e"; g.fill(); outline(g, 2.5);
    for (const dx of [-12, 0, 12]) line(g, p.x + dx * p.s, p.y + 3, p.x + dx * 0.7 * p.s, p.y + 27 * p.s, "#b5651d", 2.5);
    circle(g, p.x - 14 * p.s, p.y - 6 * p.s, 13 * p.s, p.c);
    circle(g, p.x + 14 * p.s, p.y - 6 * p.s, 13 * p.s, p.c);
    circle(g, p.x, p.y - 16 * p.s, 15 * p.s, p.c);
    if (p.v === 1) { circle(g, p.x, p.y - 32 * p.s, 7.5 * p.s, "#d90429"); outline(g, 1.8); }
  },
  teapot(g, p) {
    ellipse(g, p.x, p.y + 6 * p.s, 30 * p.s, 24 * p.s, p.c); outline(g, 2.5);
    g.beginPath(); g.moveTo(p.x - 26 * p.s, p.y); g.quadraticCurveTo(p.x - 46 * p.s, p.y - 8 * p.s, p.x - 44 * p.s, p.y - 24 * p.s);
    g.lineWidth = 8 * p.s; g.strokeStyle = p.c; g.lineCap = "round"; g.stroke();
    g.beginPath(); g.arc(p.x + 32 * p.s, p.y + 2 * p.s, 13 * p.s, -1.2, 1.2);
    g.lineWidth = 6 * p.s; g.strokeStyle = p.c; g.stroke();
    ellipse(g, p.x, p.y - 18 * p.s, 15 * p.s, 7 * p.s, p.c); outline(g, 2);
    circle(g, p.x, p.y - 26 * p.s, 6 * p.s, "#ffd166"); outline(g, 2);
    circle(g, p.x - 8 * p.s, p.y + 6 * p.s, 4.5 * p.s, "rgba(255,255,255,.85)");
    circle(g, p.x + 9 * p.s, p.y + 12 * p.s, 4.5 * p.s, "rgba(255,255,255,.85)");
  },
  croissant(g, p) {
    g.save(); g.translate(p.x, p.y); g.rotate(-0.25);
    for (const [dx, r] of [[-30, 11], [-16, 16], [0, 19], [16, 16], [30, 11]]) {
      ellipse(g, dx * p.s, Math.abs(dx) * 0.32 * p.s, r * p.s, (r - 3) * p.s, p.c); outline(g, 2);
    }
    g.restore();
  },
  jar(g, p) {
    roundRect(g, p.x - 24 * p.s, p.y - 26 * p.s, 48 * p.s, 58 * p.s, 10, "rgba(255,255,255,.55)"); outline(g, 2.5);
    roundRect(g, p.x - 26 * p.s, p.y - 36 * p.s, 52 * p.s, 13 * p.s, 5, "#a03d63"); outline(g, 2);
    const spots = [[-12, 16], [10, 20], [-2, 2], [13, -6], [-14, -8], [2, -16]];
    for (let i = 0; i < Math.min(p.v, 6); i++)
      circle(g, p.x + spots[i][0] * p.s, p.y + spots[i][1] * p.s, 9 * p.s, p.c);
  },
  cat(g, p) {
    ellipse(g, p.x, p.y + 12 * p.s, 24 * p.s, 16 * p.s, p.c);
    circle(g, p.x - 18 * p.s, p.y - 6 * p.s, 14 * p.s, p.c);
    for (const dx of [-27, -10]) {
      g.beginPath(); g.moveTo(p.x + dx * p.s, p.y - 16 * p.s);
      g.lineTo(p.x + (dx + 4) * p.s, p.y - 30 * p.s); g.lineTo(p.x + (dx + 9) * p.s, p.y - 15 * p.s);
      g.closePath(); g.fillStyle = p.c; g.fill();
    }
    g.beginPath(); g.moveTo(p.x + 22 * p.s, p.y + 14 * p.s);
    g.quadraticCurveTo(p.x + 44 * p.s, p.y + 8 * p.s, p.x + 40 * p.s, p.y - 16 * p.s);
    g.lineWidth = 7 * p.s; g.strokeStyle = p.c; g.lineCap = "round"; g.stroke();
    circle(g, p.x - 22 * p.s, p.y - 8 * p.s, 2.6, "#ffd166");
    circle(g, p.x - 13 * p.s, p.y - 8 * p.s, 2.6, "#ffd166");
  },
  boat(g, p) {
    g.beginPath(); g.moveTo(p.x - 40 * p.s, p.y); g.lineTo(p.x + 40 * p.s, p.y);
    g.lineTo(p.x + 26 * p.s, p.y + 20 * p.s); g.lineTo(p.x - 26 * p.s, p.y + 20 * p.s); g.closePath();
    g.fillStyle = p.c; g.fill(); outline(g, 2.5);
    line(g, p.x, p.y, p.x, p.y - 44 * p.s, INK, 3.5);
    g.beginPath(); g.moveTo(p.x + 3 * p.s, p.y - 44 * p.s); g.lineTo(p.x + 30 * p.s, p.y - 6 * p.s);
    g.lineTo(p.x + 3 * p.s, p.y - 6 * p.s); g.closePath(); g.fillStyle = "#ffffff"; g.fill(); outline(g, 2);
  },
};

export function drawPanel(g, scene, twin) {
  skyTop = scene.sky[0];
  drawSky(g, scene);
  // buildings first, then the small props that sit on counters and roofs
  const front = new Set(["clock", "bell", "bunting", "teapot", "cake", "jar", "cupcake", "cat", "croissant", "sign", "lamp"]);
  const props = panelProps(scene, twin).slice()
    .sort((a, b) => (front.has(a.type) ? 1000 : 0) + a.y - ((front.has(b.type) ? 1000 : 0) + b.y));
  for (const p of props) if (painters[p.type]) painters[p.type](g, p);
  // soft vignette so both panels share one mood
  const v = g.createRadialGradient(280, 200, 240, 280, 210, 460);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(43,20,64,.22)");
  g.fillStyle = v; g.fillRect(0, 0, PANEL_W, PANEL_H);
}
