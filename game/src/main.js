// Cloud Bakery Twins — game state, input, markers, magnifier and scoring.
// Score: 100 x streak per find, hint -40, wrong click -25 and streak reset.
// Stars per scene: beat par for 3, par x1.6 for 2, finish at all for 1.
import { SCENES, PANEL_W, PANEL_H, TOTAL_DIFFS } from "./scenes.js";
import { drawPanel } from "./paint.js";
import { chimeFound, buzzMiss, hintPing, fanfareScene, setMuted, isMuted } from "./audio.js";

const $ = (id) => document.getElementById(id);
const canvas = $("board"), g = canvas.getContext("2d");
const PANELS = [{ x: 10, y: 10 }, { x: 590, y: 10 }];

const state = {
  scene: 0, found: new Set(), hints: 3, streak: 0, bestStreak: 0,
  score: 0, misses: 0, elapsed: 0, running: true, finished: false,
  stars: Array(SCENES.length).fill(0), done: Array(SCENES.length).fill(false),
  totalFound: 0, lens: false, mouse: null, ring: { side: 1, x: 280, y: 210 },
  hintMark: null, missMark: null, particles: [], toastTimer: 0,
};
let panelArt = [null, null];

function renderPanelArt() {
  panelArt = [false, true].map((twin) => {
    const c = document.createElement("canvas");
    c.width = PANEL_W; c.height = PANEL_H;
    drawPanel(c.getContext("2d"), SCENES[state.scene], twin);
    return c;
  });
}

function fmt(sec) {
  sec = Math.max(0, Math.floor(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function toast(text, bad = false) {
  const el = $("toast");
  el.textContent = text;
  el.className = "show" + (bad ? " bad" : "");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => { el.className = ""; }, 2400);
}

function buildSceneStrip() {
  const strip = $("scene-strip");
  strip.innerHTML = "";
  SCENES.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "scene-chip" + (i === state.scene ? " active" : "") + (state.done[i] ? " done" : "");
    const stars = state.stars[i] ? "★★★".slice(0, state.stars[i]) + "☆☆☆".slice(0, 3 - state.stars[i]) : "☆☆☆";
    b.innerHTML = `<b>${i + 1}. ${s.name}</b><span class="stars">${stars}</span> 7 differences · par ${fmt(s.par)}`;
    b.title = s.mood;
    b.onclick = () => loadScene(i);
    strip.appendChild(b);
  });
}

function refreshHud() {
  const scene = SCENES[state.scene], left = scene.diffs.length - state.found.size;
  $("found-count").textContent = `${state.found.size} / ${scene.diffs.length}`;
  $("remain-count").textContent = left === 0 ? "scene complete!" : `${left} still hiding`;
  $("clock").textContent = fmt(state.elapsed);
  $("par").textContent = `par ${fmt(scene.par)} · ${scene.mood}`;
  $("stat-clock").className = "stat" + (state.elapsed > scene.par ? " urgent" : "");
  $("streak").textContent = `×${Math.max(1, state.streak)}`;
  $("streak-note").textContent = state.streak >= 3 ? "on fire, baker!" : "finds in a row";
  $("score").textContent = state.score;
  $("hints-left").textContent = `(${state.hints} left, −40)`;
  $("scene-title").textContent = `Scene ${state.scene + 1} · ${scene.name}`;
  $("label-right").textContent = `TWIN BAKERY — ${left} OF 7 LEFT`;
}

function loadScene(i) {
  state.scene = i;
  state.found = new Set(); state.hints = 3; state.streak = 0;
  state.misses = 0; state.elapsed = 0; state.running = true; state.finished = false;
  state.hintMark = null; state.missMark = null; state.particles = [];
  $("overlay").hidden = true;
  renderPanelArt(); buildSceneStrip(); refreshHud();
}

function burst(x, y, colour) {
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130;
    state.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50, life: 0.75, colour });
  }
}

