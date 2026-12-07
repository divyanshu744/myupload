// NACHIKETA (Nachiketa and Yama, Katha Upanishad 1.1-1.3): shot list (Katha style, Hindi). Cut paper on parchment; no faces, no violence shown.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, Wd, T, lineWords } from './core/timing.js';
import * as K from './core/kit.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
const rad = (d) => d * Math.PI / 180;
const C = {
  vishnu: '#4A6E9E', shiva: '#9DB4BE', asura: '#A88E78', milk: '#F4EDDA', milk2: '#E6DBC0', milk3: '#D8CAA8',
  saffron: '#C8702F', poison: '#2C3328', poison2: '#454F3C', throat: '#2F5FA8', lotus: '#C9575A', lotus2: '#E39A8E',
  white: '#F4EFE2', grey: '#B8B0A2', leaf: '#6F8A4A', sky: '#E7D7AE', hair: '#3E2C1E', dusk: '#2F3550',
};

// ═════════════ PAGES ═════════════
function skyPage(seed, sky = C.sky) {
  K.parchment(seed); ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = sky; ctx.fillRect(-300, -300, W + 600, 1500); ctx.restore();
}
function cloud(x, y, s, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); for (const [dx, dy, r] of [[-90, 10, 55], [-30, -25, 75], [50, -10, 65], [110, 15, 45]]) { ctx.moveTo(dx + r, dy); ctx.arc(dx, dy, r, 0, TAU); } ctx.rect(-140, 10, 270, 50); }, C.white, { shadow: 0.4, edge: 4 }); ctx.restore(); }
function heavenClouds(t) { cloud(180 + Math.sin(t * 0.4) * 20, 700, 1.1); cloud(880 - Math.sin(t * 0.3) * 20, 560, 0.9); cloud(560, 330, 0.6, 0.8); }
function ground(y = 1450, col = P.sepia) { cut(P_rr(-300, y, W + 600, 900, 0), col, { shadow: 0, edge: 0 }); }
function cloudGround(y = 1450) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 90) ctx.arc(x + 45, y, 55, Math.PI, 0); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, C.white, { shadow: 0.6, edge: 5 }); }
/** the Ocean of Milk: layered cream waves from y0 down. mid() is drawn behind the front layers (things IN the ocean) */
function ocean(t, y0 = 1150, mid = null, swirl = 0) {
  for (let i = 0; i < 4; i++) {
    const y = y0 + i * 110;
    cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.011 + t * (1.4 + swirl * 3) * (i % 2 ? -1 : 1) + i) * (18 + swirl * 22)); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, [C.milk, C.milk2, C.milk, C.milk3][i], { shadow: 0.6, edge: 5 });
    if (i === 0 && mid) mid();
  }
}

// ═════════════ PEOPLE ═════════════
function arm(px, py, deg, col, len = 220) {
  const r = rad(-deg);
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(px, py); ctx.rotate(r); ctx.roundRect(-20, 0, 40, len, 20); ctx.restore(); }, col, { shadow: 0.5, edge: 4 });
  return [px - len * Math.sin(r), py + len * Math.cos(r)];
}
// ═════════════ OBJECTS ═════════════
function chakra(x, y, s, t = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3); ctx.scale(s, s); cut(P_circ(0, 0, 40), P.gold, { shadow: 0.4, edge: 3 }); circle(0, 0, 24, '#A87A22'); for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate(i * TAU / 8); ctx.fillStyle = P.gold; ctx.fillRect(-3, -40, 6, 52); ctx.restore(); } circle(0, 0, 9, P.crimson); ctx.restore(); }
function shankh(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-20, -45); ctx.quadraticCurveTo(40, -30, 30, 20); ctx.quadraticCurveTo(10, 50, -15, 40); ctx.quadraticCurveTo(-40, 0, -20, -45); }, C.white, { shadow: 0.4, edge: 3 }); ctx.strokeStyle = C.grey; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 5, 14, 0, 5); ctx.stroke(); ctx.restore(); }
function trishul(x, y, len = 640) { cut(P_rr(x - 8, y - len, 16, len, 6), P.ink, { shadow: 0.5, edge: 3 }); cut(() => { ctx.beginPath(); const t = y - len; ctx.moveTo(x - 60, t - 70); ctx.quadraticCurveTo(x - 60, t + 10, x, t + 10); ctx.quadraticCurveTo(x + 60, t + 10, x + 60, t - 70); ctx.lineTo(x + 46, t - 20); ctx.quadraticCurveTo(x, t - 10, x - 46, t - 20); ctx.closePath(); ctx.moveTo(x - 10, t); ctx.lineTo(x, t - 100); ctx.lineTo(x + 10, t); ctx.closePath(); }, '#8E8676', { shadow: 0.4, edge: 3 }); }
function glow(x, y, r, a = 1, col = '242,200,90') { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},0.85)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
/** golden kalash with mango leaves; g = glow 0..1 */
function kalash(x, y, s = 1, g = 0, t = 0) {
  glow(x, y - 60 * s, 260 * s, g * (0.8 + 0.2 * Math.sin(t * 4)));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 0, 1]) cut(P_poly([[k * 22, -150], [k * 70 - 10, -200 + Math.abs(k) * 25], [k * 22 + 18, -150]]), C.leaf, { shadow: 0.3, edge: 3 });
  cut(P_circ(0, -165, 34), P.sepia, { shadow: 0.3, edge: 3 });
  cut(P_rr(-48, -150, 96, 40, 10), P.gold, { shadow: 0.4, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-40, -112); ctx.bezierCurveTo(-130, -90, -120, 0, -50, 0); ctx.lineTo(50, 0); ctx.bezierCurveTo(120, 0, 130, -90, 40, -112); ctx.closePath(); }, P.gold);
  ctx.strokeStyle = P.crimson; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-95, -60); ctx.quadraticCurveTo(0, -30, 95, -60); ctx.stroke();
  ctx.restore();
}
function garland(x, y, s = 1, sag = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (let i = 0; i <= 18; i++) { const a = Math.PI * i / 18; const px = -Math.cos(a) * 90, py = Math.sin(a) * 120 * sag; cut(P_circ(px, py, 17), [C.saffron, P.gold, P.crimson][i % 3], { shadow: 0.3, edge: 2 }); } ctx.restore(); }
function petals(x, y, p, seed = 0) { for (let i = 0; i < 12; i++) { const a = rnd(i + seed) * TAU, r = eo(p) * (80 + rnd(i + 3) * 150); ell(x + Math.cos(a) * r, y - Math.abs(Math.sin(a)) * r * 0.5 + p * 40, 14, 9, [C.saffron, P.gold, P.crimson][i % 3], a); } }
function lotus(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [a, c] of [[-60, C.lotus], [60, C.lotus], [-30, C.lotus2], [30, C.lotus2], [0, C.lotus]]) cut(() => { ctx.beginPath(); ctx.save(); ctx.rotate(rad(a)); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-55, -80, 0, -170); ctx.quadraticCurveTo(55, -80, 0, 0); ctx.restore(); }, c, { shadow: 0.4, edge: 3 }); cut(P_rr(-120, -10, 240, 26, 13), C.leaf, { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** white elephant facing right, standing on (x, y). step lifts the front foot (0..1). Returns the top of the head. */
function elephant(x, y, s = 1, step = 0, walk = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = '#E9E3D4', sh = '#CFC6B2';
  for (const [lx, k] of [[-170, 1], [-60, -1], [60, 1], [170, -1]]) { const up = (lx === 170 ? step * 120 : 0) + Math.max(0, Math.sin(walk + (k > 0 ? 0 : Math.PI))) * 25; cut(P_rr(lx - 40, -230 - up, 80, 230, 20), lx < 0 ? sh : col, { shadow: 0.5, edge: 4 }); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -330, 260, 170, 0, 0, TAU); }, col);
  cut(P_rr(-150, -520, 300, 70, 14), P.crimson, { shadow: 0.4, edge: 3 }); ctx.fillStyle = P.gold; for (let i = 0; i < 6; i++) ctx.fillRect(-140 + i * 50, -460, 30, 14);
  cut(() => { ctx.beginPath(); ctx.moveTo(300, -380); ctx.bezierCurveTo(380, -300, 380, -150, 330, -60); ctx.lineTo(300, -70); ctx.bezierCurveTo(330, -170, 310, -280, 250, -330); ctx.closePath(); }, col, { shadow: 0.5, edge: 4 });
  cut(P_circ(270, -440, 105), col); cut(() => { ctx.beginPath(); ctx.ellipse(205, -430, 70, 95, -0.2, 0, TAU); }, sh, { shadow: 0.4, edge: 4 });
  cut(P_poly([[300, -360], [380, -330], [300, -340]]), C.white, { shadow: 0.3, edge: 2 }); circle(305, -470, 9, P.ink);
  cut(P_poly([[230, -545], [270, -585], [310, -545]]), P.gold, { shadow: 0.3, edge: 3 });
  ctx.restore(); return [x + 270 * s, y - 545 * s];
}
function cow(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = '#F1EBDD'; for (const lx of [-110, -50, 60, 120]) cut(P_rr(lx - 18, -160, 36, 160, 12), lx < 0 ? '#D8D0BE' : col, { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -210, 170, 85, 0, 0, TAU); }, col); cut(P_poly([[-40, -290], [0, -320], [40, -290]]), col, { shadow: 0.3, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(200, -270, 55, 45, 0.3, 0, TAU); }, col); for (const k of [-1, 1]) cut(P_poly([[190 + k * 18, -310], [185 + k * 40, -380], [205 + k * 10, -310]]), P.gold, { shadow: 0.3, edge: 2 }); circle(215, -280, 7, P.ink); cut(P_rr(-60, -250, 120, 22, 8), P.crimson, { shadow: 0, edge: 2 }); ctx.restore(); }
function horse(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = '#F4EFE2'; for (const lx of [-110, -60, 70, 120]) cut(P_rr(lx - 15, -200, 30, 200, 10), lx < 0 ? '#DCD4C2' : col, { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -250, 170, 75, 0, 0, TAU); }, col); cut(P_poly([[110, -290], [190, -430], [250, -400], [170, -260]]), col); cut(() => { ctx.beginPath(); ctx.ellipse(235, -410, 70, 34, 0.5, 0, TAU); }, col); cut(P_poly([[120, -310], [170, -440], [150, -300]]), P.gold, { shadow: 0.3, edge: 2 }); circle(240, -425, 6, P.ink); ctx.restore(); }
function tree(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-30, -300, 60, 300, 10), P.sepia); for (const [px, py, r] of [[0, -420, 150], [-120, -340, 100], [120, -340, 100], [0, -300, 90]]) cut(P_circ(px, py, r), P.forest, { shadow: 0.4, edge: 4 }); for (let i = 0; i < 9; i++) glow(-150 + rnd(i) * 300, -480 + rnd(i + 4) * 220, 30, 0.7 + 0.3 * Math.sin(t * 3 + i)), circle(-150 + rnd(i) * 300, -480 + rnd(i + 4) * 220, 14, P.gold); ctx.restore(); }
function palace(x, y, s = 1, flags = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-360, -380, 720, 380, 6), '#E2C47A'); for (const [px, r] of [[-250, 90], [0, 150], [250, 90]]) { cut(P_rr(px - r, -380 - r * 0.9, r * 2, r * 0.9 + 4, 4), '#E2C47A', { shadow: 0.3, edge: 3 }); cut(() => { ctx.beginPath(); ctx.arc(px, -380 - r * 0.9, r, Math.PI, TAU); ctx.closePath(); }, P.gold); cut(P_rr(px - 6, -380 - r * 1.9 - 60, 12, 70, 4), P.ink, { shadow: 0.3, edge: 2 }); if (flags > 0) cut(P_poly([[px + 6, -380 - r * 1.9 - 60], [px + 6 + 90 * flags, -380 - r * 1.9 - 35], [px + 6, -380 - r * 1.9 - 10]]), P.crimson, { shadow: 0.3, edge: 2 }); } for (let i = 0; i < 5; i++) { rr(-300 + i * 140, -260, 60, 260, [30, 30, 0, 0]); ctx.fillStyle = '#8A6A48'; ctx.fill(); } ctx.restore(); }
function sparkles(x, y, r, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 10; i++) { const ang = i / 10 * TAU + t * 0.8, rr_ = r * (0.6 + 0.4 * rnd(i)); const px = x + Math.cos(ang) * rr_, py = y + Math.sin(ang) * rr_, k = 10 + 8 * Math.sin(t * 6 + i); ctx.fillStyle = '#F2C14E'; ctx.beginPath(); ctx.moveTo(px, py - k * 2); ctx.lineTo(px + k * 0.5, py); ctx.lineTo(px, py + k * 2); ctx.lineTo(px - k * 0.5, py); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function wash(col, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); }
function arrow(x0, y0, x1, y1, p = 1) { if (p <= 0.02) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p); line([[x0, y0], [x, y]], P.crimson, 14); const a = Math.atan2(y1 - y0, x1 - x0); cut(P_poly([[x + Math.cos(a) * 40, y + Math.sin(a) * 40], [x + Math.cos(a + 2.4) * 40, y + Math.sin(a + 2.4) * 40], [x + Math.cos(a - 2.4) * 40, y + Math.sin(a - 2.4) * 40]]), P.crimson, { shadow: 0.4, edge: 3 }); }
function diya(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -60, 90, 0.8 + 0.2 * Math.sin(t * 9)); cut(() => { ctx.beginPath(); ctx.moveTo(-60, -20); ctx.quadraticCurveTo(0, 30, 60, -20); ctx.lineTo(80, -30); ctx.lineTo(-60, -30); ctx.closePath(); }, '#A0522D', { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.moveTo(60, -30); ctx.quadraticCurveTo(80 + Math.sin(t * 11) * 4, -70, 70, -100); ctx.quadraticCurveTo(50, -60, 60, -30); }, '#F2A93B', { shadow: 0, edge: 0 }); ctx.restore(); }
function modak(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(0, -60); ctx.quadraticCurveTo(50, -10, 40, 20); ctx.lineTo(-40, 20); ctx.quadraticCurveTo(-50, -10, 0, -60); }, '#F1E4C4', { shadow: 0.4, edge: 3 }); ctx.restore(); }
function lota(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-25, -70); ctx.lineTo(25, -70); ctx.lineTo(20, -50); ctx.bezierCurveTo(70, -40, 70, 20, 0, 20); ctx.bezierCurveTo(-70, 20, -70, -40, -20, -50); ctx.closePath(); }, '#C27A3A', { shadow: 0.4, edge: 3 }); ctx.restore(); }
function pothi(x, y, s = 1, p = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-300, -70, 600, 140, 10), '#D9B977'); ctx.strokeStyle = 'rgba(62,44,30,0.6)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-250, -40 + i * 26); ctx.lineTo(-250 + 500 * clamp(p * 1.3 - i * 0.1), -40 + i * 26); ctx.stroke(); } for (const k of [-160, 160]) circle(k, 0, 10, P.crimson); cut(P_rr(-320, -80, 30, 160, 6), P.wine, { shadow: 0.3, edge: 2 }); cut(P_rr(290, -80, 30, 160, 6), P.wine, { shadow: 0.3, edge: 2 }); ctx.restore(); }
function thought(x, y, s, t) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy, r] of [[-150, 170, 18], [-110, 120, 28]]) cut(P_circ(dx, dy, r), C.white, { shadow: 0.3, edge: 3 }); cloud(0, 0, 0.9); ctx.font = `800 110px NotoDeva`; ctx.fillStyle = P.crimson; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 10 + Math.sin(t * 4) * 6); ctx.restore(); }
function dayPage(seed) { skyPage(seed); heavenClouds(0); }
function bigCross(x, y, p) { if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p); ctx.lineCap = 'round'; ctx.strokeStyle = P.crimson; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x - 110, y - 110); ctx.lineTo(x - 110 + 220 * clamp(p * 2), y - 110 + 220 * clamp(p * 2)); ctx.stroke(); if (p > 0.5) { ctx.beginPath(); ctx.moveTo(x + 110, y - 110); ctx.lineTo(x + 110 - 220 * clamp(p * 2 - 1), y - 110 + 220 * clamp(p * 2 - 1)); ctx.stroke(); } ctx.restore(); }
function bigText(text, x, y, size, col, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `800 ${size}px NotoDeva`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 14; ctx.strokeStyle = P.edge; ctx.strokeText(text, 0, 0); ctx.fillStyle = col; ctx.fillText(text, 0, 0); ctx.restore(); }

// ═════════════ PEOPLE (person from samudra-manthan + krishna / pagri heads) ═════════════
/** a figure standing on (x, y). o = { h, dir, skin, robe, trim, head: 'crown'|'jata'|'sage'|'asura'|'bun'|'krishna'|'pagri'|'none',
 *  arm (front arm deg: 0 down, 90 forward, 180 up), back, halo 0..1, hold: fn(hx, hy), holdBack, sari, bob, beard, finger } */
function person(o) {
  const h = o.h || 640, d = o.dir || 1, s = h / 640;
  ctx.save(); ctx.translate(o.x, o.y + (o.bob || 0)); ctx.scale(s * d, s);
  const skin = o.skin || P.skin, robe = o.robe || P.wine, trim = o.trim || P.gold;
  if (o.halo > 0) { ctx.save(); ctx.globalAlpha = clamp(o.halo); const g = ctx.createRadialGradient(0, -540, 40, 0, -540, 190); g.addColorStop(0, 'rgba(242,200,90,0.9)'); g.addColorStop(1, 'rgba(242,200,90,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -540, 190, 0, TAU); ctx.fill(); cut(P_circ(0, -545, 112), '#E2B44E', { shadow: 0.2, edge: 4 }); ctx.restore(); }
  const bh = arm(-30, -440, o.back ?? 10, skin); if (o.holdBack) o.holdBack(bh[0], bh[1]);
  if (o.sari) cut(P_poly([[-70, -470], [70, -470], [125, 0], [-125, 0]]), robe);
  else { cut(P_poly([[-72, -470], [72, -470], [80, -250], [-80, -250]]), skin); cut(P_poly([[-85, -260], [85, -260], [110, 0], [-110, 0]]), robe); }
  cut(P_poly([[-72, -470], [-30, -470], [80, -280], [40, -260]]), o.sari ? trim : (o.sash || robe), { shadow: 0.4, edge: 3 });
  rr(-85, -275, 170, 24, 8); ctx.fillStyle = trim; ctx.fill();
  const hd = o.head || 'none';
  if (hd !== 'sage' && hd !== 'pagri') { ctx.beginPath(); ctx.arc(0, -470, 55, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = P.gold; ctx.lineWidth = 9; ctx.stroke(); }
  if (hd === 'bun') cut(P_circ(-45, -590, 42), C.hair, { shadow: 0.4, edge: 4 });
  if (hd === 'krishna') cut(P_circ(-40, -585, 46), C.hair, { shadow: 0.4, edge: 4 });
  cut(P_circ(0, -540, 66), skin);
  if (hd === 'crown') { cut(P_poly([[-58, -580], [-62, -660], [-30, -640], [0, -700], [30, -640], [62, -660], [58, -580]]), P.gold, { shadow: 0.5, edge: 4 }); circle(0, -625, 10, P.crimson); }
  if (hd === 'bun') cut(P_poly([[-50, -590], [-30, -640], [0, -615], [30, -640], [50, -590]]), P.gold, { shadow: 0.3, edge: 3 });
  if (hd === 'krishna') {
    cut(P_poly([[-56, -585], [-40, -630], [0, -612], [40, -630], [56, -585]]), P.gold, { shadow: 0.3, edge: 3 }); circle(0, -606, 8, P.crimson);
    // peacock feather
    ctx.save(); ctx.translate(18, -620); ctx.rotate(0.35); line([[0, 0], [0, -120]], P.sepia, 5);
    cut(() => { ctx.beginPath(); ctx.ellipse(0, -120, 30, 50, 0, 0, TAU); }, '#2E7D6B', { shadow: 0.3, edge: 3 });
    ell(0, -112, 18, 30, '#E0B23C'); ell(0, -108, 10, 17, '#2F5FA8'); ctx.restore();
  }
  if (hd === 'pagri') { cut(P_rr(-64, -650, 128, 78, 34), o.pagri || C.saffron, { shadow: 0.4, edge: 4 }); circle(46, -640, 14, P.gold); }
  if (hd === 'sage') cut(P_circ(0, -610, 52), C.white, { shadow: 0.4, edge: 4 });
  if (hd === 'jata') { cut(P_circ(0, -622, 44), C.hair, { shadow: 0.4, edge: 4 }); rr(-40, -600, 80, 14, 6); ctx.fillStyle = o.band || P.gold; ctx.fill(); }
  if (hd === 'queen') { cut(P_circ(-45, -590, 42), C.hair, { shadow: 0.4, edge: 4 }); cut(P_poly([[-52, -585], [-56, -650], [-26, -630], [0, -680], [26, -630], [56, -650], [52, -585]]), P.gold, { shadow: 0.4, edge: 3 }); }
  if (o.beard || hd === 'sage') cut(P_poly([[-46, -510], [46, -510], [0, -400]]), C.white, { shadow: 0.4, edge: 4 });
  const fh = arm(30, -440, o.arm ?? 10, skin); rr(15, -400, 30, 14, 5); ctx.fillStyle = P.gold; ctx.fill();
  if (o.finger) { const r = rad(-(o.arm ?? 10)); ctx.save(); ctx.translate(fh[0], fh[1]); ctx.rotate(r); cut(P_rr(-8, -10, 16, 46, 8), skin, { shadow: 0.3, edge: 3 }); ctx.restore(); }
  if (o.hold) o.hold(fh[0], fh[1]);
  ctx.restore();
}
const KR = { skin: '#3F6FA8', robe: '#E0B23C', trim: P.crimson, head: 'krishna', sash: P.crimson };
const INDRA = { skin: P.skin, robe: P.royal, trim: P.gold, head: 'crown' };
const NANDA = { skin: P.skin, robe: '#EFE6D0', trim: P.gold, head: 'pagri', beard: true, pagri: '#C8952F' };
const GOPA = (i) => ({ skin: [P.skin, '#D6A57A', '#C99468'][i % 3], robe: ['#EFE6D0', '#C8702F', '#E0D2B0'][i % 3], trim: [P.crimson, P.sepia, P.green][i % 3], head: 'pagri', pagri: [C.saffron, P.crimson, '#E0B23C'][i % 3] });
const GOPI = (i) => ({ skin: [P.skin, '#D6A57A'][i % 2], robe: [P.crimson, P.green, P.wine][i % 3], trim: P.gold, head: 'bun', sari: true });
/** a villager by index (alternating gopa / gopi) */
function villager(i, x, y, h, o = {}) { person({ ...(i % 2 ? GOPI(i) : GOPA(i)), x, y, h, ...o }); }
function flute(hx, hy) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.9); cut(P_rr(-12, -150, 24, 260, 10), '#B07A3A', { shadow: 0.4, edge: 3 }); for (let i = 0; i < 4; i++) circle(0, -110 + i * 40, 5, P.ink); ctx.restore(); }

// ═════════════ LAKSHMAN REKHA ADDITIONS ═════════════
const RAMA = { skin: '#3F6FA8', robe: '#E0B23C', trim: P.crimson, head: 'jata', sash: P.crimson };
const LAKSH = { skin: '#E3B98F', robe: '#C8702F', trim: P.gold, head: 'jata', sash: P.wine };
const SITA = { skin: '#E3B98F', robe: P.crimson, trim: P.gold, head: 'bun', sari: true };
const SANNYASI = { skin: '#B98A68', robe: '#C8702F', trim: P.wine, head: 'sage', sash: '#A85A28' };
const RAVANA = { skin: '#A88E78', robe: P.ink, trim: P.gold, head: 'crown', sash: P.crimson };
const MANDO = { skin: '#E3B98F', robe: P.royal, trim: P.gold, head: 'queen', sari: true };
const SAGE = { skin: '#D6A57A', robe: '#EFE6D0', trim: P.sepia, head: 'sage', sash: '#C8702F' };
function bow(hx, hy, s = 1, draw = 0) { ctx.save(); ctx.translate(hx, hy); ctx.scale(s, s); ctx.strokeStyle = '#6B4E32'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(-120, 0, 190, -1.0, 1.0); ctx.stroke(); ctx.strokeStyle = P.edge; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-120 + 190 * Math.cos(-1.0), 190 * Math.sin(-1.0)); ctx.lineTo(-20 - draw * 60, 0); ctx.lineTo(-120 + 190 * Math.cos(1.0), 190 * Math.sin(1.0)); ctx.stroke(); ctx.restore(); }
function arrowShaft(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-120, -5, 200, 10, 4), '#8A6A48', { shadow: 0.3, edge: 2 }); cut(P_poly([[80, -16], [120, 0], [80, 16]]), '#9C9C9C', { shadow: 0.3, edge: 2 }); cut(P_poly([[-120, 0], [-150, -18], [-100, 0], [-150, 18]]), P.crimson, { shadow: 0.2, edge: 2 }); ctx.restore(); }
/** the golden deer facing right, standing on (x, y); leap 0..1 lifts it in an arc pose */
function deer(x, y, s = 1, t = 0, leap = 0, a = 1) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y - Math.sin(leap * Math.PI) * 160 * s); ctx.scale(s, s); ctx.rotate(-0.25 * Math.sin(leap * TAU));
  glow(0, -220, 260, 0.6 + 0.2 * Math.sin(t * 5)); const col = '#D9A531', dk = '#B8862A';
  for (const [lx, k] of [[-90, 1], [-60, -1], [70, 1], [100, -1]]) { const sw = leap > 0 ? (k * 0.5) : Math.sin(t * 2 + k) * 0.05; ctx.save(); ctx.translate(lx, -150); ctx.rotate(sw); cut(P_rr(-11, 0, 22, 150, 8), k < 0 ? dk : col, { shadow: 0.4, edge: 3 }); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -200, 140, 62, 0, 0, TAU); }, col);
  cut(P_poly([[90, -230], [150, -350], [190, -340], [140, -210]]), col, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(190, -360, 52, 28, 0.4, 0, TAU); }, col, { shadow: 0.3, edge: 3 });
  ctx.strokeStyle = '#8A6A30'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (const k of [0, 1]) { ctx.beginPath(); ctx.moveTo(165 + k * 15, -385); ctx.lineTo(150 + k * 25, -450); ctx.lineTo(125 + k * 25, -480); ctx.moveTo(152 + k * 25, -440); ctx.lineTo(185 + k * 25, -470); ctx.stroke(); }
  for (let i = 0; i < 9; i++) circle(-100 + (i % 5) * 45 + (i > 4 ? 22 : 0), -215 + (i > 4 ? 30 : 0), 9, '#F4EFE2');
  circle(205, -368, 6, P.ink); cut(P_poly([[-135, -215], [-175, -250], [-150, -200]]), col, { shadow: 0.2, edge: 2 });
  ctx.restore(); sparkles(x, y - 220 * s, 220 * s, t, 0.7 * a);
}
function forestTree(x, y, s = 1, g = 0, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-26, -280, 52, 280, 10), P.sepia); for (const [px, py, r] of [[0, -400, 140], [-110, -320, 100], [110, -320, 100]]) cut(P_circ(px, py, r), P.forest, { shadow: 0.4, edge: 4 }); if (g > 0) { glow(0, -380, 220, g * (0.7 + 0.2 * Math.sin(t * 3 + x))); for (let i = 0; i < 5; i++) circle(-90 + rnd(i + x) * 180, -460 + rnd(i + 3 + x) * 160, 10 * g, P.gold); } ctx.restore(); }
function forest(t, g = 0) { forestTree(90, 1430, 0.95, g, t); forestTree(1000, 1440, 1.0, g, t); forestTree(300, 1250, 0.6, g, t); forestTree(800, 1240, 0.55, g, t); }
function kuti(x = 540, y = 1480, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-170, -230, 340, 230, 6), '#C9A86A'); ctx.strokeStyle = '#8A6E3A'; ctx.lineWidth = 5; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-160 + i * 45, -225); ctx.lineTo(-160 + i * 45, -5); ctx.stroke(); } cut(P_rr(-40, -150, 80, 150, [36, 36, 0, 0]), '#5A4028', { shadow: 0, edge: 3 }); cut(P_poly([[-220, -210], [0, -400], [220, -210]]), '#9C8A52', { shadow: 0.5, edge: 4 }); ctx.strokeStyle = '#7A6A3A'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-200 + i * 66, -215); ctx.lineTo(0, -390); ctx.stroke(); } ctx.restore(); }
function forestPage(seed, dark = 0) { skyPage(seed, '#DCCB98'); cloud(260, 380, 0.8, 0.8); cloud(820, 300, 0.7, 0.8); wash(C.dusk, dark); }
function grass(y = 1480) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 60) { ctx.lineTo(x + 20, y - 26); ctx.lineTo(x + 40, y); } ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, '#8C9A5E', { shadow: 0.6, edge: 4 }); }
/** the famous line on the ground, drawn from left to right (p), glowing */
function rekha(x0, x1, y, p = 1, a = 1, col = '242,160,60') { if (p <= 0.01 || a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); const x = lerp(x0, x1, p); ctx.shadowColor = `rgba(${col},0.9)`; ctx.shadowBlur = 30; ctx.strokeStyle = `rgb(${col})`; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); for (let xx = x0; xx <= x; xx += 20) ctx.lineTo(xx, y + Math.sin(xx * 0.05) * 5); ctx.stroke(); ctx.restore(); }
function rings(x, y, t, a = 1, col = P.crimson, n = 4) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.strokeStyle = col; ctx.lineWidth = 10; for (let i = 0; i < n; i++) { const k = (t * 1.2 + i / n) % 1; ctx.globalAlpha = clamp(a) * (1 - k); ctx.beginPath(); ctx.arc(x, y, 60 + k * 380, -0.7, 0.7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 60 + k * 380, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke(); } ctx.restore(); }
function smoke(x, y, p, seed = 0) { if (p <= 0 || p >= 1) return; for (let i = 0; i < 8; i++) { const a = rnd(i + seed) * TAU, r = eo(p) * (60 + rnd(i + 2) * 160); ctx.save(); ctx.globalAlpha = 1 - p; cut(P_circ(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.6 - p * 80, 40 + rnd(i) * 40 + p * 40), '#8E8676', { shadow: 0, edge: 3 }); ctx.restore(); } }
/** a dark rakshasa silhouette (Maricha / shadow) standing on (x, y) */
function rakshasaShadow(x, y, h, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); person({ skin: '#3B2E3A', robe: '#2A2230', trim: '#5A3A4A', head: 'none', x, y, h, arm: 140, back: 150 }); ctx.save(); ctx.translate(x, y - h * 540 / 640); const s = h / 640; ctx.scale(s, s); for (const k of [-1, 1]) cut(P_poly([[k * 30, -50], [k * 70, -130], [k * 55, -40]]), '#2A2230', { shadow: 0.2, edge: 3 }); circle(-22, -5, 9, P.crimson); circle(22, -5, 9, P.crimson); ctx.restore(); ctx.restore(); }
/** Ravana in his own form: crowned with ten heads (five each side, smaller) */
function ravana(x, y, h, o = {}) { const s = h / 640; for (let i = 4; i >= 0; i--) for (const k of [-1, 1]) { if (k === 1 && i === 4) continue; ctx.save(); ctx.translate(x + k * (i + 1) * 62 * s, y - 540 * s + (i + 1) * 12 * s); ctx.scale(s * 0.72, s * 0.72); cut(P_circ(0, 0, 66), '#9A8070', { shadow: 0.3, edge: 3 }); cut(P_poly([[-50, -40], [-54, -100], [-25, -80], [0, -125], [25, -80], [54, -100], [50, -40]]), P.gold, { shadow: 0.3, edge: 3 }); ctx.restore(); } person({ ...RAVANA, x, y, h, ...o }); }
function danda(hx, hy) { cut(P_rr(hx - 7, hy - 300, 14, 520, 6), '#8A6A48', { shadow: 0.4, edge: 3 }); }
function kamandal(hx, hy) { lota(hx, hy + 70, 0.9); }
function mat(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 150, 34, 0, 0, TAU); }, '#B9A15E', { shadow: 0.4, edge: 4 }); ctx.strokeStyle = '#8A7A3A'; ctx.lineWidth = 4; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 38, -28); ctx.lineTo(i * 38, 28); ctx.stroke(); } ctx.restore(); }
function tv(x, y, s, inner, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const k of [-1, 1]) line([[k * 20, -300], [k * 120, -440]], P.ink, 8); cut(P_rr(-330, -300, 660, 500, 40), '#6B4E32'); cut(P_rr(-290, -260, 470, 420, 30), '#2B3340', { shadow: 0, edge: 3 }); ctx.save(); ctx.beginPath(); ctx.roundRect(-290, -260, 470, 420, 30); ctx.clip(); inner(); ctx.restore(); for (const k of [0, 1]) circle(245, -150 + k * 110, 30, '#C8952F'); for (const k of [-1, 1]) cut(P_rr(k * 220 - 15, 200, 30, 70, 6), '#4A3828', { shadow: 0.3, edge: 2 }); ctx.restore(); }
function scrollCard(lines_, x, y, sc = 1, size = 60) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `800 ${size}px NotoDeva`; const w = Math.max(...lines_.map((l) => ctx.measureText(l).width)) + 110, h = lines_.length * size * 1.6 + 90; cut(P_rr(-w / 2, -h / 2, w, h, 10), '#EFE2BE'); for (const k of [-1, 1]) cut(P_rr(-w / 2 - 20, k * h / 2 - 22, w + 40, 44, 22), P.wine, { shadow: 0.4, edge: 3 }); ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; lines_.forEach((l, i) => ctx.fillText(l, 0, (i - (lines_.length - 1) / 2) * size * 1.6 + 6)); ctx.restore(); }
function bubble(x, y, s, t) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.roundRect(-300, -200, 600, 360, 60); ctx.moveTo(-120, 150); ctx.lineTo(-200, 270); ctx.lineTo(-30, 155); }, '#F4EFE2'); for (let i = 0; i < 3; i++) circle(-120 + i * 120, -20, 34 + 6 * Math.sin(t * 6 + i), [P.crimson, P.gold, P.royal][i]); ctx.restore(); }

