// audio.js — the room's own small voice: one oscillator, no files, no network.
let ctx = null;
let quiet = false;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { quiet = true; return null; }
    ctx = new AC();
  }
  return ctx;
}

function ping(freq, dur, gain, type) {
  const a = ac();
  if (!a || quiet) return;
  const t = a.currentTime;
  const osc = a.createOscillator();
  const amp = a.createGain();
  osc.type = type || 'triangle';
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.72), t + dur);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const sfx = {
  step: () => ping(196, 0.09, 0.04, 'sine'),
  pick: () => { ping(523, 0.10, 0.05); setTimeout(() => ping(784, 0.13, 0.04), 70); },
  clunk: () => ping(104, 0.16, 0.06, 'square'),
  pour: () => ping(147, 0.34, 0.035, 'sawtooth'),
  spark: () => { ping(880, 0.06, 0.05, 'square'); setTimeout(() => ping(1320, 0.10, 0.03), 40); },
  lit: () => { ping(262, 0.40, 0.05, 'sine'); setTimeout(() => ping(392, 0.5, 0.04), 120); },
  wave: () => ping(98, 0.6, 0.03, 'sine'),
};