function completeScene() {
  const scene = SCENES[state.scene];
  state.running = false; state.finished = true;
  const timeBonus = Math.max(0, Math.round((scene.par * 1.6 - state.elapsed) * 2));
  state.score += timeBonus;
  const stars = state.elapsed <= scene.par && state.misses <= 2 ? 3
    : state.elapsed <= scene.par * 1.6 ? 2 : 1;
  state.stars[state.scene] = Math.max(state.stars[state.scene], stars);
  state.done[state.scene] = true;
  fanfareScene(); buildSceneStrip(); refreshHud();
  const allDone = state.done.every(Boolean);
  $("overlay-title").textContent = allDone ? "🏆 Master of the Twin Bakeries!" : `Scene ${state.scene + 1} complete!`;
  $("overlay-body").innerHTML = allDone
    ? `All <b>${TOTAL_DIFFS} differences</b> found across 8 scenes.<br>Final score <b>${state.score}</b> · best streak ×${state.bestStreak} · ${state.stars.reduce((a, b) => a + b, 0)} of 24 stars.<br>The night baker surrenders the recipe book!`
    : `All 7 differences found in <b>${fmt(state.elapsed)}</b> (par ${fmt(scene.par)}), ` +
      `${state.misses} wrong click${state.misses === 1 ? "" : "s"}, time bonus <b>+${timeBonus}</b>.<br>` +
      `Running total: <b>${state.totalFound} of ${TOTAL_DIFFS}</b> differences · score <b>${state.score}</b>.`;
  $("overlay-stars").textContent = "★★★".slice(0, stars) + "☆☆☆".slice(0, 3 - stars);
  $("overlay-next").textContent = allDone ? "Play again from scene 1" : "Next scene →";
  setTimeout(() => { $("overlay").hidden = false; }, 650);
}

// Mark a point (panel coordinates, either side). Returns "found" | "miss" | "again".
function markAt(side, x, y) {
  if (state.finished) return "again";
  const scene = SCENES[state.scene];
  let best = -1, bestDist = 1e9;
  scene.diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < Math.max(d.r, 30) && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0 && state.found.has(best)) { toast("Already found that one!"); return "again"; }
  if (best >= 0) {
    state.found.add(best);
    state.totalFound++;
    state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 * state.streak;
    state.score += gained;
    if (state.hintMark && state.hintMark.index === best) state.hintMark = null;
    chimeFound(state.streak);
    toast(`✓ ${scene.diffs[best].label} +${gained}`);
    for (const p of PANELS) burst(p.x + scene.diffs[best].x, p.y + scene.diffs[best].y, "#8ef0b3");
    refreshHud();
    if (state.found.size === scene.diffs.length) completeScene();
    return "found";
  }
  state.misses++; state.streak = 0; state.score = Math.max(0, state.score - 25);
  state.missMark = { side, x, y, until: performance.now() + 700 };
  buzzMiss(); toast("✗ No difference there — −25, streak broken", true);
  refreshHud();
  return "miss";
}

function useHint() {
  if (state.finished) return null;
  const scene = SCENES[state.scene];
  const left = scene.diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!left.length) return null;
  if (state.hints <= 0) { toast("No hints left in this scene!", true); return null; }
  state.hints--; state.score = Math.max(0, state.score - 40);
  const index = left[Math.floor(Math.random() * left.length)];
  state.hintMark = { index, until: performance.now() + 2600 };
  hintPing(); toast("💡 The brass ring pulses where a change hides (−40)");
  refreshHud();
  return index;
}

function drawMarker(cx, cy, n, colour = "#22c55e") {
  g.beginPath(); g.arc(cx, cy, 27, 0, Math.PI * 2);
  g.lineWidth = 5; g.strokeStyle = colour; g.stroke();
  g.beginPath(); g.arc(cx, cy, 27, 0, Math.PI * 2);
  g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,.9)"; g.stroke();
  g.beginPath(); g.arc(cx + 24, cy - 24, 13, 0, Math.PI * 2);
  g.fillStyle = colour; g.fill(); g.lineWidth = 2.5; g.strokeStyle = "#fff"; g.stroke();
  g.fillStyle = "#fff"; g.font = "bold 15px Verdana, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), cx + 24, cy - 23);
}