// ═════════════ AHALYA ADDITIONS ═════════════
const VISHWA = { skin: '#D6A57A', robe: '#C8702F', trim: P.gold, head: 'sage', sash: P.wine };
const GAUTAMA = { skin: '#C99468', robe: '#EFE6D0', trim: P.sepia, head: 'sage', sash: '#8C9A5E' };
const AHALYA = { skin: '#E3B98F', robe: '#2E7D6B', trim: P.gold, head: 'bun', sari: true };
/** a grey rock, optionally with the outline of a seated woman (the popular "shila" image) */
function shila(x, y, s = 1, fig = 0, crack = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-240, 0); ctx.bezierCurveTo(-260, -140, -170, -300, -40, -320); ctx.bezierCurveTo(110, -340, 250, -220, 240, -60); ctx.lineTo(240, 0); ctx.closePath(); }, '#9A958A', { shadow: 0.6, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.ellipse(-60, -230, 70, 40, -0.3, 0, TAU); }, '#ADA89C', { shadow: 0, edge: 0 });
  if (fig > 0) { ctx.save(); ctx.globalAlpha = clamp(fig) * 0.7; ctx.strokeStyle = '#6E6A60'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -230, 42, 0, TAU); ctx.moveTo(-30, -190); ctx.quadraticCurveTo(-90, -60, -110, -20); ctx.moveTo(30, -190); ctx.quadraticCurveTo(90, -60, 110, -20); ctx.moveTo(-110, -20); ctx.lineTo(110, -20); ctx.stroke(); ctx.restore(); }
  if (crack > 0) { ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.beginPath(); const pts = [[-20, -320], [10, -240], [-30, -170], [20, -90], [-10, 0]]; const n = Math.max(1, Math.floor(pts.length * clamp(crack))); ctx.moveTo(...pts[0]); for (let i = 1; i < n; i++) ctx.lineTo(...pts[i]); ctx.stroke(); }
  ctx.restore();
}
function dryTree(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#6B4E32'; ctx.lineCap = 'round'; const br = (x0, y0, a, l, w) => { if (l < 30) return; const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); br(x1, y1, a - 0.45, l * 0.68, w * 0.65); br(x1, y1, a + 0.4, l * 0.62, w * 0.65); }; br(0, 0, -Math.PI / 2, 230, 34); ctx.restore(); }
function ruinedAshram(t, life = 0) {
  dryTree(140, 1460, 1.1); dryTree(950, 1450, 0.95);
  kuti(540, 1440, 1.0);
  if (life < 1) { ctx.save(); ctx.globalAlpha = 1 - life; ctx.strokeStyle = '#5F7040'; ctx.lineWidth = 7; for (let i = 0; i < 6; i++) { ctx.beginPath(); const x0 = 380 + i * 60; ctx.moveTo(x0, 1440); ctx.bezierCurveTo(x0 + 30, 1380, x0 - 30, 1330, x0 + 10, 1260 - rnd(i) * 80); ctx.stroke(); } ctx.restore(); }
}
function ashGround(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 220, 50, 0, 0, TAU); }, '#A39D93', { shadow: 0.4, edge: 4 }); for (let i = 0; i < 14; i++) circle(-180 + rnd(i) * 360, -20 + rnd(i + 5) * 40, 6, '#7E786E'); ctx.restore(); }
function flame(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -120, 260, 0.8 + 0.2 * Math.sin(t * 8)); for (const [w_, h_, c, k] of [[110, 300, '#D9602E', 0], [75, 220, '#F2A93B', 1], [40, 130, '#FBE3A0', 2]]) cut(() => { ctx.beginPath(); ctx.moveTo(-w_, 0); ctx.quadraticCurveTo(-w_ * 1.1, -h_ * 0.6, Math.sin(t * 7 + k) * 15, -h_); ctx.quadraticCurveTo(w_ * 1.1, -h_ * 0.6, w_, 0); ctx.closePath(); }, c, { shadow: 0, edge: 0 }); ctx.restore(); }
function smokeCloud(x, y, s, a = 1, t = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 9; i++) { const ang = i / 9 * TAU + t * 0.3; cut(P_circ(x + Math.cos(ang) * 170 * s, y + Math.sin(ang) * 120 * s, (90 + rnd(i) * 40) * s), i % 2 ? '#8E8676' : '#A39D93', { shadow: 0.2, edge: 3 }); } ctx.restore(); }
function windLines(x, y, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.strokeStyle = '#6E8AA0'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const o = ((t * 0.8 + i * 0.33) % 1) * 60; ctx.beginPath(); ctx.moveTo(x - 90 + o, y - 50 + i * 50); ctx.lineTo(x + 50 + o, y - 50 + i * 50); ctx.arc(x + 50 + o, y - 70 + i * 50, 20, Math.PI / 2, -Math.PI, true); ctx.stroke(); } ctx.restore(); }
function plate(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 110, 40, 0, 0, TAU); }, '#C8952F', { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -4, 80, 26, 0, 0, TAU); }, '#E0B23C', { shadow: 0, edge: 0 }); ctx.restore(); }
function petalRain(t, a = 1, seed = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 26; i++) { const x = rnd(i + seed) * W, y = ((rnd(i + 9 + seed) * 1400 + t * (160 + rnd(i) * 80)) % 1500) - 100; ell(x + Math.sin(t * 2 + i) * 30, y, 16, 10, [C.saffron, P.gold, P.crimson, C.lotus2][i % 4], t * 2 + i); } ctx.restore(); }
function sunMoon(t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let k = 0; k < 2; k++) { const ang = t * 2.4 + k * Math.PI, x = 540 + Math.cos(ang) * 420, y = 760 + Math.sin(ang) * 330; if (k === 0) { glow(x, y, 120, 0.8); cut(P_circ(x, y, 55), '#F2B33D', { shadow: 0.3, edge: 3 }); } else { cut(P_circ(x, y, 48), '#F4EFE2', { shadow: 0.3, edge: 3 }); circle(x + 18, y - 10, 40, 'rgba(231,215,174,0.9)'); } } ctx.restore(); }
/** a person bowing low toward +dir (rotates around the feet) */
function bowing(o, k) { ctx.save(); ctx.translate(o.x, o.y); ctx.rotate((o.dir || 1) * rad(35) * clamp(k)); person({ ...o, x: 0, y: 0, arm: lerp(o.arm ?? 10, 50, k) }); ctx.restore(); }
function ashramPage(seed, dark = 0) { forestPage(seed, dark); }

// ═════════════ HANUMAN ADDITIONS ═════════════
const HANU = { skin: '#C98B4A', robe: '#D9602E', trim: P.gold, head: 'crown', sash: P.crimson };
const BAL = { skin: '#C98B4A', robe: '#D9602E', trim: P.gold, head: 'none', sash: P.crimson };
const VANARA = (i) => ({ skin: ['#A77B52', '#8E6A48', '#B88A5A'][i % 3], robe: ['#6F8A4A', '#8A6A48', '#7A2E3A'][i % 3], trim: P.gold, head: 'none' });
const JAMBA = { skin: '#4A3A30', robe: '#8A6A48', trim: P.gold, head: 'sage', sash: '#5A4028' };
const ANJANA = { skin: '#C99468', robe: '#2E7D6B', trim: P.gold, head: 'bun', sari: true };
const VAYU = { skin: '#BFD3D8', robe: '#6E8AA0', trim: P.gold, head: 'crown', sash: '#E7EEF0' };
const BRAHMA = { skin: '#E0B070', robe: P.crimson, trim: P.gold, head: 'crown', beard: true };
const DEVA = { skin: P.skin, robe: P.royal, trim: P.gold, head: 'crown' };
/** a vanara (or bear with tail=false): tail behind, round ears, a lighter muzzle. Same options as person() */
function vanara(o, tail = true) {
  const h = o.h || 640, d = o.dir || 1, s = h / 640;
  if (tail) { ctx.save(); ctx.translate(o.x, o.y + (o.bob || 0)); ctx.scale(s * d, s); const wv = Math.sin((o.t || 0) * 3) * 20; ctx.strokeStyle = P.edge; ctx.lineCap = 'round'; ctx.lineWidth = 40; const tp = () => { ctx.beginPath(); ctx.moveTo(-60, -280); ctx.bezierCurveTo(-260, -260, -300, -520 + wv, -200, -640); ctx.quadraticCurveTo(-130, -700, -150, -600); }; tp(); ctx.stroke(); ctx.strokeStyle = o.skin; ctx.lineWidth = 30; tp(); ctx.stroke(); ctx.restore(); }
  person(o);
  ctx.save(); ctx.translate(o.x, o.y + (o.bob || 0)); ctx.scale(s * d, s);
  for (const k of [-1, 1]) cut(P_circ(k * 64, -545, 24), o.skin, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(26, -512, 42, 30, 0, 0, TAU); }, o.muzzle || '#E8C9A0', { shadow: 0.2, edge: 3 });
  if (o.head === 'crown') { cut(P_poly([[-58, -580], [-62, -660], [-30, -640], [0, -700], [30, -640], [62, -660], [58, -580]]), P.gold, { shadow: 0.5, edge: 4 }); circle(0, -625, 10, P.crimson); }
  ctx.restore();
}
function gada(hx, hy) { cut(P_rr(hx - 9, hy - 330, 18, 380, 6), '#8A6A48', { shadow: 0.4, edge: 3 }); cut(P_circ(hx, hy - 350, 62), P.gold, { shadow: 0.5, edge: 4 }); circle(hx, hy - 350, 18, P.crimson); }
function mountain(x, y, s = 1, col = P.stone, col2 = P.stoneDark) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-330, 0], [-50, -700], [40, -700], [330, 0]]), col);
  cut(P_poly([[0, -700], [40, -700], [330, 0], [70, 0]]), col2, { shadow: 0, edge: 0 });
  for (const [px, py, r] of [[-20, -690, 50], [40, -670, 40]]) cut(P_circ(px, py, r), P.forest, { shadow: 0.3, edge: 3 });
  ctx.restore();
}
function hills(y = 1500) { mountain(150, y, 0.8, '#B7A07A', '#9C8660'); mountain(930, y, 0.95, '#B7A07A', '#9C8660'); mountain(560, y + 40, 0.6, P.stone, P.stoneDark); }
function sun(x, y, r, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); glow(x, y, r * 3.2, 0.9); ctx.translate(x, y); ctx.rotate(t * 0.3); for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * TAU / 12); cut(P_poly([[-16, -r - 10], [0, -r - 70], [16, -r - 10]]), '#E8B43C', { shadow: 0.2, edge: 3 }); ctx.restore(); } cut(P_circ(0, 0, r), '#E8B43C', { shadow: 0.4, edge: 4 }); circle(0, 0, r * 0.7, '#F2C14E'); ctx.restore(); }
/** a ripe mango-like fruit with a leaf */
function fruit(x, y, s = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 110, 130, 0.25, 0, TAU); }, '#E0782F', { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(-30, -40, 40, 55, 0.25, 0, TAU); }, '#F2A93B', { shadow: 0, edge: 0 }); cut(P_rr(-6, -170, 12, 50, 4), P.sepia, { shadow: 0.3, edge: 2 }); cut(() => { ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(60, -210, 130, -170); ctx.quadraticCurveTo(60, -120, 0, -150); }, C.leaf, { shadow: 0.3, edge: 3 }); ctx.restore(); }
function sea(t, y0 = 1250) { for (let i = 0; i < 4; i++) { const y = y0 + i * 100; cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.011 + t * 1.4 * (i % 2 ? -1 : 1) + i) * 16); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, [P.sea, P.seaDark, P.sea, '#7E9893'][i], { shadow: 0.6, edge: 5 }); } }
function shore(y = 1480) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); ctx.quadraticCurveTo(300, y - 60, 700, y + 10); ctx.lineTo(W + 300, y + 60); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, '#D9C08E', { shadow: 0.5, edge: 5 }); }
function rock(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-110, -110, 0, -110); ctx.quadraticCurveTo(110, -110, 120, 0); ctx.closePath(); }, '#9A958A', { shadow: 0.5, edge: 4 }); ctx.restore(); }
/** the vajra: a golden double-ended thunderbolt */
function vajra(x, y, s = 1, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); glow(0, 0, 160, 0.6); cut(P_rr(-16, -60, 32, 120, 10), P.gold, { shadow: 0.4, edge: 3 }); cut(P_circ(0, 0, 26), '#A87A22', { shadow: 0.3, edge: 3 }); for (const k of [-1, 1]) { cut(() => { ctx.beginPath(); ctx.moveTo(0, k * 50); ctx.quadraticCurveTo(-70, k * 110, 0, k * 170); ctx.quadraticCurveTo(70, k * 110, 0, k * 50); }, P.gold, { shadow: 0.4, edge: 3 }); cut(P_poly([[-8, k * 160], [0, k * 210], [8, k * 160]]), '#A87A22', { shadow: 0.2, edge: 2 }); } ctx.restore(); }
/** a zig-zag light streak from (x0,y0) toward (x1,y1), drawn to p */
function bolt(x0, y0, x1, y1, p = 1, a = 1) { if (p <= 0.02 || a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.shadowColor = 'rgba(242,200,90,0.9)'; ctx.shadowBlur = 30; ctx.strokeStyle = '#F7E3A0'; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); const n = 8; for (let i = 1; i <= Math.ceil(n * p); i++) { const k = Math.min(i / n, p); ctx.lineTo(lerp(x0, x1, k) + (i < n ? (i % 2 ? 40 : -40) : 0), lerp(y0, y1, k)); } ctx.stroke(); ctx.restore(); }
function flash(a) { wash('#FFF6DA', a); }
/** a thought cloud holding a drawing */
function thoughtOf(x, y, s, inner) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy, r] of [[-170, 230, 20], [-130, 170, 30]]) cut(P_circ(dx, dy, r), C.white, { shadow: 0.3, edge: 3 }); cloud(0, 0, 1.35); inner(); ctx.restore(); }
/** three stacked bands: heaven, earth, the netherworld; still = wind stopped 0..1 */
function threeLokas(t, still = 0) {
  const sw = (1 - still);
  cut(P_rr(-300, -300, W + 600, 820, 0), '#E7D7AE', { shadow: 0, edge: 0 }); cloud(300, 260, 0.8); cloud(800, 360, 0.7); palace(540, 470, 0.45, 1 - still * 0.8);
  cut(P_rr(-300, 520, W + 600, 480, 0), '#DCCB98', { shadow: 0.6, edge: 5 }); for (const [x, s] of [[200, 0.55], [540, 0.6], [880, 0.55]]) { ctx.save(); ctx.translate(x, 990); ctx.rotate(Math.sin(t * 3 + x) * 0.06 * sw); forestTree(0, 0, s); ctx.restore(); }
  cut(P_rr(-300, 1000, W + 600, 1200, 0), '#3E3550', { shadow: 0.6, edge: 5 }); for (let i = 0; i < 5; i++) diya(160 + i * 190, 1260, 0.7, t * sw);
  for (const [x, y] of [[300, 120], [760, 700], [420, 1140]]) windLines(x, y, t, sw);
}
/** Brahma: three visible crowned, bearded heads */
function brahma(x, y, h, o = {}) { const s = h / 640; for (const k of [-1, 1]) { ctx.save(); ctx.translate(x + k * 95 * s, y - 520 * s); ctx.scale(s * 0.78, s * 0.78); cut(P_circ(0, 0, 66), BRAHMA.skin, { shadow: 0.3, edge: 3 }); cut(P_poly([[-50, -40], [-54, -100], [-25, -80], [0, -125], [25, -80], [54, -100], [50, -40]]), P.gold, { shadow: 0.3, edge: 3 }); cut(P_poly([[-40, 30], [40, 30], [0, 130]]), C.white, { shadow: 0.3, edge: 3 }); ctx.restore(); } person({ ...BRAHMA, x, y, h, ...o }); }
function sword(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_poly([[-14, -60], [14, -60], [8, -300], [0, -330], [-8, -300]]), '#B8B8B0', { shadow: 0.4, edge: 3 }); cut(P_rr(-50, -66, 100, 20, 6), P.gold, { shadow: 0.3, edge: 2 }); cut(P_rr(-10, -46, 20, 70, 6), P.sepia, { shadow: 0.3, edge: 2 }); ctx.restore(); }
/** the head of the child seen side-on (no face): skin circle, ear, muzzle; mark 0..1 shows the crimson mark on the left jaw */
function headStudy(x, y, s, mark = 0, t = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(-150, -30, 60), BAL.skin, { shadow: 0.4, edge: 4 }); cut(P_circ(0, 0, 230), BAL.skin); cut(() => { ctx.beginPath(); ctx.ellipse(110, 80, 150, 110, 0.15, 0, TAU); }, '#E8C9A0', { shadow: 0.3, edge: 4 }); if (mark > 0) { glow(70, 170, 200 * mark, 0.7, '168,50,45'); ctx.save(); ctx.translate(70, 170); ctx.rotate(t); ctx.fillStyle = P.crimson; ctx.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 30 : 80 * mark; ctx.lineTo(Math.cos(i * TAU / 16) * r, Math.sin(i * TAU / 16) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); } ctx.restore(); }

