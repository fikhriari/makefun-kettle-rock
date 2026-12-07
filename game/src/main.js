// main.js — boots the room, reads the mouse and the keys, and draws one frame at a time.
import { paintRoom } from './art.js';
import { keeper, cat, KEEPER, CAT } from './figures.js';
import { drawDialogue, drawInventory, drawHover, drawBanner, FONT_UI } from './hud.js';
import { HOTSPOTS, pick, caption } from './scene.js';
import { examine, talk, use, grab } from './script.js';
import { newState, ITEMS, has } from './state.js';
import { sfx } from './audio.js';
import { preset } from './shots.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const shotName = new URLSearchParams(location.search).get('shot');
const shot = shotName ? preset(shotName) : null;

const state = shot ? shot.state : newState();
let queue = shot ? shot.dialogue.slice() : [];
let hover = null;
let mouse = shot && shot.hover ? { x: shot.hover.x, y: shot.hover.y } : { x: 640, y: 400 };
let arm = 0, armTarget = 0;
let endingAt = 0;

if (shot && shot.hover) hover = HOTSPOTS.find(h => h.id === shot.hover.id) || null;

const pointer = () => mouse;
canvas.addEventListener('mousemove', (ev) => {
  const box = canvas.getBoundingClientRect();
  mouse = {
    x: (ev.clientX - box.left) * (canvas.width / box.width),
    y: (ev.clientY - box.top) * (canvas.height / box.height),
  };
  hover = pick(state, mouse.x, mouse.y);
  canvas.style.cursor = hover || inPockets(mouse) ? 'pointer' : 'default';
});

function inPockets(m) {
  return m.y > 746 && m.x > 46 && m.x < 1234;
}

canvas.addEventListener('click', () => {
  if (queue.length) { queue.shift(); return; }
  const slot = pocketAt(mouse);
  if (slot !== undefined) {
    state.held = state.held === slot ? null : slot;
    sfx.step();
    return;
  }
  const spot = pick(state, mouse.x, mouse.y);
  if (!spot) return;
  act(spot);
});

window.addEventListener('keydown', (ev) => {
  if (ev.key === ' ' || ev.key === 'Enter') { if (queue.length) queue.shift(); }
  if (ev.key === 'Escape') state.held = null;
  const n = Number(ev.key);
  if (n >= 1 && n <= 6 && state.bag[n - 1]) state.held = state.held === state.bag[n - 1] ? null : state.bag[n - 1];
});

function pocketAt(m) {
  for (let i = 0; i < 6; i++) {
    const x = 46 + 86 + i * 58;
    if (m.x >= x && m.x <= x + 48 && m.y >= 751 && m.y <= 787) return state.bag[i];
  }
  return undefined;
}

function act(spot) {
  if (state.held) {
    const used = state.held;
    if (used === 'oil' || used === 'lit' || used === 'key') armTarget = 1;
    queue = use(state, used, spot.id);
    if (spot.id === 'lamp' && used === 'oil') sfx.pour();
    if (spot.id === 'stove' && used === 'spill') sfx.spark();
    if (spot.id === 'lamp' && used === 'lit') sfx.lit();
    setTimeout(() => { armTarget = 0; }, 900);
    return;
  }
  if (spot.id === 'stove' && state.flags.stoveSeen && !state.flags.spillTaken) {
    queue = grab(state, 'stove') || [];
    sfx.pick();
    return;
  }
  queue = examine(state, spot.id);
  if (spot.id === 'stove') state.flags.stoveSeen = true;
  if (spot.id === 'window') sfx.wave();
  if (spot.id === 'coat' && state.flags.keyTaken) sfx.pick();
  if (spot.id === 'chest' && state.flags.chestOpen) sfx.clunk();
  sfx.step();
}

function nameplate() {
  ctx.save();
  ctx.font = `600 15px ${FONT_UI}`;
  ctx.fillStyle = 'rgba(216,168,102,0.62)';
  ctx.textAlign = 'right';
  ctx.fillText('THE LAMP AT KETTLE ROCK', 1234, 44);
  ctx.fillStyle = 'rgba(238,230,210,0.32)';
  ctx.font = `13px ${FONT_UI}`;
  ctx.fillText('one room · one night · one lamp', 1234, 64);
  ctx.strokeStyle = 'rgba(216,168,102,0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(1010, 52);
  ctx.lineTo(1234, 52);
  ctx.stroke();
  ctx.restore();
}

let last = 0;
function frame(now) {
  const t = shot ? shot.t : now / 1000;
  arm += (armTarget - arm) * 0.14;
  // The lamp answers in a beat, not in one frame: the room's light ramps toward its flag.
  if (!shot) state.light += ((state.flags.lampLit ? 1 : 0) - state.light) * 0.12;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  paintRoom(ctx, state, t);
  keeper(ctx, t, arm);
  cat(ctx, t, state.flags.lampLit ? 'smug' : state.flags.catMet ? 'awake' : 'asleep');
  nameplate();

  drawDialogue(ctx, queue[0] || null);
  drawInventory(ctx, state, null);
  // A screenshot run pins the cursor where it wants it; play follows the mouse.
  const held = state.held ? ITEMS[state.held].label : '';
  if (shot && shot.hover && hover) drawHover(ctx, hover, shot.hover.x, shot.hover.y, caption(state, hover, held));
  else if (!shot) drawHover(ctx, hover, mouse.x, mouse.y, caption(state, hover, held));

  if (state.flags.ending) drawBanner(ctx, 'The Kestrel answers', 'three flashes · kettle rock holds its light');

  if (!shot && queue.length === 0 && state.flags.lampLit && !state.flags.ending) {
    if (!endingAt) endingAt = now + 2600;
    if (now > endingAt) state.flags.ending = true;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A small console hook: a screenshot run sets the room it wants, and a play test
// drives the same clicks a player would without having to wait out the dialogue.
window.kettleRock = {
  state,
  pending: () => queue.length,
  advance: () => queue.shift(),
  caption: (spot) => caption(state, spot, state.held ? ITEMS[state.held].label : ''),
};
