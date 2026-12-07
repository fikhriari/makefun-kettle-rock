// hud.js — the parts that are not the room: the spoken line, the pockets, the cursor's caption.
import { rr } from './art.js';
import { SLOTS, ITEMS } from './state.js';

export const FONT_UI = "'Nimbus Sans Narrow', 'Arial Narrow', Arial, sans-serif";
export const FONT_LOG = "'Liberation Serif', Georgia, serif";

const AMBER = '#d8a866';
const PAPER = '#efe6d2';

export function drawDialogue(ctx, dlg) {
  if (!dlg) return;
  const x = 46, y = 604, w = 1188, h = 132;
  ctx.save();
  ctx.fillStyle = 'rgba(7,11,15,0.90)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(216,168,102,0.55)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x + 0.5, y + 0.5, w, h);
  ctx.fillStyle = 'rgba(216,168,102,0.16)';
  ctx.fillRect(x, y, w, 3);

  let tx = x + 30;
  if (dlg.speaker) {
    ctx.font = `600 15px ${FONT_UI}`;
    const label = dlg.speaker.toUpperCase();
    const lw = ctx.measureText(label).width + 22;
    ctx.fillStyle = 'rgba(216,168,102,0.14)';
    rr(ctx, x + 20, y + 18, lw, 26, 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(216,168,102,0.6)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = AMBER;
    ctx.fillText(label, x + 31, y + 36);
    tx = x + 20 + lw + 16;
  }
  const italic = dlg.kind === 'log' || dlg.kind === 'radio';
  ctx.font = italic ? `italic 24px ${FONT_LOG}` : `22px ${FONT_UI}`;
  ctx.fillStyle = italic ? '#e8dcc0' : PAPER;
  wrap(ctx, dlg.text, tx, y + 42, w - (tx - x) - 96, 31, italic ? FONT_LOG : FONT_UI, italic);
  // the little pulse that says "there is more"
  if (dlg.more) {
    const a = 0.35 + Math.sin(performance.now() / 320) * 0.3;
    ctx.fillStyle = `rgba(216,168,102,${a})`;
    ctx.beginPath();
    ctx.moveTo(x + w - 42, y + h - 34);
    ctx.lineTo(x + w - 24, y + h - 34);
    ctx.lineTo(x + w - 33, y + h - 22);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function wrap(ctx, text, x, y, max, lh, font, italic) {
  ctx.font = italic ? `italic 24px ${font}` : `22px ${font}`;
  const words = String(text).split(/\s+/);
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > max && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lh;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

export function drawInventory(ctx, s, hoverItem) {
  const y = 746, h = 46, x0 = 46;
  ctx.save();
  ctx.fillStyle = 'rgba(7,11,15,0.86)';
  ctx.fillRect(x0, y, 1188, h);
  ctx.strokeStyle = 'rgba(216,168,102,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x0 + 0.5, y + 0.5, 1188, h);

  ctx.font = `600 13px ${FONT_UI}`;
  ctx.fillStyle = 'rgba(216,168,102,0.75)';
  ctx.fillText('POCKETS', x0 + 14, y + 27);

  for (let i = 0; i < SLOTS; i++) {
    const slotX = x0 + 86 + i * 58;
    const filled = s.bag[i];
    const held = filled && s.held === filled;
    ctx.strokeStyle = held ? AMBER : 'rgba(216,168,102,0.22)';
    ctx.lineWidth = held ? 2 : 1;
    rr(ctx, slotX, y + 5, 48, 36, 2);
    ctx.stroke();
    if (held) {
      ctx.fillStyle = 'rgba(216,168,102,0.12)';
      ctx.fill();
    }
    if (filled) drawItem(ctx, filled, slotX + 24, y + 23, 1);
  }

  const held = s.held ? ITEMS[s.held] : null;
  ctx.font = `600 15px ${FONT_UI}`;
  ctx.fillStyle = held ? AMBER : 'rgba(238,230,210,0.55)';
  const label = held ? `${held.label} — ${held.note}` : 'nothing in hand · click an object to look, a pocket to hold';
  ctx.fillText(label, x0 + 86 + SLOTS * 58 + 22, y + 28);
  ctx.restore();
}

export function drawItem(ctx, id, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  if (id === 'key') {
    ctx.strokeStyle = '#e8bd6c';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(-6, -2, 6, 0, 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(15, -2);
    ctx.moveTo(11, -2);
    ctx.lineTo(11, 6);
    ctx.moveTo(15, -2);
    ctx.lineTo(15, 4);
    ctx.stroke();
  } else if (id === 'oil') {
    ctx.fillStyle = '#8d9a92';
    rr(ctx, -9, -4, 18, 15, 2);
    ctx.fill();
    ctx.fillStyle = '#b6c2ba';
    rr(ctx, -4, -11, 8, 8, 2);
    ctx.fill();
    ctx.strokeStyle = '#cdd8d0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(4, -9);
    ctx.lineTo(13, -14);
    ctx.stroke();
  } else if (id === 'spill') {
    ctx.strokeStyle = '#e0d3b4';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-10, 10);
    ctx.quadraticCurveTo(-2, -4, 10, -12);
    ctx.stroke();
  } else if (id === 'lit') {
    ctx.strokeStyle = '#e0d3b4';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-10, 12);
    ctx.quadraticCurveTo(-2, 0, 8, -4);
    ctx.stroke();
    ctx.fillStyle = '#ffb154';
    ctx.beginPath();
    ctx.moveTo(8, -4);
    ctx.quadraticCurveTo(16, -12, 10, -20);
    ctx.quadraticCurveTo(2, -12, 8, -4);
    ctx.fill();
  }
  ctx.restore();
}

export function drawHover(ctx, spot, mx, my, text) {
  if (!spot) return;
  const pad = 10;
  ctx.save();
  ctx.font = `600 16px ${FONT_UI}`;
  const label = text || spot.name || spot.id;
  const w = ctx.measureText(label).width + pad * 2;
  let x = mx + 20, y = my - 34;
  if (x + w > 1250) x = mx - w - 14;
  if (y < 14) y = my + 18;
  ctx.fillStyle = 'rgba(9,14,18,0.94)';
  rr(ctx, x, y, w, 28, 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(216,168,102,0.8)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = AMBER;
  ctx.fillText(label, x + pad, y + 19);
  ctx.restore();
}

export function drawBanner(ctx, head, sub) {
  ctx.save();
  ctx.fillStyle = 'rgba(5,8,11,0.55)';
  ctx.fillRect(0, 0, 1280, 800);
  ctx.textAlign = 'center';
  ctx.font = `600 58px ${FONT_LOG}`;
  ctx.fillStyle = '#f2e6c8';
  ctx.fillText(head, 640, 372);
  ctx.font = `600 15px ${FONT_UI}`;
  ctx.fillStyle = AMBER;
  ctx.fillText(sub.toUpperCase(), 640, 414);
  ctx.restore();
}
