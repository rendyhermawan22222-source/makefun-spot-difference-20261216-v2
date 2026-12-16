// Tiny WebAudio chimes, baked in code — no sound files, no network.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, at, dur, type = "sine", gain = 0.12) {
  const osc = ctx.createOscillator(), amp = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ctx.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(ctx.currentTime + at); osc.stop(ctx.currentTime + at + dur + 0.02);
}

function ensure() {
  if (muted) return false;
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return false; } }
  if (ctx.state === "suspended") ctx.resume();
  return true;
}

export function chimeFound(streak) {
  if (!ensure()) return;
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16); tone(base * 1.5, 0.07, 0.22);
}
export function buzzMiss() {
  if (!ensure()) return;
  tone(150, 0, 0.2, "square", 0.05); tone(118, 0.05, 0.22, "square", 0.05);
}
export function hintPing() {
  if (!ensure()) return;
  tone(1180, 0, 0.3, "triangle", 0.08);
}
export function fanfareScene() {
  if (!ensure()) return;
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, "triangle", 0.13));
}
