// figures.js — Elsbeth the keeper, and Cinder the cat. Both read by silhouette first.
import { rr } from './art.js';

export const KEEPER = { x: 596, feet: 604 };
export const CAT = { x: 906, feet: 566 };

// arm: 0 at rest, 1 fully reaching toward the lamp
export function keeper(ctx, t, arm) {
  const { x, feet } = KEEPER;
  const breathe = Math.sin(t * 1.6) * 1.6;
  ctx.save();
  // shadow on the boards
  ctx.beginPath();
  ctx.ellipse(x + 4, feet + 6, 62, 14, 0, 0, 7);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fill();

  // boots
  ctx.fillStyle = '#11181e';
  rr(ctx, x - 30, feet - 34, 26, 36, 5);
  ctx.fill();
  rr(ctx, x + 6, feet - 34, 26, 36, 5);
  ctx.fill();

  // oilskin coat
  const g = ctx.createLinearGradient(x - 54, 300, x + 54, 600);
  g.addColorStop(0, '#1b2833');
  g.addColorStop(0.45, '#31434f');
  g.addColorStop(1, '#101a22');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 26, 330 + breathe);
  ctx.lineTo(x + 26, 330 + breathe);
  ctx.bezierCurveTo(x + 48, 372, x + 54, 470, x + 44, feet - 26);
  ctx.lineTo(x - 44, feet - 26);
  ctx.bezierCurveTo(x - 54, 470, x - 48, 372, x - 26, 330 + breathe);
  ctx.closePath();
  ctx.fill();
  // rim light from the lamp, on her right
  ctx.strokeStyle = 'rgba(255,196,120,0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 26, 334 + breathe);
  ctx.bezierCurveTo(x + 48, 376, x + 54, 470, x + 44, feet - 28);
  ctx.stroke();
  // the coat's seam and pocket
  ctx.strokeStyle = 'rgba(6,12,17,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 2, 350);
  ctx.lineTo(x + 2, feet - 34);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,210,150,0.14)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x - 30, 470);
  ctx.lineTo(x - 6, 470);
  ctx.stroke();

  // neck, head, cap
  ctx.fillStyle = '#243440';
  ctx.fillRect(x - 9, 300 + breathe, 18, 34);
  ctx.beginPath();
  ctx.ellipse(x, 288 + breathe, 21, 25, 0, 0, 7);
  ctx.fillStyle = '#2b3c47';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 7, 292 + breathe, 12, 17, 0, 0, 7);
  ctx.fillStyle = 'rgba(255,196,120,0.30)';
  ctx.fill();
  ctx.fillStyle = '#141f27';
  ctx.beginPath();
  ctx.ellipse(x, 268 + breathe, 30, 10, 0, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 20, 268 + breathe);
  ctx.quadraticCurveTo(x - 16, 240 + breathe, x + 2, 238 + breathe);
  ctx.quadraticCurveTo(x + 20, 240 + breathe, x + 22, 268 + breathe);
  ctx.closePath();
  ctx.fill();

  // the arm: resting, or reaching for the lamp
  const shoulderX = x + 22, shoulderY = 348 + breathe;
  const handX = shoulderX + 34 + arm * 96;
  const handY = shoulderY + 96 - arm * 92;
  ctx.strokeStyle = '#1d2b36';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(shoulderX, shoulderY);
  ctx.quadraticCurveTo(shoulderX + 30, shoulderY + 60 - arm * 40, handX, handY);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,196,120,0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(shoulderX + 8, shoulderY + 6);
  ctx.quadraticCurveTo(shoulderX + 34, shoulderY + 60 - arm * 40, handX, handY);
  ctx.stroke();
  ctx.fillStyle = '#33454f';
  ctx.beginPath();
  ctx.arc(handX, handY, 9, 0, 7);
  ctx.fill();
  ctx.restore();
}

export function cat(ctx, t, mood) {
  const { x, feet } = CAT;
  const tail = Math.sin(t * 1.9) * 0.5;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, feet + 6, 34, 9, 0, 0, 7);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fill();
  // body
  ctx.fillStyle = '#0f1216';
  ctx.beginPath();
  ctx.moveTo(x - 24, feet - 22);
  ctx.quadraticCurveTo(x - 30, feet - 62, x + 4, feet - 66);
  ctx.quadraticCurveTo(x + 34, feet - 66, x + 26, feet - 22);
  ctx.closePath();
  ctx.fill();
  // head
  ctx.beginPath();
  ctx.arc(x + 16, feet - 74, 17, 0, 7);
  ctx.fill();
  // ears
  ctx.beginPath();
  ctx.moveTo(x + 3, feet - 86);
  ctx.lineTo(x + 6, feet - 100);
  ctx.lineTo(x + 17, feet - 89);
  ctx.closePath();
  ctx.moveTo(x + 20, feet - 89);
  ctx.lineTo(x + 30, feet - 100);
  ctx.lineTo(x + 30, feet - 85);
  ctx.closePath();
  ctx.fill();
  // tail
  ctx.strokeStyle = '#0f1216';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22, feet - 26);
  ctx.quadraticCurveTo(x - 54, feet - 20, x - 52 + tail * 16, feet - 54 + tail * 6);
  ctx.stroke();
  // eyes: two warm lamps
  const open = mood === 'asleep' ? 0.18 : 1;
  ctx.fillStyle = mood === 'smug' ? 'rgba(255,214,120,0.95)' : 'rgba(178,214,120,0.9)';
  for (const dx of [8, 23]) {
    ctx.beginPath();
    ctx.ellipse(x + dx, feet - 76, 4.2, 4.2 * open, 0, 0, 7);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.85)';
  for (const dx of [8, 23]) {
    ctx.beginPath();
    ctx.ellipse(x + dx, feet - 76, 1.3, 3.4 * open, 0, 0, 7);
    ctx.fill();
  }
  // rim light along the fire side
  ctx.strokeStyle = 'rgba(255,168,90,0.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 30, feet - 30);
  ctx.quadraticCurveTo(x + 34, feet - 58, x + 18, feet - 68);
  ctx.stroke();
  ctx.restore();
}