function draw(now, dt) {
  g.clearRect(0, 0, canvas.width, canvas.height);
  const scene = SCENES[state.scene];
  PANELS.forEach((p, side) => {
    g.save();
    g.beginPath(); g.roundRect(p.x, p.y, PANEL_W, PANEL_H, 12); g.clip();
    g.drawImage(panelArt[side], p.x, p.y);
    g.restore();
    g.beginPath(); g.roundRect(p.x, p.y, PANEL_W, PANEL_H, 12);
    g.lineWidth = 3; g.strokeStyle = "rgba(255,247,232,.85)"; g.stroke();
  });
  // centre badge with the remaining count
  const left = scene.diffs.length - state.found.size;
  g.beginPath(); g.arc(580, 220, 30, 0, Math.PI * 2);
  g.fillStyle = "#5b2a63"; g.fill(); g.lineWidth = 3.5; g.strokeStyle = "#ffd166"; g.stroke();
  g.fillStyle = "#ffe9b8"; g.font = "bold 24px Georgia, serif";
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(left), 580, 214);
  g.font = "9px Verdana, sans-serif"; g.fillText("LEFT", 580, 234);

  let n = 0;
  scene.diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    n++;
    for (const p of PANELS) drawMarker(p.x + d.x, p.y + d.y, n);
  });
  if (state.hintMark && now < state.hintMark.until) {
    const d = scene.diffs[state.hintMark.index];
    const pulse = 34 + Math.sin(now / 130) * 9;
    for (const p of PANELS) {
      g.beginPath(); g.arc(p.x + d.x, p.y + d.y, pulse, 0, Math.PI * 2);
      g.lineWidth = 4; g.setLineDash([8, 6]); g.strokeStyle = "#ffd166"; g.stroke(); g.setLineDash([]);
    }
  } else state.hintMark = null;
  if (state.missMark && now < state.missMark.until) {
    const p = PANELS[state.missMark.side], { x, y } = state.missMark;
    g.lineWidth = 6; g.strokeStyle = "#ef4444"; g.lineCap = "round";
    g.beginPath();
    g.moveTo(p.x + x - 15, p.y + y - 15); g.lineTo(p.x + x + 15, p.y + y + 15);
    g.moveTo(p.x + x + 15, p.y + y - 15); g.lineTo(p.x + x - 15, p.y + y + 15);
    g.stroke();
  } else state.missMark = null;

  // keyboard brass ring
  const rp = PANELS[state.ring.side];
  g.beginPath(); g.arc(rp.x + state.ring.x, rp.y + state.ring.y, 24, 0, Math.PI * 2);
  g.lineWidth = 3.5; g.strokeStyle = "rgba(242,160,7,.95)"; g.stroke();
  g.beginPath(); g.arc(rp.x + state.ring.x, rp.y + state.ring.y, 3, 0, Math.PI * 2);
  g.fillStyle = "rgba(242,160,7,.95)"; g.fill();

  state.particles = state.particles.filter((pt) => (pt.life -= dt) > 0);
  for (const pt of state.particles) {
    pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 260 * dt;
    g.globalAlpha = Math.min(1, pt.life * 1.6);
    g.beginPath(); g.arc(pt.x, pt.y, 4, 0, Math.PI * 2); g.fillStyle = pt.colour; g.fill();
  }
  g.globalAlpha = 1;

  if (state.lens && state.mouse) drawLens(state.mouse.x, state.mouse.y);
}