// ═════════════ SHIV DHANUSH ADDITIONS ═════════════
const SHIVA = { skin: '#9DB4BE', robe: '#A88A62', trim: P.ink, head: 'jata', sash: '#6B4E32' };
const JANAKA = { skin: P.skin, robe: '#EFE6D0', trim: P.gold, head: 'crown', beard: true, sash: P.crimson };
const DEVARATA = { skin: '#D6A57A', robe: P.royal, trim: P.gold, head: 'crown', beard: true, sash: P.gold };
const KING = (i) => ({ skin: [P.skin, '#D6A57A', '#C99468'][i % 3], robe: [P.royal, P.green, P.wine, '#6B4E32'][i % 4], trim: P.gold, head: 'crown', sash: [P.gold, P.crimson, '#C8702F'][i % 3] });
const COURT = (i) => ({ skin: [P.skin, '#D6A57A', '#C99468'][i % 3], robe: ['#EFE6D0', '#C8702F', '#E0D2B0', P.wine][i % 4], trim: P.gold, head: 'pagri', pagri: [C.saffron, P.crimson, '#E0B23C'][i % 3] });
const BOWWOOD = '#5A3F28';
/** Shiva's great bow, vertical (tips up/down, grip on the left at (-90, 0)). o: str 0..1 string, drw 0..1 draw, brk 0..1 broken, g glow */
function shivBow(x, y, s = 1, rot = 0, o = {}) {
  if (s <= 0) return; const { str = 0, drw = 0, brk = 0, g = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (g > 0) glow(-60, 0, 560, g);
  const half = (k) => {
    ctx.save(); if (brk > 0) { ctx.translate(-90 - brk * 40, k * brk * 90); ctx.rotate(-k * brk * 0.7); ctx.translate(90, 0); }
    const path = () => { ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-120, k * 260, 0, k * 430); };
    ctx.lineCap = 'round';
    ctx.save(); ctx.translate(8, 10); ctx.strokeStyle = 'rgba(60,40,20,0.25)'; ctx.lineWidth = 64; path(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = P.edge; ctx.lineWidth = 64; path(); ctx.stroke();
    ctx.strokeStyle = BOWWOOD; ctx.lineWidth = 52; path(); ctx.stroke();
    ctx.strokeStyle = '#7A5634'; ctx.lineWidth = 16; path(); ctx.stroke();
    for (const f of [0.3, 0.55, 0.8]) { const u = 1 - f, px = u * u * -90 + 2 * u * f * -120 + 0, py = 2 * u * f * k * 260 + f * f * k * 430; circle(px, py, 30, f === 0.55 ? P.gold : P.crimson); }
    cut(P_circ(0, k * 430, 30), P.gold, { shadow: 0.3, edge: 3 });
    if (brk > 0) { ctx.fillStyle = '#C9A06A'; ctx.beginPath(); for (let i = 0; i < 7; i++) ctx.lineTo(-90 + (i % 2 ? 16 : -16) + (i - 3) * 6, k * (i % 2 ? 4 : 14)); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  };
  half(-1); half(1);
  if (brk <= 0) cut(P_rr(-122, -60, 64, 120, 14), P.crimson, { shadow: 0.3, edge: 3 });
  if (str > 0.02 && brk < 0.05) { ctx.strokeStyle = '#F4EFE2'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -430); const ex = drw * 170; if (str < 1) ctx.lineTo(0, lerp(-430, 430, str)); else { ctx.lineTo(ex, 0); ctx.lineTo(0, 430); } ctx.stroke(); }
  ctx.restore();
}
/** the great chest on eight wheels (4 near + 4 far), facing left; lid 0..1 opens, roll turns wheels, inner(): drawn inside when open */
function chestCart(x, y, s = 1, lid = 0, roll = 0, inner = null, wheelsP = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const wheel = (wx, wy, r, col, a) => { if (a <= 0) return; ctx.save(); ctx.translate(wx, wy); ctx.scale(a, a); cut(P_circ(0, 0, r), col, { shadow: 0.4, edge: 4 }); circle(0, 0, r * 0.72, '#8A6A48'); ctx.strokeStyle = col; ctx.lineWidth = 12; for (let i = 0; i < 6; i++) { const an = roll + i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * r * 0.72, Math.sin(an) * r * 0.72); ctx.stroke(); } circle(0, 0, r * 0.2, P.gold); ctx.restore(); };
  const xs = [-330, -110, 110, 330];
  xs.forEach((wx, i) => wheel(wx + 70, -110, 70, '#4A3828', clamp(wheelsP * 8 - (4 + i))));
  cut(P_rr(-460, -150, 920, 40, 8), '#4A3828', { shadow: 0.4, edge: 3 });
  if (lid > 0.02) glow(0, -330, 420, 0.8 * lid);
  if (lid > 0.02 && inner) inner();
  cut(P_rr(-420, -400, 840, 260, 10), '#6B4E32');
  for (const bx of [-300, 0, 300]) cut(P_rr(bx - 22, -400, 44, 260, 4), P.gold, { shadow: 0.2, edge: 2 });
  cut(P_rr(-420, -300, 840, 26, 4), '#4A3828', { shadow: 0, edge: 0 });
  ctx.save(); ctx.translate(420, -400); ctx.rotate(lid * 1.25); cut(P_rr(-850, -50, 860, 56, 12), '#7A5634', { shadow: 0.5, edge: 4 }); for (const bx of [-720, -420, -120]) cut(P_rr(bx - 22, -50, 44, 56, 4), P.gold, { shadow: 0.2, edge: 2 }); ctx.restore();
  xs.forEach((wx, i) => wheel(wx, -70, 80, '#5A3F28', clamp(wheelsP * 8 - i)));
  // tow pole to the left
  cut(P_rr(-640, -150, 200, 26, 10), '#4A3828', { shadow: 0.3, edge: 3 });
  ctx.restore();
}
/** a row of men leaning left, pulling a rope that runs to (rx, ry) */
function pullers(x0, x1, y, h, ry, t, n, step = 1) {
  ctx.strokeStyle = '#B08A50'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 - 80, ry); ctx.lineTo(x1 + 60, ry + 10); ctx.stroke();
  for (let i = 0; i < n; i++) { const px = lerp(x0, x1, n > 1 ? i / (n - 1) : 0); ctx.save(); ctx.translate(px, y); ctx.rotate(-0.22); person({ ...COURT(i), x: 0, y: 0, h, dir: -1, arm: 70, back: 95, bob: -Math.abs(Math.sin(t * 5 * step + i)) * 10 }); ctx.restore(); }
}
function throne(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-150, -420, 300, 420, 24), P.wine); cut(P_rr(-180, -170, 360, 60, 14), P.gold, { shadow: 0.4, edge: 3 }); cut(P_poly([[-90, -420], [0, -500], [90, -420]]), P.gold, { shadow: 0.3, edge: 3 }); ctx.restore(); }
function vedi(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); flame(0, -110, 0.8, t); cut(P_rr(-170, -120, 340, 120, 6), '#B7A07A'); cut(P_rr(-200, -150, 400, 40, 6), '#9C8660', { shadow: 0.3, edge: 3 }); ctx.restore(); }
function plough(hx, hy) { cut(P_poly([[hx - 8, hy - 10], [hx + 8, hy - 10], [hx + 170, hy + 230], [hx + 150, hy + 240]]), '#8A6A48', { shadow: 0.4, edge: 3 }); cut(P_poly([[hx + 140, hy + 220], [hx + 260, hy + 250], [hx + 150, hy + 270]]), '#9C9C9C', { shadow: 0.3, edge: 2 }); }
function babyGlow(x, y, s = 1, a = 1) { if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(s, s); glow(0, -20, 220, 0.9); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 110, 66, 0, 0, TAU); }, C.white, { shadow: 0.4, edge: 3 }); cut(P_circ(80, -40, 44), '#E3B98F', { shadow: 0.3, edge: 3 }); ctx.restore(); }
function fainted(o, k) { ctx.save(); ctx.translate(o.x, o.y); ctx.rotate((o.dir || 1) * rad(85) * clamp(k)); person({ ...o, x: 0, y: 0, arm: lerp(o.arm ?? 10, 150, k) }); ctx.restore(); }
function shake(lt, a, dur = 0.8, amp = 18) { const k = clamp(1 - (lt - a) / dur); if (lt < a || k <= 0) return; ctx.translate(Math.sin(lt * 70) * amp * k, Math.cos(lt * 55) * amp * 0.7 * k); }
function book(x, y, s = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-130, -170, 260, 340, 10), P.wine); cut(P_rr(-108, -148, 216, 296, 6), '#EFE2BE', { shadow: 0, edge: 2 }); ctx.strokeStyle = 'rgba(62,44,30,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-80, -100 + i * 40); ctx.lineTo(80, -100 + i * 40); ctx.stroke(); } ctx.restore(); }
function court() {
  K.parchment(7); const fl = 1380;
  cut(P_rr(-40, 200, 1160, fl - 160, 0), P.stone, { shadow: 0, edge: 0 });
  for (const x of [120, 540, 960]) cut(() => { ctx.beginPath(); ctx.moveTo(x - 150, fl); ctx.lineTo(x - 150, 620); ctx.arc(x, 620, 150, Math.PI, TAU); ctx.lineTo(x + 150, fl); ctx.closePath(); }, P.stoneDark, { shadow: 0, edge: 0 });
  for (const x of [330, 750]) cut(P_poly([[x - 70, 260], [x + 70, 260], [x + 70, 820], [x, 760], [x - 70, 820]]), P.crimson);
  cut(P_rr(-40, fl, 1160, 600, 0), P.sepia, { shadow: 0, edge: 0 }); cut(P_rr(330, fl, 420, 600, 0), P.wine, { shadow: 0, edge: 0 });
}
function palaceDay(seed) { skyPage(seed, '#E9D6A8'); cloud(240, 360, 0.7, 0.8); cloud(860, 300, 0.6, 0.8); }


// ═════════════ SUMITRA TWINS ADDITIONS ═════════════
const DASHA = { skin: P.skin, robe: P.wine, trim: P.gold, head: 'crown', beard: true, sash: P.gold };
const KAUS = { skin: '#E3B98F', robe: '#C8952F', trim: P.crimson, head: 'queen', sari: true };
const SUMI = { skin: '#E3B98F', robe: '#2E7D6B', trim: P.gold, head: 'queen', sari: true };
const KAIK = { skin: '#D6A57A', robe: P.crimson, trim: P.gold, head: 'queen', sari: true };
const RISHYA = { skin: '#C99468', robe: '#C8702F', trim: P.gold, head: 'sage', sash: P.wine };
const PURUSHA = { skin: '#E0A848', robe: P.crimson, trim: P.gold, head: 'crown', sash: P.gold };
const QCOL = { k: '#C8952F', s: '#2E7D6B', y: P.crimson };
const BOY_R = { skin: '#3F6FA8', robe: '#E0B23C', trim: P.crimson, head: 'bun', sash: P.crimson };
const BOY_L = { skin: '#E3B98F', robe: '#C8702F', trim: P.gold, head: 'bun', sash: P.wine };
const BOY_B = { skin: '#5A7FA8', robe: P.royal, trim: P.gold, head: 'bun', sash: P.gold };
const BOY_S = { skin: '#E3B98F', robe: '#2E7D6B', trim: P.gold, head: 'bun', sash: P.crimson };
/** golden vessel of divine kheer; lid 0..1 lifts the silver lid, g glow */
function payasPot(x, y, s = 1, lid = 0, g = 0, t = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (g > 0) glow(0, -120, 340, g * (0.85 + 0.15 * Math.sin(t * 4)));
  cut(() => { ctx.beginPath(); ctx.moveTo(-150, -150); ctx.bezierCurveTo(-190, -20, -110, 0, -70, 0); ctx.lineTo(70, 0); ctx.bezierCurveTo(110, 0, 190, -20, 150, -150); ctx.closePath(); }, P.gold);
  ctx.strokeStyle = P.crimson; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-160, -95); ctx.quadraticCurveTo(0, -60, 160, -95); ctx.stroke();
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -150, 152, 34, 0, 0, TAU); }, '#A87A22', { shadow: 0.2, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -146, 136, 26, 0, 0, TAU); }, C.milk, { shadow: 0, edge: 0 });
  for (let i = 0; i < 5; i++) circle(-80 + i * 40, -146 + (i % 2 ? 6 : -6), 6, i % 2 ? '#C9A06A' : '#7A9A4A');
  ctx.save(); ctx.translate(130 * lid, -160 - 160 * lid); ctx.rotate(0.5 * lid);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 158, 40, 0, Math.PI, TAU); ctx.closePath(); }, '#C9CDD2', { shadow: 0.4, edge: 4 }); cut(P_circ(0, -44, 18), '#B0B5BA', { shadow: 0.3, edge: 3 });
  ctx.restore(); ctx.restore();
}
function kheerBowl(x, y, s = 1, col = P.gold) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-90, -40); ctx.quadraticCurveTo(0, 70, 90, -40); ctx.closePath(); }, col, { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -40, 90, 20, 0, 0, TAU); }, C.milk, { shadow: 0, edge: 3 }); ctx.restore(); }
/** one wedge of kheer from angle a0 to a1 (degrees, 0 = right, clockwise), rimmed in col; moved by (dx, dy), scaled sc */
function wedge(cx, cy, r, a0, a1, col, dx = 0, dy = 0, sc = 1, a = 1) {
  if (a <= 0 || sc <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(cx + dx, cy + dy); ctx.scale(sc, sc);
  const p = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, rad(a0), rad(a1)); ctx.closePath(); };
  cut(p, C.milk, { shadow: 0.5, edge: 4 });
  for (let i = 0; i < 4; i++) { const an = rad(lerp(a0, a1, (i + 0.5) / 4)); circle(Math.cos(an) * r * 0.6, Math.sin(an) * r * 0.6, 7, i % 2 ? '#C9A06A' : '#7A9A4A'); }
  ctx.strokeStyle = col; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r - 11, rad(a0) + 0.04, rad(a1) - 0.04); ctx.stroke();
  ctx.restore();
}
function platter(cx, cy, r) { cut(P_circ(cx, cy, r + 40), P.gold, { shadow: 0.6, edge: 5 }); circle(cx, cy, r + 14, '#A87A22'); }
/** a fraction label in big crimson numerals: n over d */
function frac(n, d, x, y, sc = 1, size = 120, col = P.crimson) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); cut(P_rr(-size * 0.75, -size * 1.35, size * 1.5, size * 2.7, 10), P.edge, { shadow: 0.6, edge: 0 }); ctx.font = `800 ${size}px NotoDeva`; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), 0, -size * 0.62); ctx.fillText(String(d), 0, size * 0.72); ctx.fillStyle = P.ink; ctx.fillRect(-size * 0.5, -6, size, 12); ctx.restore(); }
/** a swaddled baby lying in a glow, head to the right */
function baby(x, y, s = 1, skin = '#E3B98F', a = 1, wrap = C.white) { if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(s, s); glow(0, -10, 200, 0.7); cut(() => { ctx.beginPath(); ctx.ellipse(-10, 0, 105, 60, 0, 0, TAU); }, wrap, { shadow: 0.4, edge: 3 }); cut(P_rr(-60, -50, 18, 100, 6), P.gold, { shadow: 0, edge: 0 }); cut(P_circ(85, -30, 46), skin, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** a hanging wooden cradle (palna); inner() draws what lies in it; rock 0..1 swings it */
function cradle(x, y, s = 1, inner = null, sw = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 1]) cut(P_rr(k * 300 - 18, -520, 36, 520, 8), '#6B4E32', { shadow: 0.4, edge: 3 });
  cut(P_rr(-330, -540, 660, 40, 12), '#7A5634', { shadow: 0.4, edge: 3 }); for (const k of [-1, 1]) circle(k * 300, -540, 26, P.gold);
  ctx.save(); ctx.translate(0, -510); ctx.rotate(sw);
  ctx.strokeStyle = '#B08A50'; ctx.lineWidth = 8; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 40, 0); ctx.lineTo(k * 230, 330); ctx.stroke(); }
  if (inner) inner(0, 300);
  cut(() => { ctx.beginPath(); ctx.moveTo(-260, 300); ctx.quadraticCurveTo(-250, 420, -120, 420); ctx.lineTo(120, 420); ctx.quadraticCurveTo(250, 420, 260, 300); ctx.closePath(); }, '#A0522D');
  ctx.strokeStyle = P.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-230, 350); ctx.lineTo(230, 350); ctx.stroke();
  ctx.restore(); ctx.restore();
}
function nightPage(seed, t = 0) { K.parchment(seed); wash('#1E2440', 0.88); for (let i = 0; i < 40; i++) { const x = rnd(i + seed) * W, y = rnd(i + 50 + seed) * 1300; circle(x, y, 3 + 2 * rnd(i + 7), `rgba(244,239,226,${0.4 + 0.4 * Math.sin(t * 2 + i)})`); } }
function moon(x, y, r) { glow(x, y, r * 2.6, 0.5, '244,239,226'); cut(P_circ(x, y, r), '#F4EFE2', { shadow: 0.3, edge: 3 }); circle(x + r * 0.35, y - r * 0.2, r * 0.85, 'rgba(30,36,64,0.85)'); }
/** the Ashlesha nakshatra drawn as a little serpent of stars; p draws the line, g lights it */
const ASH = [[-260, 120], [-170, 40], [-60, 80], [40, -10], [140, 30], [230, -60], [290, -10]];
function ashlesha(x, y, s = 1, p = 1, g = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const n = (ASH.length - 1) * clamp(p); ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 6; ctx.shadowColor = 'rgba(242,193,78,0.9)'; ctx.shadowBlur = 20 * g; ctx.beginPath(); ctx.moveTo(...ASH[0]);
  for (let i = 1; i <= Math.ceil(n); i++) { const k = Math.min(1, n - (i - 1)); ctx.lineTo(lerp(ASH[i - 1][0], ASH[i][0], k), lerp(ASH[i - 1][1], ASH[i][1], k)); } if (p > 0.01) ctx.stroke(); ctx.shadowBlur = 0;
  ASH.forEach(([sx, sy], i) => { const r = 16 + 5 * Math.sin(t * 4 + i); glow(sx, sy, 70, 0.6 * g); ctx.fillStyle = '#F7E3A0'; ctx.beginPath(); for (let j = 0; j < 8; j++) { const rr_ = j % 2 ? r * 0.4 : r; ctx.lineTo(sx + Math.cos(j * Math.PI / 4) * rr_, sy + Math.sin(j * Math.PI / 4) * rr_); } ctx.closePath(); ctx.fill(); });
  ctx.restore();
}
function heart(x, y, s = 1, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-120, -20, -70, -110, 0, -50); ctx.bezierCurveTo(70, -110, 120, -20, 0, 60); }, P.crimson, { shadow: 0.5, edge: 4 }); ctx.restore(); }
function link(x0, x1, y, p = 1, col = P.crimson) { if (p <= 0.02) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.setLineDash([30, 22]); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, p), y); ctx.stroke(); ctx.restore(); }


// ═════════════ BALA-ATIBALA ADDITIONS ═════════════
const VASI = { skin: '#E3B98F', robe: '#EFE6D0', trim: P.gold, head: 'sage', sash: P.crimson };
const DEVI_B = { skin: '#E3B98F', robe: '#E0B23C', trim: P.crimson, head: 'queen', sari: true };
const DEVI_A = { skin: '#E3B98F', robe: '#C9575A', trim: P.gold, head: 'queen', sari: true };
const WATER = ['#8FB3C4', '#7AA1B5', '#8FB3C4', '#6E95AA'];
/** the Sarayu: a river band from y0 to y1 with moving ripples; near bank below */
function river(t, y0 = 1120, y1 = 1420, dark = 0) {
  cut(P_rr(-300, y0, W + 600, y1 - y0 + 40, 0), WATER[1], { shadow: 0, edge: 0 });
  for (let i = 0; i < 3; i++) { const y = y0 + 40 + i * ((y1 - y0) / 3); ctx.strokeStyle = 'rgba(244,239,226,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let k = 0; k < 5; k++) { const x = ((k * 260 + t * (40 + i * 20) + i * 90) % 1400) - 160; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40, y - 12, x + 80, y); ctx.stroke(); } }
  cut(() => { ctx.beginPath(); ctx.moveTo(-300, y0 + 10); for (let x = -300; x <= W + 300; x += 60) ctx.lineTo(x + 30, y0 - 20 - 10 * Math.sin(x)); ctx.lineTo(W + 300, y0 + 10); ctx.lineTo(W + 300, y0 - 80); ctx.lineTo(-300, y0 - 80); ctx.closePath(); }, '#8C9A5E', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y1); ctx.quadraticCurveTo(300, y1 - 40, 700, y1 + 10); ctx.lineTo(W + 300, y1 + 30); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, '#C9B07E', { shadow: 0.5, edge: 5 });
  wash(C.dusk, dark);
}
function riverPage(seed, t, dark = 0, y0 = 1120, y1 = 1420) { skyPage(seed, '#E2D7AE'); cloud(240, 360, 0.7, 0.8); cloud(860, 280, 0.6, 0.8); forestTree(120, y0 - 30, 0.45); forestTree(950, y0 - 30, 0.5); forestTree(780, y0 - 40, 0.35); river(t, y0, y1, dark); }
/** a glowing mantra orb with a word inside */
function orb(text, x, y, s = 1, t = 0, col = '#F2C85A') { if (s <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 10); ctx.scale(s, s); glow(0, 0, 230, 0.85); cut(P_circ(0, 0, 120), col, { shadow: 0.4, edge: 5 }); circle(0, 0, 96, 'rgba(255,246,218,0.55)'); ctx.font = `800 ${text.length > 4 ? 52 : 76}px NotoDeva`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = P.crimson; ctx.fillText(text, 0, 6); ctx.restore(); }
/** a beam of light from (x0,y0) to (x1,y1), grown by p */
function beam(x0, y0, x1, y1, p = 1, a = 0.7) { if (p <= 0.02 || a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); const x = lerp(x0, x1, p), y = lerp(y0, y1, p); const g = ctx.createLinearGradient(x0, y0, x, y); g.addColorStop(0, 'rgba(242,200,90,0.95)'); g.addColorStop(1, 'rgba(255,246,218,0.6)'); ctx.strokeStyle = g; ctx.lineWidth = 40; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); ctx.restore(); }
/** a lying figure (asleep on the ground), head to the left */
function sleeper(o, x, y, h) { ctx.save(); ctx.translate(x + h * 0.55, y); ctx.rotate(-Math.PI / 2); person({ ...o, x: 0, y: 0, h, arm: 5, back: 5 }); ctx.restore(); }
/** a temple tower (gopuram) in cut paper */
function gopuram(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 6; i++) { const w = 460 - i * 66, h = 110; cut(P_rr(-w / 2, -(i + 1) * h, w, h + 6, 6), i % 2 ? '#E2C47A' : '#D9B060', { shadow: 0.4, edge: 4 }); for (let k = -2; k <= 2; k++) circle(k * w / 6, -(i + 0.5) * h, 12, P.wine); }
  cut(P_poly([[-50, -660], [50, -660], [0, -760]]), P.gold, { shadow: 0.4, edge: 4 }); circle(0, -770, 18, P.gold);
  cut(() => { ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-70, -150); ctx.arc(0, -150, 70, Math.PI, TAU); ctx.lineTo(70, 0); ctx.closePath(); }, P.ink, { shadow: 0.3, edge: 3 });
  glow(0, -110, 120, 0.6 + 0.2 * Math.sin(t * 6));
  ctx.restore();
}
function fever(x, y, s = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-22, -150, 44, 220, 22), '#EFE6D0'); cut(P_circ(0, 90, 46), P.crimson, { shadow: 0.3, edge: 4 }); cut(P_rr(-10, -60, 20, 140, 10), P.crimson, { shadow: 0, edge: 0 }); ctx.restore(); }
function sweat(x, y, s = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy] of [[-60, 0], [10, -40], [70, 10]]) cut(() => { ctx.beginPath(); ctx.moveTo(dx, dy - 50); ctx.quadraticCurveTo(dx + 30, dy, dx, dy + 20); ctx.quadraticCurveTo(dx - 30, dy, dx, dy - 50); }, '#8FB3C4', { shadow: 0.3, edge: 3 }); ctx.restore(); }
function mirrorFrame(x, y, s = 1, inner = null) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 200, 260, 0, 0, TAU); }, P.gold, { shadow: 0.5, edge: 5 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 170, 230, 0, 0, TAU); }, '#DCE6E4', { shadow: 0, edge: 0 }); if (inner) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 170, 230, 0, 0, TAU); ctx.clip(); inner(); ctx.restore(); } cut(P_rr(-20, 250, 40, 160, 10), P.gold); ctx.restore(); }
function bed(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-300, -120, 600, 120, 16), P.wine); cut(P_rr(-300, -150, 600, 50, 20), '#E0B23C', { shadow: 0.3, edge: 3 }); cut(P_rr(-290, -200, 140, 60, 28), '#F4EFE2'); for (const k of [-1, 1]) cut(P_rr(k * 290 - 15, -320, 30, 320, 8), P.gold); cut(P_rr(-310, -330, 620, 26, 8), P.gold); ctx.restore(); }


