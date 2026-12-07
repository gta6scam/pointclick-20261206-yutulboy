// scene.js — painted storm world: layered orange-purple sky, sea, cliff, lighthouse.
// All art is drawn in code. No external assets, no randomness at runtime:
// positions come from a fixed seeded generator so every run paints identically.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rnd = mulberry32(20261207);
const CLOUDS = [];
for (let layer = 0; layer < 3; layer++) {
  const row = [];
  for (let i = 0; i < 9; i++) {
    row.push({ x: rnd() * 1280, y: 28 + layer * 52 + rnd() * 26, rx: 90 + rnd() * 130, ry: 16 + rnd() * 14 });
  }
  CLOUDS.push(row);
}
const FOAM = [];
for (let i = 0; i < 26; i++) FOAM.push({ x: rnd() * 1280, y: 486 + rnd() * 96, r: 8 + rnd() * 22, p: rnd() * 6.28 });
// faint stars above the storm, fixed positions from their own seed
const starRnd = mulberry32(77);
const STARS = [];
for (let i = 0; i < 40; i++) STARS.push({ x: starRnd() * 1280, y: starRnd() * 120, r: 0.6 + starRnd() * 1.1 });

export const LENS = { x: 620, y: 182 };
export const TOWER = { cx: 620, baseY: 566, topY: 214 };

