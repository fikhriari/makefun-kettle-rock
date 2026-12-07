// scene.js — where things are in the room, and what the cursor calls them.
export const HOTSPOTS = [
  { id: 'window', x: 42, y: 42, w: 340, h: 372, verb: 'look', name: 'the window' },
  { id: 'log',    x: 158, y: 420, w: 214, h: 112, verb: 'read', name: 'the log book' },
  { id: 'stove',  x: 372, y: 280, w: 172, h: 248, verb: 'look', name: 'the stove' },
  { id: 'lamp',   x: 664, y: 20, w: 300, h: 500, verb: 'use',  name: 'the lamp' },
  { id: 'coat',   x: 978, y: 88, w: 132, h: 300, verb: 'look', name: 'the oilskin' },
  { id: 'chest',  x: 976, y: 372, w: 224, h: 190, verb: 'use',  name: 'the sea chest' },
  { id: 'cat',    x: 848, y: 456, w: 120, h: 116, verb: 'talk', name: 'Cinder' },
];

// Topmost object wins where two boxes touch (the cat sits in front of the chest).
export function pick(state, x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

// The caption above the cursor says what a click would do, and with what.
export function caption(state, spot, itemLabel) {
  if (!spot) return '';
  if (state.held) return `Use ${itemLabel} on ${spot.name}`;
  if (spot.id === 'cat') return 'Talk to Cinder';
  if (spot.verb === 'read') return `Read ${spot.name}`;
  if (spot.verb === 'use') return `Look at ${spot.name}`;
  return `Look at ${spot.name}`;
}