// ═════════════ KAIKEYI-VARDAN ADDITIONS ═════════════
const MANTHARA = { skin: '#C99468', robe: '#6B5A4A', trim: P.sepia, head: 'bun', sari: true };
const BHARATA = { skin: '#5A7FA8', robe: P.royal, trim: P.gold, head: 'crown', sash: P.gold };
const ASURA_K = { skin: '#6E5A6A', robe: '#2A2230', trim: P.crimson, head: 'crown', sash: P.crimson };
/** Manthara: an old maid, bent forward (hunched), white bun */
function manthara(o) { ctx.save(); ctx.translate(o.x, o.y); ctx.rotate((o.dir || 1) * rad(14)); person({ ...MANTHARA, ...o, x: 0, y: 0 }); ctx.restore(); }
/** chariot facing right on (x, y): two horses ahead, one big wheel. riders() draws standing people (local coords, floor at y = -170) */
function ratha(x, y, s = 1, roll = 0, riders = null, t = 0, gallop = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const hb = (k) => -Math.abs(Math.sin(t * 10 * gallop + k)) * 22 * gallop;
  ctx.save(); ctx.translate(0, hb(1)); horse(560, 0, 0.85); ctx.restore();
  cut(P_rr(120, -230, 420, 22, 10), '#6B4E32', { shadow: 0.3, edge: 3 });
  ctx.save(); ctx.translate(0, hb(0)); horse(470, 20, 0.85); ctx.restore();
  ctx.strokeStyle = '#3E2C1E'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(110, -330); ctx.quadraticCurveTo(400, -300, 690, -400); ctx.stroke();
  cut(P_rr(-30, -480, 10, 330, 4), P.ink, { shadow: 0.3, edge: 2 }); cut(P_poly([[-20, -480], [90, -450], [-20, -420]]), P.crimson, { shadow: 0.3, edge: 2 });
  if (riders) riders();
  cut(P_rr(-260, -190, 400, 40, 8), '#6B4E32', { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-250, -190); ctx.lineTo(-250, -330); ctx.quadraticCurveTo(-60, -300, 140, -380); ctx.lineTo(140, -190); ctx.closePath(); }, P.wine);
  ctx.strokeStyle = P.gold; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-240, -300); ctx.quadraticCurveTo(-60, -270, 130, -345); ctx.stroke();
  for (let i = 0; i < 3; i++) circle(-170 + i * 120, -240, 14, P.gold);
  ctx.save(); ctx.translate(-70, -110); cut(P_circ(0, 0, 110), '#4A3828', { shadow: 0.5, edge: 4 }); circle(0, 0, 84, '#8A6A48');
  ctx.strokeStyle = '#4A3828'; ctx.lineWidth = 12; for (let i = 0; i < 8; i++) { const a = roll + i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 84, Math.sin(a) * 84); ctx.stroke(); } circle(0, 0, 24, P.gold); ctx.restore();
  ctx.restore();
}
/** a big chariot wheel seen side-on; pin 0..1 = the axle pin missing (dark hole); finger 0..1 slides a finger with a bangle into the hole */
function wheelClose(x, y, s = 1, roll = 0, finger = 0, hole = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-700, -40, 640, 80, 12), '#6B4E32', { shadow: 0.4, edge: 4 });
  cut(P_circ(0, 0, 330), '#4A3828'); circle(0, 0, 270, '#9C7A52');
  ctx.strokeStyle = '#4A3828'; ctx.lineWidth = 30; ctx.lineCap = 'butt'; for (let i = 0; i < 8; i++) { const a = roll + i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 275, Math.sin(a) * 275); ctx.stroke(); }
  cut(P_circ(0, 0, 90), P.gold, { shadow: 0.5, edge: 4 }); circle(0, 0, 34, hole > 0 ? '#2A1E14' : P.gold);
  if (finger > 0) { ctx.save(); ctx.translate(lerp(420, 30, eo(finger)), 0); cut(P_rr(0, -30, 520, 60, 30), '#E3B98F', { shadow: 0.5, edge: 4 }); cut(P_rr(150, -40, 34, 80, 10), P.gold, { shadow: 0.3, edge: 3 }); cut(P_rr(200, -40, 34, 80, 10), P.crimson, { shadow: 0.3, edge: 3 }); cut(P_rr(330, -80, 400, 160, 60), '#E3B98F', { shadow: 0.5, edge: 4 }); ctx.restore(); }
  ctx.restore();
}
/** a small carved casket; lid 0..1 opens; inner() draws what rises out */
function casket(x, y, s = 1, lid = 0, inner = null) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lid > 0.02) { glow(0, -200, 300, 0.8 * lid); if (inner) inner(); }
  cut(P_rr(-200, -200, 400, 200, 14), '#7A5634'); for (const bx of [-120, 120]) cut(P_rr(bx - 16, -200, 32, 200, 4), P.gold, { shadow: 0.2, edge: 2 }); circle(0, -110, 22, P.gold);
  ctx.save(); ctx.translate(-200, -200); ctx.rotate(-lid * 1.6); cut(P_rr(0, -60, 410, 64, 20), '#8A6A48', { shadow: 0.5, edge: 4 }); ctx.restore();
  ctx.restore();
}
/** a vara (boon) orb with a number */
function vara(n, x, y, s, t) { orb(n === 1 ? 'वर १' : 'वर २', x, y, s, t + n, n === 1 ? '#F2C85A' : '#E8B43C'); }
/** ornaments scattered on the floor */
function ornaments(x, y, p = 1) { if (p <= 0) return; for (let i = 0; i < 9; i++) { const a = -Math.PI + rnd(i + 3) * Math.PI, r = eo(p) * (80 + rnd(i) * 260); const px = x + Math.cos(a) * r, py = y + 30 + rnd(i + 8) * 40; if (i % 3 === 0) { ctx.strokeStyle = P.gold; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(px, py, 34, 14, 0, 0, TAU); ctx.stroke(); } else circle(px, py, 12 + (i % 2) * 6, i % 2 ? P.gold : P.crimson); } }
function torches(t) { for (const x of [150, 930]) { cut(P_rr(x - 10, 900, 20, 300, 6), '#4A3828', { shadow: 0.3, edge: 2 }); flame(x, 905, 0.35, t + x); } }
function battlePage(seed, t, night = 0) { skyPage(seed, '#D9B98A'); ground(1450, '#B7976A'); if (night > 0) { wash('#1E2440', 0.75 * night); for (let i = 0; i < 20; i++) circle(rnd(i + seed) * W, rnd(i + 30) * 700, 3, `rgba(244,239,226,${0.6 * night})`); } }
function flyingArrows(t, a = 1, dir = 1, seed = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 6; i++) { const k = (t * 0.9 + rnd(i + seed)) % 1, x = dir > 0 ? lerp(-200, 1300, k) : lerp(1300, -200, k); arrowShaft(x, 500 + rnd(i + 4 + seed) * 600 + k * 120, 0.9, dir > 0 ? 0.12 : Math.PI - 0.12); } ctx.restore(); }
/** a compass rose whose south point glows crimson (sc 0..1 pops it) */
function compassS(x, y, sc = 1, t = 0) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); glow(0, 90, 160, 0.6 + 0.2 * Math.sin(t * 5), '168,50,45'); K.compass(0, 0, 1.3); cut(P_poly([[-26, 0], [0, 150], [26, 0]]), P.crimson, { shadow: 0.4, edge: 3 }); ctx.restore(); }

// ═════════════ RAVAN-NAAM ADDITIONS ═════════════
const NANDI = { skin: '#5A4636', robe: '#A88A62', trim: P.gold, head: 'jata', sash: '#6B4E32', muzzle: '#C9A27A' };
const VISHRAVA = { skin: '#C99468', robe: '#EFE6D0', trim: P.sepia, head: 'sage', sash: '#C8702F' };
const KUBERA = { skin: '#E0B070', robe: '#E0B23C', trim: P.crimson, head: 'crown', sash: P.crimson };
const PARVATI = { skin: '#E3B98F', robe: P.crimson, trim: P.gold, head: 'queen', sari: true };
const MINISTER = (i) => ({ skin: ['#A88E78', '#8E7A6A', '#9A8070'][i % 3], robe: [P.ink, P.wine, '#3E3550'][i % 3], trim: P.gold, head: 'pagri', pagri: [P.crimson, '#6B4E32', P.gold][i % 3] });
/** Kailash: a tall grey peak with a snow cap and a flat summit. Returns the summit y */
function kailash(x, y, s = 1, g = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (g > 0) glow(0, -820, 420, g * (0.8 + 0.2 * Math.sin(t * 3)));
  cut(P_poly([[-560, 0], [-140, -760], [-90, -800], [90, -800], [140, -760], [560, 0]]), '#B9B4AC');
  cut(P_poly([[90, -800], [140, -760], [560, 0], [120, 0]]), '#A29D95', { shadow: 0, edge: 0 });
  cut(P_poly([[-230, -580], [-140, -760], [-90, -800], [90, -800], [140, -760], [230, -580], [150, -620], [80, -570], [0, -630], [-80, -570], [-150, -620]]), '#F4EFE2', { shadow: 0.3, edge: 3 });
  ctx.restore(); return y - 800 * s;
}
/** Shiva and Parvati standing on a summit at (x, y); hold 0..1 = Parvati clings to Shiva */
function shivParvati(x, y, h, hold = 0, halo = 0.8) {
  person({ ...PARVATI, x: x - lerp(140, 70, hold) * h / 400, y, h: h * 0.88, arm: lerp(20, 95, hold), halo: halo * 0.6 });
  person({ ...SHIVA, x: x + 50 * h / 400, y, h, dir: -1, arm: 20, halo, hold: (hx, hy) => trishul(hx, hy + 120 * h / 640, 560 * h / 640) });
}
/** the Pushpaka vimana: a small golden palace on a platform riding a cloud; rider() draws standing figures (floor y = -40) */
function pushpaka(x, y, s = 1, t = 0, rider = null, g = 0.5) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.2) * 10); ctx.scale(s, s);
  glow(0, -120, 420, g);
  palace(0, -40, 0.42, 1);
  if (rider) rider();
  cut(P_rr(-280, -60, 560, 60, 14), P.gold, { shadow: 0.5, edge: 4 }); for (let i = 0; i < 6; i++) circle(-225 + i * 90, -30, 12, P.crimson);
  cloud(-120, 60, 0.9); cloud(130, 70, 0.8);
  ctx.restore();
}
/** Dashagriva in the vimana */
const riderR = (h = 300, o = {}) => () => ravana(0, -40, h, { arm: 40, ...o });
/** Shiva's foot from above, its big toe pressing down to the right; press 0..1 lowers it */
function shivFoot(x, y, s = 1, press = 0) {
  ctx.save(); ctx.translate(x, y + lerp(-260, 0, eio(press))); ctx.scale(s, s);
  const sk = SHIVA.skin;
  cut(() => { ctx.beginPath(); ctx.moveTo(-150, -900); ctx.lineTo(40, -900); ctx.lineTo(60, -180); ctx.quadraticCurveTo(180, -110, 300, -70); ctx.quadraticCurveTo(360, -40, 330, 0); ctx.lineTo(-160, 0); ctx.quadraticCurveTo(-220, -60, -150, -200); ctx.closePath(); }, sk);
  for (let i = 0; i < 4; i++) cut(P_circ(250 - i * 62, -14, 34 - i * 4), sk, { shadow: 0.3, edge: 3 });
  cut(P_circ(310, -26, 46), sk, { shadow: 0.4, edge: 4 });
  cut(P_rr(-160, -330, 230, 40, 14), P.gold, { shadow: 0.3, edge: 3 }); for (let i = 0; i < 5; i++) circle(-130 + i * 45, -290, 10, P.crimson);
  ctx.restore();
}
/** Ravana pinned: arms raised under a mountain whose base is at the hands */
function pinned(x, y, h, t = 0, strain = 0) { ravana(x, y + Math.sin(t * 30) * 4 * strain, h, { arm: 172, back: 168 }); }
/** the sword Chandrahasa: a curved, moon-bright blade with a crescent on the hilt */
function chandrahas(x, y, s = 1, rot = 0, t = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  glow(0, -170, 300, 0.8 + 0.2 * Math.sin(t * 5), '230,236,240');
  cut(() => { ctx.beginPath(); ctx.moveTo(-16, -60); ctx.quadraticCurveTo(-30, -250, 40, -400); ctx.quadraticCurveTo(10, -240, 18, -60); ctx.closePath(); }, '#DCE3E6', { shadow: 0.4, edge: 3 });
  cut(P_rr(-60, -70, 120, 24, 8), P.gold, { shadow: 0.3, edge: 2 }); cut(P_rr(-12, -46, 24, 90, 8), P.sepia, { shadow: 0.3, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.arc(0, 70, 38, 0.3 * Math.PI, 1.7 * Math.PI, true); ctx.arc(-14, 70, 30, 1.6 * Math.PI, 0.4 * Math.PI); ctx.closePath(); }, '#F4EFE2', { shadow: 0.3, edge: 3 });
  ctx.restore();
}
/** a baby with ten little heads (Dashagriva at birth) */
function tenHeadBaby(x, y, s = 1, p = 1, t = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -20, 260, 0.6);
  cut(() => { ctx.beginPath(); ctx.ellipse(-30, 30, 120, 66, 0, 0, TAU); }, C.white, { shadow: 0.4, edge: 3 });
  cut(P_rr(-90, -20, 18, 100, 6), P.gold, { shadow: 0, edge: 0 });
  const n = Math.round(10 * clamp(p));
  for (let i = 0; i < n; i++) { const a = -Math.PI * 0.9 + i * (Math.PI * 0.8 / 9); cut(P_circ(110 + Math.cos(a) * 95, -10 + Math.sin(a) * 95 + 60, 30), '#9A8070', { shadow: 0.3, edge: 3 }); }
  ctx.restore();
}
function laugh(x, y, s, t) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 14) * 0.06); bigText('हा हा हा!', 0, 0, 92, P.crimson, s); ctx.restore(); }
function lankaNight(seed, t) { nightPage(seed, t); moon(860, 300, 64); palace(540, 1350, 0.95, 1); wash('#1E2440', 0.25); ground(1350, '#3E3550'); }
function himalaya(seed, dark = 0) { skyPage(seed, '#DCE3E0'); cloud(220, 300, 0.7, 0.8); cloud(880, 420, 0.6, 0.8); mountain(80, 1500, 0.9, '#C9C4BC', '#AEA9A0'); mountain(1000, 1500, 1.0, '#C9C4BC', '#AEA9A0'); wash(C.dusk, dark); }

// ═════════════ KUMBHAKARNA ADDITIONS ═════════════
const KUMBHA = { skin: '#7A6656', robe: '#3E3550', trim: P.gold, head: 'crown', sash: P.crimson };
const VIBHI = { skin: '#A88E78', robe: '#EFE6D0', trim: P.gold, head: 'crown', sash: '#2E7D6B' };
const SARAS = { skin: '#E3B98F', robe: '#F4EFE2', trim: P.gold, head: 'queen', sari: true };
const DEVAS = (i) => ({ skin: [P.skin, '#D6A57A', '#E0B070'][i % 3], robe: [P.royal, P.green, P.wine][i % 3], trim: P.gold, head: 'crown', sash: P.gold });
/** the giant Kumbhakarna standing (a broad, tall rakshasa with a crown) */
function kumbha(x, y, h, o = {}) { person({ ...KUMBHA, x, y, h, ...o }); }
/** Kumbhakarna asleep on the ground, chest rising and falling, Z's floating up */
function sleeping(x, y, h, t, z = 1) { ctx.save(); ctx.translate(0, Math.sin(t * 2.4) * 6); sleeper(KUMBHA, x, y, h); ctx.restore(); zzz(x - h * 0.45, y - h * 0.3, h / 640, t, z); }
function zzz(x, y, s, t, a = 1) { if (a <= 0) return; for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = clamp(a) * (k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85); bigText('Z', x + (40 + k * 140) * s, y - (60 + k * 260) * s, (60 + k * 50) * s, P.royal, 1); ctx.restore(); } }
/** a veena: long neck, two gourds */
function veena(hx, hy, s = 1) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.6); ctx.scale(s, s); cut(P_rr(-14, -260, 28, 420, 12), '#8A5A32', { shadow: 0.4, edge: 3 }); cut(P_circ(0, 170, 70), '#B07A3A', { shadow: 0.4, edge: 3 }); cut(P_circ(0, -250, 44), '#B07A3A', { shadow: 0.4, edge: 3 }); ctx.strokeStyle = P.gold; ctx.lineWidth = 3; for (const k of [-6, 6]) { ctx.beginPath(); ctx.moveTo(k, -220); ctx.lineTo(k, 150); ctx.stroke(); } ctx.restore(); }
function saraswati(x, y, h, o = {}) { person({ ...SARAS, x, y, h, halo: 1, arm: 60, hold: (hx, hy) => veena(hx, hy, h / 640), ...o }); }
/** a big crowned head seen from the side (no face); returns the mouth point */
function bigHead(x, y, s = 1, glowA = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glowA > 0) glow(0, 0, 420, glowA * (0.8 + 0.2 * Math.sin(t * 6)));
  cut(P_rr(-120, 150, 240, 400, 40), KUMBHA.skin); cut(P_poly([[-260, 380], [260, 380], [300, 700], [-300, 700]]), KUMBHA.robe);
  cut(P_circ(0, 0, 240), KUMBHA.skin); cut(P_circ(-150, -10, 60), '#6A5646', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(150, 90, 120, 90, 0.2, 0, TAU); }, '#8A7666', { shadow: 0.3, edge: 3 });
  cut(P_poly([[-210, -150], [-230, -330], [-110, -260], [0, -390], [110, -260], [230, -330], [210, -150]]), P.gold, { shadow: 0.5, edge: 4 }); circle(0, -250, 24, P.crimson);
  ctx.restore(); return [x + 230 * s, y + 110 * s];
}
/** Saraswati's light: a small glowing orb with a veena mark */
function vaniLight(x, y, s, t) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, 0, 200, 0.9); cut(P_circ(0, 0, 60), '#FFF6DA', { shadow: 0.3, edge: 3 }); veena(0, 0, 0.22); sparkles(0, 0, 120, t, 0.8); ctx.restore(); }
function snow(t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 30; i++) { const x = rnd(i + 3) * W, y = ((rnd(i + 11) * 1400 + t * (90 + rnd(i) * 60)) % 1400) - 50; circle(x + Math.sin(t + i) * 20, y, 7 + rnd(i + 5) * 5, '#F4EFE2'); } ctx.restore(); }
function heaven(seed) { skyPage(seed, '#E9DDB8'); heavenClouds(0); }
const brother = { r: (x, y, h, o = {}) => ravana(x, y, h, o), k: (x, y, h, o = {}) => kumbha(x, y, h, o), v: (x, y, h, o = {}) => person({ ...VIBHI, x, y, h, ...o }) };

// ═════════════ HANUMAN-SURASA ADDITIONS ═════════════
const SURASA = { skin: '#A9BC92', robe: '#2E7D6B', trim: P.gold, head: 'queen', sari: true };
const SAGARA = { skin: '#5E8FA8', robe: '#2F5F78', trim: P.gold, head: 'crown', sash: '#9DB4B0' };
const NAGA = '#5E7A3C', NAGA2 = '#6F8A4A', DUSK = '#2F3550';
/** sky over the open sea */
function seaSky(seed, t, y0 = 1250, sky = '#E7D7AE') { skyPage(seed, sky); cloud(220 + Math.sin(t * 0.4) * 20, 420, 0.8, 0.9); cloud(860 - Math.sin(t * 0.3) * 20, 290, 0.7, 0.9); sea(t, y0); }
/** Hanuman in flight: the crowned vanara turned along the flight, both arms forward. (x, y) = body centre */
function flyer(x, y, h, t, o = {}) {
  const d = o.dir || 1; if (o.wind !== 0) windLines(x - d * h * 0.8, y + 10, t, o.wind ?? 0.8);
  ctx.save(); ctx.translate(x, y + (o.still ? 0 : Math.sin(t * 3) * 8)); ctx.scale(d, 1); ctx.rotate(rad(o.tilt ?? 72));
  if (o.glowA) glow(0, 0, h * 0.9, o.glowA);
  vanara({ ...HANU, x: 0, y: h * 0.5, h, arm: o.arm ?? 178, back: o.back ?? 172, halo: o.halo ?? 0.6, t, hold: o.hold });
  ctx.restore();
}
/** Hanuman's shadow on the water */
function waterShadow(x, y, w, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = 'rgba(30,36,64,0.55)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.16, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + w * 0.85, y, w * 0.2, w * 0.1, 0, 0, TAU); ctx.fill(); ctx.restore(); }
function wing(flap = 0) { ctx.save(); ctx.rotate(-0.25 - flap * 0.35); cut(() => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(200, -260, 420, -230); ctx.lineTo(340, -160); ctx.lineTo(400, -110); ctx.lineTo(300, -70); ctx.lineTo(340, -20); ctx.quadraticCurveTo(160, 40, 0, 60); ctx.closePath(); }, '#F4EFE2', { shadow: 0.4, edge: 4 }); ctx.strokeStyle = '#B8B0A2'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(40, 20); ctx.lineTo(300 - i * 20, -170 + i * 60); ctx.stroke(); } ctx.restore(); }
/** a mountain with wings (the mountains of old flew) */
function wingedMount(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const f = Math.sin(t * 6 + x) * 0.5 + 0.5; for (const k of [-1, 1]) { if (o.lost === k) continue; ctx.save(); ctx.translate(k * 120, -380); ctx.scale(k, 1); wing(f); ctx.restore(); } mountain(0, 0, 1, o.col || P.stone, o.col2 || P.stoneDark); ctx.restore(); }
/** Mainaka: the golden mountain; g = glow 0..1, wings 0/1 */
function mainaka(x, y, s = 1, t = 0, g = 1, wings = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (g > 0) glow(0, -380, 640, 0.6 * g);
  if (wings) for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 120, -380); ctx.scale(k, 1); wing(Math.sin(t * 5) * 0.5 + 0.5); ctx.restore(); }
  mountain(0, 0, 1, '#E0B23C', '#C8952F');
  for (let i = 0; i < 6; i++) circle(-160 + rnd(i + 2) * 320, -80 - rnd(i + 7) * 480, 12, '#F7E3A0');
  ctx.restore(); if (g > 0) sparkles(x, y - 400 * s, 320 * s, t, g);
}
/** a wing falling away, fluttering */
function fallingWing(x, y, s, p, t) { if (p <= 0 || p >= 1) return; ctx.save(); ctx.globalAlpha = 1 - p * 0.6; ctx.translate(x + p * 160, y + eo(p) * 520); ctx.rotate(p * 2 + Math.sin(t * 8) * 0.2); ctx.scale(s, s); wing(0); ctx.restore(); }
/** the Sea god rising from the waves to the waist */
function sagara(x, y, h, o = {}) { person({ ...SAGARA, x, y, h, halo: 0.6, ...o }); }
/** the great naga's head, facing left; open 0..1 parts the jaws. (x, y) = the hinge */
function nagaHead(x, y, s, open = 0, t = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(-s, s);
  const a = open * 0.62;
  cut(() => { ctx.beginPath(); ctx.ellipse(-60, -40, 180, 150, 0, 0, TAU); }, NAGA, { shadow: 0.5, edge: 5 });
  cut(P_poly([[0, 0], [270 * Math.cos(-a) + 20, 270 * Math.sin(-a) - 10], [270 * Math.cos(a) + 20, 270 * Math.sin(a) + 10]]), '#5A1E24', { shadow: 0, edge: 3 });
  for (const k of [-1, 1]) { ctx.save(); ctx.rotate(k * a); const jaw = k < 0 ? () => { ctx.beginPath(); ctx.moveTo(-40, -90); ctx.quadraticCurveTo(200, -100, 290, -20); ctx.lineTo(290, 4); ctx.lineTo(-40, 10); ctx.closePath(); } : () => { ctx.beginPath(); ctx.moveTo(-40, -4); ctx.lineTo(280, -4); ctx.quadraticCurveTo(260, 50, 120, 70); ctx.lineTo(-40, 70); ctx.closePath(); };
    cut(jaw, k < 0 ? NAGA2 : '#8C9A5E', { shadow: 0.4, edge: 4 });
    if (open > 0.15) for (const fx of [230, 160]) cut(P_poly(k < 0 ? [[fx - 14, 2], [fx, 46], [fx + 14, 2]] : [[fx - 12, -2], [fx - 2, -36], [fx + 10, -2]]), '#F4EFE2', { shadow: 0.2, edge: 2 });
    ctx.restore(); }
  ctx.save(); ctx.rotate(-a); cut(P_poly([[-140, -110], [-150, -200], [-110, -170], [-80, -240], [-50, -170], [-10, -200], [-20, -110]]), P.gold, { shadow: 0.4, edge: 4 }); circle(-80, -160, 12, P.crimson); ctx.restore();
  ctx.restore();
}
/** Surasa as the great naga rising from the sea: body curve + head at (hx, hy) */
function nagaSerpent(hx, hy, s, open, t) {
  const sw = Math.sin(t * 2) * 30 * s;
  snake([[hx + 520 * s, 1900], [hx + 480 * s + sw, hy + 820 * s], [hx + 300 * s - sw, hy + 520 * s], [hx + 260 * s, hy + 230 * s], [hx + 150 * s, hy + 40 * s]], 130 * s, false, NAGA2);
  nagaHead(hx, hy, s, open, t);
}
/** Surasa's own form: a crowned mother with a five-hooded naga canopy */
function nagaMata(x, y, h, o = {}) {
  const s = h / 640; ctx.save(); ctx.translate(x, y - 560 * s); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 200, 170, 0, Math.PI, TAU); ctx.lineTo(200, 80); ctx.lineTo(-200, 80); ctx.closePath(); }, NAGA, { shadow: 0.4, edge: 4 });
  for (let i = 0; i < 5; i++) { const an = Math.PI + (i + 0.5) * Math.PI / 5; cut(P_circ(Math.cos(an) * 200, Math.sin(an) * 170, 46), NAGA2, { shadow: 0.3, edge: 3 }); }
  ctx.restore(); person({ ...SURASA, x, y, h, ...o });
}
/** Simhika rising from the dark water: a big dark rakshasi, horns, crimson eyes; reach 0..1 extends a long arm toward (rx, ry) */
function simhika(x, y, h, t, a = 1, reach = 0, rx = 0, ry = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a);
  if (reach > 0) { const ex = lerp(x, rx, reach), ey = lerp(y - h * 0.55, ry, reach); ctx.lineCap = 'round'; ctx.strokeStyle = '#2A2230'; ctx.lineWidth = 46 * h / 640; ctx.beginPath(); ctx.moveTo(x, y - h * 0.62); ctx.quadraticCurveTo((x + ex) / 2, Math.min(y - h * 0.9, ey) - 60, ex, ey); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.lineWidth = 16 * h / 640; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + i * 22, ey + 50); ctx.stroke(); } }
  rakshasaShadow(x, y, h, 1); ctx.restore();
}
/** the island of Lanka on the horizon: hill + golden palace */
function lankaIsle(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-420, 40); ctx.quadraticCurveTo(-200, -260, 0, -300); ctx.quadraticCurveTo(220, -260, 420, 40); ctx.closePath(); }, '#8C9A5E', { shadow: 0.5, edge: 4 }); palace(0, -250, 0.42, 1); ctx.restore(); }
/** a dashed crimson arc from (x0,y0) to (x1,y1) drawn to p */
function arc(x0, y0, x1, y1, lift, p = 1, col = P.crimson) { if (p <= 0.01) return; ctx.save(); ctx.setLineDash([26, 18]); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); const n = 40; for (let i = 0; i <= n * clamp(p); i++) { const k = i / n; const x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * lift; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
function arcPt(x0, y0, x1, y1, lift, k) { return [lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * lift]; }
/** a tiny glowing Hanuman (thumb-sized) */
function tinyHanu(x, y, s, t) { if (s <= 0) return; glow(x, y, 120 * s, 0.9); flyer(x, y, 160 * s, t, { wind: 0, halo: 0.9 }); }
function underwater(seed, t) { K.parchment(seed); wash('#2F5F78', 0.75); for (let i = 0; i < 18; i++) { const x = rnd(i + seed) * W, y = (1400 - ((t * 90 + rnd(i + 4) * 1400) % 1400)); circle(x + Math.sin(t * 2 + i) * 14, y, 8 + rnd(i) * 10, 'rgba(244,239,226,0.45)'); } ctx.strokeStyle = 'rgba(244,239,226,0.25)'; ctx.lineWidth = 8; for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let x = -100; x <= W + 100; x += 30) ctx.lineTo(x, 150 + k * 40 + Math.sin(x * 0.01 + t * 2 + k) * 10); ctx.stroke(); } }
function splash(x, y, p, s = 1) { if (p <= 0 || p >= 1) return; for (let i = 0; i < 12; i++) { const an = Math.PI + (i + 0.5) / 12 * Math.PI, r = eo(p) * 260 * s; ctx.save(); ctx.globalAlpha = 1 - p; cut(P_circ(x + Math.cos(an) * r, y + Math.sin(an) * r * 0.9 + p * p * 200, (26 - p * 12) * s), '#E7EEF0', { shadow: 0, edge: 3 }); ctx.restore(); } }
function duskSea(seed, t, dark = 0.55) { skyPage(seed, '#C9A98A'); wash(DUSK, dark); sea(t, 1250); wash(DUSK, dark * 0.5); }
function counter(n, x, y, sc = 1, col = P.crimson) { bigText(`${n} योजन`, x, y, 96, col, sc); }
const HI = (n) => String(n).replace(/\d/g, (c) => '०१२३४५६७८९'[c]);
function snake(pts, w = 44, head = true, col = '#6F8A4A') {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); };
  ctx.shadowColor = 'rgba(70,45,20,0.35)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 8; path(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.shadowColor = 'transparent';
  path(); ctx.strokeStyle = P.edge; ctx.lineWidth = w + 8; ctx.globalCompositeOperation = 'destination-over'; ctx.stroke(); ctx.globalCompositeOperation = 'source-over';
  path(); ctx.setLineDash([10, 26]); ctx.strokeStyle = '#4F6D33'; ctx.lineWidth = w * 0.35; ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  if (head) { const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]], ang = Math.atan2(b[1] - a[1], b[0] - a[0]); ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(ang); cut(() => { ctx.beginPath(); ctx.ellipse(20, 0, 60, 46, 0, 0, TAU); }, col, { shadow: 0.5, edge: 4 }); circle(40, -18, 7, P.ink); circle(40, 18, 7, P.ink); ctx.restore(); }
}


