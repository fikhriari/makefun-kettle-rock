// shots.js — four fixed moments of the game, used to take its screenshots.
// Each one is a real state of the same room; nothing here draws.
import { newState, take } from './state.js';

export function preset(name) {
  const s = newState();
  if (name === 'cover' || name === 'log') {
    s.flags.coatLooked = true;
    s.flags.keyTaken = true;
    s.flags.chestOpen = true;
    s.flags.catMet = true;
    s.flags.ledgerRead = true;
    take(s, 'key');
    take(s, 'oil');
    s.held = 'oil';
  }
  if (name === 'cover') {
    return {
      state: s,
      t: 4.4,
      hover: { id: 'lamp', x: 792, y: 470 },
      dialogue: [{ speaker: 'Cinder', text: 'Mrrp. Oil first, then fire. You have done it backwards every winter I have known you.', kind: 'say' }],
    };
  }
  if (name === 'log') {
    return {
      state: s,
      t: 7.2,
      hover: { id: 'cat', x: 908, y: 508 },
      dialogue: [{ speaker: 'The log', text: '“Cinder has taken my key again. Third time this month.”', kind: 'log' }],
    };
  }
  if (name === 'pour') {
    s.flags.keyTaken = true;
    s.flags.chestOpen = true;
    s.flags.ledgerRead = true;
    s.flags.spillTaken = true;
    s.flags.oilPoured = true;
    take(s, 'lit');
    s.held = 'lit';
    s.light = 0;                // the wick is wet, not burning: the room is still dark
    return {
      state: s,
      t: 2.1,
      hover: { id: 'lamp', x: 806, y: 300 },
      dialogue: [{ text: 'The oil runs down the wick and the reservoir takes the rest of it, dark and slow. Now it wants a flame.', kind: 'narration' }],
    };
  }
  // lit
  s.flags.keyTaken = true;
  s.flags.chestOpen = true;
  s.flags.oilPoured = true;
  s.flags.spillTaken = true;
  s.flags.spillLit = true;
  s.flags.lampLit = true;
  s.flags.catMet = true;
  s.flags.ledgerRead = true;
  s.light = 1;                  // the lamp is burning: the room is lit again
  return {
    state: s,
    t: 1.4,
    hover: null,
    dialogue: [{ speaker: 'Kestrel', text: 'Kettle Rock, Kettle Rock. We have your light. Three flashes back — and tell that cat of yours she is a menace.', kind: 'radio' }],
  };
}
