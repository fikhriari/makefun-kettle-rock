// art.js — the room painted in layers: cold stone, a storm window, warm brass and iron.
// Every shape is drawn from geometry in this file; no image is loaded.
export const W = 1280;
export const H = 800;
export const FLOOR = 520;

// Fixed pseudo-random sequences, built once, so the room never shimmers between frames.
let seed = 20261207;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const STONES = [];
for (let row = 0; row < 10; row++) {
  const y = 6 + row * 54;
  const offset = row % 2 ? 46 : 0;
  for (let x = -60 + offset; x < W; x += 92) {
    STONES.push({ x, y, w: 86 - rand() * 9, h: 48, tone: rand(), warm: rand() });
  }
}
const RAIN = [];
for (let i = 0; i < 90; i++) {
  RAIN.push({ x: 66 + rand() * 288, y: 62 + rand() * 330, len: 6 + rand() * 16, drift: 3 + rand() * 5 });
}
const PLANK = [];
for (let i = 0; i < 14; i++) PLANK.push({ y: FLOOR + i * 22, tone: rand(), split: 40 + rand() * 900 });

function rr(ctx, x, y, w, h, r) {
  const k = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + k, y);
  ctx.arcTo(x + w, y, x + w, y + h, k);
  ctx.arcTo(x + w, y + h, x, y + h, k);
  ctx.arcTo(x, y + h, x, y, k);
  ctx.arcTo(x, y, x + w, y, k);
  ctx.closePath();
}
function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function radial(ctx, x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  return g;
}