// ═════════════ LANKINI ADDITIONS ═════════════
const LDEVI = { skin: '#6E5A6A', robe: '#7A2E3A', trim: P.gold, head: 'none', sari: true };
const GUARD = { skin: '#7A6656', robe: '#3E3550', trim: P.gold, head: 'none', sash: P.crimson };
const TULSI = { skin: '#D6A57A', robe: '#EFE6D0', trim: P.sepia, head: 'sage', sash: '#C8702F' };
const VALMIKI = { skin: '#C99468', robe: '#C8702F', trim: P.gold, head: 'sage', sash: P.wine };
const GOLD2 = '#D9B060';
/** the city goddess Lanka: a tall rakshasi in a wine sari with a golden crown of city towers; fierce = crimson eyes */
function lankaDevi(x, y, h, o = {}) {
  const s = h / 640, d = o.dir || 1;
  if (o.aura) glow(x, y - 560 * s, 300 * s, o.aura, '200,60,60');
  person({ ...LDEVI, x, y, h, ...o });
  ctx.save(); ctx.translate(x, y + (o.bob || 0)); ctx.scale(s * d, s);
  cut(P_circ(-40, -592, 40), '#2A2230', { shadow: 0.3, edge: 3 });
  for (const [tx, th] of [[-48, 70], [0, 100], [48, 70]]) { cut(P_rr(tx - 20, -585 - th, 40, th + 10, 3), P.gold, { shadow: 0.4, edge: 3 }); cut(P_poly([[tx - 24, -585 - th], [tx, -585 - th - 34], [tx + 24, -585 - th]]), GOLD2, { shadow: 0.3, edge: 3 }); }
  cut(P_rr(-62, -598, 124, 22, 6), P.gold, { shadow: 0.3, edge: 3 });
  if (o.fierce !== false) { circle(-24, -540, 9, P.crimson); circle(24, -540, 9, P.crimson); }
  ctx.restore();
}
/** a small cat sitting, facing right (for scale) */
function cat(x, y, s = 1, col = '#8A7A6A') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, -10); ctx.quadraticCurveTo(-140, -20, -120, -110); ctx.stroke();
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -70, 70, 80, 0, 0, TAU); }, col, { shadow: 0.4, edge: 3 });
  cut(P_circ(30, -170, 52), col, { shadow: 0.4, edge: 3 });
  for (const k of [-1, 1]) cut(P_poly([[30 + k * 12, -210], [30 + k * 40, -250], [30 + k * 46, -190]]), col, { shadow: 0.2, edge: 3 });
  circle(50, -175, 7, '#F2C14E'); ctx.restore(); }
/** the golden city wall across the page, top at y, with battlements */
function goldWall(y, t = 0, glowA = 0) {
  if (glowA > 0) glow(540, y + 100, 700, glowA * (0.8 + 0.2 * Math.sin(t * 3)));
  cut(P_rr(-300, y, W + 600, 900, 0), P.gold, { shadow: 0.6, edge: 5 });
  for (let x = -300; x <= W + 300; x += 120) cut(P_rr(x, y - 60, 70, 70, 4), P.gold, { shadow: 0.3, edge: 3 });
  ctx.strokeStyle = 'rgba(168,122,34,0.6)'; ctx.lineWidth = 5; for (let r = 0; r < 6; r++) { const yy = y + 70 + r * 70; ctx.beginPath(); ctx.moveTo(-300, yy); ctx.lineTo(W + 300, yy); ctx.stroke(); }
}
/** a gate in the wall: arch at (x, y = ground), doors open 0..1 with light behind */
function lankaGate(x, y, s = 1, open = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-260, -620, 520, 620, 8), GOLD2, { shadow: 0.6, edge: 5 });
  for (const k of [-1, 1]) { cut(P_rr(k * 230 - 60, -760, 120, 760, 6), P.gold, { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.arc(k * 230, -760, 60, Math.PI, TAU); ctx.closePath(); }, '#C8952F', { shadow: 0.3, edge: 3 }); cut(P_poly([[k * 230 + 4, -830], [k * 230 + 74, -810], [k * 230 + 4, -790]]), P.crimson, { shadow: 0.2, edge: 2 }); line([[k * 230, -820], [k * 230, -880]], P.ink, 5); }
  const arch = () => { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-150, -380); ctx.arc(0, -380, 150, Math.PI, TAU); ctx.lineTo(150, 0); ctx.closePath(); };
  cut(arch, '#2A2230', { shadow: 0, edge: 4 });
  if (open > 0) { ctx.save(); arch(); ctx.clip(); glow(0, -250, 420, open, '255,220,140'); ctx.restore(); }
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 150, 0); ctx.scale(1 - 0.85 * clamp(open), 1); cut(() => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -380); if (k < 0) { ctx.arc(150, -380, 150, Math.PI, Math.PI * 1.5); ctx.lineTo(150, 0); } else { ctx.arc(-150, -380, 150, TAU, Math.PI * 1.5, true); ctx.lineTo(-150, 0); } ctx.closePath(); }, '#8A5A32', { shadow: 0.3, edge: 3 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) circle(-k * (45 + j * 60), -90 - i * 110, 9, P.gold); ctx.restore(); }
  ctx.restore();
}
/** Lanka at night: stars, moon, the palace roofs behind the golden wall and its gate */
function nightCity(seed, t, o = {}) {
  nightPage(seed, t); moon(o.mx ?? 880, o.my ?? 260, 60);
  palace(540, o.wy ?? 1000, 0.95, 1); palace(120, (o.wy ?? 1000) + 40, 0.5, 1); palace(960, (o.wy ?? 1000) + 30, 0.55, 1);
  wash('#1E2440', 0.2); goldWall(o.wy ?? 1000, t, o.wallGlow ?? 0.25);
  if (o.gate !== false) lankaGate(o.gx ?? 540, o.gy ?? 1500, o.gs ?? 0.8, o.open || 0, t);
  ground(o.gy ?? 1500, '#3E3550');
}
/** the three-peaked Trikuta with Lanka on top */
function trikuta(x, y, s = 1, t = 0, g = 0.5) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  mountain(-300, 0, 0.9, '#6E6A7A', '#57536A'); mountain(300, 0, 0.9, '#6E6A7A', '#57536A'); mountain(0, 60, 1.25, '#7A7688', '#615D74');
  glow(0, -840, 520, g * (0.8 + 0.2 * Math.sin(t * 3))); palace(0, -760, 0.55, 1); palace(-260, -560, 0.32, 1); palace(260, -560, 0.32, 1);
  ctx.restore(); }
/** a crimson-gold impact burst; p 0..1 */
function impact(x, y, p, s = 1) { if (p <= 0 || p >= 1) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * (0.6 + 0.6 * eo(p)), s * (0.6 + 0.6 * eo(p))); ctx.globalAlpha = 1 - p * p; const pts = []; for (let i = 0; i < 20; i++) { const r = i % 2 ? 70 : 170; const a = i / 20 * TAU; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } cut(P_poly(pts), P.crimson, { shadow: 0.3, edge: 4 }); const pts2 = pts.map(([a, b]) => [a * 0.55, b * 0.55]); cut(P_poly(pts2), '#F2C14E', { shadow: 0, edge: 2 }); ctx.restore(); }
/** a big open palm (seen from the side), swinging; rot in radians */
function palm(x, y, s = 1, rot = 0, col = LDEVI.skin) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-40, 0, 80, 420, 36), col, { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, 470, 90, 110, 0, 0, TAU); }, col, { shadow: 0.5, edge: 4 }); for (let i = 0; i < 4; i++) cut(P_rr(-70 + i * 40, 520, 30, 120 - Math.abs(i - 1.5) * 18, 15), col, { shadow: 0.3, edge: 3 }); cut(P_rr(70, 420, 30, 100, 15), col, { shadow: 0.3, edge: 3 }); rr(-44, 380, 88, 22, 8); ctx.fillStyle = P.gold; ctx.fill(); ctx.restore(); }
/** a big fist on a forearm, pointing along +x after rot */
function fist(x, y, s = 1, rot = 0, col = HANU.skin) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-420, -45, 420, 90, 40), col, { shadow: 0.5, edge: 4 }); rr(-120, -50, 26, 100, 8); ctx.fillStyle = P.gold; ctx.fill(); cut(P_rr(-20, -90, 170, 180, 50), col, { shadow: 0.5, edge: 4 }); ctx.strokeStyle = 'rgba(62,44,30,0.45)'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(90, -45 + i * 45); ctx.lineTo(150, -45 + i * 45); ctx.stroke(); } ctx.restore(); }
/** a left footprint / sole in cut paper (toes up, big toe on the right = left foot seen from below... drawn as a left foot from above) */
function foot(x, y, s = 1, col = HANU.skin) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-60, 140); ctx.bezierCurveTo(-110, 60, -100, -120, -20, -150); ctx.bezierCurveTo(70, -170, 100, -80, 80, 20); ctx.bezierCurveTo(70, 100, 50, 160, -10, 170); ctx.closePath(); }, col, { shadow: 0.6, edge: 5 }); for (const [tx, ty, r] of [[60, -190, 34], [10, -205, 26], [-30, -200, 22], [-62, -185, 19], [-88, -160, 16]]) cut(P_circ(tx, ty, r), col, { shadow: 0.3, edge: 3 }); rr(-70, 110, 120, 20, 8); ctx.fillStyle = P.gold; ctx.fill(); ctx.restore(); }
/** a rakshasa guard with a spear and a torch */
function guard(x, y, h, t, dir = 1) { person({ ...GUARD, x, y, h, dir, arm: 40, back: 30, hold: (hx, hy) => { cut(P_rr(hx - 7, hy - 360, 14, 520, 5), '#5A4028', { shadow: 0.3, edge: 2 }); cut(P_poly([[hx - 22, hy - 360], [hx, hy - 440], [hx + 22, hy - 360]]), '#9C9C9C', { shadow: 0.3, edge: 2 }); } }); ctx.save(); ctx.translate(x, y - h * 545 / 640); const s = h / 640; ctx.scale(s * dir, s); for (const k of [-1, 1]) cut(P_poly([[k * 30, -50], [k * 64, -120], [k * 52, -40]]), '#3E3550', { shadow: 0.2, edge: 3 }); ctx.restore(); flame(x - dir * h * 0.18, y - h * 0.62, 0.22 * h / 640 * 2, t + x); }
/** tiny Hanuman standing (walk bob) */
function smallHanu(x, y, h, t, o = {}) { vanara({ ...HANU, x, y, h, halo: o.halo ?? 0.6, arm: o.arm ?? 20, back: o.back ?? 15, dir: o.dir || 1, bob: o.walk ? -Math.abs(Math.sin(t * 7)) * h * 0.04 : 0, t, ...o }); }
/** a namaste-like pose: both arms forward/up */
const NAMASTE = { arm: 70, back: 60 };
function crossOut(x, y, p, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); bigCross(0, 0, p); ctx.restore(); }
function pastWash(a = 0.25) { wash('#C9A86A', a); }


// ═════════════ KABANDHA ADDITIONS ═════════════
const SUGRIVA = { ...VANARA(1), head: 'crown', halo: 0.5 };
const DIVYA = { skin: '#E0B070', robe: '#6E8AA0', trim: P.gold, head: 'crown', sash: '#E7EEF0' };
const HANDSOME = { skin: '#E0B070', robe: '#8A5A9A', trim: P.gold, head: 'crown', sash: P.gold };
const SHTHUL = { skin: '#B98A68', robe: '#A85A28', trim: P.wine, head: 'sage', sash: '#7A3A20', beard: true };
/** Kabandha: a huge headless rakshasa, one eye in the chest, a mouth in the belly. o = { x, y, h, dir, t, f: {deg, len}, b: {deg, len} (front/back arm; len 0 = no arm), mouth 0..1, head 0..1 (a head sinking into the body), sink 0..1 } */
function kabandha(o) {
  const h = o.h || 640, d = o.dir || 1, s = h / 640, t = o.t || 0, skin = '#4B3A46', dark = '#2E2430', hair = '#1E1822';
  ctx.save(); ctx.translate(o.x, o.y + (o.bob || 0)); ctx.scale(s * d, s);
  for (const k of [-1, 1]) cut(P_rr(k * 75 - 48, -240, 96, 240, 22), dark);
  const lim = (px, py, a, c) => { const A = a || { deg: 20, len: 300 }; if (A.len <= 8) { cut(P_circ(px, py, 36), skin, { shadow: 0.3, edge: 3 }); return; } const hp = arm(px, py, A.deg, c, A.len); cut(P_circ(hp[0], hp[1], 44), c, { shadow: 0.4, edge: 3 }); for (const q of [-1, 0, 1]) cut(P_rr(hp[0] + q * 22 - 8, hp[1] + 10, 16, 40, 8), c, { shadow: 0.3, edge: 2 }); };
  lim(-160, -430, o.b, '#3E2F3A');
  if (o.head > 0) cut(P_circ(0, -540 + (o.sink || 0) * 200, 70), skin, { shadow: 0.4, edge: 4 });
  cut(P_poly([[-175, -480], [175, -480], [145, -210], [-145, -210]]), skin);
  cut(P_poly([[-150, -240], [150, -240], [175, -90], [-175, -90]]), '#6A3A2A', { shadow: 0.4, edge: 3 });
  if (!(o.head > 0 && !(o.sink > 0.5))) cut(P_poly([[-90, -480], [-70, -545], [-35, -505], [0, -560], [35, -505], [70, -548], [90, -480]]), hair, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -385, 62, 38, 0, 0, TAU); }, '#F4EFE2', { shadow: 0.3, edge: 3 }); circle(0, -385, 22, P.crimson); circle(0, -385, 9, P.ink);
  cut(P_poly([[-80, -440], [0, -425], [80, -440], [0, -415]]), hair, { shadow: 0.2, edge: 2 });
  const m = o.mouth || 0.3; cut(() => { ctx.beginPath(); ctx.ellipse(0, -300, 78, 24 + 46 * m, 0, 0, TAU); }, '#2A0E16', { shadow: 0.3, edge: 3 });
  for (let i = -3; i <= 3; i++) { cut(P_poly([[i * 21 - 10, -300 - (24 + 46 * m) + 6], [i * 21 + 10, -300 - (24 + 46 * m) + 6], [i * 21, -300 - (24 + 46 * m) + 38]]), '#F4EFE2', { shadow: 0.1, edge: 1 }); }
  lim(160, -430, o.f, skin);
  ctx.restore();
}
function slashArc(x, y, r, p, rot = 0) { if (p <= 0.02 || p >= 0.98) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = clamp(1 - p) * 1.4; ctx.shadowColor = 'rgba(247,227,160,0.9)'; ctx.shadowBlur = 24; ctx.strokeStyle = '#FBF1C8'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r, -2.4 + p * 3.2, -2.4 + p * 3.2 + 0.9); ctx.stroke(); ctx.restore(); }
/** a severed-looking arm falls away (paper arm tumbles down) */
function fallingArm(x, y, deg, len, lt, a, dir = 1) { if (lt < a) return; const k = lt - a; ctx.save(); ctx.translate(x + dir * k * 120, y + 500 * k * k + 40 * k); ctx.rotate(dir * k * 1.6); arm(0, 0, deg, '#4B3A46', len); ctx.restore(); }
function pitFire(x, y, s, t) { cut(() => { ctx.beginPath(); ctx.ellipse(x, y, 330 * s, 70 * s, 0, 0, TAU); }, '#2A1C14', { shadow: 0.5, edge: 4 }); flame(x - 120 * s, y + 10, 1.2 * s, t); flame(x + 120 * s, y + 10, 1.0 * s, t + 1); flame(x, y + 20, 1.7 * s, t + 2); }
const RIGHT = { deg: 70, len: 420 }, LEFT = { deg: 70, len: 420 };
const FOREST_PAGE = (seed, dark = 0.2) => { forestPage(seed, dark); };
function brothers(t, x = 300, y = 1500, h = 420, walk = false, o = {}) { person({ ...RAMA, x, y, h, halo: 0.6, arm: o.rArm ?? 20, back: 15, bob: walk ? -Math.abs(Math.sin(t * 7)) * 14 : 0, hold: o.rHold }); person({ ...LAKSH, x: x - h * 0.55, y, h: h * 0.92, arm: o.lArm ?? 20, back: 15, bob: walk ? -Math.abs(Math.sin(t * 7 + 1)) * 14 : 0, hold: o.lHold }); }

// ═════════════ ADITYA HRIDAYAM ADDITIONS ═════════════
const AGASTYA = { skin: '#C99468', robe: '#C8702F', trim: P.gold, head: 'sage', sash: P.wine, beard: true };
const VISHNU = { skin: '#4A6E9E', robe: '#E0B23C', trim: P.crimson, head: 'crown' };
const YAMA = { skin: '#3E4A5A', robe: '#2A2230', trim: P.gold, head: 'crown', sash: P.crimson };
const VARUNA = { skin: '#4F8A9A', robe: '#2E5F7A', trim: P.gold, head: 'crown', sash: '#8FB3C4' };
const TRAVELLER = { skin: '#D6A57A', robe: '#EFE6D0', trim: P.sepia, head: 'pagri', pagri: '#C8702F' };
/** draw fn() scaled by k around the point (x, y) (a pop-in for figures standing on y) */
function popAt(x, y, k, fn) { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); fn(); ctx.restore(); }
/** the chariot mirrored to face left (horses on the left) */
function rathaL(x, y, s = 1, roll = 0, riders = null, t = 0, gallop = 0) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); ratha(0, y, s, roll, riders, t, gallop); ctx.restore(); }
const ravRider = (h = 380, o = {}) => () => ravana(-60, -170, h, { arm: 90, back: 20, hold: (hx, hy) => bow(hx, hy, 0.8), ...o });
/** Rama holding his bow down in the back hand; k bows him forward (tired) */
function ramaBow(x, y, h, o = {}) { const p = { ...RAMA, x, y, h, halo: o.halo ?? 0.7, arm: o.arm ?? 15, back: o.back ?? 10, holdBack: (hx, hy) => bow(hx + 40, hy - 40, 0.9 * h / 640), dir: o.dir || 1, bob: o.bob || 0, hold: o.hold }; if (o.k) bowing(p, o.k); else person(p); }
/** a row of crowned devas standing on clouds at y */
function devaRow(t, y = 620, n = 4, h = 260, x0 = 160, x1 = 920) { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, n > 1 ? i / (n - 1) : 0.5), b = Math.sin(t * 2 + i) * 8; person({ ...DEVAS(i), x, y: y + b, h, dir: x < 540 ? 1 : -1, halo: 0.5, arm: 30 }); cloud(x, y + 40 + b, 0.55); } }
/** water drops falling from a hand */
function drops(x, y, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 4; i++) { const k = (t * 1.6 + i / 4) % 1; cut(() => { ctx.beginPath(); const dx = x + (i % 2 ? 8 : -8), dy = y + k * 160; ctx.moveTo(dx, dy - 18); ctx.quadraticCurveTo(dx + 12, dy, dx, dy + 8); ctx.quadraticCurveTo(dx - 12, dy, dx, dy - 18); }, '#8FB3C4', { shadow: 0.2, edge: 2 }); } ctx.restore(); }
function numCoin(n, x, y, sc) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); cut(P_circ(0, 0, 70), P.gold, { shadow: 0.5, edge: 4 }); ctx.font = '800 84px NotoDeva'; ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, 0, 6); ctx.restore(); }
function battleBg(seed, t, red = 0, lanka = 1) { battlePage(seed, t); if (red > 0) wash('#7A2E2A', red); if (lanka) mountain(540, 1450, 0.6, '#9C8660', '#86704C'); if (lanka) palace(540, 1040, 0.33, 1); smokeCloud(140, 1100, 0.5, 0.5, t); smokeCloud(960, 1080, 0.45, 0.5, t + 1); }

