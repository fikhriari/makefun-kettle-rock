// script.js — the whole story: what every object answers, and what changes when it does.
import { flag, has, take, spend } from './state.js';

const say = (text, speaker) => ({ speaker, text, kind: speaker ? 'say' : 'narration' });
const log = (text) => ({ speaker: 'The log', text, kind: 'log' });
const radio = (text) => ({ speaker: 'Kestrel', text, kind: 'radio' });

// A look, a read or a talk, depending on what the room has been through.
export function examine(s, id) {
  switch (id) {
    case 'window':
      if (flag(s, 'lampLit')) return [say('Three flashes. Then three again, held a moment longer. The Kestrel has seen us.'), say('She comes round the reef and stands in for the harbour, slow as a hearse and twice as sure.')];
      return [say('Rain, and a sea with no manners at all. Somewhere out past the reef the Kestrel is showing one lamp and no patience.')];
    case 'log':
      s.flags.ledgerRead = true;
      return [
        log('11 November. Wind S.W., six. Lamp trimmed at eight. Oil down to the last three pints.'),
        log('Same hand, later, pressed harder: “Cinder has taken my key again. Third time this month.”'),
      ];
    case 'stove':
      if (flag(s, 'lampLit')) return [say('The fire ticks in its belly. Nothing left to do tonight but watch the sea.')];
      if (flag(s, 'spillTaken')) return [say('One ember, holding on. The tin cup is empty now.')];
      return [say('The grate still has an ember in it. The tin cup on the plate holds three paper spills, twisted and dry.')];
    case 'lamp':
      if (flag(s, 'lampLit')) return [say('It burns steady. The lens throws it out six miles and change, and every one of those miles is a ship that stays off the rocks.')];
      if (flag(s, 'oilPoured')) return [say('The wick is wet through and the reservoir is full. It only wants a flame now.')];
      return [say('The wick is dry as a bone and the reservoir runs a thumb’s width of nothing. No oil, no light: that is the whole of my trade.')];
    case 'coat':
      if (!flag(s, 'keyTaken')) {
        if (!flag(s, 'coatLooked')) {
          s.flags.coatLooked = true;
          return [say('My oilskin, still dripping from the afternoon. Something small and bright is caught behind the hem.')];
        }
        s.flags.keyTaken = true;
        take(s, 'key');
        return [say('A brass key, hanging on a nail I have walked past nine times tonight.'), say('It is warm from the coat. In the log she wrote she had taken it. I would like it noted that she is a cat and cannot read.')];
      }
      return [say('My oilskin, dripping into its own little weather. The nail behind it hangs empty now.')];
    case 'chest':
      if (flag(s, 'chestOpen')) return [say('Empty, apart from the smell of tar and one dead spider.')];
      return [say('The sea chest. Padlocked, and the hasp has rusted into a single stubborn idea of itself.')];
    case 'cat':
      return talk(s);
    default:
      return [say('Nothing there but stone, and stone has heard it all before.')];
  }
}

export function talk(s) {
  if (!flag(s, 'catMet')) {
    s.flags.catMet = true;
    return [say('Mrrow.', 'Cinder'), say('She looks at the lamp, then at me, in that order, and waits to see whether I can put the two together.')];
  }
  if (flag(s, 'lampLit')) {
    s.flags.catMet = true;
    return [say('Cinder blinks, slowly, which from her is a round of applause.', 'Cinder')];
  }
  if (flag(s, 'ledgerRead') && !flag(s, 'keyTaken')) {
    return [say('Mrrp. You read the log. So you know where it is. I have been sitting on nothing at all, for hours, out of kindness.', 'Cinder')];
  }
  if (flag(s, 'keyTaken') && !flag(s, 'oilPoured')) {
    return [say('Mrrp. Oil first, then fire. You have done it backwards every winter I have known you.', 'Cinder')];
  }
  return [say('Cinder purrs like a kettle that has decided, for now, not to boil.', 'Cinder')];
}

// Using what you carry on the room.
export function use(s, item, id) {
  if (item === 'key' && id === 'chest') {
    if (flag(s, 'chestOpen')) return [say('It is already open. The key has done its one good deed for the evening.')];
    s.flags.chestOpen = true;
    take(s, 'oil');
    return [say('The lock gives with a complaint and the lid comes up on three pints of lamp oil and a smell of tar.'), say('I take the can. It is heavier than I remember, which is the best news I have had all night.')];
  }
  if (item === 'oil' && id === 'lamp') {
    if (flag(s, 'lampLit')) return [say('It is already burning. Pouring oil on a burning lamp is how a keeper becomes a story.')];
    s.flags.oilPoured = true;
    spend(s, 'oil');
    return [say('The oil runs down the wick and the reservoir takes the rest of it, dark and slow.'), say('Now it wants a flame, and the stove has the only one on this rock.')];
  }
  if (item === 'spill' && id === 'stove') {
    s.flags.spillLit = true;
    spend(s, 'spill');
    take(s, 'lit');
    return [say('The twist catches from the ember with a sound like a small, satisfied cough.')];
  }
  if (item === 'lit' && id === 'lamp') {
    if (!flag(s, 'oilPoured')) return [say('A flame would only char a dry wick and be out before I could curse it. Oil first.')];
    s.flags.lampLit = true;
    spend(s, 'lit');
    return [
      say('The wick takes it, sulks, then takes it properly. The lens gathers the light and throws it out over the water.'),
      radio('Kettle Rock, Kettle Rock. We have your light. Three flashes back, and tell that cat of yours she is a menace.'),
      say('Cinder, on the rug, does not even open her eyes.'),
    ];
  }
  if (item === 'spill' && id === 'lamp') return [say('A cold spill will not light a cold wick. The stove has the fire; I have the walk.')];
  if (item === 'lit' && id !== 'lamp') return [say('I would rather not set the furniture alight. The lamp is the thing that wants this.')];
  return [say(`That is not what the ${item} is for, and this is not the night to find out what it is.`)];
}

// Clicking the tin cup: the only thing you simply pick up.
export function grab(s, id) {
  if (id === 'stove' && !flag(s, 'spillTaken')) {
    s.flags.spillTaken = true;
    take(s, 'spill');
    return [say('I take one paper spill from the cup and leave the other two. A keeper never empties the cup.')];
  }
  return null;
}