// ---------- the shell of the room ----------
function paintWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR);
  g.addColorStop(0, '#101d29');
  g.addColorStop(0.55, '#1f3648');
  g.addColorStop(1, '#16242f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, FLOOR);

  for (const s of STONES) {
    const t = 0.35 + s.tone * 0.35;
    ctx.fillStyle = `rgba(${34 + s.warm * 20},${54 + s.warm * 20},${70 + s.warm * 18},${t})`;
    rr(ctx, s.x, s.y, s.w, s.h, 5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(4,9,14,0.55)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  // the cold spill from the window and the warm spill from the lamp
  ctx.fillStyle = radial(ctx, 220, 240, 460, 'rgba(112,168,208,0.30)', 'rgba(112,168,208,0)');
  ctx.fillRect(0, 0, W, FLOOR);
  ctx.fillStyle = radial(ctx, 800, 300, 560, 'rgba(244,176,96,0.24)', 'rgba(244,176,96,0)');
  ctx.fillRect(0, 0, W, FLOOR);
}

function paintFloor(ctx) {
  const g = ctx.createLinearGradient(0, FLOOR, 0, H);
  g.addColorStop(0, '#37240f');
  g.addColorStop(1, '#1b1109');
  ctx.fillStyle = g;
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  for (const p of PLANK) {
    ctx.fillStyle = `rgba(${80 + p.tone * 30},${54 + p.tone * 20},${34 + p.tone * 12},0.62)`;
    ctx.fillRect(0, p.y, W, 19);
    ctx.strokeStyle = 'rgba(10,6,3,0.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, p.y + 20);
    ctx.lineTo(W, p.y + 20);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,196,132,0.06)';
    ctx.beginPath();
    ctx.moveTo(p.split, p.y + 2);
    ctx.lineTo(p.split + 120, p.y + 2);
    ctx.stroke();
  }
  // warm light falling on the boards under the lamp, cold light under the window
  ctx.fillStyle = radial(ctx, 790, FLOOR + 40, 470, 'rgba(255,182,100,0.36)', 'rgba(255,182,100,0)');
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = radial(ctx, 210, FLOOR + 30, 340, 'rgba(128,184,220,0.22)', 'rgba(128,184,220,0)');
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.strokeStyle = 'rgba(2,5,8,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, FLOOR + 1);
  ctx.lineTo(W, FLOOR + 1);
  ctx.stroke();
}

// ---------- the storm, seen through the glass ----------
function paintWindow(ctx, t) {
  const x = 62, y = 58, w = 296, h = 336, arch = 96;
  ctx.save();
  // stone reveal
  poly(ctx, [[x - 26, y + h + 18], [x - 26, y + arch], [x + w / 2, y - 30], [x + w + 26, y + arch], [x + w + 26, y + h + 18]], '#1b2a36');
  ctx.fill();
  ctx.strokeStyle = 'rgba(6,11,16,0.9)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // the night sea in the frame
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + arch);
  ctx.quadraticCurveTo(x + w / 2, y - 46, x + w, y + arch);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#0a1a29');
  sky.addColorStop(0.45, '#173449');
  sky.addColorStop(0.63, '#20465c');
  sky.addColorStop(1, '#0d2130');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y - 40, w, h + 60);
  // a low moon behind cloud
  ctx.fillStyle = radial(ctx, x + 200, y + 96, 120, 'rgba(190,214,232,0.22)', 'rgba(190,214,232,0)');
  ctx.fillRect(x, y - 40, w, h + 60);
  // horizon and swell
  const horizon = y + 214;
  ctx.fillStyle = '#0f2737';
  ctx.fillRect(x, horizon, w, h);
  for (let i = 0; i < 9; i++) {
    const yy = horizon + 8 + i * 14;
    ctx.strokeStyle = `rgba(${150 - i * 8},${196 - i * 8},${214 - i * 6},${0.24 - i * 0.02})`;
    ctx.lineWidth = 2.4 - i * 0.16;
    ctx.beginPath();
    for (let xx = x; xx < x + w; xx += 12) {
      const wob = Math.sin((xx + t * 22 + i * 40) / 34) * (2.6 + i * 0.5);
      if (xx === x) ctx.moveTo(xx, yy + wob); else ctx.lineTo(xx, yy + wob);
    }
    ctx.stroke();
  }
  // the Kestrel, standing off the reef with one lamp showing
  const shipX = x + 214 - Math.sin(t * 0.5) * 3;
  const shipY = horizon + 2;
  ctx.fillStyle = '#070f16';
  poly(ctx, [[shipX - 34, shipY], [shipX + 34, shipY - 3], [shipX + 26, shipY + 11], [shipX - 28, shipY + 12]], '#070f16');
  ctx.fill();
  ctx.fillRect(shipX - 2, shipY - 46, 3, 46);
  poly(ctx, [[shipX + 2, shipY - 44], [shipX + 26, shipY - 20], [shipX + 2, shipY - 14]], '#101c26');
  ctx.fill();
  poly(ctx, [[shipX - 2, shipY - 40], [shipX - 20, shipY - 22], [shipX - 2, shipY - 16]], '#0c1721');
  ctx.fill();
  ctx.fillStyle = 'rgba(255,196,120,0.95)';
  ctx.beginPath();
  ctx.arc(shipX - 26, shipY + 2, 2.4, 0, 7);
  ctx.fill();
  ctx.fillStyle = radial(ctx, shipX - 26, shipY + 2, 26, 'rgba(255,190,110,0.35)', 'rgba(255,190,110,0)');
  ctx.fillRect(shipX - 60, shipY - 30, 90, 60);
  // rain on the glass
  ctx.strokeStyle = 'rgba(190,220,236,0.20)';
  ctx.lineWidth = 1.1;
  for (const d of RAIN) {
    const yy = y + ((d.y + t * 190) % (h - 20));
    ctx.beginPath();
    ctx.moveTo(d.x, yy);
    ctx.lineTo(d.x - d.drift, yy + d.len);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(160,196,216,0.06)';
  ctx.fillRect(x, y - 40, w, h + 60);
  ctx.restore();

  // mullions and a brass latch
  ctx.strokeStyle = '#2c2016';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 6);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + 196);
  ctx.lineTo(x + w, y + 196);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240,196,140,0.20)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 4, y + 10);
  ctx.lineTo(x + w / 2 - 4, y + h);
  ctx.stroke();
  ctx.fillStyle = '#c69a58';
  rr(ctx, x + w / 2 + 6, y + 186, 16, 8, 3);
  ctx.fill();
  ctx.restore();
}

