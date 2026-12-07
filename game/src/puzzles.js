// puzzles.js — the three-step chain from the story. Each step only opens
// when the story earns it: oil, then the wick from the logbook, then the
// lens turned where the gull points. The gull remembers the morning fish.
import { LINES } from './dialogue.js';

export const CHECKLIST = [
  'Isi minyak ke lampu',
  'Pasang sumbu dari buku log',
  'Putar lensa ikut arah camar',
];

export function stepCount(state) {
  return (state.oilFilled ? 1 : 0) + (state.wickInstalled ? 1 : 0) + (state.lensAligned ? 1 : 0);
}

export function applyShot(state, shot) {
  state.selected = null;
  if (shot === 2) {
    state.oilFilled = true;
    state.dialogue = LINES.oilDone;
  } else if (shot === 3) {
    state.oilFilled = true;
    state.wickFound = true;
    state.wickInstalled = true;
    state.gullPointed = true;
    state.dialogue = LINES.gullAgain;
  } else if (shot === 4) {
    state.oilFilled = true;
    state.wickFound = true;
    state.wickInstalled = true;
    state.gullPointed = true;
    state.lensAligned = true;
    state.won = true;
    state.dialogue = LINES.win;
  }
}

export function useLens(state, sfx) {
  if (state.won) return;
  if (!state.oilFilled) {
    if (state.selected === 'oil') {
      state.oilFilled = true;
      state.selected = null;
      state.dialogue = LINES.oilDone;
      if (sfx) sfx('step');
    } else {
      state.dialogue = LINES.lensEmpty;
    }
    return;
  }
  if (!state.wickInstalled) {
    if (state.selected === 'wick' && state.wickFound) {
      state.wickInstalled = true;
      state.selected = null;
      state.dialogue = LINES.wickDone;
      if (sfx) sfx('step');
    } else if (state.selected === 'wick') {
      state.dialogue = LINES.lensNoWick;
    } else {
      state.dialogue = LINES.lensNoWick;
    }
    return;
  }
  if (!state.lensAligned) {
    if (state.gullPointed) {
      state.lensAligned = true;
      state.won = true;
      state.dialogue = LINES.win;
      if (sfx) sfx('win');
    } else {
      state.dialogue = LINES.lensNoGull;
    }
  }
}

export function useLogbook(state, sfx) {
  if (state.won) return;
  if (!state.wickFound) {
    state.wickFound = true;
    state.dialogue = LINES.logbookFirst;
    if (sfx) sfx('step');
  } else {
    state.dialogue = LINES.logbookAgain;
  }
}

export function useGull(state, sfx) {
  if (state.won) return;
  if (!state.gullPointed) {
    state.gullPointed = true;
    state.dialogue = LINES.gullFirst;
    if (sfx) sfx('step');
  } else {
    state.dialogue = LINES.gullAgain;
  }
}

export function resetState(state) {
  state.oilFilled = false;
  state.wickFound = false;
  state.wickInstalled = false;
  state.gullPointed = false;
  state.lensAligned = false;
  state.won = false;
  state.selected = null;
  state.dialogue = LINES.cover;
}
