// input.js — mouse + keyboard. Clicks give instant feedback; the cursor
// changes over every hotspot and inventory slot; keys mirror the mouse.
import { hitHotspot } from './hotspots.js';
import { hitInventory } from './inventory.js';
import { useLens, useLogbook, useGull, resetState } from './puzzles.js';
import { LINES } from './dialogue.js';
import { ensureAudio, playTone, setMuted, isMuted } from './audio.js';

export function toGameCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (clientX - rect.left) * (canvas.width / rect.width),
    y: (clientY - rect.top) * (canvas.height / rect.height),
  };
}

export function attachInput(canvas, state) {
  const sfx = (kind) => playTone(kind);

  function clickAt(px, py) {
    ensureAudio();
    state.flashX = px;
    state.flashY = py;
    state.flash = 1;
    if (state.won) {
      resetState(state);
      return;
    }
    const item = hitInventory(px, py, state);
    if (item) {
      state.selected = state.selected === item.id ? null : item.id;
      state.dialogue = item.id === 'oil'
        ? (state.oilFilled ? 'Kaleng itu sudah terisi — lampunya menunggu sumbu.' : 'Kaleng minyak kosong. Klik lensa untuk mengisinya.')
        : (state.wickFound ? 'Sumbu linen siap. Klik lensa untuk memasangnya.' : 'Sumbu ini kusut — petunjuknya pasti di buku log.');
      return;
    }
    const h = hitHotspot(px, py);
    if (h) {
      if (h.id === 'lens') useLens(state, sfx);
      else if (h.id === 'logbook') useLogbook(state, sfx);
      else if (h.id === 'gull') useGull(state, sfx);
      return;
    }
    state.dialogue = LINES.idle;
  }

  canvas.addEventListener('pointerdown', (e) => {
    const p = toGameCoords(canvas, e.clientX, e.clientY);
    clickAt(p.x, p.y);
  });

  canvas.addEventListener('pointermove', (e) => {
    const p = toGameCoords(canvas, e.clientX, e.clientY);
    const h = hitHotspot(p.x, p.y);
    const item = h ? null : hitInventory(p.x, p.y, state);
    state.hover = h ? h.id : (item ? `inv-${item.id}` : null);
    canvas.style.cursor = h || item ? 'pointer' : 'default';
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { state.selected = null; return; }
    if (e.key === 'r' || e.key === 'R') { resetState(state); return; }
    if (e.key === 'm' || e.key === 'M') { setMuted(!isMuted()); return; }
    if (state.won) {
      if (e.key === 'Enter' || e.key === ' ') resetState(state);
      return;
    }
    if (e.key === '1') { state.selected = 'oil'; state.dialogue = 'Kaleng minyak dipilih.'; }
    if (e.key === '2') { state.selected = 'wick'; state.dialogue = 'Sumbu linen dipilih.'; }
    if (e.key.toLowerCase() === 'l') useLens(state, sfx);
    if (e.key.toLowerCase() === 'b') useLogbook(state, sfx);
    if (e.key.toLowerCase() === 'c') useGull(state, sfx);
  });

  // test hook: the play-test driver clicks through this, the game never reads it
  window.__game = {
    state,
    clickAt,
    reset: () => resetState(state),
  };
}