// ---------- the lamp: brass, glass and a cold wick ----------
function paintLamp(ctx, s, t) {
  const cx = 806;
  // pedestal
  poly(ctx, [[cx - 96, FLOOR + 6], [cx - 66, 372], [cx + 66, 372], [cx + 96, FLOOR + 6]], '#2a1d12');
  ctx.fill();
  const brass = ctx.createLinearGradient(cx - 70, 0, cx + 70, 0);
  brass.addColorStop(0, '#5c3d1f');
  brass.addColorStop(0.34, '#c69a58');
  brass.addColorStop(0.55, '#8f652f');
  brass.addColorStop(1, '#3c2713');
  poly(ctx, [[cx - 62, 386], [cx - 40, 300], [cx + 40, 300], [cx + 62, 386]], brass);
  ctx.fill();
  // the oil reservoir, glass with a level in it
  ctx.beginPath();
  ctx.ellipse(cx, 262, 74, 46, 0, 0, 7);
  const glass = ctx.createLinearGradient(cx - 74, 220, cx + 74, 300);
  glass.addColorStop(0, 'rgba(196,214,206,0.34)');
  glass.addColorStop(0.5, 'rgba(130,164,152,0.20)');
  glass.addColorStop(1, 'rgba(40,60,58,0.34)');
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.strokeStyle = 'rgba(230,242,232,0.42)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const level = s.flags.oilPoured ? 0.66 : 0.08;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, 262, 70, 42, 0, 0, 7);
  ctx.clip();
  const oil = ctx.createLinearGradient(0, 262 - 42 + 84 * (1 - level), 0, 300);
  oil.addColorStop(0, 'rgba(214,150,58,0.75)');
  oil.addColorStop(1, 'rgba(120,70,20,0.85)');
  ctx.fillStyle = oil;
  ctx.fillRect(cx - 74, 262 - 42 + 84 * (1 - level), 148, 92);
  ctx.restore();
  // wick housing and the brass lever that winds it up
  ctx.fillStyle = brass;
  rr(ctx, cx - 34, 214, 68, 26, 6);
  ctx.fill();
  ctx.strokeStyle = '#e8c98f';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = s.flags.lampLit ? '#ffd79a' : '#7d8c8a';
  rr(ctx, cx - 12, 206, 24, 12, 4);
  ctx.fill();
  ctx.save();
  ctx.translate(cx - 74, 250);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#3a2814';
  rr(ctx, 0, 0, 9, 44, 4);
  ctx.fill();
  ctx.fillStyle = '#c69a58';
  ctx.beginPath();
  ctx.arc(4, 0, 9, 0, 7);
  ctx.fill();
  ctx.restore();

  // the Fresnel lens: stacked prisms in a brass cage
  for (let i = 0; i < 6; i++) {
    const yy = 92 + i * 20;
    const half = 96 - Math.abs(i - 2.5) * 8;
    ctx.beginPath();
    ctx.moveTo(cx - half, yy + 18);
    ctx.lineTo(cx - half + 12, yy);
    ctx.lineTo(cx + half - 12, yy);
    ctx.lineTo(cx + half, yy + 18);
    ctx.closePath();
    ctx.fillStyle = s.flags.lampLit
      ? ['rgba(255,214,150,0.95)', 'rgba(255,236,196,0.9)'][i % 2]
      : ['rgba(150,178,186,0.30)', 'rgba(96,124,134,0.30)'][i % 2];
    ctx.fill();
    ctx.strokeStyle = 'rgba(214,168,96,0.75)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(214,168,96,0.85)';
  ctx.lineWidth = 4;
  for (const dx of [-92, -30, 30, 92]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx, 90);
    ctx.lineTo(cx + dx, 212);
    ctx.stroke();
  }
  // dome and vent
  ctx.beginPath();
  ctx.moveTo(cx - 104, 92);
  ctx.quadraticCurveTo(cx, 26, cx + 104, 92);
  ctx.closePath();
  ctx.fillStyle = '#4a3218';
  ctx.fill();
  ctx.strokeStyle = '#c69a58';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#241708';
  rr(ctx, cx - 12, 34, 24, 26, 5);
  ctx.fill();

  // the flame, and the light it throws
  if (s.flags.lampLit) {
    const flick = 1 + Math.sin(t * 9) * 0.05 + Math.sin(t * 3.3) * 0.03;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = radial(ctx, cx, 200, 470 * flick, 'rgba(255,186,104,0.42)', 'rgba(255,150,60,0)');
    ctx.fillRect(cx - 500, 0, 1000, 620);
    ctx.fillStyle = radial(ctx, cx, 204, 96, 'rgba(255,244,206,0.95)', 'rgba(255,190,90,0)');
    ctx.fillRect(cx - 110, 90, 220, 230);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(cx, 168 - 8 * flick);
    ctx.quadraticCurveTo(cx + 18, 196, cx, 210);
    ctx.quadraticCurveTo(cx - 18, 196, cx, 168 - 8 * flick);
    ctx.fillStyle = '#fff2c8';
    ctx.fill();
  } else {
    // a cold gleam off the glass — it is there, it is just not burning
    ctx.fillStyle = radial(ctx, cx - 30, 150, 150, 'rgba(174,206,222,0.16)', 'rgba(174,206,222,0)');
    ctx.fillRect(cx - 190, 60, 380, 320);
  }
}