// ═════════════ MATALI-RATH ADDITIONS ═════════════
const MATALI = { skin: '#D6A57A', robe: '#2E7D6B', trim: P.gold, head: 'pagri', pagri: '#E0B23C', sash: P.gold };
const GREEN = '#6E9A4E', GREEN2 = '#557D3C';
/** a horse in any colour (same shape as horse()) */
function horseC(x, y, s = 1, col = GREEN, col2 = GREEN2) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const lx of [-110, -60, 70, 120]) cut(P_rr(lx - 15, -200, 30, 200, 10), lx < 0 ? col2 : col, { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -250, 170, 75, 0, 0, TAU); }, col); cut(P_poly([[110, -290], [190, -430], [250, -400], [170, -260]]), col); cut(() => { ctx.beginPath(); ctx.ellipse(235, -410, 70, 34, 0.5, 0, TAU); }, col); cut(P_poly([[120, -310], [170, -440], [150, -300]]), P.gold, { shadow: 0.3, edge: 2 }); cut(P_rr(-120, -300, 240, 26, 10), P.gold, { shadow: 0.3, edge: 2 }); circle(240, -425, 6, P.ink); ctx.restore(); }
/** Indra's chariot facing right: gold body, green horses, bells, a flag with the vajra; riders() floor at y = -170; o.glow, o.cloud */
function divRatha(x, y, s = 1, roll = 0, riders = null, t = 0, gallop = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.glow) glow(150, -300, 700, o.glow);
  const hb = (k) => -Math.abs(Math.sin(t * 10 * gallop + k)) * 22 * gallop;
  ctx.save(); ctx.translate(0, hb(1)); horseC(560, 0, 0.85, GREEN2, '#466A32'); ctx.restore();
  cut(P_rr(120, -230, 420, 22, 10), P.gold, { shadow: 0.3, edge: 3 });
  ctx.save(); ctx.translate(0, hb(0)); horseC(470, 20, 0.85); ctx.restore();
  ctx.strokeStyle = '#3E2C1E'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(110, -330); ctx.quadraticCurveTo(400, -300, 690, -400); ctx.stroke();
  cut(P_rr(-240, -560, 12, 400, 4), P.ink, { shadow: 0.3, edge: 2 });
  const fl = Math.sin(t * 6) * 10; cut(() => { ctx.beginPath(); ctx.moveTo(-230, -560); ctx.quadraticCurveTo(-120, -560 + fl, -20, -540); ctx.lineTo(-230, -470); ctx.closePath(); }, P.gold, { shadow: 0.3, edge: 2 });
  vajra(-150, -530, 0.32, Math.PI / 2);
  if (riders) riders();
  cut(P_rr(-270, -190, 420, 44, 8), '#A87A22', { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-260, -190); ctx.lineTo(-260, -340); ctx.quadraticCurveTo(-60, -300, 150, -390); ctx.lineTo(150, -190); ctx.closePath(); }, '#E0B23C');
  ctx.strokeStyle = P.crimson; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-250, -310); ctx.quadraticCurveTo(-60, -275, 140, -355); ctx.stroke();
  for (let i = 0; i < 4; i++) { const bx = -210 + i * 110; line([[bx, -200], [bx, -170]], '#6B4E32', 3); circle(bx, -160 + Math.sin(t * 9 + i) * 3, 13, '#C8952F'); }
  for (let i = 0; i < 3; i++) circle(-160 + i * 120, -250, 16, P.crimson);
  ctx.save(); ctx.translate(-70, -110); cut(P_circ(0, 0, 115), '#8A6A28', { shadow: 0.5, edge: 4 }); circle(0, 0, 88, '#E0B23C');
  ctx.strokeStyle = '#8A6A28'; ctx.lineWidth = 12; for (let i = 0; i < 8; i++) { const a = roll + i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 88, Math.sin(a) * 88); ctx.stroke(); } circle(0, 0, 24, P.crimson); ctx.restore();
  if (o.cloud) { cloud(-60, 10, 1.3); cloud(450, 30, 1.2); }
  ctx.restore();
}
function divRathaL(x, y, s = 1, roll = 0, riders = null, t = 0, gallop = 0, o = {}) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); divRatha(0, y, s, roll, riders, t, gallop, o); ctx.restore(); }
/** riders for Indra's chariot: Matali driving at the front, optionally Rama with bow behind him */
const matRider = (h = 330, o = {}) => () => { if (o.rama) person({ ...RAMA, x: -150, y: -170, h: o.rama, halo: 0.8, arm: o.rArm ?? 90, back: 20, hold: o.rHold ?? ((hx, hy) => bow(hx, hy, 0.8, o.draw || 0)) }); person({ ...MATALI, x: 70, y: -170, h, arm: o.mArm ?? 70, back: 40, finger: o.finger }); };
/** gold breastplate */
function kavach(x, y, s = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, 0, 220, 0.5); cut(() => { ctx.beginPath(); ctx.moveTo(-120, -140); ctx.quadraticCurveTo(0, -100, 120, -140); ctx.lineTo(150, -60); ctx.lineTo(110, 150); ctx.quadraticCurveTo(0, 190, -110, 150); ctx.lineTo(-150, -60); ctx.closePath(); }, '#E0B23C', { shadow: 0.5, edge: 5 }); for (let i = 0; i < 3; i++) { ctx.strokeStyle = '#A87A22'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-100, -10 + i * 55); ctx.quadraticCurveTo(0, 20 + i * 55, 100, -10 + i * 55); ctx.stroke(); } cut(P_circ(0, -50, 38), P.crimson, { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** a shining spear (shakti) */
function shakti(x, y, s = 1, t = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -260, 200, 0.7 + 0.2 * Math.sin(t * 8)); cut(P_rr(-9, -200, 18, 420, 6), '#6B4E32', { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.moveTo(0, -380); ctx.quadraticCurveTo(48, -260, 0, -190); ctx.quadraticCurveTo(-48, -260, 0, -380); }, '#F2D27A', { shadow: 0.4, edge: 3 }); circle(0, -200, 16, P.crimson); ctx.restore(); }
/** a quiver standing upright with arrow fletchings */
function quiver(x, y, s = 1, n = 4) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < n; i++) { const dx = -36 + i * 24; cut(P_rr(dx - 4, -360, 8, 140, 3), '#8A6A48', { shadow: 0.2, edge: 1 }); cut(P_poly([[dx, -360], [dx - 16, -400], [dx, -380], [dx + 16, -400]]), P.crimson, { shadow: 0.2, edge: 2 }); } cut(P_rr(-70, -260, 140, 300, 30), '#7A4A2A', { shadow: 0.5, edge: 4 }); for (const yy of [-220, -40]) cut(P_rr(-74, yy, 148, 22, 8), P.gold, { shadow: 0.3, edge: 2 }); ctx.restore(); }
/** the Brahma weapon: a glowing gold arrow with a spark trail */
function brahmastra(x, y, s = 1, rot = 0, t = 0, trail = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); if (trail > 0) { ctx.save(); ctx.globalAlpha = clamp(trail); for (let i = 0; i < 8; i++) { const k = i / 8; circle(-150 - k * 380, Math.sin(t * 20 + i) * 14, 22 * (1 - k), `rgba(242,200,90,${0.8 * (1 - k)})`); } ctx.restore(); } glow(0, 0, 220, 0.8); cut(P_rr(-150, -8, 260, 16, 6), '#E0B23C', { shadow: 0.3, edge: 2 }); cut(P_poly([[100, -30], [170, 0], [100, 30]]), '#FFF6DA', { shadow: 0.3, edge: 3 }); cut(P_poly([[-150, 0], [-190, -28], [-120, 0], [-190, 28]]), P.crimson, { shadow: 0.2, edge: 2 }); ctx.restore(); }
/** an indoor-ish heaven: clouds, golden pillars */
function swarga(seed, t) { skyPage(seed, '#EDDDAE'); heavenClouds(t); for (const x of [110, 970]) { cut(P_rr(x - 40, 520, 80, 1000, 10), '#E0B23C', { shadow: 0.4, edge: 3 }); cut(P_rr(x - 60, 500, 120, 40, 8), '#C8952F'); } cloudGround(1500); }
/** a framed card holding a picture */
function card(x, y, w_, h_, sc, inner, rot = 0) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); cut(P_rr(-w_ / 2 - 16, -h_ / 2 - 16, w_ + 32, h_ + 32, 12), P.gold, { shadow: 0.6, edge: 4 }); ctx.save(); ctx.beginPath(); ctx.rect(-w_ / 2, -h_ / 2, w_, h_); ctx.clip(); ctx.translate(-w_ / 2, -h_ / 2); inner(); ctx.restore(); ctx.restore(); }
const ramaFoot = (x, y, h, o = {}) => ramaBow(x, y, h, { halo: 0.8, arm: 90, hold: (hx, hy) => bow(hx, hy, 0.9 * h / 640, o.draw || 0), ...o });


// ═════════════ KRAUNCHA-SHLOKA ADDITIONS ═════════════
const NARADA = { skin: '#E3B98F', robe: '#EFE6D0', trim: P.gold, head: 'jata', sash: '#C8702F', band: '#EFE6D0' };
const BHARAD = { skin: '#D6A57A', robe: '#C8952F', trim: P.wine, head: 'bun', sash: P.wine };
const NISHADA = { skin: '#7A5E48', robe: '#4A3A30', trim: P.sepia, head: 'pagri', pagri: '#3E3328', sash: '#5A4636' };
const LISTEN = (i) => ({ ...(i % 2 ? GOPI(i) : GOPA(i)) });
const KGREY = '#AEB4B8', KGREY2 = '#8E969B', KNECK = '#C9CED1';
/** a krauncha (sarus crane) standing on (x, y), facing dir. o: { dir, t, flap 0..1, bow 0..1 (head down), legs: false when perched } */
function krauncha(x, y, s = 1, o = {}) {
  const d = o.dir || 1, t = o.t || 0, bw = clamp(o.bow || 0), fl = clamp(o.flap || 0);
  ctx.save(); ctx.globalAlpha = o.a ?? 1; ctx.translate(x, y); ctx.scale(s * d, s);
  if (o.legs !== false) { ctx.lineCap = 'round'; for (const [lx, k] of [[-14, 0], [18, 1]]) { ctx.strokeStyle = P.edge; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx * 0.4, -170); ctx.stroke(); ctx.strokeStyle = '#5A4636'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx * 0.4, -170); ctx.stroke(); } }
  cut(P_poly([[-90, -215], [-185, -165 + Math.sin(t * 3) * 4], [-160, -150], [-80, -175]]), KGREY2, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -205, 112, 60, -0.12, 0, TAU); }, KGREY, { shadow: 0.5, edge: 4 });
  // neck + head
  const hx = lerp(95, 175, bw), hy = lerp(-420, -230, bw) + Math.sin(t * 2.2) * 5 * (1 - bw);
  ctx.lineCap = 'round'; ctx.strokeStyle = P.edge; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(60, -235); ctx.quadraticCurveTo(lerp(70, 150, bw), lerp(-330, -300, bw), hx, hy); ctx.stroke();
  ctx.strokeStyle = KNECK; ctx.lineWidth = 25; ctx.beginPath(); ctx.moveTo(60, -235); ctx.quadraticCurveTo(lerp(70, 150, bw), lerp(-330, -300, bw), hx, hy); ctx.stroke();
  cut(P_circ(hx, hy, 27), P.crimson, { shadow: 0.3, edge: 3 }); circle(hx - 4, hy + 8, 18, KNECK);
  const ba = lerp(0.15, 1.2, bw); ctx.save(); ctx.translate(hx + 18, hy); ctx.rotate(ba); cut(P_poly([[0, -7], [78, 0], [0, 8]]), '#6B5A3A', { shadow: 0.2, edge: 2 }); ctx.restore();
  circle(hx + 6, hy - 6, 5, P.ink);
  // wing
  ctx.save(); ctx.translate(-10, -225); ctx.rotate(-fl * 1.1); cut(() => { ctx.beginPath(); ctx.moveTo(-20, 0); ctx.quadraticCurveTo(60, -20 - fl * 60, 110, 10); ctx.quadraticCurveTo(10, 50, -110, 30); ctx.closePath(); }, KGREY2, { shadow: 0.3, edge: 3 }); ctx.restore();
  ctx.restore();
}
function feather(x, y, s = 1, rot = 0, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(0, -80); ctx.quadraticCurveTo(34, -20, 6, 70); ctx.lineTo(-6, 70); ctx.quadraticCurveTo(-34, -20, 0, -80); }, KGREY, { shadow: 0.4, edge: 3 }); line([[0, -70], [0, 90]], '#5A4636', 4); ctx.restore(); }
function tears(x, y, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 3; i++) { const k = ((t * 0.9 + i / 3) % 1); ell(x + i * 6, y + k * 120, 8, 13, '#7AA1B5'); } ctx.restore(); }
/** a big branch across the frame from the left; returns nothing */
function branch(y = 900, t = 0) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, y + 40); ctx.quadraticCurveTo(400, y - 30, 1000, y + 10); ctx.lineTo(1000, y + 40); ctx.quadraticCurveTo(400, y + 10, -300, y + 90); ctx.closePath(); }, P.sepia, { shadow: 0.5, edge: 4 }); for (const [lx, ly, r] of [[80, y - 60, 120], [260, y - 110, 90], [760, y - 70, 110], [960, y - 20, 80], [520, y - 140, 70]]) cut(P_circ(lx + Math.sin(t + lx) * 4, ly, r), P.forest, { shadow: 0.4, edge: 4 }); }
function bush(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [bx, by, r] of [[-120, -60, 90], [0, -100, 110], [120, -60, 90], [-60, -10, 80], [70, -10, 80]]) cut(P_circ(bx, by, r), [P.forest, '#6E7B4C'][(bx > 0) | 0], { shadow: 0.4, edge: 4 }); ctx.restore(); }
function hunter(x, y, h, draw = 0, o = {}) { person({ ...NISHADA, x, y, h, dir: o.dir || 1, arm: o.arm ?? 90, back: o.back ?? 80, hold: o.nobow ? null : (hx, hy) => bow(hx, hy, 0.85 * h / 640, draw), ...o }); }
function narada(x, y, h, t, o = {}) { person({ ...NARADA, x, y, h, halo: 0.6, arm: 60, back: 20, bob: Math.sin(t * 3) * 4, hold: (hx, hy) => veena(hx, hy, h / 640), ...o }); }
function notes(x, y, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.font = '800 90px NotoDeva'; ctx.textAlign = 'center'; for (let i = 0; i < 4; i++) { const k = (t * 0.5 + i / 4) % 1; ctx.globalAlpha = clamp(a) * Math.sin(k * Math.PI); ctx.fillStyle = [P.gold, P.crimson][i % 2]; ctx.fillText('♪', x + Math.sin(k * 6 + i) * 60 + i * 30, y - k * 300); } ctx.restore(); }
/** four padas, each with eight akshara tiles; p0..p3 pop each row, eq 0..1 equal-marks */
function padaGrid(x, y, ps, t) { for (let r = 0; r < 4; r++) { const k = ps[r] || 0; if (k <= 0) continue; for (let c = 0; c < 8; c++) { const kk = clamp(k * 2 - c * 0.12); if (kk <= 0) continue; ctx.save(); ctx.translate(x - 315 + c * 90, y + r * 120); ctx.scale(eob(kk), eob(kk)); cut(P_rr(-36, -40, 72, 80, 10), r % 2 ? P.gold : '#E2C47A', { shadow: 0.4, edge: 3 }); ctx.restore(); } } }
function glyphs(x, y, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.font = '800 70px NotoDeva'; ctx.textAlign = 'center'; const g = ['मा', 'नि', 'षा', 'द', 'प्र', 'ति', 'ष्ठां', 'त्व']; for (let i = 0; i < 8; i++) { const k = (t * 0.45 + i / 8) % 1; ctx.globalAlpha = clamp(a) * Math.sin(k * Math.PI); ctx.fillStyle = i % 3 ? P.gold : P.crimson; ctx.fillText(g[i], x + Math.cos(i * 1.7) * 80 + k * 260 * Math.cos(i * 0.8 - 1.6), y - k * 380); } ctx.restore(); }
const SH = ['मा निषाद प्रतिष्ठां त्वम्', 'अगमः शाश्वतीः समाः', 'यत्क्रौञ्चमिथुनादेकम्', 'अवधीः काममोहितम्'];
function valmiki(x, y, h, o = {}) { person({ ...VALMIKI, x, y, h, halo: 0.5, ...o }); }

// ═════════════ VIBHISHAN TILAK ADDITIONS ═════════════
/** Vibhishana standing on a small cloud in the sky, mace in the back hand */
function skyVibhi(x, y, h, t, o = {}) { const b = Math.sin(t * 2.5 + (o.ph || 0)) * 8; person({ ...VIBHI, x, y: y + b, h, dir: o.dir || 1, arm: o.arm ?? 70, back: o.back ?? 60, halo: o.halo ?? 0, holdBack: o.gada === false ? null : (hx, hy) => gada(hx, hy + 40) }); cloud(x, y + b + 30 * h / 640, 0.9 * h / 420); }
function skyMinister(i, x, y, h, t, dir = 1) { const b = Math.sin(t * 2.5 + i) * 8; person({ ...MINISTER(i), x, y: y + b, h, dir, arm: 60, back: 40 }); cloud(x, y + b + 30 * h / 640, 0.85 * h / 420); }
/** a gold crown, centred on (x, y) */
function crown(x, y, s = 1, t = 0, g = 0) { if (s <= 0.01) return; glow(x, y, 220 * s, g * (0.8 + 0.2 * Math.sin(t * 4))); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-90, 60], [-100, -60], [-50, -25], [0, -100], [50, -25], [100, -60], [90, 60]]), P.gold, { shadow: 0.5, edge: 5 }); circle(0, -10, 16, P.crimson); circle(-60, 20, 10, '#2E7D6B'); circle(60, 20, 10, '#2E7D6B'); ctx.restore(); }
/** a stream of sea-water drops from (x0,y0) falling to (x1,y1) */
function pour(x0, y0, x1, y1, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 14; i++) { const k = (t * 1.6 + i / 14) % 1; const x = lerp(x0, x1, k) + Math.sin(i * 3) * 10, y = lerp(y0, y1, k * k * 0.3 + k * 0.7); ell(x, y, 11, 16, i % 2 ? '#8FB3C4' : '#6E95AA'); } ctx.restore(); }
/** a gold shield ring of protection */
function abhayRing(x, y, r, p, t) { if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p) * 0.9; ctx.strokeStyle = '#F2C85A'; ctx.lineWidth = 16; ctx.setLineDash([30, 18]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.arc(x, y, r * eo(clamp(p)), 0, TAU); ctx.stroke(); ctx.restore(); glow(x, y, r, 0.35 * clamp(p)); }
/** Rama with his right palm raised (abhaya) */
const ramaAbhaya = (x, y, h, o = {}) => person({ ...RAMA, x, y, h, halo: o.halo ?? 0.9, arm: 150, back: 10, dir: o.dir || 1, holdBack: (hx, hy) => bow(hx + 40, hy - 40, 0.9 * h / 640) });
function camp(t) { for (let i = 0; i < 4; i++) vanara({ ...VANARA(i), x: 120 + i * 270, y: 1420 - (i % 2) * 20, h: 250, dir: i < 2 ? 1 : -1, arm: 160, back: 30, t: t + i }); }

// ═════════════ BHARAT NANDIGRAM ADDITIONS ═════════════
const BHARAT = { skin: '#5A7FA8', robe: P.royal, trim: P.gold, head: 'jata', sash: P.gold };
const TAPAS = { skin: '#5A7FA8', robe: '#8A6A48', trim: '#5A4028', head: 'jata', sash: '#6B4E32', band: '#6B4E32' };
const SHATRU = { skin: '#E3B98F', robe: '#2E7D6B', trim: P.gold, head: 'jata', sash: P.gold };
/** a pair of gold wooden sandals seen from above, centred on (x, y); g = glow */
function paduka(x, y, s = 1, g = 0, t = 0, gap = 62) {
  if (s <= 0.01) return; glow(x, y, 260 * s, g * (0.75 + 0.25 * Math.sin(t * 4)));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * gap, 0); ctx.rotate(k * 0.06);
    cut(() => { ctx.beginPath(); ctx.ellipse(0, -40, 46, 80, 0, 0, TAU); ctx.ellipse(0, 60, 40, 62, 0, 0, TAU); }, '#E0B23C', { shadow: 0.5, edge: 4 });
    cut(() => { ctx.beginPath(); ctx.ellipse(0, -36, 30, 60, 0, 0, TAU); ctx.ellipse(0, 58, 26, 44, 0, 0, TAU); }, '#C8952F', { shadow: 0, edge: 0 });
    cut(P_rr(-8, -110, 16, 40, 8), P.wine, { shadow: 0.3, edge: 2 }); circle(0, -114, 15, P.crimson); circle(0, -114, 6, P.gold);
    ctx.restore(); }
  ctx.restore();
}
/** royal umbrella: pole from (hx, hy) up to the dome */
function chhatra(hx, hy, s = 1, len = 420) {
  ctx.save(); ctx.translate(hx, hy); ctx.scale(s, s);
  cut(P_rr(-7, -len, 14, len + 30, 6), P.sepia, { shadow: 0.3, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-210, -len + 10); ctx.quadraticCurveTo(0, -len - 190, 210, -len + 10); ctx.closePath(); }, C.white, { shadow: 0.5, edge: 4 });
  cut(P_rr(-215, -len, 430, 22, 8), P.gold, { shadow: 0.3, edge: 2 });
  for (let i = 0; i < 9; i++) circle(-190 + i * 47.5, -len + 36, 10, i % 2 ? P.crimson : P.gold);
  circle(0, -len - 105, 16, P.gold); ctx.restore();
}
/** a basket of fruits and roots */
function fruitBasket(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [px, py, r, c] of [[-70, -90, 44, '#D9602E'], [0, -110, 48, '#E0B23C'], [70, -90, 42, C.leaf], [-30, -60, 40, '#C9575A'], [40, -60, 40, '#D9A531']]) cut(P_circ(px, py, r), c, { shadow: 0.4, edge: 3 });
  for (const k of [-1, 1]) cut(P_rr(k * 60 - 8, -170, 16, 80, 8), '#8A6A48', { shadow: 0.3, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(150, -70); ctx.lineTo(110, 40); ctx.lineTo(-110, 40); ctx.closePath(); }, '#B9A15E', { shadow: 0.5, edge: 4 });
  ctx.strokeStyle = '#8A7A3A'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-140 + i * 8, -40 + i * 28); ctx.lineTo(140 - i * 8, -40 + i * 28); ctx.stroke(); }
  ctx.restore(); }
/** a shallow pit dug in the earth with a kusha-grass bed */
function kushaPit(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 400, 90, 0, 0, TAU); }, '#6B4E32', { shadow: 0.2, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 10, 340, 60, 0, 0, TAU); }, '#8C9A5E', { shadow: 0, edge: 3 });
  ctx.strokeStyle = '#5F7040'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const xx = -310 + i * 24; ctx.beginPath(); ctx.moveTo(xx, 30); ctx.lineTo(xx + 30, -20 - rnd(i) * 20); ctx.stroke(); }
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 470, 10); for (let i = 0; i < 3; i++) cut(P_circ(i * 30 * k, -10 - i * 6, 26 - i * 4), '#8A6A48', { shadow: 0.3, edge: 2 }); ctx.restore(); }
  ctx.restore(); }
/** Rama's foot seen from the side, resting on the ground at (x, y) */
function ramFoot(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-55, -420, 110, 380, 40), RAMA.skin, { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-60, -60); ctx.lineTo(-60, 0); ctx.lineTo(220, 0); ctx.quadraticCurveTo(230, -50, 160, -70); ctx.lineTo(40, -90); ctx.closePath(); }, RAMA.skin, { shadow: 0.5, edge: 4 });
  cut(P_rr(-70, -150, 140, 30, 12), P.gold, { shadow: 0.3, edge: 2 }); cut(P_rr(-70, -520, 140, 120, 10), '#E0B23C', { shadow: 0.3, edge: 3 });
  ctx.restore(); }
/** a sandal seen from the side (for the foot close-ups) */
function padukaSide(x, y, s = 1, g = 0, t = 0) { if (s <= 0.01) return; glow(x + 80 * s, y - 20 * s, 220 * s, g * (0.75 + 0.25 * Math.sin(t * 4))); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-90, -30, 360, 34, 14), '#E0B23C', { shadow: 0.5, edge: 4 }); cut(P_rr(-60, 4, 40, 30, 6), '#C8952F', { shadow: 0.3, edge: 2 }); cut(P_rr(170, 4, 40, 30, 6), '#C8952F', { shadow: 0.3, edge: 2 });
  cut(P_rr(150, -80, 14, 52, 6), P.wine, { shadow: 0.3, edge: 2 }); circle(157, -84, 14, P.crimson); ctx.restore(); }
function village(t) { forestTree(110, 1430, 0.8, 0, t); forestTree(980, 1440, 0.85, 0, t); kuti(300, 1330, 0.55); kuti(800, 1320, 0.5); }
function villagePage(seed) { skyPage(seed, '#E3CF9C'); cloud(240, 380, 0.7, 0.8); cloud(860, 300, 0.6, 0.8); }
function ayodhyaPage(seed) { palaceDay(seed); palace(540, 1300, 0.9, 1); ground(1300, '#B7976A'); }

// ═════════════ RAM RAJYA ADDITIONS ═════════════
const RAMAK = { ...RAMA, head: 'crown' };
const BHARATK = { ...BHARAT, head: 'crown' };
const ELDER = { skin: '#D6A57A', robe: '#EFE6D0', trim: P.sepia, head: 'pagri', pagri: '#C8952F', beard: true, sash: '#C8702F' };
const YOUTH = { skin: '#E3B98F', robe: '#2E7D6B', trim: P.gold, head: 'pagri', pagri: P.crimson, sash: P.gold };
const WIDOW = { skin: '#E3B98F', robe: '#EFE6D0', trim: '#D8CAA8', head: 'bun', sari: true };
const THIEF = { skin: '#5A4636', robe: '#2A2230', trim: '#3E3550', head: 'pagri', pagri: '#2A2230', sash: '#3E3550' };
/** a pearl necklace hanging from (x, y) (top centre) */
function pearls(x, y, s = 1, g = 0, t = 0) { if (s <= 0.01) return; glow(x, y + 60 * s, 160 * s, g * (0.7 + 0.3 * Math.sin(t * 5))); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i <= 20; i++) { const a = Math.PI * i / 20, px = -Math.cos(a) * 80, py = Math.sin(a) * 110; cut(P_circ(px, py, 13), i === 10 ? P.crimson : '#F6F1E4', { shadow: 0.3, edge: 2 }); } ctx.restore(); }
/** a rain cloud with falling drops */
function rainCloud(x, y, s, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 10; i++) { const k = (t * 1.3 + rnd(i + x) ) % 1; ell(x - 130 * s + rnd(i + 3) * 260 * s, y + 40 * s + k * 380, 8, 18, '#7AA1B5'); } ctx.restore(); cloud(x, y, s, a); }
/** a tree laden with fruit (fr 0..1) and flowers (fl 0..1) */
function fruitTree(x, y, s = 1, fr = 1, fl = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-30, -300, 60, 300, 10), P.sepia); for (const [px, py, r] of [[0, -440, 160], [-130, -350, 110], [130, -350, 110], [0, -320, 100]]) cut(P_circ(px, py, r), P.forest, { shadow: 0.4, edge: 4 });
  for (let i = 0; i < 10; i++) { const k = clamp(fr * 2 - i * 0.1); if (k > 0) cut(P_circ(-170 + rnd(i + 11) * 340, -520 + rnd(i + 21) * 260, 22 * eob(k)), i % 2 ? '#D9602E' : '#E0B23C', { shadow: 0.3, edge: 2 }); }
  for (let i = 0; i < 10; i++) { const k = clamp(fl * 2 - i * 0.1); if (k > 0) { const fx = -170 + rnd(i + 31) * 340, fy = -540 + rnd(i + 41) * 280; for (let j = 0; j < 5; j++) ell(fx + Math.cos(j * 1.256) * 12 * k, fy + Math.sin(j * 1.256) * 12 * k, 10 * k, 7 * k, C.lotus2, j * 1.256); circle(fx, fy, 6 * k, P.gold); } }
  ctx.restore(); }
/** a square paper card with an icon drawn by inner() around (0, 0), and a crimson cross (p) */
function iconCard(x, y, sc, inner, crossP = 0, rot = 0) { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); cut(P_rr(-150, -150, 300, 300, 18), '#EFE2BE', { shadow: 0.6, edge: 5 }); ctx.save(); ctx.beginPath(); ctx.rect(-140, -140, 280, 280); ctx.clip(); inner(); ctx.restore(); bigCross(0, 0, crossP); ctx.restore(); }
/** a plain empty bowl (hunger) */
function emptyBowl(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-110, -30); ctx.quadraticCurveTo(0, 110, 110, -30); ctx.closePath(); }, '#A0522D', { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -30, 110, 22, 0, 0, TAU); }, '#6B4E32', { shadow: 0, edge: 2 }); ctx.restore(); }
/** a thief sneaking with a sack (icon) */
function thief(x, y, h) { person({ ...THIEF, x, y, h, arm: 160, back: 120, hold: (hx, hy) => cut(P_circ(hx + 10, hy - 30, 70), '#8A6A48', { shadow: 0.4, edge: 3 }) }); ctx.save(); const s = h / 640; ctx.translate(x, y - 540 * s); ctx.scale(s, s); cut(P_rr(-66, -20, 132, 34, 10), P.ink, { shadow: 0, edge: 2 }); ctx.restore(); }
/** a small field of green rows at the bottom */
function fields(y = 1450) { cut(P_rr(-300, y, W + 600, 900, 0), '#8C9A5E', { shadow: 0, edge: 0 }); ctx.strokeStyle = '#6F8A4A'; ctx.lineWidth = 8; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-300, y + 30 + i * 40); ctx.lineTo(W + 300, y + 30 + i * 40); ctx.stroke(); } }
/** a crowned king on his throne (seated look: throne behind, standing figure in front) */
function enthroned(x, y, h, t, o = {}) { throne(x, y - 10, h / 600); person({ ...RAMAK, x, y, h, halo: 1, arm: o.arm ?? 70, back: o.back ?? 10, finger: o.finger, dir: o.dir || 1 }); }


