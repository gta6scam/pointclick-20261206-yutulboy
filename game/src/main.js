// main.js — bootstrap for "The Lighthouse Keeper's Last Night".
// Vanilla JS + Canvas 2D only. ?shot=1..4 freezes a story state (t = 0) so
// screenshots are real renders of this code, byte-stable every run.
import { render } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './puzzles.js';
import { LINES } from './dialogue.js';

const canvas = document.getElementById('game');
canvas.setAttribute('role', 'application');
canvas.setAttribute('aria-label', "The Lighthouse Keeper's Last Night — point-and-click");
const ctx = canvas.getContext('2d');

export const state = {
  oilFilled: false,
  wickFound: false,
  wickInstalled: false,
  gullPointed: false,
  lensAligned: false,
  won: false,
  selected: null,
  dialogue: LINES.cover,
  hover: null,
  flash: 0,
  flashX: 0,
  flashY: 0,
};

const params = new URLSearchParams(window.location.search);
const shot = Number(params.get('shot') || 0);
const frozen = shot >= 1 && shot <= 4;
if (frozen) applyShot(state, shot);

attachInput(canvas, state);

let start = null;
function frame(now) {
  const t = frozen ? 0 : (now - (start ?? (start = now))) / 1000;
  render(ctx, state, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