// ---------- iron stove and its embers ----------
function paintStove(ctx, t) {
  const cx = 452;
  // flue
  ctx.fillStyle = '#1a1410';
  ctx.fillRect(cx - 16, 40, 32, 250);
  ctx.strokeStyle = 'rgba(198,154,88,0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 13, 40);
  ctx.lineTo(cx - 13, 290);
  ctx.stroke();
  // belly
  ctx.beginPath();
  ctx.moveTo(cx - 62, 330);
  ctx.bezierCurveTo(cx - 76, 400, cx - 70, 470, cx - 52, 500);
  ctx.lineTo(cx + 52, 500);
  ctx.bezierCurveTo(cx + 70, 470, cx + 76, 400, cx + 62, 330);
  ctx.closePath();
  const iron = ctx.createLinearGradient(cx - 70, 0, cx + 70, 0);
  iron.addColorStop(0, '#16181c');
  iron.addColorStop(0.4, '#333a42');
  iron.addColorStop(0.7, '#20262c');
  iron.addColorStop(1, '#0e1114');
  ctx.fillStyle = iron;
  ctx.fill();
  ctx.strokeStyle = 'rgba(212,160,96,0.22)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // top plate and legs
  rr(ctx, cx - 74, 314, 148, 20, 6);
  ctx.fillStyle = '#2b3138';
  ctx.fill();
  for (const dx of [-52, 52]) {
    ctx.fillStyle = '#14181c';
    rr(ctx, cx + dx - 8, 494, 16, 26, 5);
    ctx.fill();
  }
  // fire door with the grate behind it
  rr(ctx, cx - 40, 372, 80, 64, 8);
  ctx.fillStyle = '#0d0f11';
  ctx.fill();
  ctx.strokeStyle = 'rgba(198,150,86,0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const ember = 0.72 + Math.sin(t * 2.6) * 0.12;
  ctx.fillStyle = radial(ctx, cx, 406, 46, `rgba(255,168,72,${ember})`, 'rgba(120,40,0,0.1)');
  ctx.fillRect(cx - 40, 372, 80, 64);
  ctx.strokeStyle = 'rgba(20,10,4,0.9)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 38 + i * 20, 374);
    ctx.lineTo(cx - 38 + i * 20, 434);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,196,110,0.9)';
  ctx.beginPath();
  ctx.arc(cx + 30, 392, 2.6, 0, 7);
  ctx.fill();
  // the tin cup of paper spills on the top plate
  ctx.fillStyle = '#3b4249';
  rr(ctx, cx + 18, 292, 30, 24, 5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(220,208,184,0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx + 26, 296);
  ctx.lineTo(cx + 24, 284);
  ctx.moveTo(cx + 34, 296);
  ctx.lineTo(cx + 37, 282);
  ctx.moveTo(cx + 42, 296);
  ctx.lineTo(cx + 44, 286);
  ctx.stroke();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = radial(ctx, cx, 400, 230, 'rgba(255,150,60,0.26)', 'rgba(255,150,60,0)');
  ctx.fillRect(cx - 240, 200, 480, 420);
  ctx.restore();
}