// ═════════════ JAMBAVAN ADDITIONS ═════════════
const ANGADA = { skin: '#B88A5A', robe: P.royal, trim: P.gold, head: 'crown', sash: P.gold };
const JAMB = { ...JAMBA, muzzle: '#8A6A50' };
/** the old bear-king Jambavan: a vanara without tail, white sage tuft, leaning on a staff */
function jamba(o) { vanara({ ...JAMB, ...o, holdBack: o.holdBack || ((hx, hy) => danda(hx, hy)) }, false); }
/** Sampati: an old wingless vulture (his wings were burnt), sitting on a rock. (x, y) = feet */
function vulture(x, y, s = 1, t = 0, dir = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  for (const lx of [-30, 30]) cut(P_rr(lx - 9, -70, 18, 72, 6), '#C8A060', { shadow: 0.3, edge: 2 });
  cut(P_poly([[-150, -170], [-250, -120], [-150, -110]]), '#4A3828', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(-20, -170, 150, 110, -0.2, 0, TAU); }, '#6B4E32', { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(-50, -170, 90, 60, -0.3, 0, TAU); }, '#4A3828', { shadow: 0.2, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(80, -260, 70, 40, -0.6, 0, TAU); }, '#EFE6D0', { shadow: 0.3, edge: 3 });
  const hb = Math.sin(t * 2) * 6; ctx.lineCap = 'round'; ctx.strokeStyle = P.edge; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(90, -260); ctx.quadraticCurveTo(150, -330, 150, -380 + hb); ctx.stroke(); ctx.strokeStyle = '#D9A88A'; ctx.lineWidth = 24; ctx.stroke();
  cut(P_circ(160, -390 + hb, 40), '#D9A88A', { shadow: 0.4, edge: 3 });
  cut(P_poly([[190, -405 + hb], [250, -385 + hb], [215, -360 + hb], [195, -375 + hb]]), '#E0B23C', { shadow: 0.3, edge: 2 });
  circle(172, -400 + hb, 7, P.ink); ctx.restore();
}
/** Garuda: a golden eagle with spread wings, flying right. (x, y) = body centre */
function garuda(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, 0, 260, 0.6);
  const f = Math.sin(t * 7) * 0.5 + 0.5;
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(0, -20); ctx.scale(1, k); ctx.rotate(-0.3); ctx.save(); ctx.rotate(-f * 0.4); cut(() => { ctx.beginPath(); ctx.moveTo(-40, 0); ctx.quadraticCurveTo(-80, -230, -260, -330); ctx.lineTo(-210, -250); ctx.lineTo(-290, -240); ctx.lineTo(-220, -180); ctx.lineTo(-280, -150); ctx.quadraticCurveTo(-120, -40, 40, 0); ctx.closePath(); }, k < 0 ? '#E0B23C' : '#C8952F', { shadow: 0.4, edge: 4 }); ctx.restore(); ctx.restore(); }
  cut(P_poly([[-170, 0], [-260, -40], [-250, 40]]), '#C8952F', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 170, 60, 0, 0, TAU); }, '#E0B23C', { shadow: 0.5, edge: 4 });
  cut(P_circ(170, -20, 50), P.crimson, { shadow: 0.4, edge: 3 }); cut(P_poly([[205, -40], [265, -5], [205, 5]]), '#F2C14E', { shadow: 0.3, edge: 2 }); circle(185, -32, 7, P.ink);
  ctx.restore();
}
const yx = (d) => 200 + d / 100 * 740;          // distance in yojanas → x on the jump chart
const ylift = (d) => 150 + d * 4.6;
/** the jump chart: shore left, Lanka right at 100 yojanas; jumps = [{ d, p, a }] */
function jumpChart(t, jumps, o = {}) {
  seaSky(o.seed || 970, t, 1250); lankaIsle(960, 1290, 0.42);
  cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, 1200); ctx.quadraticCurveTo(120, 1180, 260, 1240); ctx.lineTo(260, H + 300); ctx.closePath(); }, '#D9C08E', { shadow: 0.5, edge: 5 });
  for (const j of jumps) { if (j.p <= 0) continue; ctx.save(); ctx.globalAlpha = j.a ?? 1; const x1 = yx(j.d); arc(220, 1200, x1, 1250, ylift(j.d), j.p, j.col || P.crimson);
    if (j.p >= 1 && !j.back) splash(x1, 1250, clamp((j.lt ?? 9) / 0.7), 0.6);
    bigText(HI(j.d), (220 + x1) / 2, 1200 - ylift(j.d) - 60, 66, j.col || P.crimson, j.p >= 0.5 ? 1 : 0); ctx.restore(); }
}
/** a big crowned Hanuman standing (or growing); g = gold glow */
function bigHanu(x, y, h, t, o = {}) { if (o.g) glow(x, y - h * 0.55, h * 0.75, o.g); vanara({ ...HANU, x, y, h, halo: o.halo ?? 0.8, arm: o.arm ?? 10, back: o.back ?? 10, t, dir: o.dir || 1, hold: o.hold, holdBack: o.holdBack, bob: o.bob || 0 }); }
/** Hanuman sitting on a rock, head bowed (rotated forward a little) */
function sittingHanu(x, y, h, t, o = {}) { ctx.save(); ctx.translate(x, y - h * 0.15); ctx.rotate((o.dir || 1) * rad(o.lean ?? 8)); vanara({ ...HANU, x: 0, y: 0, h: h * 0.85, dir: o.dir || 1, arm: o.arm ?? 40, back: o.back ?? 30, halo: o.halo ?? 0.25, t }); ctx.restore(); rock(x, y + 30, h / 300); }
/** a cosmic page: deep blue with stars */
function cosmos(seed, t) { K.parchment(seed); wash('#1E2440', 0.86); for (let i = 0; i < 60; i++) { const x = rnd(i + seed) * W, y = rnd(i + 3 + seed) * H * 0.85; circle(x, y, 3 + rnd(i) * 4 * (0.7 + 0.3 * Math.sin(t * 3 + i)), 'rgba(244,239,226,0.8)'); } }
/** an orbit ellipse (dashed) with a body going around it; drawBody(x, y, front) */
function orbit(cx, cy, rx, ry, k, p = 1, col = '#F2C14E') { if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p); ctx.setLineDash([22, 16]); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.stroke(); ctx.restore(); return [cx + Math.cos(k) * rx, cy + Math.sin(k) * ry, Math.sin(k) > 0]; }
/** Mount Meru: a tall golden mountain */
function meru(x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * 0.8, s * 1.4); mountain(0, 0, 1, '#E0B23C', '#C8952F'); ctx.restore(); sparkles(x, y - 700 * s, 260 * s, t, 0.6); }
/** a sound-wave roar from (x, y) */
function roar(x, y, t, a = 1) { rings(x, y, t * 1.4, a, P.crimson, 5); }
/** a memory frame: sepia oval vignette for flashbacks */
function memory(a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a) * 0.35; ctx.fillStyle = '#8A6A48'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); ctx.save(); const g = ctx.createRadialGradient(540, 960, 500, 540, 960, 1100); g.addColorStop(0, 'rgba(62,44,30,0)'); g.addColorStop(1, `rgba(62,44,30,${0.75 * clamp(a)})`); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); }
/** strength aura: gold glow that can dim; dim 0..1 */
function aura(x, y, r, t, a = 1) { if (a <= 0) return; glow(x, y, r, a * (0.7 + 0.15 * Math.sin(t * 4))); sparkles(x, y, r * 0.7, t, a * 0.8); }
function shoreDay(seed, t) { seaSky(seed, t, 1250); shore(1480); }

// ═════════════ RAM-SARAYU ADDITIONS ═════════════
const KALA = { skin: '#3B4466', robe: '#2A2F48', trim: P.gold, head: 'sage', sash: '#5A6080' };
const DURVASA = { skin: '#C99468', robe: '#A8452F', trim: P.gold, head: 'sage', sash: P.crimson };
const KUSHA = { skin: '#4F78A8', robe: '#E0B23C', trim: P.crimson, head: 'crown', sash: P.crimson };
const LAVA = { skin: '#4F78A8', robe: '#2E7D6B', trim: P.gold, head: 'crown', sash: P.gold };
const SHATRUK = { ...SHATRU, head: 'crown' };
/** the wheel of Time: a dark disc with 12 gold ticks; fill 0..1 sweeps gold; ang = hand angle (radians from 12 o'clock) */
function kalWheel(x, y, r, a = 1, fill = 0, ang = 0) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = clamp(a); glow(x, y, r * 1.7, 0.55, '150,165,220');
  cut(P_circ(x, y, r), '#2A2F48', { shadow: 0.5, edge: 5 }); ctx.strokeStyle = P.gold; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, r * 0.93, 0, TAU); ctx.stroke();
  if (fill > 0.005) { ctx.fillStyle = 'rgba(242,200,90,0.5)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.86, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(fill)); ctx.closePath(); ctx.fill(); }
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(i * TAU / 12); ctx.fillStyle = P.gold; ctx.fillRect(-7, -r * 0.88, 14, r * 0.16); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); cut(P_rr(-9, -r * 0.78, 18, r * 0.86, 8), P.gold, { shadow: 0.4, edge: 2 }); ctx.restore();
  cut(P_circ(x, y, r * 0.1), P.gold, { shadow: 0.4, edge: 3 }); ctx.restore();
}
/** an arched palace door; open 0..1 slides the two leaves apart */
function door(x, y, s = 1, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const arch = (w) => () => { ctx.beginPath(); ctx.moveTo(-w, 0); ctx.lineTo(-w, -420); ctx.arc(0, -420, w, Math.PI, TAU); ctx.lineTo(w, 0); ctx.closePath(); };
  cut(arch(175), P.gold, { shadow: 0.6, edge: 4 }); cut(arch(132), '#2E2218', { shadow: 0, edge: 3 });
  ctx.save(); arch(132)(); ctx.clip(); const wl = 132 * (1 - clamp(open));
  if (wl > 2) for (const k of [-1, 1]) { const x0 = k < 0 ? -132 : 132 - wl; cut(P_rr(x0, -560, wl, 560, 4), '#8A5A32', { shadow: 0.3, edge: 3 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const cx = x0 + wl * (0.3 + j * 0.4); if (wl > 30) circle(cx, -440 + i * 110, 9, P.gold); } }
  ctx.restore(); ctx.restore();
}
/** a person sitting cross-legged (meditating) with hips on (x, y) */
function seated(o) {
  const h = o.h || 640, s = h / 640; ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, W + 600, o.y + 300); ctx.clip();
  person({ ...o, y: o.y + 260 * s, arm: o.arm ?? 25, back: o.back ?? 25 }); ctx.restore();
  cut(() => { ctx.beginPath(); ctx.ellipse(o.x, o.y - 30 * s, 190 * s, 55 * s, 0, 0, TAU); }, o.robe || P.wine, { shadow: 0.5, edge: 4 });
  for (const k of [-1, 1]) cut(P_circ(o.x + k * 70 * s, o.y - 70 * s, 26 * s), o.skin || P.skin, { shadow: 0.3, edge: 3 });
}
/** a small flying bird */
function bird(x, y, s, t) { const f = Math.sin(t * 9 + x) * 0.5; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = P.ink; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, -25 - f * 40); ctx.quadraticCurveTo(-35, -40, 0, 0); ctx.quadraticCurveTo(35, -40, 70, -25 - f * 40); ctx.stroke(); ctx.restore(); }
/** a balance: tilt > 0 lowers the right pan; left/right(px, py) draw on the pans */
function balance(x, y, tilt, left, right) {
  cut(P_rr(x - 14, y - 440, 28, 440, 8), P.sepia, { shadow: 0.4, edge: 3 }); cut(P_rr(x - 110, y - 26, 220, 34, 12), P.gold, { shadow: 0.4, edge: 3 });
  ctx.save(); ctx.translate(x, y - 440); ctx.rotate(tilt); cut(P_rr(-340, -12, 680, 24, 10), P.gold, { shadow: 0.4, edge: 3 }); ctx.restore(); cut(P_circ(x, y - 440, 26), P.crimson, { shadow: 0.3, edge: 3 });
  for (const k of [-1, 1]) { const px = x + k * 340 * Math.cos(tilt), py = y - 440 + k * 340 * Math.sin(tilt); line([[px, py], [px - 120, py + 230]], P.sepia, 5); line([[px, py], [px + 120, py + 230]], P.sepia, 5); (k < 0 ? left : right)(px, py + 222); cut(() => { ctx.beginPath(); ctx.ellipse(px, py + 230, 140, 26, 0, 0, TAU); }, '#C8952F', { shadow: 0.4, edge: 3 }); }
}
/** a near view of the river: far bank, water all the way down */
function nearRiver(seed, t, y0 = 1060) { skyPage(seed, '#E2D7AE'); cloud(240, 360, 0.7, 0.8); cloud(860, 280, 0.6, 0.8); forestTree(120, y0 - 30, 0.45); forestTree(950, y0 - 30, 0.5); palace(640, y0 - 40, 0.32, 1); river(t, y0, 2600); }
/** the water in front of whoever stands in it, from y down */
function waterFront(y, t) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.012 + t * 2) * 10); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, WATER[0], { shadow: 0.4, edge: 4 }); ctx.strokeStyle = 'rgba(244,239,226,0.6)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let k = 0; k < 6; k++) { const x = ((k * 230 + t * 50) % 1400) - 160; ctx.beginPath(); ctx.moveTo(x, y + 70 + (k % 3) * 60); ctx.quadraticCurveTo(x + 40, y + 55 + (k % 3) * 60, x + 80, y + 70 + (k % 3) * 60); ctx.stroke(); } }
/** stone ghat steps going down into the water at the bottom */
function ghat(y = 1500) { for (let i = 0; i < 4; i++) cut(P_rr(-300, y - 150 + i * 60, W + 600, 80, 4), ['#C9B9A0', '#B8A88E', '#A8987E', '#9A8A70'][i], { shadow: 0.4, edge: 3 }); for (const x of [90, 990]) { cut(P_rr(x - 30, y - 420, 60, 290, 6), '#C9B9A0', { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.arc(x, y - 420, 70, Math.PI, TAU); ctx.closePath(); }, P.gold, { shadow: 0.4, edge: 3 }); } }
/** a soul light rising: small glowing gold orb */
function soul(x, y, s = 1, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); glow(x, y, 70 * s, 0.9); circle(x, y, 16 * s, '#FFF6DA'); ctx.restore(); }
/** Vishnu's emblems around a point: chakra right, shankh left */
function emblems(x, y, k, t) { if (k <= 0.01) return; popAt(x + 200, y, k, () => chakra(x + 200, y, 1.3, t)); popAt(x - 200, y, k, () => shankh(x - 200, y, 1.4)); }


