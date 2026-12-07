// inventory.js — two objects, always visible in the strip: the oil can and
// the linen wick. Their labels track the story: empty -> filled, tangled -> ready.
export const STRIP = { x: 880, y: 600, w: 384, h: 104 };

export function inventoryItems(state) {
  return [
    {
      id: 'oil',
      name: state.oilFilled ? 'Kaleng Minyak — terisi' : 'Kaleng Minyak — kosong',
      short: 'Minyak',
      state: state.oilFilled ? 'terisi' : 'kosong',
    },
    {
      id: 'wick',
      name: state.wickFound ? 'Sumbu Linen — siap' : 'Sumbu Linen — kusut',
      short: 'Sumbu',
      state: state.wickFound ? 'siap' : 'kusut',
    },
  ];
}

export function slotRect(index) {
  return { x: STRIP.x + 14 + index * 186, y: STRIP.y + 30, w: 172, h: 62 };
}

export function hitInventory(px, py, state) {
  const items = inventoryItems(state);
  for (let i = 0; i < items.length; i++) {
    const r = slotRect(i);
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return items[i];
  }
  return null;
}

function drawOilCan(ctx, x, y, filled) {
  ctx.fillStyle = '#c8ccd4';
  ctx.beginPath();
  ctx.roundRect(x - 16, y - 8, 32, 26, 4);
  ctx.fill();
  ctx.fillStyle = '#8a8f99';
  ctx.fillRect(x - 16, y - 12, 32, 5);
  ctx.strokeStyle = '#5a5f68'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 14, y - 4); ctx.lineTo(x + 24, y - 14); ctx.stroke();
  ctx.fillStyle = filled ? '#e07b2f' : '#5a5f68';
  ctx.beginPath(); ctx.arc(x + 21, y - 13, 3, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#3a3f47';
  ctx.font = '700 8px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(filled ? 'PENUH' : '—', x, y + 5);
}

function drawWick(ctx, x, y, ready) {
  ctx.strokeStyle = ready ? '#f2e6c8' : '#b8a888';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y + 2, 12, 0, 6.2832); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y + 2, 6, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = ready ? '#ffd76a' : '#8a7a5a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 10, y - 6); ctx.quadraticCurveTo(x + 22, y - 16, x + 18, y - 24); ctx.stroke();
}

export function drawInventory(ctx, state) {
  const { x, y, w, h } = STRIP;
  ctx.fillStyle = 'rgba(16,10,28,0.88)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(255,215,106,0.4)'; ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('PERBEKALAN', x + 14, y + 16);
  ctx.fillStyle = '#8a7a9a';
  ctx.font = '11px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('klik untuk memilih', x + w - 12, y + 16);
  ctx.textAlign = 'left';
  const items = inventoryItems(state);
  items.forEach((item, i) => {
    const r = slotRect(i);
    const selected = state.selected === item.id;
    ctx.fillStyle = selected ? 'rgba(255,215,106,0.28)' : 'rgba(255,255,255,0.06)';
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 8); ctx.fill();
    ctx.strokeStyle = selected ? '#ffd76a' : 'rgba(255,255,255,0.25)';
    ctx.lineWidth = selected ? 2 : 1;
    ctx.stroke();
    if (item.id === 'oil') drawOilCan(ctx, r.x + 24, r.y + 32, state.oilFilled);
    else drawWick(ctx, r.x + 24, r.y + 32, state.wickFound);
    ctx.fillStyle = '#f2ede2';
    ctx.font = '700 14px Georgia, serif';
    ctx.fillText(item.short, r.x + 62, r.y + 22);
    ctx.fillStyle = state.selected === item.id ? '#ffd76a' : '#c9bfa8';
    ctx.font = '12px Georgia, serif';
    ctx.fillText(item.state, r.x + 62, r.y + 44);
  });
}