// ---------- the log, open on the desk ----------
function paintDesk(ctx) {
  const x = 168, y = 452, w = 190, h = 22;
  ctx.fillStyle = '#2a1a10';
  rr(ctx, x, y, w, h, 4);
  ctx.fill();
  ctx.fillStyle = '#1d120b';
  ctx.fillRect(x + 14, y + h, 12, 78);
  ctx.fillRect(x + w - 26, y + h, 12, 78);
  // the book
  ctx.save();
  ctx.translate(x + 30, y - 6);
  ctx.fillStyle = '#3a2418';
  rr(ctx, 0, 0, 128, 22, 3);
  ctx.fill();
  ctx.fillStyle = '#e6dcc0';
  rr(ctx, 4, -10, 120, 14, 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,44,30,0.5)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(12, -7 + i * 3.4);
    ctx.lineTo(112, -7 + i * 3.4);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(30,20,12,0.6)';
  ctx.beginPath();
  ctx.moveTo(64, -10);
  ctx.lineTo(64, 3);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#101a22';
  rr(ctx, x + 122, y - 20, 12, 12, 3);
  ctx.fill();
}

// ---------- oilskin on its peg, the chest, the rug ----------
function paintCoat(ctx, s, t) {
  const cx = 1044;
  // peg
  ctx.fillStyle = '#6a4a24';
  rr(ctx, cx - 6, 118, 12, 26, 3);
  ctx.fill();
  // hat above
  ctx.fillStyle = '#232d33';
  ctx.beginPath();
  ctx.ellipse(cx, 128, 52, 10, 0, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - 30, 127);
  ctx.quadraticCurveTo(cx - 26, 96, cx, 94);
  ctx.quadraticCurveTo(cx + 26, 96, cx + 30, 127);
  ctx.closePath();
  ctx.fill();
  // coat body, heavy and wet
  const g = ctx.createLinearGradient(cx - 70, 0, cx + 70, 0);
  g.addColorStop(0, '#1a232a');
  g.addColorStop(0.45, '#3f4f56');
  g.addColorStop(1, '#141b21');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(cx - 20, 138);
  ctx.lineTo(cx + 22, 138);
  ctx.bezierCurveTo(cx + 62, 158, cx + 66, 244, cx + 58, 332);
  ctx.quadraticCurveTo(cx + 4, 366, cx - 56, 332);
  ctx.bezierCurveTo(cx - 64, 244, cx - 58, 158, cx - 20, 138);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(196,224,232,0.12)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // buttons and a wet highlight
  ctx.fillStyle = '#0d1216';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(cx + 2, 176 + i * 34, 3.4, 0, 7);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(206,232,238,0.10)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx + 40, 168);
  ctx.quadraticCurveTo(cx + 48, 250, cx + 40, 318);
  ctx.stroke();
  // the key that hangs behind it, until it is taken
  if (!s.flags.keyTaken) {
    const glint = 0.55 + Math.sin(t * 3.1) * 0.2;
    ctx.save();
    ctx.translate(cx - 44, 268);
    ctx.rotate(0.22);
    ctx.fillStyle = `rgba(238,196,116,${glint})`;
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, 7);
    ctx.fill();
    ctx.fillRect(-2, 6, 4, 26);
    ctx.fillRect(-2, 26, 11, 4);
    ctx.restore();
    ctx.fillStyle = radial(ctx, cx - 44, 276, 34, 'rgba(255,214,140,0.22)', 'rgba(255,214,140,0)');
    ctx.fillRect(cx - 80, 236, 76, 76);
  }
}

