// character.js — the old keeper (big, face visible) and the white gull NPC.
// The gull remembers: it was fed a fish this morning, and it points west.
export const KEEPER = { x: 905, feetY: 580 };
export const GULL = { x: 232, y: 498 };

export function drawKeeper(ctx, state, t) {
  const { x, feetY } = KEEPER;
  const sway = Math.sin(t * 0.8) * 2;
  ctx.save();
  ctx.translate(sway, 0);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(x, feetY + 4, 52, 10, 0, 0, 6.2832); ctx.fill();
  // yellow oilskin cloak, wind-blown
  ctx.fillStyle = '#e8b81c';
  ctx.beginPath();
  ctx.moveTo(x - 46, feetY);
  ctx.quadraticCurveTo(x - 58, feetY - 90, x - 30, feetY - 128);
  ctx.lineTo(x - 22, feetY - 150);
  ctx.lineTo(x + 22, feetY - 150);
  ctx.lineTo(x + 30, feetY - 128);
  ctx.quadraticCurveTo(x + 62, feetY - 84, x + 48, feetY);
  ctx.quadraticCurveTo(x, feetY + 8, x - 46, feetY);
  ctx.closePath(); ctx.fill();
  // cloak folds
  ctx.strokeStyle = 'rgba(120,80,10,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 18, feetY - 146); ctx.lineTo(x - 26, feetY - 40);
  ctx.moveTo(x + 6, feetY - 146); ctx.lineTo(x + 12, feetY - 30);
  ctx.moveTo(x + 24, feetY - 140); ctx.lineTo(x + 34, feetY - 60);
  ctx.stroke();
  // belt + buckle
  ctx.fillStyle = '#5a3a12';
  ctx.fillRect(x - 34, feetY - 96, 68, 10);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(x - 7, feetY - 98, 14, 14);
  // arms: one raised toward the lamp, one holding the cloak
  ctx.strokeStyle = '#e8b81c'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 26, feetY - 132); ctx.lineTo(x - 58, feetY - 168); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26, feetY - 132); ctx.lineTo(x + 52, feetY - 108); ctx.stroke();
  // hand
  ctx.fillStyle = '#e8b48f';
  ctx.beginPath(); ctx.arc(x - 60, feetY - 170, 8, 0, 6.2832); ctx.fill();
  // head + face, visible and weathered
  ctx.fillStyle = '#e8b48f';
  ctx.beginPath(); ctx.arc(x, feetY - 172, 24, 0, 6.2832); ctx.fill();
  // stern eyes under heavy brows
  ctx.fillStyle = '#1c1428';
  ctx.beginPath(); ctx.arc(x - 9, feetY - 176, 2.6, 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 9, feetY - 176, 2.6, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#3a2a20'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 14, feetY - 182); ctx.lineTo(x - 4, feetY - 180); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 4, feetY - 180); ctx.lineTo(x + 14, feetY - 182); ctx.stroke();
  // nose + determined mouth
  ctx.strokeStyle = '#b57a52'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, feetY - 174); ctx.lineTo(x - 2, feetY - 166); ctx.stroke();
  ctx.strokeStyle = '#5a2a20'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x - 7, feetY - 160); ctx.lineTo(x + 7, feetY - 160); ctx.stroke();
  // white beard, blown sideways by the storm wind
  ctx.fillStyle = '#f2ede2';
  ctx.beginPath();
  ctx.moveTo(x - 20, feetY - 162);
  ctx.quadraticCurveTo(x - 26, feetY - 128, x - 6, feetY - 122);
  ctx.quadraticCurveTo(x + 26 + sway * 3, feetY - 132, x + 20, feetY - 162);
  ctx.quadraticCurveTo(x, feetY - 152, x - 20, feetY - 162);
  ctx.closePath(); ctx.fill();
  // sou'wester hat, yellow
  ctx.fillStyle = '#d9a41a';
  ctx.beginPath();
  ctx.ellipse(x, feetY - 192, 34, 9, 0, 0, 6.2832); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 22, feetY - 192);
  ctx.quadraticCurveTo(x - 20, feetY - 216, x, feetY - 216);
  ctx.quadraticCurveTo(x + 20, feetY - 216, x + 22, feetY - 192);
  ctx.closePath(); ctx.fill();
  // coiled rope at his boots — thirty years of keeping
  ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x + 58, feetY - 2, 16, 6, 0, 0, 6.2832); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x + 58, feetY - 2, 9, 3.5, 0, 0, 6.2832); ctx.stroke();
  ctx.restore();
}

export function drawGull(ctx, state, t) {
  const { x, y } = GULL;
  const bob = Math.sin(t * 1.4) * 2;
  ctx.save();
  ctx.translate(x, y + bob);
  // wooden railing post + rail, posts rooted in the cliff
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - 90, y + 26); ctx.lineTo(x + 90, y + 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 84, y + 26); ctx.lineTo(x - 84, y + 96); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 84, y + 26); ctx.lineTo(x + 84, y + 96); ctx.stroke();
  // gull body
  ctx.fillStyle = '#f7f5ef';
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 16, -0.15, 0, 6.2832); ctx.fill();
  // wing
  ctx.fillStyle = '#d9d4c8';
  ctx.beginPath(); ctx.ellipse(-4, -4, 18, 9, -0.35, 0, 6.2832); ctx.fill();
  // head, turned west when it remembers (pointing the way)
  const hx = state.gullPointed ? -24 : 20;
  ctx.fillStyle = '#f7f5ef';
  ctx.beginPath(); ctx.arc(hx, -14, 10, 0, 6.2832); ctx.fill();
  // beak pointing the way
  ctx.fillStyle = '#e07b2f';
  ctx.beginPath();
  if (state.gullPointed) { ctx.moveTo(hx - 9, -16); ctx.lineTo(hx - 22, -12); ctx.lineTo(hx - 9, -10); }
  else { ctx.moveTo(hx + 9, -16); ctx.lineTo(hx + 20, -12); ctx.lineTo(hx + 9, -10); }
  ctx.closePath(); ctx.fill();
  // eye
  ctx.fillStyle = '#1c1428';
  ctx.beginPath(); ctx.arc(hx + (state.gullPointed ? -3 : 3), -16, 2, 0, 6.2832); ctx.fill();
  // tail feathers
  ctx.strokeStyle = '#d9d4c8'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(22, -2); ctx.lineTo(36, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, 2); ctx.lineTo(36, 2); ctx.stroke();
  // thin legs on the rail
  ctx.strokeStyle = '#e07b2f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-6, 14); ctx.lineTo(-6, 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, 14); ctx.lineTo(6, 26); ctx.stroke();
  ctx.restore();
}