function drawLens(mx, my) {
  const side = mx < 580 ? 0 : 1, p = PANELS[side];
  const lx = Math.min(Math.max(mx - p.x, 0), PANEL_W), ly = Math.min(Math.max(my - p.y, 0), PANEL_H);
  const R = 82, zoom = 2.1, src = (R * 2) / zoom;
  g.save();
  g.beginPath(); g.arc(mx, my, R, 0, Math.PI * 2); g.clip();
  g.fillStyle = "#fff"; g.fillRect(mx - R, my - R, R * 2, R * 2);
  g.drawImage(panelArt[side], lx - src / 2, ly - src / 2, src, src, mx - R, my - R, R * 2, R * 2);
  g.restore();
  g.beginPath(); g.arc(mx, my, R, 0, Math.PI * 2);
  g.lineWidth = 6; g.strokeStyle = "#f2a007"; g.stroke();
  g.beginPath(); g.moveTo(mx + R * 0.72, my + R * 0.72); g.lineTo(mx + R * 1.25, my + R * 1.25);
  g.lineWidth = 13; g.strokeStyle = "#8a4b2a"; g.lineCap = "round"; g.stroke();
}

function canvasPoint(ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * canvas.width / r.width, y: (ev.clientY - r.top) * canvas.height / r.height };
}
function panelPoint(pt) {
  const side = pt.x < 580 ? 0 : 1, p = PANELS[side];
  return { side, x: pt.x - p.x, y: pt.y - p.y };
}

canvas.addEventListener("click", (ev) => {
  const q = panelPoint(canvasPoint(ev));
  if (q.x < 0 || q.x > PANEL_W || q.y < 0 || q.y > PANEL_H) return;
  state.ring = { side: q.side, x: q.x, y: q.y };
  markAt(q.side, q.x, q.y);
});
canvas.addEventListener("mousemove", (ev) => { state.mouse = canvasPoint(ev); });
canvas.addEventListener("mouseleave", () => { state.mouse = null; });

function toggleLens() {
  state.lens = !state.lens;
  $("btn-lens").className = state.lens ? "on" : "";
  toast(state.lens ? "🔍 Magnifier on — hover either picture" : "Magnifier off");
}
$("btn-hint").onclick = useHint;
$("btn-lens").onclick = toggleLens;
$("btn-restart").onclick = () => loadScene(state.scene);
$("btn-sound").onclick = (ev) => {
  setMuted(!isMuted());
  ev.currentTarget.textContent = isMuted() ? "🔕 Sound off" : "🔔 Sound on";
};
$("overlay-next").onclick = () => {
  if (state.done.every(Boolean)) {
    state.score = 0; state.totalFound = 0; state.bestStreak = 0;
    state.stars.fill(0); state.done.fill(false);
    loadScene(0);
  } else loadScene((state.scene + 1) % SCENES.length);
};

window.addEventListener("keydown", (ev) => {
  const step = ev.shiftKey ? 42 : 14, ring = state.ring;
  const k = ev.key.toLowerCase();
  if (k === "arrowleft") ring.x -= step;
  else if (k === "arrowright") ring.x += step;
  else if (k === "arrowup") ring.y -= step;
  else if (k === "arrowdown") ring.y += step;
  else if (k === "tab") { ring.side = 1 - ring.side; }
  else if (k === "enter" || k === " ") { markAt(ring.side, ring.x, ring.y); }
  else if (k === "h") useHint();
  else if (k === "m") toggleLens();
  else if (k === "r") loadScene(state.scene);
  else if (/^[1-8]$/.test(k)) loadScene(Number(k) - 1);
  else return;
  ring.x = Math.min(Math.max(ring.x, 8), PANEL_W - 8);
  ring.y = Math.min(Math.max(ring.y, 8), PANEL_H - 8);
  ev.preventDefault();
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (state.running) { state.elapsed += dt; refreshHud(); }
  draw(now, dt);
  requestAnimationFrame(frame);
}

const params = new URLSearchParams(location.search);
loadScene(Math.min(7, Math.max(0, (Number(params.get("scene")) || 1) - 1)));
requestAnimationFrame(frame);

// Hooks for automated play-testing (same functions the mouse and keys call).
window.__twins = { state, markAt, useHint, loadScene, toggleLens, SCENES, PANELS };