// ═════════════ NACHIKETA ADDITIONS ═════════════
const NACHI = { skin: '#E3B98F', robe: '#C8702F', trim: P.gold, head: 'bun', sash: P.wine };
const VAJA = { skin: '#D6A57A', robe: '#EFE6D0', trim: P.sepia, head: 'sage', sash: '#C8702F' };
/** Yama's dark hall: night wash, dark pillars, torches, stone floor */
function yamaHall(seed, t) {
  nightPage(seed, t); wash('#2A1E3A', 0.35);
  for (const x of [80, 1000]) { cut(P_rr(x - 60, 300, 120, 1200, 8), '#2A2230', { shadow: 0.5, edge: 4 }); cut(P_rr(x - 85, 280, 170, 50, 8), P.gold, { shadow: 0.4, edge: 3 }); }
  cut(P_rr(-300, 1450, W + 600, 900, 0), '#3A3040', { shadow: 0, edge: 0 }); torches(t);
}
/** Yama's noose (pasha) in a hand */
function pasha(hx, hy) { ctx.strokeStyle = '#8A6A48'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + 10, hy + 80, hx - 10, hy + 120); ctx.stroke(); ctx.beginPath(); ctx.ellipse(hx - 10, hy + 180, 50, 62, 0, 0, TAU); ctx.stroke(); }
/** Yama, dark crowned king with staff and noose */
function yama(x, y, h, o = {}) { person({ ...YAMA, x, y, h, dir: o.dir || 1, halo: o.halo ?? 0.55, arm: o.arm ?? 20, back: o.back ?? 20, hold: o.noStaff ? null : danda, holdBack: pasha, finger: o.finger, bob: o.bob }); }
/** Yama on his dark throne */
function yamaThrone(x, y, h, o = {}) { throne(x, y - 10, h / 600); if (!o.empty) yama(x, y, h, o); }
/** a pile of gold coins */
function goldPile(x, y, s = 1, g = 0, t = 0) { if (s <= 0.01) return; glow(x, y - 60 * s, 220 * s, g * (0.7 + 0.3 * Math.sin(t * 5))); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const rows = [[-150, 0, 7], [-105, -38, 6], [-60, -76, 4], [-15, -114, 2]]; for (const [x0, yy, n] of rows) for (let i = 0; i < n; i++) { cut(() => { ctx.beginPath(); ctx.ellipse(x0 + i * 45, yy, 34, 20, 0, 0, TAU); }, i % 2 ? '#E8B43C' : '#F2C14E', { shadow: 0.35, edge: 3 }); } ctx.restore(); }
/** an old thin cow: the normal cow with ribs and a lowered, greyer look */
function oldCow(x, y, s = 1, t = 0) { ctx.save(); cow(x, y - Math.abs(Math.sin(t * 3)) * 6 * s, s); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = 'rgba(90,70,50,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-60 + i * 35, -270); ctx.quadraticCurveTo(-75 + i * 35, -210, -60 + i * 35, -150); ctx.stroke(); } ctx.restore(); }
/** a big question mark */
function qmark(x, y, s = 1, t = 0) { if (s <= 0.01) return; bigText('?', x, y + Math.sin(t * 3) * 8, 220, P.crimson, s); }
/** the earth as a cut-paper globe */
function globe(x, y, r, t = 0) { cut(P_circ(x, y, r), '#5E8FA8', { shadow: 0.5, edge: 5 }); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); for (const [dx, dy, rx, ry] of [[-0.35, -0.25, 0.4, 0.28], [0.35, 0.2, 0.35, 0.4], [-0.1, 0.55, 0.3, 0.15]]) cut(() => { ctx.beginPath(); ctx.ellipse(x + dx * r + Math.sin(t) * 6, y + dy * r, rx * r, ry * r, 0.3, 0, TAU); }, '#8C9A5E', { shadow: 0.3, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const OFF = 2;
  const at = (i) => L(i + OFF) - 0.08;
  const w = (word, i) => Wd(word, i + OFF) - at(i);
  const pop = (lt, a, dur = 0.35) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
  const shot = (i, o) => { const st = at(i); add({ id: `S${String(i).padStart(2, '0')}`, at: st, ...o }); cue(st, 'whoosh', { gain: 0.5 }); return st; };
  const sub = (id, st, o) => { add({ id, at: st, ...o }); cue(st, 'whoosh', { gain: 0.45 }); return st; };
  const subAt = (i, word) => Wd(word, i + OFF) - 0.12;
  const wAt = (word, i, st) => Wd(word, i + OFF) - st;
  const walkBob = (t, k = 0) => -Math.abs(Math.sin(t * 7 + k)) * 10;

  // H0a · hook: a small boy before a huge dark door
  { const ch = Wd('छोटे', 0); add({ id: 'H0a', at: 0, cam: [540, 1000], zoom: 0.12, note: 'hook: a small boy (saffron, bun) stands before a huge dark arched door in a night hall; slip CHHOTA BACHCHA', draw(lt, d, t) {
    yamaHall(1201, t); door(540, 1460, 1.5, 0); person({ ...NACHI, x: 540, y: 1600, h: 380, back: 15, arm: 15 });
    K.slip('छोटे बच्चे ने', 540, 330, pop(lt, ch - 0.1), -0.03, 76);
  } }); cue(0.05, 'whoosh', { gain: 0.5 }); cue(ch - 0.1, 'pop'); }
  // H0b · asked Yama himself the secret of death
  { const st = Wd('स्वयं', 0) - 0.12, ya = Wd('यमराज', 0) - st, ra = Wd('रहस्य', 0) - st; sub('H0b', st, { cam: [540, 980], zoom: 0.14, note: 'hook: Yama (dark, crown, halo, staff, noose) on a dark throne, the small boy in front asks; ribbon YAMRAJ, a big ? and slip MRITYU KA RAHASYA on RAHASYA', draw(lt, d, t) {
    yamaHall(1202, t); yamaThrone(620, 1480, 600, { arm: 20 }); person({ ...NACHI, x: 230, y: 1600, h: 360, arm: lerp(15, 110, eio(seg(lt, 0, 0.5))), finger: true });
    K.ribbon('यमराज', 540, 300, pop(lt, ya, 0.45), 100); qmark(380, 900, pop(lt, ra), t); K.slip('मृत्यु का रहस्य', 540, 520, pop(lt, ra), 0.03, 70);
  } }); cue(st + ya, 'slam', { gain: 0.3 }); cue(st + ra, 'pop'); }
  // H1 · no? come — the source
  { const st = L(1) - 0.08; add({ id: 'H1', at: st, cam: [540, 1000], zoom: 0.1, note: 'hook: an open palm-leaf manuscript (pothi); ribbon KATH UPANISHAD, slip NACHIKETA', draw(lt, d, t) {
    K.parchment(1203); sparkles(540, 950, 320, t, 0.5); pothi(540, 980, 1.3, eio(seg(lt, 0, 1)));
    K.ribbon('कठ उपनिषद', 540, 330, pop(lt, 0.05, 0.45), 100); K.slip('नचिकेता', 540, 1250, pop(lt, 0.4), -0.02, 76);
  } }); cue(st + 0.05, 'pop', { gain: 0.6 }); cue(st + 0.4, 'pop'); }

  // 0a · sage Vajashravasa's sacrifice for heaven
  { const va = w('वाजश्रवस', 0), sw = w('स्वर्ग', 0); const st = shot(0, { cam: [540, 1000], zoom: 0.12, note: 'forest ashram: the sage (white, beard) stands at a fire altar, arm raised over the flames; ribbon VAJASHRAVAS, slip SWARG', draw(lt, d, t) {
    ashramPage(1204); vedi(640, 1560, 1.2, t); person({ ...VAJA, x: 300, y: 1600, h: 600, arm: 75, back: 20 });
    K.ribbon('वाजश्रवस', 540, 300, pop(lt, va, 0.45), 100); K.slip('स्वर्ग की इच्छा', 640, 540, pop(lt, sw), 0.03, 66);
  } }); cue(st + va, 'pop', { gain: 0.6 }); cue(st + sw, 'sparkle', { dur: 0.6 }); }
  // 0b · giving away everything
  { const st = subAt(0, 'अपना'), da = wAt('दान', 0, st); sub('S00b', st, { cam: [540, 1000], zoom: 0.13, note: 'gifts led away: a row of cows walks right, a gold pile beside the sage; slip SAB KUCH DAAN', draw(lt, d, t) {
    villagePage(1205); fields(1450); const k = lt / Math.max(d, 0.1);
    for (let i = 0; i < 3; i++) cow(lerp(-200, 260, k) + i * 360, 1530 + i * 20, 0.75);
    goldPile(280, 1700, 1.1, 0.5, t); person({ ...VAJA, x: 820, y: 1720, h: 520, dir: -1, arm: 60 });
    K.slip('सब कुछ दान', 540, 330, pop(lt, da), -0.03, 80);
  } }); cue(st + da, 'pop'); }

  // 1a · but the cows were old
  { const bu = w('बूढ़ी', 1); const st = shot(1, { cam: [540, 1020], zoom: 0.12, note: 'two old thin cows (ribs showing) plod slowly; slip BOODHI GAAYEN', draw(lt, d, t) {
    villagePage(1206); fields(1450); oldCow(lerp(260, 380, lt / 3), 1560, 1.1, t); oldCow(lerp(-120, 0, lt / 3), 1720, 0.9, t + 1);
    K.slip('बूढ़ी गायें', 540, 330, pop(lt, bu), -0.03, 84);
  } }); cue(st + bu, 'pop'); }
  // 1b · no milk any more
  { const st = subAt(1, 'जो'), du = wAt('दूध', 1, st), na = wAt('नहीं', 1, st); sub('S01b', st, { cam: [540, 1000], zoom: 0.13, note: 'an empty milk bowl on a card, crossed on NAHIN; slip DOODH BHI NAHIN', draw(lt, d, t) {
    K.parchment(1207); iconCard(540, 900, pop(lt, 0.02, 0.4) * 1.6, () => emptyBowl(0, 30, 1), eio(seg(lt, na, na + 0.35)));
    K.slip('दूध भी नहीं', 540, 330, pop(lt, du), -0.03, 80);
  } }); cue(st + du, 'pop'); cue(st + na, 'slam', { gain: 0.25 }); }

  // 2a · the son Nachiketa thought
  { const na = w('नचिकेता', 2), so = w('सोचा', 2); const st = shot(2, { cam: [540, 1000], zoom: 0.12, note: 'the boy Nachiketa (saffron) watches the old cows pass, a thought cloud pops; ribbon NACHIKETA', draw(lt, d, t) {
    villagePage(1208); fields(1450); oldCow(lerp(700, 860, lt / 3), 1540, 0.7, t); person({ ...NACHI, x: 300, y: 1640, h: 420, arm: 20, back: 15 });
    thoughtOf(470, 820, pop(lt, so, 0.4) * 0.9, () => { cow(-30, 80, 0.45); });
    K.ribbon('नचिकेता', 540, 300, pop(lt, na, 0.45), 104);
  } }); cue(st + na, 'pop', { gain: 0.6 }); cue(st + so, 'pop'); }
  // 2b · not merit but sorrow
  { const st = subAt(2, 'ऐसा'), pu = wAt('पुण्य', 2, st), du = wAt('दुख', 2, st); sub('S02b', st, { cam: [540, 1000], zoom: 0.13, note: 'a gift card (cow + gold) gets crossed on PUNYA; big crimson DUKH on DUKH', draw(lt, d, t) {
    K.parchment(1209); iconCard(540, 880, pop(lt, 0.02, 0.4) * 1.5, () => { cow(-40, 90, 0.5); goldPile(70, 110, 0.4); }, eio(seg(lt, pu, pu + 0.35)));
    K.slip('पुण्य नहीं', 540, 330, pop(lt, pu), -0.03, 78); bigText('दुख', 540, 1340, 150, P.crimson, pop(lt, du));
  } }); cue(st + pu, 'slam', { gain: 0.25 }); cue(st + du, 'pop'); }

  // 3 · to whom will you give me?
  { const ki = w('किसे', 3); const st = shot(3, { cam: [540, 1000], zoom: 0.13, note: 'the boy tugs at his father: sage left, boy right looking up, a ? pops; slip KISE DAAN DENGE', draw(lt, d, t) {
    ashramPage(1210); person({ ...VAJA, x: 330, y: 1600, h: 600, arm: 20, back: 20 }); person({ ...NACHI, x: 740, y: 1600, h: 400, dir: -1, arm: 95 });
    qmark(800, 900, pop(lt, ki), t); K.slip('किसे दान देंगे?', 540, 330, pop(lt, ki), -0.03, 72);
  } }); cue(st + ki, 'pop'); }
  // 4 · once, twice, three times
  { const e1 = w('एक', 4), e2 = w('दो', 4), e3 = w('तीन', 4); const st = shot(4, { cam: [540, 950], zoom: 0.14, note: 'close: the boy asks again; three gold number coins 1, 2, 3 pop on each word', draw(lt, d, t) {
    ashramPage(1211); person({ ...NACHI, x: 540, y: 1700, h: 620, dir: -1, arm: 80 + Math.sin(t * 6) * 8 });
    numCoin('१', 240, 520, pop(lt, e1, 0.3) * 1.5); numCoin('२', 540, 420, pop(lt, e2, 0.3) * 1.5); numCoin('३', 840, 520, pop(lt, e3, 0.3) * 1.5);
  } }); cue(st + e1, 'pop'); cue(st + e2, 'pop'); cue(st + e3, 'pop'); }
  // 5 · in anger: I give you to Death!
  { const mr = w('मृत्यु', 5), gu = w('गुस्से', 5); const st = shot(5, { cam: [540, 1000], zoom: 0.14, note: 'the father turns in anger, arm flung out pointing; red wash, shake; slip MRITYU KO! on MRITYU', draw(lt, d, t) {
    ashramPage(1212); wash(P.crimson, 0.25 * eio(seg(lt, gu, gu + 0.4))); ctx.save(); shake(lt, mr);
    person({ ...VAJA, x: 360, y: 1600, h: 640, arm: lerp(20, 95, eio(seg(lt, mr - 0.4, mr))), back: 20, finger: true }); ctx.restore();
    person({ ...NACHI, x: 820, y: 1600, h: 400, dir: -1, arm: 20 });
    K.slip('मृत्यु को!', 540, 330, pop(lt, mr), -0.03, 90);
  } }); cue(st + gu, 'whoosh', { gain: 0.3 }); cue(st + mr, 'slam', { gain: 0.4 }); }
  // 6 · Nachiketa really went to Yama's world
  { const yl = w('यमलोक', 6), va = w('वचन', 6); const st = shot(6, { cam: [540, 1000], zoom: 0.12, note: 'the boy walks from left into the dark hall toward the big door, which opens a little; slip VACHAN, ribbon YAMLOK on YAMLOK', draw(lt, d, t) {
    yamaHall(1213, t); door(760, 1460, 1.2, eio(seg(lt, yl, yl + 1)) * 0.4); const k = eio(seg(lt, 0, d));
    person({ ...NACHI, x: lerp(60, 460, k), y: 1620, h: 380, arm: 20, back: 15, bob: walkBob(t) * (1 - k * 0.5) });
    K.slip('पिता का वचन', 540, 560, pop(lt, va), 0.03, 64); K.ribbon('यमलोक', 540, 300, pop(lt, yl, 0.45), 104);
  } }); cue(st + va, 'pop'); cue(st + yl, 'slam', { gain: 0.3 }); }

  // 7a · Yama was not home
  { const na = w('नहीं', 7); const st = shot(7, { cam: [540, 1000], zoom: 0.12, note: 'Yama\'s empty dark throne in the hall; slip YAMRAJ NAHIN', draw(lt, d, t) {
    yamaHall(1214, t); yamaThrone(540, 1480, 640, { empty: 1 });
    K.slip('यमराज नहीं थे', 540, 330, pop(lt, na), -0.03, 76);
  } }); cue(st + na, 'pop'); }
  // 7b · three nights hungry at the door
  { const st = subAt(7, 'नचिकेता'), ti = wAt('तीन', 7, st), bh = wAt('भूखा', 7, st); sub('S07b', st, { cam: [540, 1000], zoom: 0.13, note: 'the boy sits cross-legged by the closed door; moon and sun cycle across the sky (3 nights); big 3 RAAT; slip BHOOKHA', draw(lt, d, t) {
    yamaHall(1215, t); door(540, 1460, 1.1, 0); seated({ ...NACHI, x: 820, y: 1560, h: 400, arm: 30, back: 30 });
    const k = seg(lt, ti - 0.2, d); for (let i = 0; i < 3; i++) { const q = clamp(k * 3 - i); if (q > 0 && q < 1) moon(lerp(150, 930, q), 620 - Math.sin(q * Math.PI) * 220, 60); }
    bigText('३ रात', 540, 440, 130, P.gold, pop(lt, ti)); K.slip('भूखा', 820, 1060, pop(lt, bh), 0.04, 80);
  } }); cue(st + ti, 'pop'); cue(st + bh, 'pop'); }

  // 8 · Yama returns: three boons
  { const lo = w('लौटकर', 8), va = w('वरदान', 8); const st = shot(8, { cam: [540, 1000], zoom: 0.12, note: 'Yama walks in from the right toward the seated-up boy; three boon orbs pop on VARDAAN', draw(lt, d, t) {
    yamaHall(1216, t); const k = eio(seg(lt, 0, 1.2)); yama(lerp(1100, 760, k), 1600, 620, { dir: -1, arm: lerp(20, 70, eio(seg(lt, va - 0.4, va))), bob: walkBob(t) * (1 - k) });
    person({ ...NACHI, x: 260, y: 1610, h: 400, arm: 20 });
    for (let i = 0; i < 3; i++) orb(['वर १', 'वर २', 'वर ३'][i], 240 + i * 300, 640 + (i === 1 ? -90 : 0), pop(lt, va + i * 0.12) * 0.85, t + i);
  } }); cue(st + 0.1, 'whoosh', { gain: 0.3 }); cue(st + va, 'sparkle', { dur: 0.8 }); }
  // 9 · first: father calm, and recognise me
  { const sh = w('शांत', 9), pa = w('पहचान', 9); const st = shot(9, { cam: [540, 1000], zoom: 0.13, note: 'boon 1 orb top-left; back home the calm father (soft glow) opens his arms to the boy; slip PITA SHAANT, slip PEHCHAAN', draw(lt, d, t) {
    ashramPage(1217); glow(400, 1150, 420, 0.5 * eio(seg(lt, sh - 0.3, sh + 0.4)));
    person({ ...VAJA, x: 400, y: 1600, h: 600, arm: lerp(20, 80, eio(seg(lt, pa - 0.5, pa))), back: lerp(20, 70, eio(seg(lt, pa - 0.5, pa))) }); person({ ...NACHI, x: 760, y: 1600, h: 400, dir: -1, arm: 70 });
    orb('वर १', 200, 330, pop(lt, 0.02) * 0.7, t); K.slip('पिता शांत हों', 680, 340, pop(lt, sh), 0.03, 66); K.slip('मुझे पहचानें', 540, 560, pop(lt, pa), -0.03, 64);
  } }); cue(st + 0.02, 'pop'); cue(st + sh, 'sparkle', { dur: 0.6 }); }
  // 10 · second: the fire that leads to heaven
  { const sw = w('स्वर्ग', 10), ag = w('अग्नि', 10); const st = shot(10, { cam: [540, 1000], zoom: 0.13, note: 'boon 2 orb; a fire altar whose glow rises as a path of light to heaven clouds; slip SWARG, ribbon AGNI', draw(lt, d, t) {
    heaven(1218); const k = eio(seg(lt, sw - 0.2, sw + 0.8)); beam(540, 1400, 540, lerp(1400, 420, k), k, 0.6); cloud(540, 380, 1.2, k);
    vedi(540, 1600, 1.4, t); orb('वर २', 200, 330, pop(lt, 0.02) * 0.7, t);
    K.slip('स्वर्ग', 820, 340, pop(lt, sw), 0.03, 80); K.ribbon('अग्नि', 540, 820, pop(lt, ag, 0.45), 100);
  } }); cue(st + 0.02, 'pop'); cue(st + sw, 'sparkle', { dur: 0.8 }); cue(st + ag, 'pop'); }
  // 11 · Yama taught it and named it the Nachiketa fire
  { const si = w('सिखाई', 11), na = w('नचिकेता', 11); const st = shot(11, { cam: [540, 1000], zoom: 0.13, note: 'Yama (left) teaches beside a fire altar, the boy (right) listens; the fire grows; ribbon NACHIKETA AGNI on NACHIKETA', draw(lt, d, t) {
    yamaHall(1219, t); const g = eio(seg(lt, si, na + 0.4)); vedi(560, 1620, 1.1 + 0.4 * g, t);
    yama(220, 1600, 600, { arm: 80, finger: true }); person({ ...NACHI, x: 900, y: 1610, h: 400, dir: -1, ...NAMASTE });
    K.ribbon('नचिकेता अग्नि', 540, 300, pop(lt, na, 0.45), 94);
  } }); cue(st + si, 'whoosh', { gain: 0.3 }); cue(st + na, 'slam', { gain: 0.3 }); }

  // 12a · third: after death?
  { const ti = w('तीसरा', 12); const st = shot(12, { cam: [540, 980], zoom: 0.13, note: 'dark page: a big boon 3 orb with a ? beside it; slip TEESRA', draw(lt, d, t) {
    yamaHall(1220, t); orb('वर ३', 540, 820, pop(lt, ti, 0.4) * 1.3, t); qmark(840, 620, pop(lt, ti + 0.4), t);
    K.slip('तीसरा', 540, 330, pop(lt, ti), -0.03, 84);
  } }); cue(st + ti, 'sparkle', { dur: 0.6 }); }
  // 12b · does man remain or not? the secret
  { const st = subAt(12, 'मनुष्य'), ra = wAt('रहस्य', 12, st); sub('S12b', st, { cam: [540, 1000], zoom: 0.13, note: 'a plain man figure fades while a small soul light rises from him, a ? beside; slip RAHASYA', draw(lt, d, t) {
    nightPage(1221, t); const k = eio(seg(lt, 0.2, d)); ctx.save(); ctx.globalAlpha = 1 - 0.7 * k; villager(0, 540, 1600, 560, { arm: 20 }); ctx.restore();
    soul(540, lerp(1150, 650, k), 1.4, k > 0.02 ? 1 : 0); qmark(820, 700, pop(lt, 0.3), t); K.slip('रहस्य', 540, 330, pop(lt, ra), -0.03, 90);
  } }); cue(st + 0.2, 'sparkle', { dur: 0.8 }); cue(st + ra, 'pop'); }

  // 13a · even the gods do not know
  { const de = w('देवताओं', 13); const st = shot(13, { cam: [540, 950], zoom: 0.12, note: 'Yama holds up a hand; above on clouds a row of crowned devas, each with a small ?; slip DEVTA BHI NAHIN', draw(lt, d, t) {
    yamaHall(1222, t); if (lt > de - 0.15) { cloud(540, 560, 1.5, 0.9); devaRow(t, 520, 4, 200, 220, 860); for (let i = 0; i < 4; i++) qmark(220 + i * 213, 230, pop(lt, de + i * 0.08) * 0.45, t + i); }
    yama(540, 1640, 620, { arm: 150 }); K.slip('देवताओं को भी नहीं पता', 540, 800, pop(lt, de + 0.2), -0.02, 58);
  } }); cue(st + de, 'pop'); }
  // 13b · ask for something else
  { const st = subAt(13, 'कुछ'), ma = wAt('माँग', 13, st); sub('S13b', st, { cam: [540, 1000], zoom: 0.13, note: 'Yama (right) gestures aside to the boy (left), turning him away from the ? orb; slip KUCHH AUR MAANG LO', draw(lt, d, t) {
    yamaHall(1223, t); yama(780, 1600, 620, { dir: -1, arm: 90 }); person({ ...NACHI, x: 280, y: 1610, h: 400, arm: 20 });
    orb('वर ३', 540, 640, 0.6 * (1 - eio(seg(lt, ma, ma + 0.4))), t); K.slip('कुछ और माँग लो', 540, 330, pop(lt, ma), -0.03, 72);
  } }); cue(st + ma, 'pop'); }

  // 14a · temptations: sons, elephants, horses
  { const be = w('बेटे', 14), ha = w('हाथी', 14), gh = w('घोड़े', 14); const st = shot(14, { cam: [540, 1000], zoom: 0.12, note: 'temptations pop up: a row of family figures (sons, grandsons), then an elephant, then a horse; slip SAU SAAL on BETE', draw(lt, d, t) {
    palaceDay(1224); ground(1500, '#C9B07E');
    for (let i = 0; i < 4; i++) popAt(150 + i * 260, 1080, pop(lt, be + i * 0.08), () => villager(i, 150 + i * 260, 1080, 300 - i * 30, { arm: 20 }));
    popAt(320, 1560, pop(lt, ha), () => elephant(320, 1560, 0.75)); popAt(800, 1580, pop(lt, gh), () => horse(760, 1580, 0.9));
    K.slip('सौ साल जीने वाले बेटे पोते', 540, 330, pop(lt, 0.05), -0.03, 54);
  } }); cue(st + be, 'pop'); cue(st + ha, 'pop'); cue(st + gh, 'pop'); }
  // 14b · gold, the rule of the whole earth
  { const st = subAt(14, 'सोना'), pr = wAt('पृथ्वी', 14, st), ra = wAt('राज', 14, st); sub('S14b', st, { cam: [540, 1000], zoom: 0.13, note: 'a glowing gold pile, then the earth globe with a gold crown landing on it; slip PRITHVI KA RAJ', draw(lt, d, t) {
    palaceDay(1225); goldPile(260, 1600, 1.6 * pop(lt, 0.05), 0.7, t); popAt(700, 1100, pop(lt, pr), () => globe(700, 1100, 260, t));
    crown(700, lerp(500, 800, eio(seg(lt, ra, ra + 0.4))), pop(lt, ra) * 1.3, t, 0.8);
    K.slip('पृथ्वी का राज', 540, 330, pop(lt, pr), -0.03, 80);
  } }); cue(st + 0.05, 'sparkle', { dur: 0.6 }); cue(st + ra, 'slam', { gain: 0.3 }); }

  // 15a · it all lasts only till tomorrow
  { const ka = w('कल', 15); const st = shot(15, { cam: [540, 1000], zoom: 0.12, note: 'the boy stands firm, hands folded; three small cards (elephant, gold, crown) around him get crossed on KAL; slip KAL TAK', draw(lt, d, t) {
    yamaHall(1226, t); person({ ...NACHI, x: 540, y: 1640, h: 460, ...NAMASTE }); aura(540, 1350, 260, t, 0.6);
    const x_ = eio(seg(lt, ka, ka + 0.4));
    iconCard(200, 700, 0.75, () => elephant(-20, 110, 0.35), x_); iconCard(540, 560, 0.75, () => goldPile(0, 60, 0.7), x_); iconCard(880, 700, 0.75, () => crown(0, 0, 0.9), x_);
    K.slip('कल तक का है', 540, 1040, pop(lt, ka), 0.03, 70);
  } }); cue(st + ka, 'slam', { gain: 0.3 }); }
  // 15b · wealth never fills the mind
  { const st = subAt(15, 'धन'), ma = wAt('मन', 15, st); sub('S15b', st, { cam: [540, 980], zoom: 0.14, note: 'a gold pile grows and grows, but a hollow outline of a heart above it stays empty; slip MAN NAHIN BHARTA', draw(lt, d, t) {
    K.parchment(1227); goldPile(540, 1500, 1.4 + 0.5 * eio(seg(lt, 0, d)), 0.6, t);
    ctx.save(); ctx.translate(540, 760); ctx.scale(2.2, 2.2); ctx.strokeStyle = P.crimson; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-120, -20, -70, -110, 0, -50); ctx.bezierCurveTo(70, -110, 120, -20, 0, 60); ctx.stroke(); ctx.restore();
    K.slip('मन नहीं भरता', 540, 330, pop(lt, ma), -0.03, 80);
  } }); cue(st + ma, 'pop'); }

  // 16a · keep your horses, your dance and song
  { const na = w('नाच', 16), ra = w('रखिए', 16); const st = shot(16, { cam: [540, 1000], zoom: 0.12, note: 'left: a horse and a veena with floating music notes; right: the boy holds up a hand (no); crossed on RAKHIYE', draw(lt, d, t) {
    palaceDay(1228); ground(1500, '#C9B07E'); horse(220, 1560, 0.85); veena(560, 1200, 0.9); notes(560, 1000, t, pop(lt, na));
    person({ ...NACHI, x: 880, y: 1640, h: 440, dir: -1, arm: 110 }); crossOut(400, 1250, eio(seg(lt, ra, ra + 0.35)), 1.4);
    K.slip('नाच गाना', 540, 330, pop(lt, na), -0.03, 80);
  } }); cue(st + na, 'pop'); cue(st + ra, 'slam', { gain: 0.25 }); }
  // 16b · I want only that answer
  { const st = subAt(16, 'मुझे'), ja = wAt('जवाब', 16, st); sub('S16b', st, { cam: [540, 980], zoom: 0.14, note: 'the boy points up at the boon 3 orb with a ?, Yama on his throne on the right; slip BAS WAHI JAWAB', draw(lt, d, t) {
    yamaHall(1229, t); yamaThrone(820, 1480, 560, { dir: -1 }); person({ ...NACHI, x: 280, y: 1620, h: 420, arm: 140, finger: true });
    orb('वर ३', 440, 700, pop(lt, 0.05) * 0.9, t); qmark(640, 560, pop(lt, ja), t); K.slip('बस वही जवाब', 540, 330, pop(lt, ja), -0.03, 78);
  } }); cue(st + ja, 'pop'); }

  // 17 · you chose shreya, not pleasure
  { const su = w('सुख', 17), sh = w('श्रेय', 17), pr = w('प्रसन्न', 17); const st = shot(17, { cam: [540, 980], zoom: 0.12, note: 'a balance: left pan gold (SUKH), right pan a glowing pothi (SHREYA); it tips toward SHREYA on SHREYA; ribbon PRASANN', draw(lt, d, t) {
    K.parchment(1230); glow(540, 900, 420, 0.4 * pop(lt, pr)); const tilt = lerp(-0.12, 0.2, eio(seg(lt, sh, sh + 0.5)));
    balance(540, 1420, tilt, (px, py) => { goldPile(px, py, 0.55); K.slip('सुख', px, py - 200, pop(lt, su), -0.03, 54); }, (px, py) => { pothi(px, py - 20, 0.35); glow(px, py - 30, 140, pop(lt, sh)); K.slip('श्रेय', px, py - 200, pop(lt, sh), 0.03, 54); });
    K.ribbon('यमराज प्रसन्न', 540, 330, pop(lt, pr, 0.45), 90);
  } }); cue(st + pr, 'sparkle', { dur: 0.6 }); cue(st + su, 'pop'); cue(st + sh, 'slam', { gain: 0.3 }); }

  // 18a · the soul is not born, does not die
  { const at_ = w('आत्मा', 18), ja = w('जन्म', 18); const st = shot(18, { cam: [540, 1000], zoom: 0.13, note: 'a plain figure with a bright soul light glowing in the chest; slip AATMA, text NA JANMA NA MRITYU', draw(lt, d, t) {
    nightPage(1231, t); villager(1, 540, 1620, 640, { arm: 20 }); soul(540, 1260, 2 * pop(lt, at_, 0.4), 1);
    K.slip('आत्मा', 540, 330, pop(lt, at_), -0.03, 90); bigText('न जन्म, न मृत्यु', 540, 560, 84, P.gold, pop(lt, ja));
  } }); cue(st + at_, 'sparkle', { dur: 0.8 }); cue(st + ja, 'pop'); }
  // 18b · the body dies, the soul does not
  { const st = subAt(18, 'शरीर'), na = wAt('नहीं', 18, st); sub('S18b', st, { cam: [540, 980], zoom: 0.14, note: 'the figure fades to nothing while the soul light stays and grows brighter; slip AATMA AMAR', draw(lt, d, t) {
    nightPage(1232, t); const k = eio(seg(lt, 0.1, d * 0.8)); ctx.save(); ctx.globalAlpha = 1 - 0.85 * k; villager(1, 540, 1620, 640, { arm: 20 }); ctx.restore();
    soul(540, lerp(1260, 1000, k), 2 + 1.4 * k, 1); sparkles(540, 1000, 300, t, k);
    K.slip('शरीर मरता है', 540, 330, pop(lt, 0.05), -0.03, 70); K.slip('आत्मा नहीं', 540, 540, pop(lt, na), 0.03, 80);
  } }); cue(st + 0.1, 'whoosh', { gain: 0.3 }); cue(st + na, 'sparkle', { dur: 0.8 }); }

  // 19a · the famous mantra is in this Upanishad
  { const ka = w('कठ', 19), ma = w('मंत्र', 19); const st = shot(19, { cam: [540, 1000], zoom: 0.12, note: 'the glowing pothi opens; ribbon KATH UPANISHAD, slip MANTRA', draw(lt, d, t) {
    K.parchment(1233); glow(540, 980, 420, 0.6); pothi(540, 980, 1.3, eio(seg(lt, 0, 1)));
    K.ribbon('कठ उपनिषद', 540, 330, pop(lt, ka, 0.45), 100); K.slip('मंत्र', 540, 1250, pop(lt, ma), -0.02, 84);
  } }); cue(st + ka, 'pop', { gain: 0.6 }); cue(st + ma, 'pop'); }
  // 19b · arise, awake!
  { const st = subAt(19, 'उत्तिष्ठत'), ja = wAt('जाग्रत', 19, st), ut = wAt('उठो', 19, st); sub('S19b', st, { cam: [540, 980], zoom: 0.14, note: 'sunrise over the hills; the boy stands tall, arm raised; big gold UTTISHTHATA, then JAGRATA; slip UTHO JAAGO on UTHO', draw(lt, d, t) {
    skyPage(1234, '#F0D9A0'); const k = eio(seg(lt, 0, d)); sun(540, lerp(1300, 950, k), 140, t); mountain(150, 1450, 0.8, '#B7A07A', '#9C8660'); mountain(930, 1450, 0.95, '#B7A07A', '#9C8660'); ground(1450, '#C9B07E');
    person({ ...NACHI, x: 540, y: 1640, h: 480, arm: lerp(20, 160, eio(seg(lt, 0, 0.5))), halo: 0.4 });
    bigText('उत्तिष्ठत', 540, 360, 110, P.gold, pop(lt, 0.05)); bigText('जाग्रत', 540, 520, 110, P.gold, pop(lt, ja));
    K.slip('उठो, जागो!', 540, 720, pop(lt, ut), -0.03, 80);
  } }); cue(st + 0.05, 'slam', { gain: 0.3 }); cue(st + ja, 'pop'); cue(st + ut, 'sparkle', { dur: 0.8 }); }

  // 20 · comments
  { const ko = w('कमेंट', 20); const st = shot(20, { cam: [540, 950], zoom: 0.12, note: 'a big comment bubble, slip COMMENT', draw(lt, d, t) {
    K.parchment(1235); bubble(540, 900, pop(lt, 0.05, 0.4), t);
    K.slip('?', 860, 560, pop(lt, w('पता', 20), 0.3), 0.08, 120); K.slip('कमेंट करें', 540, 1250, pop(lt, ko), -0.02, 60);
  } }); cue(st + 0.05, 'pop'); cue(st + ko, 'sparkle', { dur: 0.8 }); }

  // 21a · lesson: choose truth over pleasure
  { const si = w('सीख', 21), sa = w('सच', 21); const st = shot(21, { cam: [540, 980], zoom: 0.12, note: 'the balance again, firmly tipped toward the glowing pothi; ribbon SEEKH, slip SACH on SACH', draw(lt, d, t) {
    K.parchment(1236); balance(540, 1420, 0.2, (px, py) => goldPile(px, py, 0.55), (px, py) => { pothi(px, py - 20, 0.35); glow(px, py - 30, 160, 0.8); });
    K.ribbon('सीख', 540, 300, pop(lt, si, 0.45), 110); K.slip('सच चुनो', 540, 560, pop(lt, sa), -0.03, 80);
  } }); cue(st + si, 'pop', { gain: 0.6 }); cue(st + sa, 'pop'); }
  // 21b · even Death cannot frighten him (loops to the hook)
  { const st = subAt(21, 'उसे'), dr = wAt('डरा', 21, st); sub('S21b', st, { cam: [540, 1000], zoom: 0.13, note: 'the small boy with a gold aura stands calm before huge Yama on his throne in the dark hall; slip MRITYU BHI NAHIN DARA SAKTI', draw(lt, d, t) {
    yamaHall(1237, t); yamaThrone(620, 1480, 640, { arm: 60 }); person({ ...NACHI, x: 230, y: 1610, h: 380, ...NAMASTE, halo: 0.6 }); aura(230, 1350, 240, t, 0.8);
    K.slip('मृत्यु भी नहीं डरा सकती', 540, 330, pop(lt, dr), -0.03, 58);
  } }); cue(st + 0.05, 'sparkle', { dur: 1.0 }); cue(st + dr, 'slam', { gain: 0.3 }); }

  return { shots: S, cues: CUES };
}