function sky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 480);
  g.addColorStop(0, '#2a1245');
  g.addColorStop(0.35, '#5b2360');
  g.addColorStop(0.62, '#b34a2e');
  g.addColorStop(0.8, '#e07b2f');
  g.addColorStop(1, '#3c1c4d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 480);
  // faint stars above the storm
  ctx.fillStyle = 'rgba(230,220,255,0.6)';
  for (const s of STARS) {
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
  }
  // dim moon, small, half-hidden behind cloud
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = '#e8dcc8';
  ctx.beginPath(); ctx.arc(1085, 92, 26, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#2a1245';
  ctx.beginPath(); ctx.arc(1096, 86, 22, 0, 6.2832); ctx.fill();
  ctx.restore();
}

function clouds(ctx, t) {
  const shades = ['rgba(38,16,58,0.85)', 'rgba(58,22,74,0.8)', 'rgba(24,10,40,0.9)'];
  CLOUDS.forEach((row, layer) => {
    ctx.fillStyle = shades[layer];
    const drift = Math.sin(t * 0.05 + layer) * 6;
    for (const c of row) {
      ctx.beginPath();
      ctx.ellipse(c.x + drift * (layer + 1), c.y, c.rx, c.ry, 0, 0, 6.2832);
      ctx.fill();
    }
  });
  // distant lightning, far right, faint
  ctx.save();
  ctx.strokeStyle = 'rgba(255,236,170,0.5)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(1052, 118); ctx.lineTo(1042, 158); ctx.lineTo(1056, 168);
  ctx.lineTo(1044, 210); ctx.lineTo(1052, 236);
  ctx.stroke();
  ctx.restore();
}

function sea(ctx, t) {
  const g = ctx.createLinearGradient(0, 470, 0, 720);
  g.addColorStop(0, '#1d2f5e');
  g.addColorStop(0.5, '#12203f');
  g.addColorStop(1, '#0a1226');
  ctx.fillStyle = g;
  ctx.fillRect(0, 470, 1280, 250);
  // rolling swell lines
  ctx.strokeStyle = 'rgba(120,160,220,0.28)';
  ctx.lineWidth = 3;
  for (let row = 0; row < 4; row++) {
    const y = 492 + row * 34;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 16) {
      const yy = y + Math.sin(x * 0.02 + t * 0.9 + row * 1.7) * 5;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // foam flecks
  ctx.fillStyle = 'rgba(220,235,255,0.5)';
  for (const f of FOAM) {
    const wob = Math.sin(t * 1.1 + f.p) * 3;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y + wob, f.r, f.r * 0.32, 0, 0, 6.2832);
    ctx.fill();
  }
  // orange storm-light reflected on the water, under the lighthouse
  const rg = ctx.createLinearGradient(0, 480, 0, 640);
  rg.addColorStop(0, 'rgba(224,123,47,0.20)');
  rg.addColorStop(1, 'rgba(224,123,47,0)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(560, 480); ctx.lineTo(680, 480); ctx.lineTo(740, 640); ctx.lineTo(500, 640);
  ctx.closePath(); ctx.fill();
}

function cliff(ctx) {
  ctx.fillStyle = '#241a33';
  ctx.beginPath();
  ctx.moveTo(0, 720); ctx.lineTo(0, 640);
  ctx.lineTo(180, 596); ctx.lineTo(330, 572); ctx.lineTo(470, 566);
  ctx.lineTo(770, 566); ctx.lineTo(920, 580); ctx.lineTo(1080, 620);
  ctx.lineTo(1280, 660); ctx.lineTo(1280, 720);
  ctx.closePath(); ctx.fill();
  // rock facets
  ctx.strokeStyle = 'rgba(150,110,180,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 640); ctx.lineTo(260, 600); ctx.lineTo(420, 580);
  ctx.moveTo(880, 584); ctx.lineTo(1020, 616); ctx.lineTo(1180, 648);
  ctx.stroke();
  ctx.fillStyle = 'rgba(90,60,110,0.5)';
  ctx.beginPath();
  ctx.ellipse(240, 640, 90, 26, 0, 0, 6.2832); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(1020, 636, 110, 24, 0, 0, 6.2832); ctx.fill();
}

function tower(ctx, state, t) {
  const { cx, baseY, topY } = TOWER;
  // tower body: pale stone with dark bands
  ctx.fillStyle = '#e9e2d2';
  ctx.beginPath();
  ctx.moveTo(cx - 52, baseY); ctx.lineTo(cx - 34, topY); ctx.lineTo(cx + 34, topY);
  ctx.lineTo(cx + 52, baseY); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2a4a';
  for (const by of [300, 380, 460]) {
    ctx.beginPath();
    const w1 = 52 - (baseY - by) * 0.055, w2 = 52 - (baseY - (by + 26)) * 0.055;
    ctx.moveTo(cx - w1, by); ctx.lineTo(cx + w1, by);
    ctx.lineTo(cx + w2, by + 26); ctx.lineTo(cx - w2, by + 26);
    ctx.closePath(); ctx.fill();
  }
  // gallery + railing
  ctx.fillStyle = '#241a33';
  ctx.fillRect(cx - 62, topY - 16, 124, 18);
  ctx.strokeStyle = '#241a33'; ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(cx + i * 24, topY - 16); ctx.lineTo(cx + i * 24, topY - 34); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(cx - 56, topY - 34); ctx.lineTo(cx + 56, topY - 34); ctx.stroke();
  // lamp room
  ctx.fillStyle = '#1c1428';
  ctx.fillRect(cx - 40, 148, 80, 66);
  // door at the base
  ctx.fillStyle = '#3a2a4a';
  ctx.beginPath();
  ctx.moveTo(cx - 16, baseY); ctx.lineTo(cx - 14, baseY - 52);
  ctx.quadraticCurveTo(cx, baseY - 64, cx + 14, baseY - 52);
  ctx.lineTo(cx + 16, baseY); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e07b2f';
  ctx.beginPath(); ctx.arc(cx + 8, baseY - 28, 3, 0, 6.2832); ctx.fill();
}

export function drawLens(ctx, state, t) {
  const { x, y } = LENS;
  const lit = state.step >= 1;
  const blazing = state.won;
  if (blazing) {
    // rotating beams, the one focal point of the whole frame
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const ang = -0.5 + Math.sin(t * 0.4) * 0.12;
    for (const dir of [ang, ang + Math.PI]) {
      const bx = x + Math.cos(dir) * 700, by = y + Math.sin(dir) * 150;
      const bg = ctx.createLinearGradient(x, y, bx, by);
      bg.addColorStop(0, 'rgba(255,214,120,0.55)');
      bg.addColorStop(1, 'rgba(255,214,120,0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(x, y - 16); ctx.lineTo(bx, by - 46); ctx.lineTo(bx, by + 46); ctx.lineTo(x, y + 16);
      ctx.closePath(); ctx.fill();
    }
    const glow = ctx.createRadialGradient(x, y, 4, x, y, 260);
    glow.addColorStop(0, 'rgba(255,226,140,0.85)');
    glow.addColorStop(0.4, 'rgba(255,190,80,0.28)');
    glow.addColorStop(1, 'rgba(255,190,80,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y, 260, 0, 6.2832); ctx.fill();
    ctx.restore();
  } else if (lit) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const glow = ctx.createRadialGradient(x, y, 4, x, y, 175);
    glow.addColorStop(0, 'rgba(255,200,110,0.7)');
    glow.addColorStop(0.5, 'rgba(255,180,80,0.25)');
    glow.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y, 175, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  // the giant lens itself
  ctx.save();
  ctx.fillStyle = lit ? '#ffe9a8' : '#8f7f5e';
  ctx.beginPath(); ctx.ellipse(x, y, 26, 30, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,10,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, 26, 30, 0, 0, 6.2832); ctx.stroke();
  ctx.strokeStyle = lit ? 'rgba(120,80,20,0.7)' : 'rgba(60,50,30,0.6)';
  ctx.lineWidth = 1.5;
  for (const dy of [-16, -6, 4, 14]) {
    ctx.beginPath(); ctx.moveTo(x - 22, y + dy); ctx.lineTo(x + 22, y + dy); ctx.stroke();
  }
  ctx.restore();
  // lamp-room glass shine
  ctx.strokeStyle = 'rgba(233,226,210,0.9)';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 40, 148, 80, 66);
}

export function drawLogbook(ctx, state, t) {
  // a wooden lectern on the cliff with the old logbook open on it
  const x = 768, y = 528;
  ctx.save();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 44); ctx.lineTo(x - 4, y - 6); ctx.lineTo(x + 4, y - 6); ctx.lineTo(x + 8, y + 44);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y + 46, 26, 6, 0, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.moveTo(x - 34, y - 12); ctx.lineTo(x + 34, y - 12); ctx.lineTo(x + 26, y + 8); ctx.lineTo(x - 26, y + 8);
  ctx.closePath(); ctx.fill();
  // open pages, cream with ruled lines
  ctx.fillStyle = '#f2e6c8';
  ctx.beginPath(); ctx.moveTo(x - 30, y - 12); ctx.lineTo(x, y - 18); ctx.lineTo(x, y + 4); ctx.lineTo(x - 26, y + 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8d9b0';
  ctx.beginPath(); ctx.moveTo(x + 30, y - 12); ctx.lineTo(x, y - 18); ctx.lineTo(x, y + 4); ctx.lineTo(x + 26, y + 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,30,0.6)'; ctx.lineWidth = 1;
  for (const dy of [-12, -6, 0]) {
    ctx.beginPath(); ctx.moveTo(x - 26, y + dy); ctx.lineTo(x - 4, y + dy - 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 4, y + dy - 2); ctx.lineTo(x + 26, y + dy); ctx.stroke();
  }
  ctx.restore();
}

export function drawScene(ctx, state, t) {
  sky(ctx);
  clouds(ctx, t);
  sea(ctx, t);
  cliff(ctx);
  tower(ctx, state, t);
  drawLens(ctx, state, t);
}
