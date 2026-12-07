// state.js — everything the room remembers: what you carry, what you have done.
export const ITEMS = {
  key:  { id: 'key',  label: 'Brass key',  note: 'warm from the rug' },
  oil:  { id: 'oil',  label: 'Oil can',    note: 'lamp oil, three pints' },
  spill:{ id: 'spill',label: 'Paper spill',note: 'twisted from the log' },
  lit:  { id: 'lit',  label: 'Burning spill', note: 'a small orange flag' },
};

export function newState() {
  return {
    flags: {
      coatLooked: false, keyTaken: false, chestOpen: false,
      oilPoured: false, spillTaken: false, spillLit: false,
      lampLit: false, ledgerRead: false, catMet: false, ending: false,
    },
    bag: [],            // item ids, in the order picked up
    held: null,         // the item the cursor is carrying
    toast: '',          // one line of narration for the moment
    light: 0,           // how much light is in the room now, 0 dark to 1 lamp lit
  };
}

export const has = (s, id) => s.bag.includes(id);
export const flag = (s, k) => !!s.flags[k];

export function take(s, id) {
  if (s.bag.includes(id)) return;
  s.bag = s.bag.filter(x => x !== id);
  s.bag.push(id);
  s.held = s.bag.length === 1 ? id : s.held;
}

export function spend(s, id) {
  s.bag = s.bag.filter(x => x !== id);
  if (s.held === id) s.held = null;
}

// The room keeps two props on screen: the bag strip shows at most six slots.
export const SLOTS = 6;