function paintChest(ctx, s) {
  const x = 990, y = 424, w = 196, h = 116;
  ctx.fillStyle = '#4a3220';
  rr(ctx, x, y + 34, w, h - 34, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();
  if (s.flags.chestOpen) {
    // lid thrown back, the inside dark
    poly(ctx, [[x + 4, y + 34], [x + 16, y - 18], [x + w - 6, y - 6], [x + w - 16, y + 34]], '#22150c');
    ctx.fill();
    ctx.strokeStyle = 'rgba(214,168,96,0.32)';
    ctx.stroke();
    ctx.fillStyle = '#0b0806';
    rr(ctx, x + 10, y + 34, w - 20, 30, 4);
    ctx.fill();
    if (!s.bag.includes('oil')) {
      // the can still sits in the chest
      ctx.fillStyle = '#5d6a63';
      rr(ctx, x + 62, y + 20, 44, 34, 4);
      ctx.fill();
      ctx.strokeStyle = 'rgba(230,240,236,0.35)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#8b9a92';
      rr(ctx, x + 74, y + 10, 20, 12, 3);
      ctx.fill();
      ctx.strokeStyle = '#c2cdc6';
      ctx.beginPath();
      ctx.moveTo(x + 94, y + 14);
      ctx.lineTo(x + 116, y + 4);
      ctx.stroke();
    }
  } else {
    // closed lid
    ctx.beginPath();
    ctx.moveTo(x, y + 38);
    ctx.quadraticCurveTo(x + w / 2, y - 26, x + w, y + 38);
    ctx.closePath();
    ctx.fillStyle = '#5c3d24';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // the lamp's warm edge catching the near corner of the chest
  ctx.strokeStyle = 'rgba(255,192,124,0.42)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 44);
  ctx.lineTo(x + 2, y + h - 4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,214,150,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + 36);
  ctx.quadraticCurveTo(x + w / 2, y - 14, x + w - 14, y + 34);
  ctx.stroke();
  // iron bands and the padlock
  ctx.fillStyle = '#1b1f23';
  for (const bx of [x + 26, x + w - 40]) {
    ctx.fillRect(bx, y - 8, 14, h + 6);
  }
  ctx.fillRect(x, y + 66, w, 10);
  ctx.strokeStyle = 'rgba(214,168,96,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 27, y - 6);
  ctx.lineTo(x + 27, y + h);
  ctx.stroke();
  if (!s.flags.chestOpen) {
    ctx.fillStyle = '#8d6a2c';
    rr(ctx, x + w / 2 - 15, y + 52, 30, 26, 4);
    ctx.fill();
    ctx.strokeStyle = '#22262a';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 50, 9, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#241a0d';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 64, 3.2, 0, 7);
    ctx.fill();
  }
}

function paintRug(ctx) {
  ctx.save();
  ctx.translate(902, 552);
  ctx.beginPath();
  ctx.ellipse(0, 0, 96, 34, 0, 0, 7);
  ctx.fillStyle = '#4a2a20';
  ctx.fill();
  ctx.strokeStyle = '#6d4230';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 66, 22, 0, 0, 7);
  ctx.strokeStyle = 'rgba(226,196,150,0.25)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

// ---------- the grain and the frame around everything ----------
function paintGrain(ctx) {
  if (!paintGrain.pattern) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    for (let i = 0; i < 2600; i++) {
      const a = Math.random() * 0.05;
      g.fillStyle = i % 3 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 2})`;
      g.fillRect(Math.random() * 128, Math.random() * 128, 1.4, 1.4);
    }
    paintGrain.pattern = ctx.createPattern(c, 'repeat');
  }
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = paintGrain.pattern;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  const vig = ctx.createRadialGradient(W / 2, H / 2, 240, W / 2, H / 2, 780);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(2,4,6,0.72)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}

// ---------- the light in the room ----------
// One pass over everything already painted. With the lamp out the room is nearly black:
// only the storm window's cold light is left, falling off from the window's end, and the
// corners go first. With the lamp lit this takes nothing away, so the warm spill paintLamp
// drew stands alone. s.light ramps in main.js, so the room goes dark or bright over a beat.
function paintNight(ctx, s) {
  const light = Math.max(0, Math.min(1, s.light ?? (s.flags.lampLit ? 1 : 0)));
  if (light >= 0.995) return;
  const dark = 1 - light;

  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = dark;
  ctx.fillStyle = '#22303c';           // cold stone grey: the room multiplied down to it
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = dark;
  ctx.fillStyle = radial(ctx, 220, 250, 1060, '#ffffff', '#16222c');
  ctx.fillRect(0, 0, W, H);            // the far corners darken before the window wall
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = dark;
  ctx.fillStyle = radial(ctx, 220, 250, 640, 'rgba(126,172,212,0.34)', 'rgba(126,172,212,0)');
  ctx.fillRect(0, 0, W, H);            // what the window still gives the wall and the floor
  ctx.restore();
}

export function paintRoom(ctx, s, t) {
  paintWall(ctx);
  paintWindow(ctx, t);
  paintFloor(ctx);
  paintDesk(ctx);
  paintStove(ctx, t);
  paintRug(ctx);
  paintCoat(ctx, s, t);
  paintChest(ctx, s);
  paintLamp(ctx, s, t);
  paintGrain(ctx);
  paintNight(ctx, s);
}

export { rr, poly, radial };
