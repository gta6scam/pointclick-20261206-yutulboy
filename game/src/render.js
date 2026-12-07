// render.js — one frame: painted scene + keeper + gull + hotspots + title,
// checklist, dialogue bar and inventory strip, then the win overlay.
import { drawScene, drawLogbook } from './scene.js';
import { drawKeeper, drawGull } from './character.js';
import { drawHotspotHints } from './hotspots.js';
import { drawInventory } from './inventory.js';
import { CHECKLIST, stepCount } from './puzzles.js';
import { speakerFor } from './dialogue.js';

function drawTitle(ctx) {
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(12,8,24,0.55)';
  ctx.beginPath(); ctx.roundRect(18, 14, 560, 64, 10); ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.font = '700 27px Georgia, serif';
  ctx.fillText("THE LIGHTHOUSE KEEPER'S", 32, 42);
  ctx.fillStyle = '#f2ede2';
  ctx.font = '700 27px Georgia, serif';
  ctx.fillText('LAST NIGHT', 32, 68);
  ctx.fillStyle = '#c9bfa8';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('Malam Terakhir Penjaga Mercusuar', 330, 68);
}

function drawChecklist(ctx, state) {
  const done = stepCount(state);
  const x = 1000, y = 16, w = 262, h = 108;
  ctx.fillStyle = 'rgba(12,8,24,0.72)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(255,215,106,0.45)'; ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.font = '700 14px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(`TUGAS MALAM INI  ${done}/3`, x + 14, y + 18);
  CHECKLIST.forEach((item, i) => {
    const cy = y + 46 + i * 24;
    const checked = i < done;
    ctx.strokeStyle = checked ? '#ffd76a' : '#8a7a9a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x + 14, cy - 9, 16, 16, 4); ctx.stroke();
    if (checked) {
      ctx.strokeStyle = '#ffd76a';
      ctx.beginPath(); ctx.moveTo(x + 17, cy - 1); ctx.lineTo(x + 21, cy + 4); ctx.lineTo(x + 27, cy - 6); ctx.stroke();
    }
    ctx.fillStyle = checked ? '#e8dcc8' : '#b9aec9';
    ctx.font = '13px Georgia, serif';
    ctx.fillText(item, x + 38, cy);
  });
}

function drawDialogue(ctx, state) {
  const x = 16, y = 600, w = 848, h = 104;
  ctx.fillStyle = 'rgba(12,8,24,0.88)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(255,215,106,0.4)'; ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(speakerFor(state).toUpperCase(), x + 16, y + 18);
  ctx.fillStyle = '#f2ede2';
  ctx.font = '17px Georgia, serif';
  wrapText(ctx, state.dialogue, x + 16, y + 44, w - 32, 23);
  ctx.fillStyle = '#8a7a9a';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('Klik: Lensa (L) · Buku Log (B) · Camar (C) — 1/2 pilih benda · R ulangi · M suara', x + 16, y + 90);
}

function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lh;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, cy);
}

function drawWin(ctx, state, t) {
  ctx.save();
  const glow = ctx.createRadialGradient(620, 182, 10, 620, 300, 700);
  glow.addColorStop(0, 'rgba(255,214,120,0.34)');
  glow.addColorStop(1, 'rgba(20,10,30,0.55)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '700 54px Georgia, serif';
  ctx.fillText('CAHAYA MENYALA!', 640, 330);
  ctx.fillStyle = '#f2ede2';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('Lensa berputar ke barat — fajar akan menemukan kapal-kapal itu pulang.', 640, 372);
  const pulse = 0.7 + Math.sin(t * 2) * 0.3;
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#ffd76a';
  ctx.font = '700 17px Georgia, serif';
  ctx.fillText('Klik di mana saja atau tekan R untuk bermain lagi', 640, 420);
  ctx.restore();
}

export function render(ctx, state, t) {
  ctx.clearRect(0, 0, 1280, 720);
  drawScene(ctx, state, t);
  drawLogbook(ctx, state, t);
  drawKeeper(ctx, state, t);
  drawGull(ctx, state, t);
  // vignette: pull the eye to the lens at the centre
  const vg = ctx.createRadialGradient(640, 330, 260, 640, 360, 820);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(8,4,18,0.42)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 1280, 720);
  drawHotspotHints(ctx, state, t);
  drawTitle(ctx);
  drawChecklist(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  if (state.flash > 0) state.flash = Math.max(0, state.flash - 0.06);
  if (state.won) drawWin(ctx, state, t);
}
