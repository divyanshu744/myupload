// SHATRUGHNA AND MATHURA (Lavanasura; Uttara Kanda 61-70, Bhagavata 9.11.14): shot list (Katha style, Hindi). Kit carried over from the earlier reels.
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
  const bh = o.noArms ? [0, 0] : arm(-30, -440, o.back ?? 10, skin); if (o.holdBack) o.holdBack(bh[0], bh[1]);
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
  const fh = o.noArms ? [0, 0] : arm(30, -440, o.arm ?? 10, skin); if (!o.noArms) { rr(15, -400, 30, 14, 5); ctx.fillStyle = P.gold; ctx.fill(); }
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


// ═════════════ SANJEEVANI ADDITIONS ═════════════
const MEGHA = { skin: '#8E7A6A', robe: '#2A2230', trim: P.gold, head: 'crown', sash: '#5A3A6A' };
const SUSHENA = { skin: '#9A7A5A', robe: '#EFE6D0', trim: P.gold, head: 'sage', sash: '#2E7D6B', beard: true, muzzle: '#D8BC94' };
const HERBC = ['#F2C85A', '#E3685A', '#7FC8A9', '#F4EFE2'];
/** one glowing herb: stem, leaves and a glowing bud. g = glow, s = scale (shrinks when hiding) */
function herb(x, y, s = 1, t = 0, g = 1, col = HERBC[0]) {
  if (s <= 0.02) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -120, 150, g * (0.75 + 0.25 * Math.sin(t * 5 + x)), col === HERBC[3] ? '244,239,226' : '242,200,90');
  cut(P_rr(-6, -130, 12, 130, 5), '#5F7040', { shadow: 0.3, edge: 2 });
  for (const k of [-1, 1]) cut(() => { ctx.beginPath(); ctx.ellipse(k * 34, -60 - (k > 0 ? 20 : 0), 34, 14, k * -0.5, 0, TAU); }, '#6F8A4A', { shadow: 0.3, edge: 2 });
  cut(P_circ(0, -150, 30), col, { shadow: 0.4, edge: 3 }); circle(0, -150, 12, 'rgba(255,246,218,0.9)');
  ctx.restore();
}
/** the mountain of herbs: grey-green mountain with glowing herbs on its face. hide 0..1 shrinks the herbs into the rock */
function herbMount(x, y, s = 1, t = 0, g = 1, hide = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (g > 0) glow(0, -380, 560, 0.5 * g * (1 - hide));
  mountain(0, 0, 1, '#8FA07A', '#7A8A66');
  cut(P_poly([[-50, -700], [40, -700], [110, -560], [60, -590], [0, -540], [-60, -590], [-120, -560]]), '#F4EFE2', { shadow: 0.3, edge: 3 });
  const spots = [[-160, -170], [70, -260], [-60, -380], [150, -120]];
  spots.forEach(([hx, hy], i) => herb(hx, hy, 1.1 * (1 - eio(clamp(hide * 1.3 - i * 0.1))), t, g, HERBC[i]));
  ctx.restore();
}
/** a torn-out peak with its rocky root, herbs on it; (x, y) = bottom centre, ~620*s tall */
function peak(x, y, s = 1, t = 0, g = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (g > 0) glow(0, -320, 460, 0.55 * g);
  cut(() => { ctx.beginPath(); ctx.moveTo(-260, -80); ctx.lineTo(-40, -620); ctx.lineTo(40, -620); ctx.lineTo(260, -80); ctx.lineTo(200, -30); ctx.lineTo(140, 10); ctx.lineTo(60, -20); ctx.lineTo(0, 30); ctx.lineTo(-70, -10); ctx.lineTo(-150, 15); ctx.lineTo(-210, -40); ctx.closePath(); }, '#8FA07A', { shadow: 0.6, edge: 5 });
  cut(P_poly([[40, -620], [260, -80], [200, -30], [60, -90]]), '#7A8A66', { shadow: 0, edge: 0 });
  cut(P_poly([[-40, -620], [40, -620], [90, -520], [40, -545], [0, -500], [-45, -545], [-90, -520]]), '#F4EFE2', { shadow: 0.3, edge: 3 });
  for (const [tx, ty] of [[-150, -170], [120, -200]]) { cut(P_rr(tx - 8, ty - 70, 16, 70, 4), P.sepia, { shadow: 0.2, edge: 2 }); cut(P_circ(tx, ty - 95, 46), P.forest, { shadow: 0.3, edge: 3 }); }
  [[-40, -260], [60, -360], [-100, -90], [110, -110]].forEach(([hx, hy], i) => herb(hx, hy, 0.75, t, g, HERBC[i]));
  ctx.restore();
}
/** Hanuman flying (tilted) with a peak held up on his front hand. (x, y) = body centre */
function hanuPeak(x, y, h, t, o = {}) {
  const d = o.dir || 1, tilt = o.tilt ?? 28;
  if (o.wind !== 0) windLines(x - d * h * 0.7, y + h * 0.1, t, o.wind ?? 0.8);
  if (o.glowA) glow(x, y - h * 0.4, h * 1.1, o.glowA);
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 8); ctx.rotate(d * rad(tilt));
  vanara({ ...HANU, x: 0, y: h * 0.5, h, dir: d, arm: o.arm ?? 172, back: o.back ?? 120, halo: o.halo ?? 0.7, t });
  ctx.restore();
  peak(x + d * h * 0.36, y - h * 0.36 + Math.sin(t * 3) * 8, (o.ps ?? 0.8) * h / 640, t, o.g ?? 1);
}
/** Hanuman standing, lifting a peak above his head (lift 0..1 raises the arm and peak) */
function liftPeak(x, y, h, t, lift = 1, o = {}) {
  const a = lerp(100, 172, lift);
  bigHanu(x, y, h, t, { g: o.g ?? 0.4, halo: 0.8, arm: a, back: lerp(30, 150, lift), dir: o.dir || 1, hold: (hx, hy) => peak(hx, hy + 30, o.ps ?? 0.85, t, o.pg ?? 1) });
}
/** a torch in a hand */
const torch = (t) => (hx, hy) => { cut(P_rr(hx - 9, hy - 160, 18, 230, 6), '#5A4028', { shadow: 0.3, edge: 2 }); flame(hx, hy - 150, 0.32, t + hx); };
/** wavy fragrance wisps drifting from (x0,y0) toward (x1,y1) */
function scent(x0, y0, x1, y1, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const ph = (t * 0.5 + i / 5) % 1; ctx.strokeStyle = i % 2 ? 'rgba(127,200,169,0.8)' : 'rgba(242,200,90,0.85)'; ctx.lineWidth = 12; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const kk = k / 20 * ph; const x = lerp(x0, x1, kk), y = lerp(y0, y1, kk) + Math.sin(kk * 14 + t * 3 + i * 1.7) * 40 + (i - 2) * 40; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  ctx.restore();
}
/** Meghnad, invisible: a dark storm cloud with only a faint outline of the archer in it */
function hiddenMegha(x, y, s, t, a = 0.3) {
  smokeCloud(x, y, s, 0.95, t);
  ctx.save(); ctx.globalAlpha = a; person({ ...MEGHA, x: x - 30 * s, y: y + 260 * s, h: 520 * s, arm: 90, back: 80, hold: (hx, hy) => bow(hx, hy, 0.9, 0.6) }); ctx.restore();
}
/** a person lying on the ground (fainted pose) */
const lying = (o, x, y, h, k = 1) => fainted({ ...o, x, y, h }, k);
/** arrows stuck in the ground around (x, y) */
function stuckArrows(x, y, s = 1) { [[-180, 0, -1.9], [-60, -10, -1.3], [90, 4, -1.7], [200, -6, -1.1]].forEach(([dx, dy, r]) => arrowShaft(x + dx * s, y + dy * s - 60 * s, 0.7 * s, r)); }
/** a stone mortar with pestle; p = pestle stroke 0..1 */
function mortar(x, y, s = 1, p = 0, t = 0, g = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (g > 0) glow(0, -100, 260, g);
  const py = -150 - Math.abs(Math.sin(p * Math.PI * 3)) * 120;
  ctx.save(); ctx.translate(40, py); ctx.rotate(0.35); cut(P_rr(-22, -220, 44, 260, 20), '#8E8676', { shadow: 0.4, edge: 3 }); ctx.restore();
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, -130); ctx.quadraticCurveTo(-170, 0, 0, 0); ctx.quadraticCurveTo(170, 0, 170, -130); ctx.closePath(); }, '#9A958A', { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -130, 170, 34, 0, 0, TAU); }, '#7E786E', { shadow: 0, edge: 3 });
  for (let i = 0; i < 5; i++) ell(-90 + i * 45, -132, 22, 9, i % 2 ? '#6F8A4A' : '#7FC8A9', i);
  ctx.restore();
}
/** a dark rakshasa shape sinking into the sea; p 0..1 */
function sinking(x, y, h, p, i = 0) { if (p >= 1) return; ctx.save(); ctx.globalAlpha = clamp(1 - p * 0.9); ctx.translate(x, y + eio(p) * 260); ctx.rotate(rad(80 + i * 14)); person({ skin: '#3B2E3A', robe: '#2A2230', trim: '#5A3A4A', head: 'none', x: 0, y: 0, h, arm: 30, back: 20 }); ctx.restore(); }
/** a flying spear (Ravana's Shakti), pointing along rot */
function flyingShakti(x, y, s, t, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.PI / 2); for (let i = 0; i < 6; i++) circle(0, 120 + i * 60, 22 - i * 3, `rgba(242,200,90,${0.7 - i * 0.1})`); shakti(0, 180 * s, s, t); ctx.restore(); }
function himalayaSky(seed, t, dark = 0) { himalaya(seed, dark); snow(t, 0.6); }
function nightField(seed, t) { battlePage(seed, t, 1); }
function mini(x, y, sc, n, t, g = 1) { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); cut(P_rr(-230, -300, 460, 560, 20), '#EFE2BE'); ctx.save(); ctx.beginPath(); ctx.rect(-230, -300, 460, 560); ctx.clip(); hanuPeak(-20, 40, 300, t + n, { wind: 0, ps: 0.75, g }); ctx.restore(); numCoin(HI(n), 160, -230, 1); ctx.restore(); }


// ═════════════ VALI-RAVANA ADDITIONS ═════════════
const VALI = { skin: '#B07A44', robe: '#E0B23C', trim: P.crimson, head: 'crown', sash: P.crimson, muzzle: '#E8C9A0' };
function vali(x, y, h, t, o = {}) { vanara({ ...VALI, x, y, h, t, halo: o.halo ?? 0.35, arm: o.arm ?? 20, back: o.back ?? 15, dir: o.dir || 1, bob: o.bob || 0, hold: o.hold, holdBack: o.holdBack, finger: o.finger }); }
/** Ravana lying sideways (head toward +x), clamped; origin = his feet */
function ravanaHeld(x, y, h, t, kick = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rad(90) + Math.sin(t * 7) * 0.04 * kick); ravana(0, 0, h, { arm: 150 + Math.sin(t * 9) * 18 * kick, back: 170 - Math.sin(t * 8) * 14 * kick }); ctx.restore(); }
/** Vali with Ravana clamped under his front arm. tilt = lean forward (deg); stand = on the ground */
function valiCarry(x, y, h, t, o = {}) {
  const d = o.dir || 1, s = h / 640;
  if (o.wind) windLines(x - d * h * 0.7, y - h * 0.45, t, o.wind);
  ctx.save(); ctx.translate(x, y + (o.still ? 0 : Math.sin(t * 3) * 8)); ctx.scale(d, 1); ctx.rotate(rad(o.tilt ?? 0));
  if (o.glowA) glow(0, -h * 0.5, h * 0.8, o.glowA);
  vanara({ ...VALI, x: 0, y: 0, h, t, arm: 40, back: o.back ?? 150, halo: o.halo ?? 0.35 });
  ravanaHeld(-0.12 * h, -0.5 * h, 0.55 * h, t, o.kick ?? 1);
  ctx.save(); ctx.scale(s, s); arm(30, -440, 42, VALI.skin); ctx.restore();
  ctx.restore();
}
function kishkPage(seed, t) {
  skyPage(seed, '#E3CF9C'); cloud(240 + Math.sin(t * 0.4) * 20, 380, 0.7, 0.8); cloud(860, 300, 0.6, 0.8);
  mountain(170, 1460, 0.95, '#B7A07A', '#9C8660'); mountain(900, 1460, 1.15, '#A89070', '#8E7856');
  cut(() => { ctx.beginPath(); ctx.ellipse(900, 1400, 120, 150, 0, Math.PI, 0); ctx.closePath(); }, '#3A2C22', { shadow: 0.3, edge: 4 });
  ground(1450, '#B7976A'); forestTree(470, 1460, 0.6, 0, t);
}
function gardenPage(seed, t) { skyPage(seed, '#E3CF9C'); cloud(260, 360, 0.7, 0.8); mountain(860, 1420, 0.8, '#B7A07A', '#9C8660'); grass(1440); forestTree(110, 1450, 0.9, 0, t); fruitTree(980, 1460, 0.75, 1, 1, t); }
/** the four oceans around the earth; p 0..1 = Vali's route S → W → N → E */
function oceanMap(seed, t, p, o = {}) {
  K.parchment(seed); const cx = 540, cy = 820;
  cut(P_circ(cx, cy, 400), P.sea, { shadow: 0.5, edge: 5 });
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, 330 + i * 25 + Math.sin(t * 2 + i) * 4, 0, TAU); ctx.stroke(); }
  cut(P_poly(K.landPts(cx, cy, 230, 230, 7)), '#B7A07A', { shadow: 0.5, edge: 4 }); mountain(cx, cy + 60, 0.22, '#9C8660', '#86704C');
  const r = 340, a0 = rad(90), a = a0 + rad(270) * clamp(p);
  if (p > 0.01) { ctx.save(); ctx.setLineDash([26, 18]); ctx.strokeStyle = P.crimson; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a); ctx.stroke(); ctx.restore(); }
  const lab = [['दक्षिण', 90], ['पश्चिम', 180], ['उत्तर', 270], ['पूर्व', 360]];
  for (const [txt, deg] of lab) { const k = (deg - 90) / 270; const sc = o.all ? 1 : (p >= k - 0.02 ? eob(clamp((p - k + 0.02) * 8)) : 0); const lx = cx + Math.cos(rad(deg)) * 470, ly = cy + Math.sin(rad(deg)) * 450; K.slip(txt, clamp(lx, 170, 910), Math.min(ly, 1210), sc, 0, 50); }
  if (o.icon !== false) { const ix = cx + Math.cos(a) * r, iy = cy + Math.sin(a) * r; glow(ix, iy, 120, 0.7); valiCarry(ix + 20, iy + 60, 150, t, { tilt: 30, dir: Math.sin(a) > 0 ? -1 : 1, kick: 0.5 }); }
}
function calendar(x, y, sc, k, t) {
  if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  cut(P_rr(-300, -330, 600, 600, 18), C.white, { shadow: 0.6, edge: 5 }); cut(P_rr(-300, -330, 600, 110, 18), P.crimson, { shadow: 0, edge: 0 });
  ctx.font = '800 64px NotoDeva'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText('३० दिन', 0, -272);
  const n = Math.floor(30 * clamp(k));
  for (let i = 0; i < 30; i++) { const cx = -240 + (i % 6) * 96, cy = -160 + Math.floor(i / 6) * 86; cut(P_rr(cx - 34, cy - 30, 68, 60, 8), i < n ? P.gold : '#E8DFC8', { shadow: 0.2, edge: 2 }); if (i < n) { ctx.strokeStyle = P.crimson; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx - 18, cy); ctx.lineTo(cx - 4, cy + 14); ctx.lineTo(cx + 20, cy - 14); ctx.stroke(); } }
  ctx.restore();
}
function dizzy(x, y, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 4; i++) { const ang = t * 4 + i * TAU / 4; cut(P_poly([0, 1, 2, 3, 4].map((j) => { const aa = j * TAU * 2 / 5 - Math.PI / 2; return [x + Math.cos(ang) * 90 + Math.cos(aa) * 22, y + Math.sin(ang) * 30 + Math.sin(aa) * 22]; })), P.gold, { shadow: 0.2, edge: 2 }); } ctx.restore(); }
function sightLine(x0, y0, x1, y1, p) { arc(x0, y0, x1, y1, 120, p, P.crimson); }
function clasp(x, y, s = 1) { cut(P_circ(x - 18 * s, y, 34 * s), VALI.skin, { shadow: 0.4, edge: 3 }); cut(P_circ(x + 18 * s, y, 34 * s), RAVANA.skin, { shadow: 0.4, edge: 3 }); }


// ═════════════ TRIJATA-SWAPNA ADDITIONS ═════════════
const RAKS = (i) => ({ skin: ['#6E5A6A', '#7A6656', '#5E5468', '#806A5A'][i % 4], robe: ['#3E3550', '#7A2E3A', '#2E4A3E', '#5A3A6A'][i % 4], trim: P.gold, head: 'none', sari: true });
const TRIJ = { skin: '#7E6A6A', robe: '#4A4060', trim: '#C8B070', head: 'none', sari: true };
const SITA_V = { skin: '#E3B98F', robe: '#C9A040', trim: P.crimson, head: 'bun', sari: true };
const RAMA_W = { skin: '#3F6FA8', robe: '#F4EFE2', trim: P.gold, head: 'jata', sash: '#E7E0CC' };
const LAKSH_W = { skin: '#E3B98F', robe: '#F4EFE2', trim: P.gold, head: 'jata', sash: '#E7E0CC' };
const VIBHI_W = { ...VIBHI, robe: '#F4EFE2', sash: '#E7E0CC' };
const RAV_BALD = { skin: '#A88E78', robe: P.crimson, trim: '#8A2A2A', head: 'none', sash: '#7A1E1E' };
/** horns on a person's head (same transform as person) */
function horns(x, y, h, dir = 1, col = '#3E3550') { const s = h / 640; ctx.save(); ctx.translate(x, y - 545 * s); ctx.scale(s * dir, s); for (const k of [-1, 1]) cut(P_poly([[k * 28, -50], [k * 58, -112], [k * 50, -40]]), col, { shadow: 0.2, edge: 3 }); ctx.restore(); }
/** a rakshasi guard of the Ashoka grove */
function rakshasi(i, x, y, h, o = {}) { person({ ...RAKS(i), x, y, h, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1); }
/** old Trijata: grey hair knot, walking stick */
function trijata(x, y, h, t, o = {}) {
  const s = h / 640, d = o.dir || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * d, s); cut(P_circ(-40, -592, 40), '#C9C3B6', { shadow: 0.4, edge: 4 }); ctx.restore();
  person({ ...TRIJ, x, y, h, dir: d, arm: o.arm ?? 40, back: o.back ?? 20, finger: o.finger, bob: o.bob || 0, hold: o.hold ?? ((hx, hy) => cut(P_rr(hx - 7, hy - 120, 14, 520, 6), '#6B4E32', { shadow: 0.3, edge: 2 })) });
  horns(x, y + (o.bob || 0), h, d, '#4A4060');
}
/** Sita seated on a stone, head bowed (the stone hides her legs) */
function sitaSeated(x, y, h, t, o = {}) {
  ctx.save(); ctx.translate(x, y - h * 0.28); ctx.rotate((o.dir || 1) * rad(o.lean ?? 6)); person({ ...SITA_V, x: 0, y: 0, h, dir: o.dir || 1, arm: o.arm ?? 25, back: o.back ?? 20, halo: o.halo ?? 0.5, hold: o.hold, holdBack: o.holdBack }); ctx.restore();
  rock(x, y + 10, h / 400);
}
/** the Ashoka tree: dark leaves, red-orange blossoms; hanu > 0 shows Hanuman hidden in the canopy */
function ashokaTree(x, y, s = 1, t = 0, hanu = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-40, -420, 80, 420, 12), '#5A4028'); cut(P_poly([[-10, -330], [-170, -470], [-150, -490], [10, -360]]), '#5A4028', { shadow: 0.3, edge: 3 }); cut(P_poly([[10, -300], [180, -440], [195, -420], [20, -270]]), '#5A4028', { shadow: 0.3, edge: 3 });
  const blobs = [[0, -600, 200], [-200, -500, 150], [200, -500, 150], [-110, -700, 130], [120, -690, 130]];
  for (const [px, py, r] of blobs) cut(P_circ(px, py, r), '#3E5E3A', { shadow: 0.4, edge: 4 });
  if (hanu > 0) { ctx.save(); ctx.globalAlpha = clamp(hanu); vanara({ ...HANU, x: 40, y: -470, h: 300, dir: -1, arm: 60, back: 20, halo: 0.3, t }); ctx.restore(); for (const [px, py, r] of [[-60, -440, 90], [150, -430, 80], [60, -380, 70]]) cut(P_circ(px, py, r), '#4A6E44', { shadow: 0.3, edge: 3 }); }
  for (let i = 0; i < 18; i++) { const bx = -300 + rnd(i + 3) * 600, by = -820 + rnd(i + 11) * 440; if (hanu > 0 && Math.abs(bx - 40) < 90 && by > -620 && by < -480) continue; cut(P_circ(bx, by, 14 + 4 * Math.sin(t * 3 + i)), i % 3 ? '#D9602E' : P.crimson, { shadow: 0.2, edge: 2 }); }
  ctx.restore();
}
/** the Ashoka grove at night */
function vatikaPage(seed, t, o = {}) {
  nightPage(seed, t); moon(o.mx ?? 880, o.my ?? 300, 58);
  palace(540, 1180, 0.7, 1); wash('#1E2440', 0.35);
  cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, 1450); for (let x = -300; x <= W + 300; x += 60) { ctx.lineTo(x + 20, 1424); ctx.lineTo(x + 40, 1450); } ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, '#3E5040', { shadow: 0.6, edge: 4 });
}
/** a dream: a soft violet cloud-framed card with drifting stars; inner() draws in local 0..w,0..h */
function dream(x, y, w_, h_, sc, t, inner) {
  if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  glow(0, 0, Math.max(w_, h_) * 0.75, 0.5, '190,170,230');
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; cut(P_circ(Math.cos(a) * (w_ / 2 + 10), Math.sin(a) * (h_ / 2 + 10), 70 + 15 * Math.sin(i * 2.3)), '#E8E0F2', { shadow: 0.4, edge: 4 }); }
  cut(P_rr(-w_ / 2, -h_ / 2, w_, h_, 60), '#E8E0F2', { shadow: 0, edge: 0 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w_ / 2 + 20, -h_ / 2 + 20, w_ - 40, h_ - 40, 46); ctx.clip(); ctx.translate(-w_ / 2, -h_ / 2); inner(); ctx.restore();
  ctx.restore();
}
/** an ivory palanquin with riders, on a cloud; draws riders(x) inside */
function palki(x, y, s = 1, t = 0, riders = null) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4) * 8); ctx.scale(s, s);
  glow(0, -150, 360, 0.5);
  cut(P_rr(-380, -40, 760, 26, 12), '#C8B98E', { shadow: 0.4, edge: 3 });
  if (riders) riders();
  cut(P_rr(-230, -60, 460, 70, 10), '#F1E8D2', { shadow: 0.5, edge: 4 });
  for (const k of [-1, 1]) cut(P_rr(k * 210 - 12, -330, 24, 280, 8), '#F1E8D2', { shadow: 0.4, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-250, -320); ctx.quadraticCurveTo(0, -470, 250, -320); ctx.closePath(); }, '#F1E8D2', { shadow: 0.5, edge: 4 });
  cut(P_poly([[-8, -420], [0, -470], [8, -420]]), P.gold, { shadow: 0.2, edge: 2 });
  for (let i = 0; i < 5; i++) circle(-160 + i * 80, -25, 9, P.gold);
  cloud(-160, 60, 0.8); cloud(150, 70, 0.75);
  ctx.restore();
}
/** a white mountain island in the sea */
function whiteMount(x, y, s = 1) { mountain(x, y, s, '#F4EFE2', '#DAD2C0'); }
/** a four-tusked white elephant facing right; rider() draws on its back (origin = back top) */
function elephant4(x, y, s = 1, walk = 0, rider = null) {
  if (rider) { ctx.save(); ctx.translate(x, y - 470 * s); ctx.scale(s, s); rider(); ctx.restore(); }
  elephant(x, y, s, 0, walk);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[300, -360], [400, -300], [300, -340]]), C.white, { shadow: 0.3, edge: 2 });
  cut(P_poly([[290, -335], [370, -270], [292, -318]]), C.white, { shadow: 0.3, edge: 2 });
  cut(P_poly([[310, -385], [395, -365], [305, -365]]), C.white, { shadow: 0.3, edge: 2 });
  ctx.restore();
}
/** a grey donkey facing right, standing on (x, y) */
function donkey(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(t * 8)) * 8 * s); ctx.scale(s, s);
  for (const k of [0, 1]) cut(() => { ctx.beginPath(); ctx.ellipse(210 + k * 30, -500, 16, 60, 0.25 + k * 0.15, 0, TAU); }, '#7E786E', { shadow: 0.3, edge: 3 });
  ctx.restore();
  horseC(x, y - Math.abs(Math.sin(t * 8)) * 8 * s, s, '#9A958A', '#7E786E');
}
/** bald Ravana: ten bare heads, red clothes, oily shine */
function ravanaBald(x, y, h, o = {}) {
  const s = h / 640;
  for (let i = 4; i >= 0; i--) for (const k of [-1, 1]) { if (k === 1 && i === 4) continue; ctx.save(); ctx.translate(x + k * (i + 1) * 62 * s, y - 540 * s + (i + 1) * 12 * s); ctx.scale(s * 0.72, s * 0.72); cut(P_circ(0, 0, 66), '#9A8070', { shadow: 0.3, edge: 3 }); circle(-20, -30, 16, 'rgba(255,255,255,0.45)'); ctx.restore(); }
  person({ ...RAV_BALD, x, y, h, ...o });
  ctx.save(); ctx.translate(x, y + (o.bob || 0)); ctx.scale(s * (o.dir || 1), s); circle(-22, -570, 20, 'rgba(255,255,255,0.5)');
  for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; cut(P_circ(-Math.cos(a) * 62, -470 + Math.sin(a) * 70, 13), i % 2 ? '#C94040' : '#E06A5A', { shadow: 0.2, edge: 2 }); }
  ctx.restore();
}
/** a plain cart pulled by two donkeys, heading left; rider() drawn on the cart (origin = cart floor) */
function donkeyCart(x, y, s, t, rider) {
  ctx.save(); ctx.translate(x, y); ctx.scale(-s, s);
  donkey(380, 0, 0.55, t); donkey(620, 0, 0.55, t + 0.5);
  line([[120, -150], [560, -150]], '#5A4028', 10);
  if (rider) { ctx.save(); ctx.scale(-1, 1); ctx.translate(0, -120); rider(); ctx.restore(); }
  cut(P_rr(-170, -150, 300, 60, 8), '#6B4E32', { shadow: 0.5, edge: 3 });
  ctx.save(); ctx.translate(-20, -60); ctx.rotate(-t * 4); cut(P_circ(0, 0, 70), '#5A4028', { shadow: 0.4, edge: 3 }); for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 8); ctx.fillStyle = '#8A6A48'; ctx.fillRect(-60, -5, 120, 10); } ctx.restore();
  ctx.restore();
}
/** a burning Lanka skyline: palaces with flames; p 0..1 grows the fire */
function lankaFire(seed, t, p) {
  nightPage(seed, t); wash('#5A2020', 0.35 * p);
  palace(540, 1300, 0.95, 1); palace(140, 1340, 0.55, 1); palace(950, 1330, 0.6, 1); ground(1330, '#3E3550');
  if (p > 0) for (const [fx, fy, fs] of [[540, 1000, 0.9], [300, 1180, 0.6], [790, 1170, 0.65], [140, 1250, 0.5], [950, 1240, 0.5]]) flame(fx, fy, fs * eob(clamp(p)), t + fx);
}
/** small flying Hanuman with a burning tail */
function fireHanu(x, y, h, t) {
  const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.rotate(rad(25)); vanara({ ...HANU, x: 0, y: h * 0.5, h, dir: 1, arm: 170, back: 120, halo: 0.5, t }); ctx.restore();
  flame(x - 210 * s, y - 70 * s, 0.5 * s, t);
}
/** a pressed-together pair of hands (pranam) at (x, y) */
function pranam(x, y, s = 1, col = '#7A6656') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const k of [-1, 1]) cut(() => { ctx.beginPath(); ctx.moveTo(0, 80); ctx.quadraticCurveTo(k * 70, 0, 0, -110); ctx.closePath(); }, col, { shadow: 0.4, edge: 3 }); ctx.restore(); }


// ═════════════ JATAYU ADDITIONS ═════════════
const JB = '#6B4E32', JW = '#54402C', JT = '#3E2C1E', JRUFF = '#EFE6D0', JHEAD = '#D9A88A';
const ARUNA = { skin: '#D9703E', robe: '#E8B43C', trim: P.crimson, head: 'crown', sash: P.crimson };
/** one vulture wing pointing toward -x from the shoulder (0,0), length ~420 */
function vWing(col = JW) {
  cut(() => { ctx.beginPath(); ctx.moveTo(20, -30); ctx.quadraticCurveTo(-180, -110, -420, -40); ctx.lineTo(-360, -10); ctx.lineTo(-410, 20); ctx.lineTo(-330, 30); ctx.lineTo(-370, 65); ctx.lineTo(-270, 60); ctx.lineTo(-290, 95); ctx.lineTo(-180, 75); ctx.quadraticCurveTo(-60, 70, 20, 40); ctx.closePath(); }, col, { shadow: 0.4, edge: 4 });
  ctx.strokeStyle = JT; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-60, 10); ctx.lineTo(-330 + i * 40, -20 + i * 35); ctx.stroke(); }
}
/** Jatayu standing, facing +x (dir), feet at (x, y). o.spread 0..1 raises the wings, o.halo, o.droop 0..1 (tired), o.wings=false (cut) */
function jatayu(x, y, s = 1, t = 0, o = {}) {
  const dir = o.dir || 1, sp = clamp(o.spread || 0), dr = clamp(o.droop || 0), f = Math.sin(t * 6) * 0.08 * sp;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  if (o.halo > 0) glow(60, -300, 360, o.halo * 0.6);
  for (const lx of [-30, 30]) cut(P_rr(lx - 10, -80, 20, 82, 6), '#C8A060', { shadow: 0.3, edge: 2 });
  for (const lx of [-30, 30]) for (const k of [-1, 0, 1]) line([[lx, -2], [lx + k * 22 + 10, 6]], '#8A6A48', 6);
  if (o.wings !== false) { ctx.save(); ctx.translate(-10, -230); ctx.rotate(lerp(-0.4, 0.75, sp) + f + dr * 0.3); vWing(JT); ctx.restore(); }
  cut(P_poly([[-150, -180], [-270, -120], [-160, -110]]), JT, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(-20, -180, 160, 115, -0.2 + dr * 0.15, 0, TAU); }, JB, { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(85, -265, 72, 42, -0.6, 0, TAU); }, JRUFF, { shadow: 0.3, edge: 3 });
  const hb = Math.sin(t * 2) * 6 + dr * 90, hx = 160 - dr * 10;
  ctx.lineCap = 'round'; ctx.strokeStyle = P.edge; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(95, -265); ctx.quadraticCurveTo(160, -340 + dr * 60, hx, -390 + hb); ctx.stroke(); ctx.strokeStyle = JHEAD; ctx.lineWidth = 24; ctx.stroke();
  cut(P_circ(hx + 10, -400 + hb, 42), JHEAD, { shadow: 0.4, edge: 3 });
  cut(P_poly([[hx + 40, -415 + hb], [hx + 105, -392 + hb], [hx + 68, -366 + hb], [hx + 46, -382 + hb]]), '#E0B23C', { shadow: 0.3, edge: 2 });
  circle(hx + 24, -410 + hb, 7, P.ink);
  if (o.wings !== false) { ctx.save(); ctx.translate(10, -220); ctx.rotate(lerp(-0.3, 1.25, sp) - f + dr * 0.35); vWing(JW); ctx.restore(); }
  ctx.restore();
}
/** Jatayu flying toward +x (dir), body centre (x, y) */
function jatayuFly(x, y, s = 1, t = 0, dir = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  const f = Math.sin(t * 7) * 0.5 + 0.5;
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(0, -20); ctx.scale(1, k); ctx.rotate(-0.3 - f * 0.4); cut(() => { ctx.beginPath(); ctx.moveTo(-40, 0); ctx.quadraticCurveTo(-80, -230, -260, -340); ctx.lineTo(-210, -260); ctx.lineTo(-300, -250); ctx.lineTo(-225, -190); ctx.lineTo(-290, -160); ctx.lineTo(-200, -120); ctx.quadraticCurveTo(-100, -40, 40, 0); ctx.closePath(); }, k < 0 ? JW : JT, { shadow: 0.4, edge: 4 }); ctx.restore(); }
  cut(P_poly([[-170, 0], [-270, -40], [-260, 40]]), JT, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 175, 62, 0, 0, TAU); }, JB, { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(130, -10, 55, 40, 0, 0, TAU); }, JRUFF, { shadow: 0.3, edge: 3 });
  cut(P_circ(195, -25, 44), JHEAD, { shadow: 0.4, edge: 3 }); cut(P_poly([[228, -42], [292, -12], [230, 0]]), '#E0B23C', { shadow: 0.3, edge: 2 }); circle(208, -36, 7, P.ink);
  ctx.restore();
}
/** wounded Jatayu lying on the ground, no wings, head resting; (x, y) = ground under the body */
function jatayuDown(x, y, s = 1, t = 0, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -70, 190, 78, 0.05, 0, TAU); }, JB, { shadow: 0.5, edge: 4 });
  cut(P_poly([[-170, -80], [-290, -50], [-180, -30]]), JT, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(150, -90, 60, 40, 0.3, 0, TAU); }, JRUFF, { shadow: 0.3, edge: 3 });
  const hb = Math.sin(t * 1.5) * 4 * a;
  ctx.lineCap = 'round'; ctx.strokeStyle = P.edge; ctx.lineWidth = 32; ctx.beginPath(); ctx.moveTo(170, -90); ctx.quadraticCurveTo(250, -100, 290, -40 + hb); ctx.stroke(); ctx.strokeStyle = JHEAD; ctx.lineWidth = 22; ctx.stroke();
  cut(P_circ(300, -36 + hb, 40), JHEAD, { shadow: 0.4, edge: 3 }); cut(P_poly([[330, -50 + hb], [392, -24 + hb], [334, -14 + hb]]), '#E0B23C', { shadow: 0.3, edge: 2 });
  line([[300, -50 + hb], [322, -48 + hb]], P.ink, 5);
  for (let i = 0; i < 6; i++) feather(-260 + i * 100, 20 + (i % 2) * 14, 0.6, 1.3 + i * 0.4);
  ctx.restore();
}
/** Ravana's chariot: a gold-and-wine car pulled by two donkeys, heading left; rider() origin = car floor. o.broken: no donkeys, tilted, wheel off */
function ravRath(x, y, s, t, rider, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(-s, s);
  if (!o.broken) { donkey(380, 0, 0.55, t); donkey(620, 0, 0.55, t + 0.5); line([[120, -150], [560, -150]], '#5A4028', 10); }
  ctx.rotate(o.broken ? rad(-14) : 0);
  if (rider) { ctx.save(); ctx.scale(-1, 1); ctx.translate(0, -140); rider(); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-200, -140); ctx.lineTo(-200, -300); ctx.quadraticCurveTo(-40, -260, 150, -320); ctx.lineTo(150, -140); ctx.closePath(); }, P.wine, { shadow: 0.5, edge: 4 });
  ctx.strokeStyle = P.gold; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-190, -270); ctx.quadraticCurveTo(-40, -235, 140, -290); ctx.stroke();
  for (let i = 0; i < 3; i++) circle(-130 + i * 110, -200, 13, P.gold);
  cut(P_rr(-210, -150, 380, 40, 8), '#6B4E32', { shadow: 0.5, edge: 3 });
  if (!o.broken) { cut(P_rr(-205, -470, 10, 330, 4), P.ink, { shadow: 0.3, edge: 2 }); cut(P_poly([[-195, -470], [-90, -440], [-195, -410]]), P.crimson, { shadow: 0.3, edge: 2 }); }
  if (!o.broken) { ctx.save(); ctx.translate(-20, -70); ctx.rotate(-t * 4); cut(P_circ(0, 0, 80), '#4A3828', { shadow: 0.4, edge: 3 }); circle(0, 0, 60, '#8A6A48'); for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 8); ctx.fillStyle = '#4A3828'; ctx.fillRect(-60, -5, 120, 10); } ctx.restore(); }
  ctx.restore();
}
/** a loose chariot wheel, rolled by p */
function wheel(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_circ(0, 0, 80), '#4A3828', { shadow: 0.5, edge: 3 }); circle(0, 0, 60, '#8A6A48'); for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 8); ctx.fillStyle = '#4A3828'; ctx.fillRect(-60, -5, 120, 10); } ctx.restore(); }
/** a bow snapped in two halves, p 0..1 pulls them apart */
function brokenBow(x, y, s, p) { for (const k of [-1, 1]) { ctx.save(); ctx.translate(x + k * 30 * p, y + 40 * p); ctx.rotate(k * 0.5 * p); ctx.scale(s, s); ctx.strokeStyle = '#6B4E32'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 190, 190, -Math.PI / 2 - (k < 0 ? 0.9 : 0), -Math.PI / 2 + (k > 0 ? 0.9 : 0)); ctx.stroke(); ctx.restore(); } }
/** Ravana in the chariot holding Sita (standing, arms raised) */
const ravSita = (t) => () => { ravana(-40, 0, 300, { arm: 60, back: 20 }); person({ ...SITA, x: 80, y: 0, h: 250, dir: 1, arm: 150 + Math.sin(t * 8) * 15, back: 160 }); };
/** a dawn sky with the sun and Aruna driving the sun's chariot */
function arunaSun(t, k = 1) { skyPage(4411, '#F2D8A8'); sun(700, 520, 120 * k, t, k); ratha(140, 1020, 0.8, t * 2, () => person({ ...ARUNA, x: 40, y: -170, h: 300, arm: 90, back: 20 }), t, 0.6); }
/** forest floor under a dusk sky */
function vanPage(seed, dark = 0) { forestPage(seed, dark); ground(1480, '#B7A07A'); }
/** a pyre: stacked logs with a flame */
function pyre(x, y, s, t, fire = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 4; i++) cut(P_rr(-220 + (i % 2) * 20, -40 - i * 44, 440, 40, 14), i % 2 ? '#6B4E32' : '#8A6A48', { shadow: 0.4, edge: 3 }); ctx.restore(); if (fire > 0) flame(x, y - 170 * s, 1.1 * s * fire, t); }

// ═════════════ DHRUVA ADDITIONS ═════════════
const UTTANA = { skin: P.skin, robe: P.royal, trim: P.gold, head: 'crown', beard: true, sash: P.gold };
const SUNITI = { skin: '#E3B98F', robe: '#C8952F', trim: P.wine, head: 'queen', sari: true };
const SURUCHI = { skin: '#E3B98F', robe: P.crimson, trim: P.gold, head: 'queen', sari: true };
const DHRUVA = { skin: '#E3B98F', robe: '#C8702F', trim: P.gold, head: 'bun', sash: P.wine };
const UTTAMA = { skin: '#E3B98F', robe: P.royal, trim: P.gold, head: 'bun', sash: P.gold };
const TAPAS_D = { skin: '#E3B98F', robe: '#C8702F', trim: P.wine, head: 'jata', sash: P.wine, band: '#C8702F' };
/** the pole star: an eight-point gold star with a soft glow */
function poleStar(x, y, r, t, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = clamp(a);
  glow(x, y, r * 3.4, 0.8 + 0.15 * Math.sin(t * 3)); ctx.translate(x, y); ctx.rotate(Math.sin(t * 0.8) * 0.08);
  const pts = []; for (let i = 0; i < 16; i++) { const rr_ = i % 2 ? r * 0.38 : (i % 4 ? r * 0.7 : r); const ang = i * TAU / 16 - Math.PI / 2; pts.push([Math.cos(ang) * rr_, Math.sin(ang) * rr_]); }
  cut(P_poly(pts), '#F2C14E', { shadow: 0.3, edge: 4 }); circle(0, 0, r * 0.22, '#FFF4D0');
  ctx.restore();
}
/** night sky page with twinkling stars */
function starSky(seed, t) { nightPage(seed, t); }
/** a small star dot */
function star(x, y, r, a = 1) { if (a <= 0) return; glow(x, y, r * 4, 0.5 * a, '244,239,226'); circle(x, y, r, `rgba(250,240,210,${clamp(a)})`); }
/** the Saptarishi (seven stars, ladle shape) around (cx, cy) at angle ang, radius R */
const RISHI = [[0, 0], [70, 10], [130, 40], [190, 50], [210, 120], [290, 130], [300, 60]];
function saptarishi(cx, cy, R, ang, a = 1, lines = true) {
  const ox = cx + Math.cos(ang) * R, oy = cy + Math.sin(ang) * R;
  const pts = RISHI.map(([dx, dy]) => { const c = Math.cos(ang + Math.PI / 2), s = Math.sin(ang + Math.PI / 2); return [ox + (dx - 150) * c - (dy - 60) * s, oy + (dx - 150) * s + (dy - 60) * c]; });
  if (lines) { ctx.save(); ctx.globalAlpha = clamp(a) * 0.5; ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineTo(...pts[3]); ctx.stroke(); ctx.restore(); }
  for (const [x, y] of pts) star(x, y, 9, a);
}
/** circular star trails around the pole (cx, cy) */
function trails(cx, cy, t, p = 1) {
  if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p) * 0.7; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const r = 150 + i * 75, a0 = t * 0.5 + i * 1.3; ctx.strokeStyle = i % 2 ? 'rgba(244,239,226,0.8)' : 'rgba(242,193,78,0.8)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a0 + 1.2 + 0.25 * i); ctx.stroke(); star(cx + Math.cos(a0 + 1.2 + 0.25 * i) * r, cy + Math.sin(a0 + 1.2 + 0.25 * i) * r, 7, p); }
  ctx.restore();
}
/** King Uttanapada on his throne; lap() draws something on his lap (origin = lap point) */
function king(x, y, h, t, o = {}) { throne(x, y - 10, h / 600); person({ ...UTTANA, x, y, h, arm: o.arm ?? 70, back: o.back ?? 15, dir: o.dir || 1 }); if (o.lap) { ctx.save(); ctx.translate(x + (o.dir || 1) * 0.12 * h, y - 0.36 * h); o.lap(); ctx.restore(); } }
/** a child seated on a lap at the origin */
function lapChild(c, h = 230, o = {}) { person({ ...c, x: 0, y: 0.55 * h, h, arm: o.arm ?? 40, back: 20, dir: o.dir || 1 }); }
/** a child seated cross-legged in meditation (lap at y), palms joined */
function seatedBoy(x, y, h, t, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x - h, y - h * 1.3, h * 2, h * 1.3 - h * 0.02); ctx.clip();
  person({ ...(o.c || TAPAS_D), x, y: y + h * 0.2, h, arm: o.arm ?? 70, back: o.back ?? 60, halo: o.halo ?? 0.4, dir: o.dir || 1 }); ctx.restore();
  cut(() => { ctx.beginPath(); ctx.ellipse(x, y, h * 0.3, h * 0.08, 0, 0, TAU); }, (o.c || TAPAS_D).robe, { shadow: 0.5, edge: 4 });
  for (const k of [-1, 1]) cut(P_circ(x + k * h * 0.24, y + h * 0.02, h * 0.05), (o.c || TAPAS_D).skin, { shadow: 0.3, edge: 3 });
}
/** the boy tapasvi standing on one foot, arms raised and palms joined overhead; feet at (x, y) */
function oneFoot(x, y, h, t, o = {}) {
  const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s);
  if (o.halo > 0) glow(0, -560, 260, o.halo);
  const skin = TAPAS_D.skin;
  cut(P_rr(-22, -250, 44, 250, 18), skin, { shadow: 0.5, edge: 4 });                                   // standing leg
  cut(P_poly([[18, -230], [120, -150], [100, -120], [10, -190]]), skin, { shadow: 0.5, edge: 4 });      // thigh out
  cut(P_poly([[120, -150], [30, -110], [20, -138], [100, -170]]), skin, { shadow: 0.5, edge: 4 });      // shin back to the knee
  cut(P_poly([[-75, -300], [75, -300], [95, -190], [-95, -190]]), TAPAS_D.robe, { shadow: 0.5, edge: 4 }); // dhoti
  cut(P_poly([[-62, -470], [62, -470], [70, -295], [-70, -295]]), skin);
  cut(P_poly([[-62, -470], [-26, -470], [70, -320], [36, -300]]), TAPAS_D.sash, { shadow: 0.4, edge: 3 });
  rr(-75, -310, 150, 22, 8); ctx.fillStyle = P.gold; ctx.fill();
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 34, -450); ctx.rotate(k * -0.18 + Math.PI); cut(P_rr(-18, 0, 36, 210, 18), skin, { shadow: 0.5, edge: 4 }); ctx.restore(); }
  cut(P_poly([[-14, -650], [14, -650], [6, -700], [-6, -700]]), skin, { shadow: 0.4, edge: 3 });       // joined palms
  cut(P_circ(0, -540, 62), skin); cut(P_circ(0, -618, 40), C.hair, { shadow: 0.4, edge: 4 }); rr(-36, -598, 72, 12, 6); ctx.fillStyle = '#C8702F'; ctx.fill();
  ctx.restore();
}
/** the earth as a globe; tilt rotates it like a rocking boat; toe() draws a big toe pressing from above */
function earth(x, y, r, tilt = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  glow(0, 0, r * 1.5, 0.35, '120,160,200');
  cut(P_circ(0, 0, r), '#5B86A8', { shadow: 0.6, edge: 6 });
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 4, 0, TAU); ctx.clip();
  for (const [dx, dy, rx, ry, a] of [[-0.35, -0.3, 0.38, 0.22, 0.4], [0.3, 0.15, 0.3, 0.42, -0.3], [-0.2, 0.5, 0.25, 0.14, 0.1], [0.45, -0.5, 0.2, 0.12, 0.6]]) cut(() => { ctx.beginPath(); ctx.ellipse(dx * r, dy * r, rx * r, ry * r, a, 0, TAU); }, '#7E9A55', { shadow: 0.3, edge: 3 });
  ctx.restore(); ctx.restore();
}
function toe(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-70, -420); ctx.lineTo(-60, -60); ctx.quadraticCurveTo(-60, 10, 0, 10); ctx.quadraticCurveTo(70, 10, 75, -60); ctx.lineTo(80, -420); ctx.closePath(); }, '#E3B98F', { shadow: 0.6, edge: 5 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -30, 34, 24, 0, 0, TAU); }, '#F2DCC4', { shadow: 0, edge: 2 }); ctx.restore(); }
/** a month card: big Devanagari numeral month + an icon drawn by inner() and a small label */
function monthCard(x, y, sc, title, inner, sub) {
  if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  cut(P_rr(-260, -300, 520, 600, 18), '#EFE2BE', { shadow: 0.6, edge: 5 }); cut(P_rr(-260, -300, 520, 110, 18), P.crimson, { shadow: 0, edge: 0 });
  ctx.font = '800 64px NotoDeva'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#F4EFE2'; ctx.fillText(title, 0, -244);
  ctx.save(); ctx.translate(0, 10); inner(); ctx.restore();
  ctx.font = '800 58px NotoDeva'; ctx.fillStyle = P.ink; ctx.fillText(sub, 0, 230);
  ctx.restore();
}
function leafIcon(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [a, dx] of [[-0.5, -40], [0.4, 40], [0, 0]]) { ctx.save(); ctx.translate(dx, 0); ctx.rotate(a); cut(() => { ctx.beginPath(); ctx.moveTo(0, 90); ctx.quadraticCurveTo(70, 0, 0, -100); ctx.quadraticCurveTo(-70, 0, 0, 90); }, '#6F8A4A', { shadow: 0.4, edge: 3 }); line([[0, 80], [0, -80]], '#4E6634', 4); ctx.restore(); } ctx.restore(); }
function dropIcon(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(0, -110); ctx.quadraticCurveTo(80, 10, 70, 40); ctx.arc(0, 40, 70, 0, Math.PI); ctx.quadraticCurveTo(-80, 10, 0, -110); }, '#6E9CC0', { shadow: 0.4, edge: 4 }); ell(-22, 30, 14, 24, 'rgba(255,255,255,0.6)'); ctx.restore(); }
function windIcon(x, y, t, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#6E8AA0'; ctx.lineWidth = 16; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const o = Math.sin(t * 3 + i) * 12; ctx.beginPath(); ctx.moveTo(-120 + o, -60 + i * 60); ctx.lineTo(60 + o, -60 + i * 60); ctx.arc(60 + o, -85 + i * 60, 25, Math.PI / 2, -Math.PI, true); ctx.stroke(); } ctx.restore(); }
/** Vishnu riding Garuda (flying right), body centre (x, y) */
function vishnuGaruda(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); person({ ...VISHNU, x: -20, y: -30, h: 380, halo: 1, arm: 60, back: 160, hold: (hx, hy) => chakra(hx + 10, hy - 30, 0.7, t), holdBack: (hx, hy) => shankh(hx, hy - 20, 0.8) }); garuda(0, 0, 0.85, t); ctx.restore(); }
/** a Yamuna-bank forest page (Madhuvana) */
function madhuvan(seed, t, dark = 0) { riverPage(seed, t, dark, 1180, 1380); ground(1420, '#B7A07A'); }
/** dark ellipsis "..." in a bubble (speechless) */
function dots(x, y, s, t) { if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.roundRect(-150, -80, 300, 160, 60); ctx.moveTo(-60, 70); ctx.lineTo(-110, 140); ctx.lineTo(-10, 75); }, '#F4EFE2', { shadow: 0.5, edge: 4 }); for (let i = 0; i < 3; i++) circle(-70 + i * 70, 0, 16 + 4 * Math.sin(t * 6 + i), P.ink); ctx.restore(); }
/** a palace hall background */
function hall(seed) { court(); wash('#F4EFE2', 0.1); }


// ═════════════ VEDAVATI ADDITIONS ═════════════
const VEDA = { skin: '#E3B98F', robe: '#7A5A3A', trim: '#C9A86A', head: 'jata', sari: true, band: '#C8702F' };
const KUSHA = { skin: '#D6A57A', robe: '#EFE6D0', trim: P.gold, head: 'sage', sash: '#C8702F' };
const BRIHAS = { skin: '#E0B070', robe: '#E0B23C', trim: P.crimson, head: 'sage', sash: P.crimson };
const MOTHER = { skin: '#D6A57A', robe: '#EFE6D0', trim: P.crimson, head: 'bun', sari: true };
/** hand point of person(x, y, h, dir) front arm at angle deg */
function handPt(x, y, h, deg, dir = 1) { const s = h / 640, r = rad(-deg); return [x + (30 - 220 * Math.sin(r)) * s * dir, y + (-440 + 220 * Math.cos(r)) * s]; }
/** deerskin spots on a figure's lower body */
function spots(x, y, h) { const s = h / 640; for (let i = 0; i < 7; i++) ell(x + (rnd(i + 3) - 0.5) * 160 * s, y - (40 + rnd(i + 9) * 300) * s, 12 * s, 8 * s, '#E8D8B0'); }
/** Vedavati seated in tapas, palms joined; aura a */
function vedTapas(x, y, h, t, o = {}) { glow(x, y - h * 0.55, h * 0.9, o.aura ?? 0.5); seatedBoy(x, y, h, t, { c: VEDA, arm: o.arm ?? 60, back: o.back ?? 60, halo: o.halo ?? 0.4, dir: o.dir || 1 }); }
/** Vedavati standing */
function vedStand(x, y, h, o = {}) { if (o.aura) glow(x, y - h * 0.6, h * 0.8, o.aura); person({ ...VEDA, x, y, h, arm: 20, back: 15, halo: 0.4, ...o }); spots(x, y, h); }
/** a hanging lock of matted hair from (x0,y0) to (x1,y1) */
function hairLock(x0, y0, x1, y1, a = 1, sag = 60) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.strokeStyle = C.hair; ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); ctx.stroke(); ctx.strokeStyle = '#5A4028'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
/** floating Vedic syllables around (x, y) */
function vedWords(x, y, t, a = 1, r = 260) { if (a <= 0) return; const g = ['ॐ', 'ऋ', 'सा', 'म', 'य', 'जु', 'अ', 'ग्नि']; ctx.save(); ctx.font = '800 74px NotoDeva'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (let i = 0; i < 8; i++) { const ang = i / 8 * TAU + t * 0.5, k = (t * 0.4 + i / 8) % 1; ctx.globalAlpha = clamp(a) * (0.5 + 0.5 * Math.sin(k * Math.PI)); ctx.fillStyle = i % 3 ? P.gold : P.crimson; ctx.fillText(g[i], x + Math.cos(ang) * r, y + Math.sin(ang) * r * 0.6 - k * 40); } ctx.restore(); }
/** snowy Himalayan forest */
function snowPage(seed, t, dark = 0) { himalaya(seed, dark); ground(1480, '#E8E4DC'); forestTree(110, 1460, 0.7, 0, t); forestTree(980, 1470, 0.75, 0, t); snow(t, 0.55); }
/** big fire */
function bigFire(x, y, s, t) { glow(x, y - 300 * s, 520 * s, 0.9); flame(x - 150 * s, y, 1.3 * s, t + 1); flame(x + 150 * s, y, 1.2 * s, t + 2); flame(x, y + 10, 2.0 * s, t); }
/** Agastya speaking before King Rama on his throne */
function agastyaCourt(seed, t, k = 0) { palaceDay(seed); court(); wash('#F4EFE2', 0.2); enthroned(330, 1500, 520, t, { arm: 30 }); person({ ...AGASTYA, x: 780, y: 1520, h: 540, dir: -1, arm: lerp(30, 110, k), back: 15 }); }

// ═════════════ INDRAJIT-NIKUMBHILA ADDITIONS ═════════════
const MAYA = '#9A7FC0';
/** Meghanada with his bow; o.aim draws the string */
function meghaBow(x, y, h, o = {}) { person({ ...MEGHA, x, y, h, dir: o.dir || 1, arm: o.arm ?? 90, back: o.back ?? 20, bob: o.bob || 0, head: o.head || 'crown', hold: o.nobow ? null : (hx, hy) => bow(hx, hy, 0.9, o.draw || 0) }); }
/** Lakshmana with his bow, aiming (arm 90) or resting */
function lakshBow(x, y, h, o = {}) { person({ ...LAKSH, x, y, h, dir: o.dir || 1, arm: o.arm ?? 90, back: o.back ?? 20, halo: o.halo ?? 0.4, bob: o.bob || 0, hold: o.nobow ? null : (hx, hy) => { bow(hx, hy, 0.9, o.draw || 0); if (o.arrow) o.arrow(hx, hy); } }); }
/** the illusory Sita: a violet shimmer; d = dissolve 0..1 (fades into violet sparks) */
function mayaSita(x, y, h, t, d = 0) {
  if (d < 1) { ctx.save(); ctx.globalAlpha = (1 - d) * (0.75 + 0.1 * Math.sin(t * 6)); person({ ...SITA, robe: '#B07AA8', x, y, h, arm: 20, back: 15 }); ctx.restore(); }
  glow(x, y - h * 0.55, h * 0.8, 0.5 * (1 - d) + 0.6 * Math.sin(Math.PI * clamp(d)), '154,127,192');
  if (d > 0) { ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * clamp(d)); for (let i = 0; i < 18; i++) { const a = rnd(i + 3) * TAU, r = eo(d) * (80 + rnd(i) * 260); circle(x + Math.cos(a) * r, y - h * 0.5 + Math.sin(a) * r - d * 120, 10 + rnd(i + 5) * 10, i % 2 ? MAYA : '#E7D8F2'); } ctx.restore(); }
}
/** dark banyan (nyagrodha) with hanging aerial roots */
function banyan(x, y, s = 1, t = 0, dark = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const tr = dark ? '#3A2E26' : P.sepia, lf = dark ? '#24302A' : P.forest, lf2 = dark ? '#2E3C33' : '#55703E';
  cut(P_poly([[-70, 0], [70, 0], [50, -380], [-50, -380]]), tr);
  for (const [px, py, r] of [[0, -560, 230], [-230, -470, 170], [230, -470, 170], [-120, -650, 150], [130, -660, 150]]) cut(P_circ(px, py, r), (px + py) % 2 ? lf : lf2, { shadow: 0.4, edge: 4 });
  ctx.strokeStyle = tr; ctx.lineCap = 'round'; ctx.lineWidth = 9;
  for (let i = 0; i < 9; i++) { const rx = -330 + i * 82; if (Math.abs(rx) < 80) continue; ctx.beginPath(); ctx.moveTo(rx, -380); ctx.quadraticCurveTo(rx + Math.sin(t * 1.5 + i) * 10, -190, rx + 4, -10 - (i % 3) * 60); ctx.stroke(); }
  ctx.restore();
}
/** the night grove of Nikumbhila: banyan behind, ground */
function nikumbhila(seed, t, tree = 1) { nightPage(seed, t); wash('#2A1E30', 0.3); if (tree) banyan(820, 1470, 0.85, t); ground(1470, '#2E2A38'); }
/** progress ring around a point: p 0..1 of the circle filled */
function progressRing(x, y, r, p, col = P.gold, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a) * 0.35; ctx.strokeStyle = '#F4EFE2'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.globalAlpha = clamp(a); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); ctx.stroke(); ctx.restore(); }
/** Indra's weapon: a glowing arrow with a small vajra at its tip */
function aindrastra(x, y, s = 1, rot = 0, t = 0, trail = 1) { if (s <= 0) return; brahmastra(x, y, s, rot, t, trail); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); vajra(150 * s, 0, 0.45 * s, Math.PI / 2); ctx.restore(); }
/** arrows meeting mid-air with sparks */
function clash(x, y, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 3; i++) { const k = (t * 1.6 + i / 3) % 1; arrowShaft(lerp(x - 420, x - 40, k), y - 60 + i * 60, 0.8, 0.0); arrowShaft(lerp(x + 420, x + 40, k), y - 30 + i * 60, 0.8, Math.PI); impact(x, y - 40 + i * 60, (t * 1.6 + i / 3 + 0.5) % 1, 0.5); } ctx.restore(); }
/** armour plate cracking: c 0..1 splits it in two */
function brokenKavach(x, y, s, c) { if (s <= 0) return; const dx = 60 * eo(clamp(c)); ctx.save(); ctx.beginPath(); ctx.rect(x - 400, y - 400, 400, 800); ctx.clip(); ctx.translate(-dx, dx * 0.4); ctx.translate(x, y); ctx.rotate(-0.15 * c); ctx.translate(-x, -y); kavach(x, y, s); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(x, y - 400, 400, 800); ctx.clip(); ctx.translate(dx, dx * 0.6); ctx.translate(x, y); ctx.rotate(0.15 * c); ctx.translate(-x, -y); kavach(x, y, s); ctx.restore(); }


// ═════════════ LANKA-DAHAN-SITA ADDITIONS ═════════════
/** a point on Hanuman's tail (same curve as vanara()); u 0..1 from the body to the curl */
function tailPt(x, y, h, d, t, u) { const s = h / 640, wv = Math.sin(t * 3) * 20, m = 1 - u; const b = (a, b_, c, e) => m * m * m * a + 3 * m * m * u * b_ + 3 * m * u * u * c + u * u * u * e; return [x + b(-60, -260, -300, -200) * s * d, y + b(-280, -260, -520 + wv, -640) * s]; }
function tailTip(x, y, h, d) { const s = h / 640; return [x - 185 * s * d, y - 665 * s]; }
/** cloth wrapped round the tail: p 0..1 how far it has been wrapped */
function bands(x, y, h, d, t, p) { if (p <= 0) return; const s = h / 640; for (let i = 0; i < 7; i++) { if (i / 7 >= p) break; const [bx, by] = tailPt(x, y, h, d, t, 0.3 + i * 0.11); cut(P_circ(bx, by, 25 * s), i % 2 ? '#EFE6D0' : '#D9CBA8', { shadow: 0.2, edge: 2 }); } }
/** a flame in any three colours (glow colour as 'r,g,b') */
function flameC(x, y, s, t, cols, gcol) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -120, 260, 0.8 + 0.2 * Math.sin(t * 8), gcol); for (const [w_, h_, c, k] of [[110, 300, cols[0], 0], [75, 220, cols[1], 1], [40, 130, cols[2], 2]]) cut(() => { ctx.beginPath(); ctx.moveTo(-w_, 0); ctx.quadraticCurveTo(-w_ * 1.1, -h_ * 0.6, Math.sin(t * 7 + k) * 15, -h_); ctx.quadraticCurveTo(w_ * 1.1, -h_ * 0.6, w_, 0); ctx.closePath(); }, c, { shadow: 0, edge: 0 }); ctx.restore(); }
/** a fire that turns cool (pale blue-white) as k goes 0..1 */
function coolFlame(x, y, s, t, k = 0) { if (s <= 0) return; if (k < 1) { ctx.save(); ctx.globalAlpha = 1 - clamp(k); flame(x, y, s, t); ctx.restore(); } if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k); flameC(x, y, s, t, ['#6FA8C8', '#A9D3E6', '#F4FAFC'], '170,215,235'); ctx.restore(); } }
/** snowflakes twinkling round a point */
function flakes(x, y, r, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.strokeStyle = '#F4FAFC'; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + t * 0.6, rr_ = r * (0.55 + 0.45 * rnd(i + 2)); const px = x + Math.cos(an) * rr_, py = y + Math.sin(an) * rr_, k = 16 + 6 * Math.sin(t * 5 + i); ctx.lineWidth = 6; for (let j = 0; j < 3; j++) { const b = j * Math.PI / 3 + t; ctx.beginPath(); ctx.moveTo(px - Math.cos(b) * k, py - Math.sin(b) * k); ctx.lineTo(px + Math.cos(b) * k, py + Math.sin(b) * k); ctx.stroke(); } } ctx.restore(); }
/** Hanuman with his tail: o = { dir, arm, back, halo, rope, cloth 0..1, oil 0..1, fire 0..1, cool 0..1, bob } */
function hanuTail(x, y, h, t, o = {}) {
  const d = o.dir || 1, s = h / 640, by = y + (o.bob || 0);
  vanara({ ...HANU, x, y, h, dir: d, arm: o.arm ?? 10, back: o.back ?? 10, halo: o.halo ?? 0.4, t, bob: o.bob || 0, hold: o.hold });
  if (o.rope) { ctx.save(); ctx.translate(x, by); ctx.scale(s * d, s); for (const yy of [-330, -395]) line([[-95, yy], [95, yy + 12]], '#8A6A48', 13); ctx.restore(); }
  bands(x, by, h, d, t, o.cloth || 0);
  const [tx, ty] = tailTip(x, by, h, d);
  if (o.oil) drops(tx, ty - 40 * s, t, o.oil);
  if (o.fire > 0) coolFlame(tx, ty + 30 * s, 0.55 * s * eob(clamp(o.fire)), t, o.cool || 0);
  if (o.cool > 0) flakes(tx, ty - 60 * s, 150 * s, t, o.cool);
}
/** Lanka's island burning across the sea (night); p 0..1 fire */
function burningIsle(seed, t, p = 1, o = {}) {
  nightPage(seed, t); wash('#5A2020', 0.4 * p);
  const ix = o.ix ?? 540, iy = o.iy ?? 1200, is = o.is ?? 1.05;
  glow(ix, iy - 300 * is, 620 * is, 0.6 * p, '240,120,60');
  lankaIsle(ix, iy, is);
  if (p > 0) for (const [dx, dy, fs] of [[0, -330, 0.5], [-210, -150, 0.35], [200, -160, 0.38], [-90, -230, 0.3], [110, -240, 0.32]]) flame(ix + dx * is, iy + dy * is, fs * is * eob(clamp(p)), t + dx);
  smokeCloud(ix, iy - 620 * is, 0.9 * is, 0.45 * p, t);
  sea(t, o.sy ?? 1250); glow(ix, (o.sy ?? 1250) + 60, 380, 0.3 * p, '240,120,60');
}
/** Hanuman bowing (pranam) by k 0..1 */
function hanuBow(x, y, h, t, k, dir = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(dir * rad(28) * clamp(k)); vanara({ ...HANU, x: 0, y: 0, h, dir, arm: lerp(20, 85, k), back: lerp(15, 80, k), halo: 0.5, t }); ctx.restore(); }
/** Hanuman holding his head in his hands */
function hanuGrief(x, y, h, t, o = {}) { vanara({ ...HANU, x, y, h, dir: o.dir || 1, arm: o.arm ?? 150, back: o.back ?? 145, halo: o.halo ?? 0.2, t, bob: o.bob || 0 }); }


// ═════════════ ANGAD-DOOT ADDITIONS ═════════════
/** Angada standing (a vanara prince with a small crown) */
function angad(x, y, h, t, o = {}) { if (o.g) glow(x, y - h * 0.55, h * 0.7, o.g); vanara({ ...ANGADA, x, y, h, t, halo: o.halo ?? 0, arm: o.arm ?? 15, back: o.back ?? 10, dir: o.dir || 1, bob: o.bob || 0, finger: o.finger, hold: o.hold, holdBack: o.holdBack }); }
/** Angada flying (tilted, arms forward) */
function angFlyer(x, y, h, t, o = {}) {
  const d = o.dir || 1; if (o.wind !== 0) windLines(x - d * h * 0.8, y + 10, t, o.wind ?? 0.8);
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 8); ctx.scale(d, 1); ctx.rotate(rad(o.tilt ?? 72));
  vanara({ ...ANGADA, x: 0, y: h * 0.5, h, arm: o.arm ?? 178, back: o.back ?? 172, t });
  ctx.restore();
}
/** the tall tower of Ravana's palace; o.crack 0..1, o.brk 0..1 (pinnacle tilts and falls), returns the top point of the pinnacle */
function tower(x, y, s = 1, o = {}) {
  const crack = o.crack || 0, brk = o.brk || 0, t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-260, -700, 520, 700, 6), '#E2C47A');
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) { rr(-180 + i * 140, -620 + r * 200, 80, 140, [40, 40, 0, 0]); ctx.fillStyle = '#8A6A48'; ctx.fill(); }
  cut(P_rr(-300, -740, 600, 50, 8), P.gold, { shadow: 0.4, edge: 3 });
  const spire = () => { cut(() => { ctx.beginPath(); ctx.moveTo(-210, -740); ctx.quadraticCurveTo(-200, -960, 0, -1080); ctx.quadraticCurveTo(200, -960, 210, -740); ctx.closePath(); }, P.gold); cut(P_rr(-16, -1150, 32, 80, 8), '#A87A22', { shadow: 0.3, edge: 2 }); circle(0, -1160, 22, P.crimson); for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(168,122,34,0.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-190 + i * 20, -790 - i * 80); ctx.lineTo(190 - i * 20, -790 - i * 80); ctx.stroke(); } };
  if (brk <= 0) { spire(); }
  else {
    // the lower stump stays, the top falls away to the right
    ctx.save(); ctx.beginPath(); ctx.rect(-300, -860, 600, 130); ctx.clip(); spire(); ctx.restore();
    ctx.save(); const k = eio(clamp(brk)); ctx.translate(120 * k + 260 * k * k, 520 * k * k); ctx.rotate(0.9 * k); ctx.beginPath(); ctx.rect(-300, -1300, 600, 440); ctx.clip(); spire(); ctx.restore();
    for (let i = 0; i < 9; i++) { const kk = clamp(brk * 1.4 - i * 0.04); if (kk <= 0 || kk >= 1) continue; cut(P_rr(-180 + rnd(i + 5) * 360, -860 + kk * kk * 900 + rnd(i) * 60, 34, 28, 4), i % 2 ? P.gold : '#E2C47A', { shadow: 0.3, edge: 2 }); }
  }
  if (crack > 0 && brk <= 0) { ctx.strokeStyle = P.ink; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.beginPath(); const pts = [[-200, -860], [-120, -840], [-60, -880], [20, -850], [90, -885], [150, -855], [205, -870]]; const n = Math.max(1, Math.ceil(pts.length * clamp(crack))); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
  ctx.restore();
  return [x, y - 1080 * s];
}
/** Lanka skyline by day: sky, two side palaces, the golden wall low */
function lankaDay(seed, t, o = {}) { skyPage(seed, o.sky || '#EBCB98'); cloud(200 + Math.sin(t * 0.4) * 20, 330, 0.7, 0.85); cloud(900, 250, 0.6, 0.85); palace(120, o.py ?? 1300, 0.55, 1); palace(980, (o.py ?? 1300) + 20, 0.5, 1); }
/** a small rakshasa hanging from a point (hands up) */
function hanger(i, hx, hy, h, t, sw = 0) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.sin(t * 6 + i) * 0.12 + sw); person({ ...GUARD, robe: RAKS(i).robe, x: -10 * h / 260, y: h * 1.02, h, arm: 178, back: 172 }); horns(-10 * h / 260, h * 1.02, h, 1); ctx.restore(); }
/** a rakshasa tumbling down (p 0..1 from y0 to y1) */
function tumbler(i, x0, y0, x1, y1, p, h) { if (p <= 0) return; const k = clamp(p); ctx.save(); ctx.translate(lerp(x0, x1, k), lerp(y0, y1, k * k)); ctx.rotate((i % 2 ? 1 : -1) * k * 2.4); person({ ...GUARD, robe: RAKS(i).robe, x: 0, y: h * 0.5, h, arm: 150, back: 140 }); ctx.restore(); }
/** dust puff where something lands */
function dust(x, y, p, s = 1) { if (p <= 0 || p >= 1) return; ctx.save(); ctx.globalAlpha = clamp(1 - p); for (let i = -2; i <= 2; i++) cut(P_circ(x + i * 60 * s * (0.5 + p), y - 20 - Math.abs(i) * 6 - p * 40, (40 - Math.abs(i) * 6) * s * (0.6 + p)), '#CDBB94', { shadow: 0.2, edge: 2 }); ctx.restore(); }
/** a big ornate court seen head-on with Ravana's throne on the right */
function ravCourt(t) { court(); torches(t); }
function himPeak(x, y, s, t, brk = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const top = brk > 0 ? -620 : -880, tw = brk > 0 ? 200 : 90;
  cut(P_poly([[-520, 0], [-tw, top], [tw, top], [520, 0]]), '#B8B3AC'); cut(P_poly([[0, top], [tw, top], [520, 0], [120, 0]]), '#9E998F', { shadow: 0, edge: 0 });
  cut(P_poly([[-230, -420], [-160, -470], [-110, -440], [0, -500], [110, -440], [160, -470], [230, -420], [200, -620], [-200, -620]]), '#F4EFE2', { shadow: 0, edge: 0 });
  const k = eio(clamp(brk)); ctx.save(); ctx.translate(180 * k, 700 * k * k); ctx.rotate(0.8 * k); cut(P_poly([[-200, -620], [-90, -880], [90, -880], [200, -620]]), '#F4EFE2', { shadow: 0.4, edge: 4 }); ctx.restore();
  ctx.restore(); }


// ═════════════ RAVAN-SHAAP ADDITIONS ═════════════
const APSARA = { skin: '#E3B98F', robe: '#C9575A', trim: P.gold, head: 'bun', sari: true };
const RAMBHA = { skin: '#E3B98F', robe: '#2E7D6B', trim: P.gold, head: 'bun', sari: true };
const NALA = { skin: '#E0B070', robe: '#E0B23C', trim: P.crimson, head: 'crown', sash: P.royal };
const MAHAP = MINISTER(1);
/** a floating veil (dupatta) behind an apsara: two soft ribbons waving */
function veil(x, y, s, t, col = '#F2C7C0') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let k = 0; k < 2; k++) cut(() => { ctx.beginPath(); ctx.moveTo(0, k * 30); ctx.bezierCurveTo(-120, -40 + Math.sin(t * 3 + k) * 30, -220, 60 + Math.sin(t * 2.5 + k) * 40, -340, k * 40 + Math.sin(t * 3 + k) * 30); ctx.lineTo(-330, 30 + k * 40 + Math.sin(t * 3 + k) * 30); ctx.bezierCurveTo(-210, 100 + Math.sin(t * 2.5 + k) * 40, -110, 0 + Math.sin(t * 3 + k) * 30, 0, 40 + k * 30); ctx.closePath(); }, k ? col : '#F4E2B8', { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** an apsara gliding through the sky (tilted, veil streaming behind) */
function apsaraFly(x, y, h, t, o = {}) {
  const d = o.dir || 1, s = h / 640; glow(x, y - h * 0.4, h * 0.8, o.g ?? 0.55);
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4) * 10); ctx.scale(d, 1); ctx.rotate(rad(o.tilt ?? 28));
  veil(-20 * s, -420 * s, s * 1.1, t, o.veil);
  person({ ...(o.who || APSARA), x: 0, y: 0, h, arm: o.arm ?? 120, back: o.back ?? 150 });
  ctx.restore();
}
/** an apsara standing (o.cover = hands to face, o.namaste) */
function apsara(x, y, h, t, o = {}) { if (o.g) glow(x, y - h * 0.55, h * 0.7, o.g); person({ ...(o.who || APSARA), x, y, h, dir: o.dir || 1, arm: o.arm ?? 20, back: o.back ?? 15, bob: o.bob || 0 }); }
/** a lotus throne high in the sky: Brahma's abode */
function brahmaLok(x, y, s = 1, t = 0, g = 0.6) { glow(x, y - 200 * s, 520 * s, g * (0.85 + 0.15 * Math.sin(t * 2))); cloud(x - 160 * s, y + 40 * s, 0.9 * s); cloud(x + 170 * s, y + 50 * s, 0.8 * s); lotus(x, y, 1.6 * s); }
/** a golden crown that cracks and flies apart in n pieces; p 0..1 (0 whole, 0.15 cracks, then pieces drift out) */
function shardCrown(x, y, s, p, n, t = 0) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const crownPath = () => { ctx.beginPath(); ctx.moveTo(-180, 120); ctx.lineTo(-200, -120); ctx.lineTo(-100, -50); ctx.lineTo(0, -200); ctx.lineTo(100, -50); ctx.lineTo(200, -120); ctx.lineTo(180, 120); ctx.closePath(); };
  const crk = clamp(p / 0.2), fly = eo(clamp((p - 0.2) / 0.8));
  glow(0, 0, 360, 0.5 * (1 - fly));
  for (let i = 0; i < n; i++) {
    const a0 = i / n * TAU + 0.2, a1 = (i + 1) / n * TAU + 0.2, am = (a0 + a1) / 2;
    const dist = fly * (220 + rnd(i + 7) * 260), rot = fly * (rnd(i + 3) - 0.5) * 2.4;
    ctx.save(); ctx.translate(Math.cos(am) * dist, Math.sin(am) * dist + fly * fly * 120); ctx.rotate(rot); ctx.globalAlpha = 1 - fly * 0.35;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 400, a0, a1); ctx.closePath(); ctx.clip();
    cut(crownPath, P.gold, { shadow: 0.4, edge: 4 }); circle(0, -40, 30, P.crimson); circle(-110, 50, 18, '#2E7D6B'); circle(110, 50, 18, '#2E7D6B');
    ctx.restore();
  }
  if (crk > 0 && fly < 0.05) { ctx.strokeStyle = P.ink; ctx.lineWidth = 7; for (let i = 0; i < n; i++) { const a = i / n * TAU + 0.2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 230 * crk, Math.sin(a) * 230 * crk); ctx.stroke(); } }
  ctx.restore();
}
/** a calendar of twelve months; k 0..1 = months crossed */
function monthGrid(x, y, sc, k) {
  if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  cut(P_rr(-300, -310, 600, 560, 18), C.white, { shadow: 0.6, edge: 5 }); cut(P_rr(-300, -310, 600, 110, 18), P.crimson, { shadow: 0, edge: 0 });
  ctx.font = '800 64px NotoDeva'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText('१२ महीने', 0, -252);
  const n = Math.floor(12 * clamp(k));
  for (let i = 0; i < 12; i++) { const cx = -195 + (i % 4) * 130, cy = -120 + Math.floor(i / 4) * 120; cut(P_rr(cx - 52, cy - 44, 104, 88, 10), i < n ? P.gold : '#E8DFC8', { shadow: 0.2, edge: 2 }); ctx.font = '800 46px NotoDeva'; ctx.fillStyle = P.ink; ctx.fillText(HI(i + 1), cx, cy + 4); }
  ctx.restore();
}
/** a single blade of grass (the tinka Sita placed between herself and Ravana); g = glow */
function tinka(x, y, s = 1, g = 0, t = 0) { if (s <= 0.01) return; glow(x, y - 90 * s, 220 * s, g * (0.8 + 0.2 * Math.sin(t * 4))); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-6, -120, 30, -240); ctx.quadraticCurveTo(6, -120, 12, 0); ctx.closePath(); }, '#7E9A4A', { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** a glowing protective line on the ground between two people */
function barrierLine(x, y0, y1, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); glow(x, (y0 + y1) / 2, 260, 0.6 + 0.2 * Math.sin(t * 5)); ctx.strokeStyle = '#F2C85A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.setLineDash([30, 24]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); ctx.restore(); }
/** heavy chain links wrapping a figure at given heights; p 0..1 how many links have appeared */
function chains(x, y, h, p, t) { if (p <= 0) return; const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); let idx = 0; const tot = 3 * 9;
  for (const yy of [-430, -330, -200]) for (let i = 0; i < 9; i++) { if (idx++ / tot >= p) break; const lx = -200 + i * 50; ctx.save(); ctx.translate(lx, yy + Math.sin(i * 0.7) * 6); ctx.rotate(i % 2 ? Math.PI / 2 : 0); ctx.strokeStyle = '#5A5A62'; ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(0, 0, 30, 18, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = '#9A9AA4'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
/** a hand reaching (Ravana's arm only) that stops at x1 */
function stoppedHand(x0, y, x1, k, col = RAVANA.skin) { const x = lerp(x0, x1, eio(clamp(k))); cut(P_rr(Math.min(x0, x) - 10, y - 22, Math.abs(x - x0) + 20, 44, 22), col, { shadow: 0.4, edge: 3 }); cut(P_circ(x, y, 36), col, { shadow: 0.4, edge: 3 }); }
/** villagers chatting: two figures with speech dots */
function gossip(t, x = 540, y = 1560, h = 440) { villager(0, x - 220, y, h, { dir: 1, arm: 60 + Math.sin(t * 5) * 15 }); villager(1, x + 220, y, h * 0.94, { dir: -1, arm: 30 }); }


// ═════════════ SHURPANAKHA-PATI ADDITIONS ═════════════
const SHURPA = { skin: '#7A6656', robe: '#7A2E3A', trim: P.gold, head: 'queen', sari: true };
const VIDYUT = { skin: '#5E5468', robe: '#2E4A5E', trim: P.gold, head: 'crown', sash: '#6E8AA0' };
const KHARA = { skin: '#806A5A', robe: '#5A3A2A', trim: P.gold, head: 'crown', sash: P.crimson };
const DUSHANA = { skin: '#6E5A6A', robe: '#3E3550', trim: P.gold, head: 'none', sash: '#7A2E3A' };
const DANAVA = (i) => ({ skin: ['#5E5468', '#6E5A6A', '#4F4A5E'][i % 3], robe: ['#2E4A5E', '#3E3550', '#2A2230'][i % 3], trim: '#8E8676', head: 'none', sash: ['#6E8AA0', '#7A2E3A', '#5A5A62'][i % 3] });
/** Shurpanakha (rakshasi princess, crowned, horns) */
function shurpa(x, y, h, o = {}) { person({ ...SHURPA, x, y, h, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1, '#3E3550'); }
/** Vidyujjihva, lord of the Kalakeya danavas: crowned, a small gold lightning mark on the chest; a = alpha */
function vidyut(x, y, h, o = {}, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = clamp(a);
  person({ ...VIDYUT, x, y, h, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1, '#2A2230');
  const s = h / 640; ctx.save(); ctx.translate(x, y - 380 * s + (o.bob || 0)); ctx.scale(s, s); cut(P_poly([[-10, -50], [22, -50], [4, -8], [24, -8], [-16, 50], [-2, 4], [-22, 4]]), P.gold, { shadow: 0.3, edge: 2 }); ctx.restore();
  ctx.restore();
}
function khara(x, y, h, o = {}) { person({ ...KHARA, x, y, h, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1, '#3E3550'); }
function spear(hx, hy) { cut(P_rr(hx - 7, hy - 380, 14, 560, 6), '#6B4E32', { shadow: 0.4, edge: 3 }); cut(P_poly([[hx - 26, hy - 380], [hx, hy - 470], [hx + 26, hy - 380]]), '#B8B8B0', { shadow: 0.3, edge: 2 }); }
function dushana(x, y, h, o = {}) { person({ ...DUSHANA, x, y, h, arm: 40, hold: spear, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1, '#2A2230'); }
function danava(i, x, y, h, o = {}) { person({ ...DANAVA(i), x, y, h, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1, '#2A2230'); }
/** a small fallen crown lying on the ground */
function fallenCrown(x, y, s = 1, rot = 0.5) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_poly([[-58, 0], [-62, -80], [-30, -60], [0, -110], [30, -60], [62, -80], [58, 0]]), P.gold, { shadow: 0.5, edge: 4 }); circle(0, -45, 10, P.crimson); ctx.restore(); }
/** Ashmanagara, the stone city of the Kalakeyas: grey block walls and towers */
function stoneFort(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [tx, th] of [[-330, 520], [0, 640], [330, 520]]) { cut(P_rr(tx - 90, -th, 180, th, 4), P.stoneDark, { shadow: 0.4, edge: 4 }); for (let i = 0; i < 3; i++) cut(P_rr(tx - 90 + i * 66, -th - 50, 48, 54, 2), P.stoneDark, { shadow: 0.2, edge: 3 }); cut(P_rr(tx - 22, -th + 80, 44, 70, [22, 22, 0, 0]), '#2A2230', { shadow: 0, edge: 2 }); }
  cut(P_rr(-420, -360, 840, 360, 4), P.stone, { shadow: 0.5, edge: 4 });
  ctx.strokeStyle = 'rgba(62,44,30,0.35)'; ctx.lineWidth = 4; for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { ctx.strokeRect(-420 + c * 105 + (r % 2) * 52, -360 + r * 72, 105, 72); }
  cut(P_rr(-80, -230, 160, 230, [80, 80, 0, 0]), '#2A2230', { shadow: 0, edge: 3 });
  ctx.restore();
}
function rockyPage(seed, t, dark = 0.3) { skyPage(seed, '#CBB894'); cloud(220, 360, 0.7, 0.7); wash('#3E3550', dark); ground(1480, '#8E8676'); }
/** a ring of places joined by a crimson dashed loop; p = how far round; labels at four points */
function loopChart(cx, cy, r, p, labels, t, sc = 1) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
  ctx.strokeStyle = 'rgba(62,44,30,0.2)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  const a0 = -Math.PI / 2, a1 = a0 + TAU * clamp(p);
  if (p > 0.01) { ctx.save(); ctx.setLineDash([30, 20]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = P.crimson; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.stroke(); ctx.restore();
    const hx = Math.cos(a1) * r, hy = Math.sin(a1) * r, ang = a1 + Math.PI / 2; cut(P_poly([[hx + Math.cos(ang) * 44, hy + Math.sin(ang) * 44], [hx + Math.cos(ang + 2.4) * 40, hy + Math.sin(ang + 2.4) * 40], [hx + Math.cos(ang - 2.4) * 40, hy + Math.sin(ang - 2.4) * 40]]), P.crimson, { shadow: 0.4, edge: 3 }); }
  labels.forEach((lb, i) => { const a = a0 + i / labels.length * TAU, k = i / labels.length; const s = p >= k - 0.01 ? eob(clamp((p - k + 0.01) * 6)) : 0; K.slip(lb, Math.cos(a) * r, Math.sin(a) * r + 10, s, 0, 54); });
  ctx.restore();
}
function lankaHall(t) { court(); torches(t); }



// ═════════════ KAKASURA ADDITIONS ═════════════
const CROW = '#2A2A30', CROW2 = '#3E3E48', CROWB = '#5A5A62';
/** a crow; (x, y) = body centre. o = { dir, t, flap (0 still / 1 flying), peck 0..1, eye: 1 open / 0 closed (scar line), sit, glowA } */
function crow(x, y, s = 1, o = {}) {
  const d = o.dir || 1, t = o.t || 0, fl = o.flap ?? 0, pk = clamp(o.peck || 0);
  ctx.save(); ctx.globalAlpha = o.a ?? 1; ctx.translate(x, y); ctx.scale(s * d, s); ctx.rotate(o.rot || 0);
  if (o.glowA) glow(0, 0, 260, o.glowA);
  if (o.sit) { ctx.lineCap = 'round'; for (const lx of [-16, 18]) { ctx.strokeStyle = P.edge; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(lx, 30); ctx.lineTo(lx + 6, 110); ctx.stroke(); ctx.strokeStyle = CROWB; ctx.lineWidth = 8; ctx.stroke(); } }
  // tail
  cut(P_poly([[-80, -10], [-190, 20], [-180, 50], [-70, 30]]), CROW2, { shadow: 0.3, edge: 3 });
  // far wing (flying)
  const wa = fl > 0 ? Math.sin(t * 16) * 0.9 * fl : 0;
  if (fl > 0) { ctx.save(); ctx.translate(-10, -20); ctx.rotate(-0.4 - wa); cut(() => { ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(40, -170, 150, -190); ctx.quadraticCurveTo(80, -60, 60, 10); ctx.closePath(); }, CROW2, { shadow: 0.2, edge: 3 }); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 100, 58, -0.12, 0, TAU); }, CROW, { shadow: 0.5, edge: 4 });
  // head + beak (peck tilts the head forward/down)
  ctx.save(); ctx.translate(80, -40); ctx.rotate(pk * 0.6);
  cut(P_circ(20, -10, 46), CROW, { shadow: 0.4, edge: 4 });
  cut(P_poly([[52, -26], [128, -4], [52, 8]]), '#4A4A52', { shadow: 0.3, edge: 3 });
  if ((o.eye ?? 1) > 0.5) { circle(30, -22, 11, '#F4EFE2'); circle(33, -22, 6, P.ink); }
  else { ctx.strokeStyle = '#F4EFE2'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(20, -22); ctx.lineTo(42, -22); ctx.stroke(); }
  ctx.restore();
  // near wing
  ctx.save(); ctx.translate(-10, -10); ctx.rotate(fl > 0 ? -wa * 0.8 : 0.08);
  cut(() => { ctx.beginPath(); ctx.moveTo(-40, -10); ctx.quadraticCurveTo(30, fl > 0 ? -150 : -40, fl > 0 ? 130 : 90, fl > 0 ? -170 : 10); ctx.quadraticCurveTo(20, 40, -90, 30); ctx.closePath(); }, CROW2, { shadow: 0.3, edge: 3 });
  ctx.restore();
  ctx.restore();
}
/** big crow head close-up, side view; eye 1 open / 0 gone (closed line); glowEye highlights the eye */
function crowHead(x, y, s = 1, eye = 1, glowEye = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-260, 400); ctx.quadraticCurveTo(-300, 60, -120, -40); ctx.lineTo(60, 120); ctx.quadraticCurveTo(80, 300, 40, 400); ctx.closePath(); }, CROW2, { shadow: 0.4, edge: 5 });
  cut(P_circ(-40, -60, 200), CROW, { shadow: 0.5, edge: 5 });
  cut(P_poly([[110, -140], [420, -50], [110, 20]]), '#4A4A52', { shadow: 0.4, edge: 4 });
  ctx.strokeStyle = '#2A2A30'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(120, -55); ctx.lineTo(400, -50); ctx.stroke();
  if (glowEye > 0) glow(10, -110, 160, glowEye * (0.7 + 0.3 * Math.sin(t * 8)));
  if (eye > 0.5) { circle(10, -110, 40, '#F4EFE2'); circle(20, -110, 22, P.ink); circle(26, -118, 7, '#F4EFE2'); }
  else { ctx.strokeStyle = '#F4EFE2'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-30, -108); ctx.quadraticCurveTo(10, -90, 50, -108); ctx.stroke(); }
  ctx.restore();
}
/** Rama's ring (mudrika): gold band with a crimson stone, seen at an angle */
function mudrika(x, y, s = 1, g = 0, t = 0) { if (s <= 0.01) return; if (g > 0) glow(x, y, 160 * s, g * (0.8 + 0.2 * Math.sin(t * 5))); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 22; ctx.strokeStyle = P.edge; ctx.beginPath(); ctx.ellipse(0, 20, 62, 46, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#E0B23C'; ctx.stroke(); cut(P_rr(-26, -48, 52, 40, 10), '#C8952F', { shadow: 0.3, edge: 3 }); cut(P_circ(0, -34, 20), P.crimson, { shadow: 0.3, edge: 2 }); circle(-6, -40, 6, '#F4C0B8'); ctx.restore(); }
/** the chudamani: a round gold hair jewel with a glowing gem */
function chudamani(x, y, s = 1, g = 0, t = 0) { if (s <= 0.01) return; if (g > 0) glow(x, y, 220 * s, g * (0.8 + 0.2 * Math.sin(t * 5))); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cut(P_circ(Math.cos(a) * 70, Math.sin(a) * 70, 18), '#F4EFE2', { shadow: 0.2, edge: 2 }); } cut(P_circ(0, 0, 58), '#E0B23C', { shadow: 0.4, edge: 4 }); cut(P_circ(0, 0, 36), P.crimson, { shadow: 0.3, edge: 3 }); circle(-10, -12, 10, '#F4C0B8'); ctx.restore(); }
/** the blazing blade of grass turned into the Brahmastra: points along rot, gold glow, sparks trailing behind */
function fireTinka(x, y, s = 1, rot = 0, t = 0, trail = 1) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (trail > 0) { ctx.save(); ctx.globalAlpha = clamp(trail); for (let i = 0; i < 9; i++) { const k = i / 9; circle(-120 - k * 420, Math.sin(t * 22 + i) * 16, 24 * (1 - k), `rgba(242,${170 + i * 6},70,${0.85 * (1 - k)})`); } ctx.restore(); }
  glow(0, 0, 230, 0.85 + 0.15 * Math.sin(t * 9));
  ctx.save(); ctx.rotate(Math.PI / 2); tinka(0, 120, 1, 0, t); ctx.restore();
  ctx.save(); ctx.translate(130, 0); ctx.rotate(Math.PI / 2); ctx.scale(0.35, 0.35); flame(0, 0, 1, t); ctx.restore();
  ctx.restore();
}
/** the kusha mat (asana) Rama rests on */
function kushaMat(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-260, -24, 520, 34, 10), '#B9A060', { shadow: 0.4, edge: 3 }); ctx.strokeStyle = '#8A7A3A'; ctx.lineWidth = 4; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(-250 + i * 33, -20); ctx.lineTo(-240 + i * 33, 6); ctx.stroke(); } ctx.restore(); }
/** Chitrakuta: green hills with the Mandakini in front */
function chitrakoot(seed, t, dark = 0) { skyPage(seed, '#E2D7AE'); cloud(240, 330, 0.7, 0.8); cloud(860, 260, 0.6, 0.8); mountain(300, 1150, 0.75, '#8FA07A', '#7A8A66'); mountain(800, 1150, 0.95, '#9AAA84', '#7A8A66'); forestTree(120, 1100, 0.45); forestTree(960, 1100, 0.5); river(t, 1120, 1330, dark); }
/** the forest glade by the river where they rest */
function glade(seed, t, dark = 0) { skyPage(seed, '#E2D7AE'); cloud(220, 330, 0.7, 0.8); mountain(820, 1080, 0.7, '#8FA07A', '#7A8A66'); forestTree(130, 1120, 0.6); forestTree(960, 1120, 0.55); cut(P_rr(-300, 1080, W + 600, 1000, 0), '#A8A870', { shadow: 0.4, edge: 4 }); grass(1500); wash(C.dusk, dark); }
/** Sita seated on a low rock; Rama asleep with his head in her lap. wake 0..1: at 0.5 Rama is up, standing at right */
function lapScene(x, y, h, t, o = {}) {
  const wk = clamp(o.wake || 0), hr = h * 0.85;
  kushaMat(x + h * 0.55, y + 8, h / 560);
  if (wk < 0.5) { ctx.save(); ctx.translate(0, Math.sin(t * 2.4) * 4 - wk * 30); sleeper({ ...RAMA, halo: 0.4 }, x + h * 0.1 + 0.29 * hr, y - h * 0.13, hr); ctx.restore(); }
  sitaSeated(x, y, h * 0.75, t, { arm: o.sitaArm ?? 40, back: 15, lean: o.lean ?? 4, halo: 0.4 });
  if (wk >= 0.5) popAt(x + h * 0.95, y, eob(clamp((wk - 0.5) * 2)), () => person({ ...RAMA, x: x + h * 0.95, y: y + 20, h: hr, dir: -1, arm: o.ramArm ?? 30, back: 10, halo: o.halo ?? 0.6, hold: o.ramHold }));
  if ((o.z ?? 1) > 0 && wk < 0.2) zzz(x + h * 0.5, y - h * 0.35, h / 900, t, (o.z ?? 1) * (1 - wk * 5));
}
/** Rama standing, angry: red glow behind */
function angryRama(x, y, h, t, o = {}) { glow(x, y - h * 0.55, h * 0.8, (o.g ?? 0.6) * (0.8 + 0.2 * Math.sin(t * 6)), '200,60,50'); person({ ...RAMA, x, y, h, halo: o.halo ?? 0.6, arm: o.arm ?? 20, back: o.back ?? 10, dir: o.dir || 1, hold: o.hold, finger: o.finger }); }
/** a refusing figure: wrapper that draws fn then a crimson cross over it once p > 0 */
function refusal(x, y, s, p, fn) { fn(); if (p > 0) crossOut(x, y, p, s); }
/** the Ashoka grove scene: Sita seated (left) under the tree, Hanuman (right) small and bowing */
function vatikaScene(seed, t, o = {}) { vatikaPage(seed, t); ashokaTree(220, 1470, 0.95, t); sitaSeated(o.sx ?? 330, 1560, o.sh ?? 520, t, { arm: o.sitaArm ?? 25, back: 15, hold: o.sitaHold, halo: 0.5 }); }
const NO_HANU = (x, y, h, t, o = {}) => smallHanu(x, y, h, t, { dir: -1, ...o });
const PARASHU = { skin: '#C99468', robe: '#C8702F', trim: P.gold, head: 'jata', beard: true, sash: '#EFE6D0', band: P.crimson };
function parashu(hx, hy, s = 1, rot = -0.35) { if (s <= 0) return; ctx.save(); ctx.translate(hx, hy); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-10, -380, 20, 440, 8), '#6B4E32', { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.moveTo(6, -370); ctx.lineTo(-20, -380); ctx.quadraticCurveTo(-150, -420, -175, -300); ctx.quadraticCurveTo(-110, -300, -20, -270); ctx.lineTo(6, -280); ctx.closePath(); }, '#B8B8B0', { shadow: 0.5, edge: 4 }); ctx.strokeStyle = '#EDEDE6'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-168, -305); ctx.quadraticCurveTo(-160, -395, -40, -372); ctx.stroke(); circle(0, -325, 12, P.gold); ctx.restore(); }
function parashuram(x, y, h, o = {}) { person({ ...PARASHU, x, y, h, dir: o.dir || 1, halo: o.halo ?? 0, arm: o.arm ?? 25, back: o.back ?? 160, bob: o.bob || 0, holdBack: o.axe === false ? null : (hx, hy) => parashu(hx, hy + 40, 0.9, 0.1), hold: o.hold === undefined ? (hx, hy) => vBow(hx, hy, 0.5, Math.PI, { g: o.g || 0 }) : o.hold }); }

// ═════════════ KARTAVIRYA ADDITIONS ═════════════
const ARJ = { skin: '#D6A57A', robe: '#2E7D6B', trim: P.gold, head: 'crown', sash: P.crimson };
const QUEEN = (i) => ({ skin: ['#E3B98F', '#D6A57A', '#E0B070'][i % 3], robe: [P.crimson, '#C8702F', P.royal][i % 3], trim: P.gold, head: 'bun', sari: true });
const PULASTYA = { skin: '#D6A57A', robe: '#EFE6D0', trim: P.gold, head: 'sage', sash: '#C8702F' };
const PRAHASTA = { skin: '#6E5A6A', robe: '#3E3550', trim: P.gold, head: 'none', sash: '#7A2E3A' };
/** a fan of extra arms behind a figure (same transform as person); spread 0..1 unfolds them */
function armFan(x, y, h, dir, spread, t, o = {}) {
  if (spread <= 0) return; const s = h / 640, n = o.n ?? 7, lo = o.lo ?? 25, hi = o.hi ?? 165;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  for (const side of [-1, 1]) for (let i = n - 1; i >= 0; i--) { const k = n > 1 ? i / (n - 1) : 0.5; const deg = lerp(10, lerp(lo, hi, k), eo(clamp(spread))) + Math.sin(t * 3 + i * 0.9 + side) * (o.wave ?? 4); arm(side * 30, -440, side * deg, o.skin || ARJ.skin, o.len ?? 230); }
  ctx.restore();
}
/** Kartavirya Arjuna: crowned king with a fan of arms behind him */
function sahasra(x, y, h, t, o = {}) {
  const d = o.dir || 1, b = o.bob || 0;
  if (o.glowA) glow(x, y - h * 0.55, h * 0.9, o.glowA);
  armFan(x, y + b, h, d, o.spread ?? 1, t, o.fan || {});
  person({ ...ARJ, x, y, h, dir: d, bob: b, halo: o.halo ?? 0, arm: o.arm ?? 25, back: o.back ?? 15, hold: o.hold, holdBack: o.holdBack });
}
/** a golden Shiva-linga on its base; g = glow */
function shivling(x, y, s = 1, g = 0, t = 0) {
  if (s <= 0) return; glow(x, y - 110 * s, 240 * s, g * (0.8 + 0.2 * Math.sin(t * 5)));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -20, 150, 42, 0, 0, TAU); ctx.rect(130, -40, 70, 28); }, '#C8952F', { shadow: 0.5, edge: 4 });
  cut(P_rr(-58, -210, 116, 196, [58, 58, 4, 4]), P.gold, { shadow: 0.4, edge: 4 });
  ctx.strokeStyle = '#F4EFE2'; ctx.lineWidth = 7; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-40, -150 + i * 20); ctx.lineTo(40, -150 + i * 20); ctx.stroke(); } circle(0, -130, 9, P.crimson);
  ctx.restore();
}
/** water drawn OVER figures (they stand in the river): from y down to y1, between x0 and x1 */
function waterOver(t, y, y1 = 1440, x0 = -300, x1 = W + 300) {
  cut(() => { ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y); for (let x = x0; x <= x1; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.02 + t * 3) * 8); ctx.lineTo(x1, y1); ctx.closePath(); }, WATER[0], { shadow: 0.3, edge: 3 });
  ctx.strokeStyle = 'rgba(244,239,226,0.6)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let k = 0; k < 6; k++) { const xx = x0 + ((k * 230 + t * 50) % Math.max(1, x1 - x0)); ctx.beginPath(); ctx.moveTo(xx, y + 40); ctx.quadraticCurveTo(xx + 35, y + 30, xx + 70, y + 40); ctx.stroke(); }
}
/** white chevrons drifting along the river: dir +1 = to the right, a = alpha, sp = speed */
function flowArrows(y, t, dir, a = 1, sp = 1, x0 = 60, x1 = 1020) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.strokeStyle = '#F4EFE2'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let k = 0; k < 4; k++) { let f = (k / 4 + t * 0.3 * sp) % 1; if (dir < 0) f = 1 - f; const x = lerp(x0, x1, f); ctx.beginPath(); ctx.moveTo(x - dir * 30, y - 34); ctx.lineTo(x + dir * 20, y); ctx.lineTo(x - dir * 30, y + 34); ctx.stroke(); }
  ctx.restore();
}
/** a raised wall of held-back water on the upstream side of x (to the left), height hh */
function waterWall(x, y, hh, t) { if (hh <= 2) return; cut(() => { ctx.beginPath(); ctx.moveTo(-300, y + 40); ctx.lineTo(-300, y - hh * 0.6); for (let xx = -300; xx <= x; xx += 30) ctx.lineTo(xx, y - hh * (0.6 + 0.4 * (xx + 300) / (x + 300)) + Math.sin(xx * 0.03 + t * 4) * 10); ctx.lineTo(x + 40, y + 40); ctx.closePath(); }, WATER[3], { shadow: 0.5, edge: 4 }); }
/** flower petals floating on water, drifting by dx */
function floatPetals(x, y, dx, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 9; i++) ell(x + dx * (0.6 + 0.4 * rnd(i + 4)) + (i % 3) * 40 - 40, y + Math.floor(i / 3) * 26 + Math.sin(t * 3 + i) * 6, 16, 10, [C.saffron, P.gold, P.crimson][i % 3], i); ctx.restore(); }
/** gold noose loops tightening around a figure; p 0..1 */
function noose(x, y, h, p, t) { if (p <= 0) return; const s = h / 640; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#C8952F'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  [-430, -320, -200].forEach((yy, i) => { const k = clamp(p * 3 - i); if (k <= 0) return; ctx.beginPath(); ctx.ellipse(0, yy, 150 - 20 * k, 34, 0, 0, TAU * k); ctx.stroke(); ctx.strokeStyle = '#F2C85A'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = '#C8952F'; ctx.lineWidth = 16; });
  ctx.restore(); }
/** a stone pillar */
function pillar(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-60, -760, 120, 760, 6), P.stone, { shadow: 0.5, edge: 4 }); cut(P_rr(-90, -790, 180, 50, 6), P.stoneDark, { shadow: 0.3, edge: 3 }); cut(P_rr(-90, -40, 180, 40, 6), P.stoneDark, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** the Narmada with the far bank (optionally Mahishmati on it) */
function narmada(seed, t, o = {}) { skyPage(seed, o.sky || '#E6D6A8'); cloud(240 + Math.sin(t * 0.4) * 20, 340, 0.7, 0.8); cloud(860, 260, 0.6, 0.8); if (o.city) palace(o.cx ?? 540, (o.y0 ?? 1120) - 10, o.cs ?? 0.55, 1); else { forestTree(140, (o.y0 ?? 1120) - 30, 0.45); forestTree(940, (o.y0 ?? 1120) - 30, 0.5); } river(t, o.y0 ?? 1120, o.y1 ?? 1420, o.dark || 0); }
function mahishmati(seed, t, o = {}) { skyPage(seed, '#E9D6A8'); cloud(240, 360, 0.7, 0.8); cloud(860, 300, 0.6, 0.8); gopuram(150, 1300, 0.6, t); gopuram(930, 1300, 0.6, t); palace(540, 1300, 0.85, 1); ground(1300, '#C9B07E'); }
/** a flying news scroll */
function scrollFly(x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 5) * 10); ctx.rotate(Math.sin(t * 3) * 0.1); ctx.scale(s, s); glow(0, 0, 160, 0.5); cut(P_rr(-110, -70, 220, 140, 8), '#EFE2BE', { shadow: 0.5, edge: 4 }); for (const k of [-1, 1]) cut(P_rr(k * 120 - 14, -84, 28, 168, 12), '#B07A3A', { shadow: 0.3, edge: 3 }); ctx.strokeStyle = 'rgba(62,44,30,0.6)'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-80, -30 + i * 30); ctx.lineTo(80, -30 + i * 30); ctx.stroke(); } ctx.restore(); }

// ═════════════ MARICHA ADDITIONS ═════════════
const MARI = { skin: '#6E5A6A', robe: '#7A2E3A', trim: P.gold, head: 'none', sash: '#3E3550' };
const MARI_T = { skin: '#6E5A6A', robe: '#C9A86A', trim: '#8A6A48', head: 'jata', sash: '#8A6A48', band: '#C8702F' };
/** Maricha the horned rakshasa; o.tap = in his ascetic clothes; o.shiver trembles him */
function mari(x, y, h, t, o = {}) {
  const dx = o.shiver ? Math.sin(t * 55) * 7 * o.shiver : 0;
  person({ ...(o.tap ? MARI_T : MARI), x: x + dx, y, h, arm: o.arm ?? 20, back: o.back ?? 15, dir: o.dir || 1, bob: o.bob || 0, hold: o.hold }); horns(x + dx, y + (o.bob || 0), h, o.dir || 1, '#2A2230');
}
/** Maricha turned by rot (deg) around his middle, for flying and falling */
function mariFly(x, y, h, t, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rad(rot)); mari(0, h * 0.45, h, t, { arm: 130, back: 150 }); ctx.restore(); }
/** a seated ascetic Maricha */
function mariSit(x, y, h, t, o = {}) { const dx = (o.shiver || 0) * Math.sin(t * 55) * 6; seatedBoy(x + dx, y, h, t, { c: MARI_T, halo: 0, arm: o.arm ?? 70, back: o.back ?? 60, dir: o.dir || 1 }); horns(x + dx, y + h * 0.2, h, o.dir || 1, '#2A2230'); }
/** the dark, sharp-horned deer facing right (Maricha's first deer form); run 0/1 gallops */
function hornDeer(x, y, s, t, run = 0, dir = 1) {
  ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(t * 9)) * 26 * run * s); ctx.scale(s * dir, s); const col = '#6B4A3A', dk = '#4F3428';
  for (const [lx, k] of [[-90, 1], [-60, -1], [70, 1], [100, -1]]) { ctx.save(); ctx.translate(lx, -150); ctx.rotate(run ? Math.sin(t * 9 + k) * 0.6 : 0); cut(P_rr(-12, 0, 24, 150, 8), k < 0 ? dk : col, { shadow: 0.4, edge: 3 }); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -205, 145, 68, 0, 0, TAU); }, col);
  cut(P_poly([[85, -235], [145, -350], [195, -340], [140, -205]]), col, { shadow: 0.3, edge: 3 });
  for (const k of [0, 1]) cut(P_poly([[165 + k * 22, -375], [215 + k * 34, -520], [190 + k * 22, -368]]), '#D8CAA8', { shadow: 0.4, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(195, -355, 58, 31, 0.4, 0, TAU); }, col, { shadow: 0.3, edge: 3 });
  circle(208, -364, 8, P.crimson); cut(P_poly([[-138, -220], [-180, -250], [-150, -200]]), dk, { shadow: 0.2, edge: 2 }); ctx.restore();
}
/** Rama with his bow raised toward dir */
function ramaAim(x, y, h, dir = 1, draw = 0, o = {}) { person({ ...(o.boy ? BOY_R : RAMA), x, y, h, dir, halo: o.halo ?? 0.8, arm: 90, back: 60, hold: (hx, hy) => bow(hx + 60, hy, 1, draw) }); }
/** a big letter tile */
function tile(text, x, y, s, size = 300, col = P.crimson, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); glow(0, 0, 330, 0.6); cut(P_rr(-190, -190, 380, 380, 30), '#EFE2BE', { shadow: 0.8, edge: 7 }); bigText(text, 0, 72, size, col); ctx.restore(); }
/** a cut gem */
function gem(x, y, s, t) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, 0, 220, 0.7); cut(P_poly([[-90, -30], [-50, -80], [50, -80], [90, -30], [0, 100]]), '#B8324A', { shadow: 0.6, edge: 5 }); cut(P_poly([[-90, -30], [-30, -30], [0, 100]]), '#8E2238', { shadow: 0, edge: 0 }); cut(P_poly([[-30, -30], [30, -30], [0, 100]]), '#D9576A', { shadow: 0, edge: 0 }); ctx.restore(); sparkles(x, y, 150 * s, t, 0.8); }
/** a forest tree with a ghostly bow-bearing Rama in front of its trunk; a = his alpha */
function ramaTree(x, y, s, t, a, dir = 1) { forestTree(x, y, s); if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a) * 0.9; ramaAim(x, y + 20, 430 * s, dir, 0.3); ctx.restore(); }
/** the sacrifice ground of Vishwamitra: forest, hut, altar at (ax, 1500) */
function yagya(seed, t, ax = 540, s = 1) { vanPage(seed); forestTree(80, 1440, 0.8); forestTree(1010, 1440, 0.85); kuti(860, 1400, 0.75); vedi(ax, 1540, s, t); }

// ═════════════ TRISHANKU ADDITIONS ═════════════
const TRI = { skin: P.skin, robe: P.green, trim: P.gold, head: 'crown', sash: P.crimson };
const TRI_DARK = '#8C7058', IRON = '#5E646E';
/** King Trishanku standing on (x, y); iron 0..1 = the curse (darker, gold ornaments turned to iron); all options of person() */
function tri(x, y, h, o = {}) {
  const k = clamp(o.iron || 0), it = { ...TRI, ...(k > 0.5 ? { skin: TRI_DARK, robe: '#4A4650', trim: IRON, sash: '#6B4E32' } : {}) };
  person({ ...it, ...o, x, y, h }); if (k <= 0.5) return;
  const s = h / 640; ctx.save(); ctx.translate(x, y + (o.bob || 0)); ctx.scale(s * (o.dir || 1), s);
  ctx.beginPath(); ctx.arc(0, -470, 55, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = IRON; ctx.lineWidth = 12; ctx.stroke();
  cut(P_poly([[-58, -580], [-62, -660], [-30, -640], [0, -700], [30, -640], [62, -660], [58, -580]]), IRON, { shadow: 0.5, edge: 4 }); circle(0, -625, 10, '#2E3238');
  rr(15, -400, 30, 14, 5); ctx.fillStyle = IRON; ctx.fill(); ctx.restore();
}
/** Trishanku turned by rot degrees around his middle (180 = head down); (x, y) = his middle */
function triFly(x, y, h, rot, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rad(rot)); tri(0, h * 0.5, h, o); ctx.restore(); }
/** a paper star */
function nstar(x, y, r, t = 0, a = 1) { if (r <= 0.5 || a <= 0) return; glow(x, y, r * 3.2, a * (0.55 + 0.2 * Math.sin(t * 5 + x))); ctx.save(); ctx.globalAlpha = clamp(a); const pts = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? r * 0.45 : r, g = i / 10 * TAU - Math.PI / 2; pts.push([x + Math.cos(g) * q, y + Math.sin(g) * q]); } cut(P_poly(pts), '#F2C85A', { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** stars popping in one by one (p 0..1), joined by a thread */
function nconstel(pts, p, t, r = 34, joined = 1) {
  const n = pts.length, k = p * n; ctx.save(); ctx.strokeStyle = 'rgba(244,239,226,0.65)'; ctx.lineWidth = 6; ctx.setLineDash([14, 12]);
  if (joined) for (let i = 1; i < n; i++) { const q = clamp(k - i); if (q > 0) { ctx.beginPath(); ctx.moveTo(...pts[i - 1]); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], q), lerp(pts[i - 1][1], pts[i][1], q)); ctx.stroke(); } }
  ctx.restore(); pts.forEach(([x, y], i) => nstar(x, y, r * eob(clamp(k - i)), t));
}
const SEVEN = [[170, 700], [330, 620], [480, 680], [610, 790], [640, 960], [860, 980], [880, 800]];
/** Vishwamitra casting toward the sky */
function vishCast(x, y, h, t, o = {}) { if (o.rage) glow(x, y - h * 0.6, h * 0.8, o.rage * (0.6 + 0.2 * Math.sin(t * 9)), '217,96,46'); person({ ...VISHWA, x, y, h, halo: 0.7, arm: 150, back: 20, ...o }); }
function nightLand(seed, t, y = 1480) { nightPage(seed, t); ground(y, '#2E2A38'); }
/** a jewel ring (necklace) and bangle close-up, k 0 gold → 1 iron, wiped from the left */
function jewels(x, y, s, k, t) {
  const drawAll = (c, c2, gm) => { ctx.strokeStyle = P.edge; ctx.lineWidth = 62; ctx.beginPath(); ctx.arc(0, -120, 260, 0.08 * Math.PI, 0.92 * Math.PI); ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 48; ctx.stroke();
    for (let i = 0; i < 7; i++) { const a = (0.16 + i * 0.1133) * Math.PI; cut(P_circ(Math.cos(a) * 260, -120 + Math.sin(a) * 260, 34), c2, { shadow: 0.3, edge: 4 }); circle(Math.cos(a) * 260, -120 + Math.sin(a) * 260, 14, gm); }
    for (const bx of [-190, 190]) { ctx.strokeStyle = P.edge; ctx.lineWidth = 52; ctx.beginPath(); ctx.ellipse(bx, 330, 120, 62, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 40; ctx.stroke(); } };
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, 60, 460, 0.7 * (1 - k)); drawAll(P.gold, '#C8952F', P.crimson);
  if (k > 0) { ctx.beginPath(); ctx.rect(-400, -300, 800 * k, 800); ctx.clip(); drawAll(IRON, '#474C55', '#2E3238'); }
  ctx.restore(); sparkles(x, y, 330 * s, t, 1 - k);
}
/** heaven in the clouds: a small gold palace on a cloud */
function skyHeaven(x, y, s, t) { glow(x, y - 120 * s, 420 * s, 0.7); gopuram(x, y, 0.55 * s, t); cloud(x - 130 * s, y + 10 * s, 1.0 * s); cloud(x + 130 * s, y + 20 * s, 1.0 * s); cloud(x, y + 45 * s, 1.1 * s); }
const son = (i, x, y, h, o = {}) => person({ ...SAGE, robe: ['#EFE6D0', '#C8702F', '#E0D2B0'][i % 3], head: 'jata', band: P.crimson, x, y, h, ...o });

// ═════════════ SHRAVAN KUMAR ADDITIONS ═════════════
const MUNI = { skin: '#D6A57A', robe: '#C8702F', trim: '#5A4028', head: 'jata', sash: '#A85A28', band: '#6B4E32' };
const PITA = { ...SAGE, robe: '#E0D2B0', sash: '#A85A28' };
const MATA = { skin: '#D6A57A', robe: '#EFE6D0', trim: '#A85A28', head: 'none', sari: true };
const YUVA = { skin: P.skin, robe: P.wine, trim: P.gold, head: 'crown', sash: P.gold };
/** a big clay water pitcher standing on (x, y); rot tips it */
function ghada(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-42, -205); ctx.lineTo(42, -205); ctx.lineTo(34, -172); ctx.bezierCurveTo(135, -150, 120, 0, 0, 0); ctx.bezierCurveTo(-120, 0, -135, -150, -34, -172); ctx.closePath(); }, '#B8683A', { shadow: 0.5, edge: 4 });
  cut(P_rr(-54, -222, 108, 24, 10), '#9A5230', { shadow: 0.3, edge: 3 });
  ctx.strokeStyle = '#EAD3A0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-88, -112); ctx.quadraticCurveTo(0, -84, 88, -112); ctx.stroke(); for (let i = -2; i <= 2; i++) circle(i * 32, -78 + Math.abs(i) * 5, 6, '#EAD3A0'); ctx.restore();
}
/** the mother: white hair and the sari drawn over her head */
function mata(x, y, h, o = {}) {
  person({ ...MATA, x, y, h, ...o }); const s = h / 640; ctx.save(); ctx.translate(x, y + (o.bob || 0)); ctx.scale(s * (o.dir || 1), s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-78, -455); ctx.bezierCurveTo(-110, -560, -70, -640, 10, -622); ctx.quadraticCurveTo(48, -612, 58, -575); ctx.quadraticCurveTo(0, -590, -22, -540); ctx.quadraticCurveTo(-34, -490, -30, -455); ctx.closePath(); }, '#EFE6D0', { shadow: 0.4, edge: 4 });
  ctx.strokeStyle = '#A85A28'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(58, -575); ctx.quadraticCurveTo(0, -590, -22, -540); ctx.quadraticCurveTo(-34, -490, -30, -455); ctx.stroke(); ctx.restore();
}
/** anyone seated on a mat: fn(x, y, h, o) draws the standing figure */
function seatedAs(fn, robe, x, y, h, o = {}) {
  mat(x, y + 14, h / 330); ctx.save(); ctx.beginPath(); ctx.rect(x - h, y - h * 1.3, h * 2, h * 1.28); ctx.clip(); fn(x, y + h * 0.2, h, o); ctx.restore();
  cut(() => { ctx.beginPath(); ctx.ellipse(x, y, h * 0.3, h * 0.08, 0, 0, TAU); }, robe, { shadow: 0.5, edge: 4 });
}
const pita = (x, y, h, o = {}) => person({ ...PITA, x, y, h, ...o });
const sitPita = (x, y, h, o) => seatedAs(pita, PITA.robe, x, y, h, o), sitMata = (x, y, h, o) => seatedAs(mata, MATA.robe, x, y, h, o);
/** the young prince with a bow; draw > 0 puts an arrow on it */
function yuva(x, y, h, o = {}) { person({ ...YUVA, x, y, h, arm: 90, back: 30, hold: o.nobow ? null : (hx, hy) => { bow(hx, hy, 0.85, o.draw || 0); if (o.draw) arrowShaft(hx - 40 - o.draw * 45, hy, 0.95); }, ...o }); }
/** river reeds in a clump, swaying; shakeK adds a rustle */
function reeds(x, y, s, t, k = 0, dark = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 13; i++) { const bx = -150 + i * 25, hh = 260 + rnd(i + 3) * 190, sw = Math.sin(t * (2 + k * 16) + i) * (14 + k * 26) + (i - 6) * 7; ctx.lineCap = 'round'; ctx.strokeStyle = P.edge; ctx.lineWidth = 17; const g = () => { ctx.beginPath(); ctx.moveTo(bx, 0); ctx.quadraticCurveTo(bx, -hh * 0.6, bx + sw, -hh); ctx.stroke(); }; if (!dark) g(); ctx.strokeStyle = dark ? ['#27352F', '#30413A'][i % 2] : ['#5C7440', '#6F8A4A'][i % 2]; ctx.lineWidth = 11; g(); if (i % 3 === 0) ell(bx + sw, -hh - 22, 11, 36, dark ? '#4A3B30' : '#8A5A34'); } ctx.restore();
}
function rainfall(t, a = 1, n = 90) { ctx.save(); ctx.globalAlpha = clamp(a); ctx.strokeStyle = '#A9C3D2'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < n; i++) { const k = (t * 1.7 + rnd(i + 11)) % 1, x = rnd(i) * 1250 - 60 - k * 60, y = -100 + k * 1700; ctx.moveTo(x, y); ctx.lineTo(x - 13, y + 58); } ctx.stroke(); ctx.restore(); }
/** the Sarayu at night */
function sarayuNight(seed, t, o = {}) { nightPage(seed, t); if (o.moon !== 0) moon(860, 520, 62); forestTree(100, 1090, 0.45); forestTree(960, 1090, 0.5); river(t, 1120, 1400, 0.38); }
/** the kanwar: a carrier with a pole and a parent in each basket */
function kanwar(x, y, h, t, walk = 1, o = {}) {
  const b = -Math.abs(Math.sin(t * 7)) * 9 * walk, s = h / 640; ctx.save(); ctx.translate(x, y + b); ctx.scale(s, s);
  const sw = Math.sin(t * 3.5) * 0.05 * walk;
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 300, -475); ctx.rotate(sw * k); ctx.strokeStyle = '#6B4E32'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, 330); ctx.moveTo(0, 0); ctx.lineTo(120, 330); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(-200, -80, 400, 415); ctx.clip(); (k < 0 ? mata : pita)(0, 430, 400, { arm: 60, back: 50, dir: 1 }); ctx.restore();
    cut(() => { ctx.beginPath(); ctx.moveTo(-140, 310); ctx.lineTo(140, 310); ctx.quadraticCurveTo(110, 430, 0, 430); ctx.quadraticCurveTo(-110, 430, -140, 310); ctx.closePath(); }, '#B9925A', { shadow: 0.5, edge: 4 }); ctx.strokeStyle = '#7A5A34'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-125 + i * 14, 340 + i * 27); ctx.lineTo(125 - i * 14, 340 + i * 27); ctx.stroke(); } ctx.restore(); }
  person({ ...MUNI, x: 0, y: 0, h: 640, arm: 150, back: 150, halo: o.halo || 0 }); cut(P_rr(-335, -492, 670, 20, 9), '#8A6A48', { shadow: 0.5, edge: 4 }); ctx.restore();
}
/** an open manuscript page with lines of text (ink strokes) and a gap for a name */
function namePage(x, y, s, name, p, t) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-370, -230, 740, 460, 12), '#EFE2BE', { shadow: 0.6, edge: 5 }); ctx.strokeStyle = 'rgba(62,44,30,0.5)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const yy of [-165, -115, 125, 175]) { ctx.beginPath(); for (let i = 0; i < 7; i++) { ctx.moveTo(-310 + i * 92, yy); ctx.lineTo(-250 + i * 92 + (i % 3) * 7, yy); } ctx.stroke(); }
  ctx.setLineDash([18, 13]); ctx.strokeStyle = P.crimson; ctx.lineWidth = 6; ctx.strokeRect(-280, -70, 560, 140); ctx.setLineDash([]); if (name && p > 0) bigText(name, 0, 0, 92, P.crimson, p); ctx.restore();
}
const DARK = '#2E2A38';
function chamber(seed, t) { nightPage(seed, t); wash('#4A2F3A', 0.35); for (const x of [90, 990]) { cut(P_rr(x - 45, 380, 90, 1120, 10), '#8A5A34', { shadow: 0.5, edge: 4 }); cut(P_rr(x - 70, 360, 140, 50, 8), P.gold, { shadow: 0.4, edge: 3 }); } ground(1480, '#5A3E38'); }
const OLD = (o) => person({ ...DASHA, ...o });
/** the king's crown resting on the floor by the bed */
function throneCrown(t) { crown(900, 1590, 0.7, t); }
/** a lamp whose flame dies as o goes 0..1 */
function lampOut(x, y, t, o) { if (o < 0.6) { diya(x, y, 1.1, t); return; } cut(() => { ctx.beginPath(); ctx.moveTo(x - 60, y - 34); ctx.quadraticCurveTo(x, y + 28, x + 60, y - 34); ctx.closePath(); }, '#B8683A', { shadow: 0.4, edge: 3 }); }

// ═════════════ VATAPI ADDITIONS ═════════════
const ILVA = { skin: '#6E5A6A', robe: '#7A2E3A', trim: P.gold, head: 'none', sash: '#2A2230' };
const VATA = { skin: '#7A6656', robe: '#2E4A3E', trim: P.gold, head: 'none', sash: '#C8952F' };
const ILVB = { skin: '#D6A57A', robe: '#F4EFE2', trim: P.crimson, head: 'jata', sash: '#E0B23C', band: P.crimson };
const BRAH = (i) => ({ skin: ['#D6A57A', '#E3B98F', '#C99468'][i % 3], robe: ['#EFE6D0', '#E0D2B0', '#F4EFE2'][i % 3], trim: ['#C8702F', P.sepia, P.wine][i % 3], head: ['sage', 'jata', 'sage'][i % 3], sash: ['#C8702F', '#C8952F', P.wine][i % 3] });
/** a spiral ram horn at (x, y); dir 1 curls to the right */
function ramHorn(x, y, s = 1, dir = 1, col = '#A88A5A') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.lineCap = 'round';
  const path = () => { ctx.beginPath(); for (let i = 0; i <= 26; i++) { const a = -Math.PI * 0.75 + i / 26 * Math.PI * 1.75, r = 46 - i * 1.1; const px = 30 + Math.cos(a) * r, py = Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } };
  path(); ctx.strokeStyle = P.edge; ctx.lineWidth = 32; ctx.stroke(); path(); ctx.strokeStyle = col; ctx.lineWidth = 24; ctx.stroke();
  path(); ctx.setLineDash([5, 13]); ctx.lineCap = 'butt'; ctx.strokeStyle = '#7A6038'; ctx.lineWidth = 22; ctx.stroke(); ctx.restore();
}
/** a woolly ram standing on (x, y); o.run = leg swing, o.rot, o.red = glowing crimson eye, o.up = head lift */
function ram(x, y, s = 1, t = 0, o = {}) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s); ctx.rotate(o.rot || 0);
  const sw = (o.run || 0) * Math.sin(t * 13) * 0.5;
  [[-95, -1], [-55, 1], [65, -1], [105, 1]].forEach(([lx, k]) => { ctx.save(); ctx.translate(lx, -120); ctx.rotate(sw * k); cut(P_rr(-13, 0, 26, 120, 8), k < 0 ? '#4A3B30' : '#5A4838', { shadow: 0.3, edge: 3 }); ctx.restore(); });
  cut(() => { ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, px = Math.cos(a) * 125, py = -185 + Math.sin(a) * 62; ctx.moveTo(px + 48, py); ctx.arc(px, py, 48, 0, TAU); } ctx.rect(-120, -240, 240, 110); }, '#EADFC6', { shadow: 0.6, edge: 5 });
  ctx.strokeStyle = 'rgba(138,106,72,0.45)'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-110 + (i % 5) * 52, -215 + (i > 4 ? 55 : 0), 18, 0.2, Math.PI - 0.2); ctx.stroke(); }
  ctx.translate(165, -265 - (o.up || 0) * 20); ctx.rotate(-(o.up || 0) * 0.5);
  cut(() => { ctx.beginPath(); ctx.moveTo(-50, -52); ctx.quadraticCurveTo(40, -66, 62, -10); ctx.quadraticCurveTo(100, 42, 74, 62); ctx.quadraticCurveTo(30, 66, -20, 36); ctx.closePath(); }, '#5A4838', { shadow: 0.5, edge: 4 });
  if (o.red) glow(32, -18, 46, 0.9, '220,60,50'); circle(32, -18, 8, o.red ? '#E8543E' : P.gold);
  ramHorn(-42, -28, 1.05, 1); ctx.restore();
}
/** the brothers in their own forms */
function ilva(x, y, h, o = {}) { person({ ...ILVA, x, y, h, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1, '#2A2230'); }
function vata(x, y, h, o = {}) { person({ ...VATA, x, y, h, ...o }); const s = h / 640; for (const k of [-1, 1]) ramHorn(x + k * 48 * s, y - 575 * s + (o.bob || 0), 0.95 * s, k); }
const ilvb = (x, y, h, o = {}) => person({ ...ILVB, x, y, h, ...o });
const agas = (x, y, h, o = {}) => person({ ...AGASTYA, x, y, h, halo: 0.8, ...o });
const sitAgas = (x, y, h, o) => seatedAs(agas, AGASTYA.robe, x, y, h, o);
const sitBrah = (i, x, y, h, o) => seatedAs((a, b, c, p) => person({ ...BRAH(i), x: a, y: b, h: c, ...p }), BRAH(i).robe, x, y, h, o);
/** a banana leaf with food; f 1 = full, 0 = eaten */
function leafMeal(x, y, s = 1, f = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 190, 46, 0, 0, TAU); }, '#6F8A4A', { shadow: 0.4, edge: 4 }); line([[-180, 0], [180, 0]], '#8FA865', 6); for (let i = -4; i <= 4; i++) line([[i * 36, 0], [i * 36 + 16, (i % 2 ? -1 : 1) * 32]], 'rgba(143,168,101,0.8)', 3);
  if (f > 0.02) { ctx.save(); ctx.scale(f, f); cut(() => { ctx.beginPath(); ctx.moveTo(-70, 4); ctx.quadraticCurveTo(-10, -92, 60, 4); ctx.closePath(); }, '#F4EDDA', { shadow: 0.3, edge: 3 }); for (const [dx, c] of [[-120, '#C8702F'], [105, '#8A5A34'], [145, '#E0B23C']]) cut(() => { ctx.beginPath(); ctx.ellipse(dx, -4, 28, 15, 0, 0, TAU); }, c, { shadow: 0.3, edge: 3 }); ctx.restore(); }
  ctx.restore();
}
/** a big black cooking pot on a wood fire; horn = a ram horn peeping out */
function degchi(x, y, s = 1, t = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.fire !== false) { flame(-80, 6, 0.6, t); flame(80, 6, 0.6, t + 1); flame(0, 10, 0.75, t + 2); }
  if (o.horn) ramHorn(20, -300 - 14 * Math.sin(t * 5), 1.3 * o.horn, 1);
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, -275); ctx.bezierCurveTo(-240, -120, -140, -70, -60, -70); ctx.lineTo(60, -70); ctx.bezierCurveTo(140, -70, 240, -120, 170, -275); ctx.closePath(); }, '#3E3A40', { shadow: 0.6, edge: 5 });
  cut(P_rr(-190, -300, 380, 40, 18), '#57525A', { shadow: 0.4, edge: 4 });
  for (let i = 0; i < 4; i++) { const k = (t * 0.6 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 0.5 * Math.sin(k * Math.PI); circle(-90 + i * 60 + Math.sin(t * 3 + i) * 14, -330 - k * 190, 24 + k * 30, '#F4EFE2'); ctx.restore(); }
  ctx.restore();
}
/** the feast courtyard of the false brahmin: warm sky, hut, leaf garlands */
function feastPage(seed, t, o = {}) {
  skyPage(seed, o.sky || '#E6CF97'); wash(C.dusk, o.dark || 0); forestTree(80, 1330, 0.8); forestTree(1010, 1330, 0.85); if (o.hut !== 0) kuti(540, 1330, 1.35); ground(1320, '#C2A06C');
  for (let i = 0; i < 13; i++) { const gx = -40 + i * 96, gy = 500 + Math.sin(i / 12 * Math.PI * 3) * 26; cut(P_poly([[gx - 24, gy], [gx + 24, gy], [gx, gy + 74]]), i % 2 ? '#6F8A4A' : '#C8702F', { shadow: 0.3, edge: 3 }); } line([[-60, 498], [1140, 498]], P.sepia, 6);
}
/** agni from the sage's eyes: a pair of hot beams with a white core */
function eyeFire(x0, y0, x1, y1, p, t) { if (p <= 0.02) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p); ctx.save(); ctx.lineCap = 'round'; for (const [w, c, a] of [[92, '#D9602E', 0.45], [58, '#F2A93B', 0.85], [24, '#FFF6DA', 1]]) { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = w + Math.sin(t * 30) * 6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); } ctx.restore(); glow(x0, y0, 130, 1, '255,190,90'); glow(x, y, 220, 1, '240,120,50'); }
/** the golden bow of Vishnu */
function vBow(x, y, s = 1, rot = 0, o = {}) {
  if (s <= 0) return; const { str = 1, drw = 0, arr = 0, g = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(90, 0);
  if (g > 0) glow(-60, 0, 520, g);
  const half = (k) => {
    const path = () => { ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-130, k * 250, 0, k * 430); };
    ctx.lineCap = 'round';
    ctx.save(); ctx.translate(8, 10); ctx.strokeStyle = 'rgba(60,40,20,0.25)'; ctx.lineWidth = 56; path(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = P.edge; ctx.lineWidth = 56; path(); ctx.stroke();
    ctx.strokeStyle = '#2F4F86'; ctx.lineWidth = 44; path(); ctx.stroke();
    ctx.strokeStyle = P.gold; ctx.lineWidth = 10; path(); ctx.stroke();
    for (const f of [0.35, 0.7]) { const u = 1 - f, px = u * u * -90 + 2 * u * f * -130, py = 2 * u * f * k * 250 + f * f * k * 430; circle(px, py, 24, P.gold); }
    cut(() => { ctx.beginPath(); ctx.moveTo(-26, k * 410); ctx.quadraticCurveTo(0, k * 500, 30, k * 420); ctx.closePath(); }, P.gold, { shadow: 0.3, edge: 3 });
  };
  half(-1); half(1);
  cut(P_rr(-118, -56, 58, 112, 14), P.gold, { shadow: 0.3, edge: 3 }); circle(-89, 0, 12, P.crimson);
  const ex = drw * 170;
  if (str > 0.02) { ctx.strokeStyle = '#F4EFE2'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -430); if (str < 1) ctx.lineTo(0, lerp(-430, 430, str)); else { ctx.lineTo(ex, 0); ctx.lineTo(0, 430); } ctx.stroke(); }
  if (arr > 0.02) { ctx.save(); ctx.globalAlpha = clamp(arr); glow(ex - 300, 0, 160, 0.5 * arr); arrowShaft(ex - 210, 0, 1.4, Math.PI); ctx.restore(); }
  ctx.restore();
}
/** a round window (his belly, magnified) with inner(), centred on (0, 0) */
function bellyLens(x, y, r, sc, inner) { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); cut(P_circ(0, 0, r + 18), P.gold, { shadow: 0.7, edge: 5 }); circle(0, 0, r, '#F3D9A0'); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip(); inner(); ctx.restore(); ctx.restore(); }
/** a sandstone shrine-like tag card with a name */
function nameTag(text, x, y, sc) { K.slip(text, x, y, sc, 0, 84); }

// ═════════════════════════ SHOTS ═════════════════════════
// ═════════════ KUTTE KA NYAY ADDITIONS ═════════════
const LAKSHK = { ...LAKSH, head: 'crown' };
const BHIKSHU = { skin: '#D6A57A', robe: '#D08A3E', trim: P.wine, head: 'jata', sash: '#A85A28', band: P.wine };
const MAHANT = { skin: '#C99468', robe: '#C8702F', trim: P.gold, head: 'sage', sash: P.crimson };
const DOGC = '#C4935A', DOGC2 = '#A87842', DOGL = '#EAD9B4';
/** the dog's head in profile, neck joint at (0, 0), facing right; o.mark = wound, o.talk 0..1 opens the mouth */
function dogHeadP(o = {}) {
  const m = o.talk || 0;
  cut(P_poly([[-34, -62], [-52, -128], [2, -84]]), DOGC2, { shadow: 0.3, edge: 3 });
  if (m > 0.05) cut(() => { ctx.beginPath(); ctx.moveTo(18, 2); ctx.lineTo(92, 6 + 26 * m); ctx.quadraticCurveTo(86, 26 + 26 * m, 14, 22); ctx.closePath(); }, DOGC2, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-52, 6); ctx.bezierCurveTo(-74, -84, 10, -104, 40, -56); ctx.quadraticCurveTo(100, -46, 114, -26); ctx.quadraticCurveTo(116, 4, 84, 10); ctx.quadraticCurveTo(30, 30, -52, 6); ctx.closePath(); }, DOGC, { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(56, -14); ctx.quadraticCurveTo(104, -22, 108, -12); ctx.quadraticCurveTo(108, 4, 80, 6); ctx.quadraticCurveTo(58, 8, 56, -14); ctx.closePath(); }, DOGL, { shadow: 0, edge: 0 });
  circle(110, -28, 11, P.ink); circle(28, -40, 7, P.ink);
  cut(P_poly([[-30, -70], [-14, -138], [20, -72]]), DOGC, { shadow: 0.4, edge: 3 });
  if (o.mark !== 0) { ctx.save(); ctx.translate(14, -76); ctx.rotate(0.3); cut(P_rr(-26, -11, 52, 22, 8), C.white, { shadow: 0.2, edge: 2 }); line([[-14, 0], [14, 0]], P.crimson, 8); ctx.restore(); }
}
/** the petitioner: a sandy street dog. (x, y) = feet. o.pose 'sit'|'stand'|'lie', o.dir, o.walk (leg swing), o.up = head lift, o.talk, o.mark 0 hides the wound */
function dog(x, y, s = 1, t = 0, o = {}) {
  if (s <= 0) return; const pose = o.pose || 'sit', up = o.up || 0, wag = Math.sin(t * (o.wag ?? 5)) * 0.18;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s);
  const tail = (tx, ty, a) => { ctx.save(); ctx.translate(tx, ty); ctx.rotate(a + wag); ctx.lineCap = 'round'; for (const [c, w] of [[P.edge, 34], [DOGC2, 26]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-50, -10, -90, -60, -50, -110); ctx.stroke(); } ctx.restore(); };
  if (pose === 'sit') {
    tail(-92, -40, -0.35);
    cut(P_rr(34, -150, 32, 150, 12), DOGC2, { shadow: 0.3, edge: 3 });
    cut(() => { ctx.beginPath(); ctx.moveTo(-118, -8); ctx.bezierCurveTo(-140, -110, -60, -200, 0, -262); ctx.quadraticCurveTo(50, -290, 76, -240); ctx.bezierCurveTo(96, -160, 70, -90, 40, -8); ctx.closePath(); }, DOGC, { shadow: 0.6, edge: 5 });
    cut(() => { ctx.beginPath(); ctx.moveTo(42, -240); ctx.quadraticCurveTo(86, -190, 60, -110); ctx.quadraticCurveTo(28, -160, 42, -240); ctx.closePath(); }, DOGL, { shadow: 0, edge: 0 });
    cut(() => { ctx.beginPath(); ctx.ellipse(-56, -52, 62, 52, 0.1, 0, TAU); }, DOGC2, { shadow: 0.3, edge: 3 }); cut(P_rr(-70, -24, 96, 26, 13), DOGC, { shadow: 0.3, edge: 3 });
    cut(P_rr(48, -160, 32, 160, 12), DOGC, { shadow: 0.4, edge: 3 }); cut(P_rr(48, -20, 50, 22, 11), DOGL, { shadow: 0.2, edge: 3 });
    ctx.translate(34, -262); ctx.rotate(-0.25 * up); dogHeadP(o);
  } else if (pose === 'lie') {
    tail(-130, -40, -0.9);
    cut(() => { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.bezierCurveTo(-170, -120, -40, -120, 60, -112); ctx.quadraticCurveTo(120, -100, 120, 0); ctx.closePath(); }, DOGC, { shadow: 0.6, edge: 5 });
    cut(() => { ctx.beginPath(); ctx.ellipse(-80, -44, 62, 46, 0, 0, TAU); }, DOGC2, { shadow: 0.3, edge: 3 }); cut(P_rr(60, -28, 150, 28, 14), DOGC, { shadow: 0.3, edge: 3 });
    ctx.translate(96, -96); ctx.rotate(0.12 - 0.3 * up); dogHeadP(o);
  } else {
    const w = o.walk || 0, leg = (lx, k, c) => { ctx.save(); ctx.translate(lx, -140); ctx.rotate(w * Math.sin(t * 11 + (k > 0 ? 0 : Math.PI)) * 0.42); cut(P_rr(-15, 0, 30, 140, 12), c, { shadow: 0.3, edge: 3 }); ctx.restore(); };
    ctx.translate(0, -Math.abs(Math.sin(t * 11)) * 7 * w); tail(-140, -190, 0); leg(-92, -1, DOGC2); leg(84, 1, DOGC2);
    cut(() => { ctx.beginPath(); ctx.moveTo(-150, -150); ctx.bezierCurveTo(-170, -240, -60, -226, 40, -232); ctx.quadraticCurveTo(100, -270, 140, -230); ctx.bezierCurveTo(150, -150, 110, -108, 60, -112); ctx.quadraticCurveTo(-40, -150, -80, -112); ctx.quadraticCurveTo(-140, -100, -150, -150); ctx.closePath(); }, DOGC, { shadow: 0.6, edge: 5 });
    leg(-118, 1, DOGC); leg(62, -1, DOGC); ctx.translate(118, -240); ctx.rotate(-0.25 * up); dogHeadP(o);
  }
  ctx.restore();
}
const lakshK = (x, y, h, o = {}) => person({ ...LAKSHK, x, y, h, ...o });
const bhik = (x, y, h, o = {}) => person({ ...BHIKSHU, x, y, h, ...o });
const sitMahant = (x, y, h, o) => seatedAs((a, b, c, p) => person({ ...MAHANT, x: a, y: b, h: c, ...p }), MAHANT.robe, x, y, h, o);
/** a begging bowl */
const bhiksha = (hx, hy) => cut(() => { ctx.beginPath(); ctx.moveTo(hx - 48, hy - 14); ctx.quadraticCurveTo(hx, hy + 62, hx + 48, hy - 14); ctx.closePath(); }, '#6B4E32', { shadow: 0.4, edge: 3 });
/** the Kalanjara monastery: stone halls, a shikhara and saffron flags, base at (x, y) */
function mathHouse(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 1]) { cut(P_rr(k * 250 - 130, -250, 260, 250, 6), P.stone, { shadow: 0.5, edge: 4 }); cut(P_poly([[k * 250 - 150, -250], [k * 250, -340], [k * 250 + 150, -250]]), '#A85A28', { shadow: 0.4, edge: 4 }); cut(P_rr(k * 250 - 38, -160, 76, 160, [38, 38, 0, 0]), '#5A4028', { shadow: 0, edge: 3 }); }
  cut(P_rr(-160, -330, 320, 330, 6), '#D8C398', { shadow: 0.6, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-165, -330); ctx.quadraticCurveTo(-120, -560, -30, -640); ctx.lineTo(30, -640); ctx.quadraticCurveTo(120, -560, 165, -330); ctx.closePath(); }, '#C8952F', { shadow: 0.5, edge: 5 });
  for (const yy of [-410, -490, -560]) line([[-128 + (-410 - yy) * 0.35, yy], [128 - (-410 - yy) * 0.35, yy]], '#8A6A2E', 6);
  cut(P_rr(-58, -220, 116, 220, [58, 58, 0, 0]), '#5A2E22', { shadow: 0, edge: 4 }); diya(0, -10, 0.5, t);
  line([[0, -640], [0, -790]], P.sepia, 10); cut(() => { ctx.beginPath(); ctx.moveTo(4, -790); ctx.quadraticCurveTo(80, -800 + Math.sin(t * 6) * 14, 160, -745 + Math.sin(t * 6 + 1) * 12); ctx.quadraticCurveTo(80, -730, 4, -700); ctx.closePath(); }, '#D9702E', { shadow: 0.4, edge: 4 });
  ctx.restore();
}
/** the abbot's empty seat: a dais, a bolster, a red cushion */
function gaddi(x, y, s = 1, g = 0, t = 0) {
  if (s <= 0) return; glow(x, y - 200 * s, 420 * s, g); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-210, -430, 420, 400, [190, 190, 10, 10]), P.wine, { shadow: 0.6, edge: 5 }); cut(P_rr(-170, -390, 340, 340, [150, 150, 6, 6]), '#C8702F', { shadow: 0, edge: 3 }); for (let i = 0; i < 9; i++) { const a = Math.PI * (1 + i / 8); circle(Math.cos(a) * 180, -235 + Math.sin(a) * 175, 9, P.gold); }
  cut(P_rr(-190, -190, 380, 80, 40), P.crimson, { shadow: 0.4, edge: 4 }); for (const k of [-1, 1]) circle(k * 160, -150, 18, P.gold);
  cut(P_rr(-250, -110, 500, 60, 26), '#E0B23C', { shadow: 0.4, edge: 4 }); cut(P_rr(-280, -56, 560, 60, 8), '#8A5A34', { shadow: 0.5, edge: 4 }); ctx.restore();
}
/** an open chest of temple gold; f = how full */
function goldChest(x, y, s = 1, f = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-190, -330, 380, 150, [70, 70, 8, 8]), '#6B4028', { shadow: 0.5, edge: 5 });
  if (f > 0.02) for (let i = 0; i < 17; i++) cut(P_circ(-150 + (i % 9) * 38, -178 - (i > 8 ? 34 : 0) + (1 - f) * 110, 27), i % 3 ? P.gold : '#E8C25A', { shadow: 0.2, edge: 3 });
  cut(P_rr(-200, -185, 400, 185, 10), '#8A5A34', { shadow: 0.6, edge: 5 }); for (const k of [-140, 0, 140]) cut(P_rr(k - 14, -185, 28, 185, 3), P.gold, { shadow: 0.2, edge: 2 }); circle(0, -100, 20, P.ink); ctx.restore(); sparkles(x, y - 240 * s, 170 * s, t, f);
}
/** Kashi: temples and stepped ghats on the river, base of the steps at y */
function kashi(seed, t, dusk = 0) {
  skyPage(seed, '#F0D3A0'); sun(800, 470, 80, t, 1); for (const [x, s] of [[150, 0.62], [430, 0.85], [700, 0.7], [960, 0.8]]) { ctx.save(); ctx.translate(x, 1160); ctx.scale(s, s); cut(P_rr(-120, -240, 240, 240, 4), '#D8B98A', { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.moveTo(-124, -240); ctx.quadraticCurveTo(-90, -470, 0, -560); ctx.quadraticCurveTo(90, -470, 124, -240); ctx.closePath(); }, x % 4 ? '#C8702F' : '#B08A50', { shadow: 0.5, edge: 4 }); cut(P_rr(-34, -150, 68, 150, [34, 34, 0, 0]), '#5A4028', { shadow: 0, edge: 3 }); line([[0, -560], [0, -640]], P.sepia, 8); cut(P_poly([[4, -640], [70, -615], [4, -590]]), P.crimson, { shadow: 0.3, edge: 3 }); ctx.restore(); }
  for (let i = 0; i < 4; i++) cut(P_rr(-300, 1160 + i * 56, W + 600, 300, 0), i % 2 ? '#B9A27C' : '#CBB48C', { shadow: 0.4, edge: 3 });
  river(t, 1390, 2300); wash(C.dusk, dusk);
}
/** the palace gate seen from the street */
function dwar(seed, t) { palaceDay(seed); cut(P_rr(-40, 560, 1160, 920, 0), '#D9C08C', { shadow: 0, edge: 4 }); for (let i = 0; i < 9; i++) cut(P_rr(-40 + i * 130, 500, 90, 80, 6), '#D9C08C', { shadow: 0.3, edge: 3 }); cut(() => { ctx.beginPath(); ctx.moveTo(250, 1480); ctx.lineTo(250, 900); ctx.arc(540, 900, 290, Math.PI, TAU); ctx.lineTo(830, 1480); ctx.closePath(); }, P.gold, { shadow: 0.5, edge: 5 }); cut(() => { ctx.beginPath(); ctx.moveTo(300, 1480); ctx.lineTo(300, 900); ctx.arc(540, 900, 240, Math.PI, TAU); ctx.lineTo(780, 1480); ctx.closePath(); }, '#6B4028', { shadow: 0, edge: 4 }); ground(1470, '#C2A06C'); }
/** balance scales of justice; a = tilt */
function tarazu(x, y, s = 1, a = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-12, -420, 24, 420, 6), P.sepia, { shadow: 0.5, edge: 4 }); cut(P_poly([[-120, 0], [-70, -46], [70, -46], [120, 0]]), P.wine, { shadow: 0.5, edge: 4 });
  const dx = Math.cos(a) * 260, dy = Math.sin(a) * 260; for (const k of [-1, 1]) { const px = k * dx, py = -410 + k * dy; line([[px, py], [px - 80, py + 180]], P.ink, 5); line([[px, py], [px + 80, py + 180]], P.ink, 5); cut(() => { ctx.beginPath(); ctx.moveTo(px - 100, py + 178); ctx.quadraticCurveTo(px, py + 270, px + 100, py + 178); ctx.closePath(); }, P.gold, { shadow: 0.5, edge: 4 }); }
  ctx.save(); ctx.translate(0, -410); ctx.rotate(a); cut(P_rr(-280, -14, 560, 28, 12), P.gold, { shadow: 0.5, edge: 4 }); ctx.restore(); circle(0, -410, 24, P.crimson); ctx.restore();
}
const sage = (i, x, y, h, o = {}) => person({ ...SAGE, robe: ['#EFE6D0', '#C8702F', '#E0D2B0', '#C8952F'][i % 4], sash: ['#C8702F', P.wine, '#8C9A5E', P.crimson][i % 4], x, y, h, ...o });
const courtier = (i, x, y, h, o = {}) => person({ ...COURT(i), x, y, h, ...o });

/** a stack of palm-leaf pages; a paler leaf slides in on top */
function valmikiLeaf(lt, t) {
  for (let i = 0; i < 4; i++) pothi(540 + (i % 2) * 14, 1360 - i * 105, 1.15); const k = eo(seg(lt, 0.3, 1.0)); glow(540, 920, 420, 0.5 * k); ctx.save(); ctx.translate(lerp(1500, 540, k), 925); ctx.rotate(lerp(0.4, -0.05, k)); cut(P_rr(-345, -80, 690, 160, 12), '#F4EFE2', { shadow: 0.8, edge: 6 }); for (let i = 0; i < 4; i++) line([[-290, -42 + i * 28], [290 - (i % 2) * 60, -42 + i * 28]], P.crimson, 6); ctx.restore();
}
// ═════════════ SHANTA ADDITIONS ═════════════
const SHANTA = { skin: '#E3B98F', robe: '#C9575A', trim: P.gold, head: 'queen', sari: true };
const ROMA = { skin: '#D6A57A', robe: '#2E5F7A', trim: P.gold, head: 'crown', beard: true, sash: P.gold };
const RSH = { skin: '#D6A57A', robe: '#C8702F', trim: '#8A6A48', head: 'jata', sash: '#A85A28', band: P.gold };
const NART = (i) => ({ skin: ['#E3B98F', '#D6A57A', '#E0B070'][i % 3], robe: ['#8A5A9A', '#2E7D6B', '#C8952F'][i % 3], trim: P.gold, head: 'bun', sari: true });
const shanta = (x, y, h, o = {}) => person({ ...SHANTA, x, y, h, ...o });
const roma = (x, y, h, o = {}) => person({ ...ROMA, x, y, h, ...o });
const dash = (x, y, h, o = {}) => person({ ...DASHA, x, y, h, ...o });
const nart = (i, x, y, h, o = {}) => person({ ...NART(i), x, y, h, ...o });
/** young Rishyashringa: matted hair and the small deer horn he is named for */
function rsh(x, y, h, o = {}) {
  person({ ...RSH, halo: 0.6, ...o, x, y, h }); const s = h / 640; ctx.save(); ctx.translate(x, y + (o.bob || 0)); ctx.scale(s * (o.dir || 1), s);
  cut(() => { ctx.beginPath(); ctx.moveTo(20, -596); ctx.quadraticCurveTo(60, -650, 52, -722); ctx.quadraticCurveTo(92, -650, 58, -578); ctx.closePath(); }, '#EFE2BE', { shadow: 0.4, edge: 3 }); ctx.restore();
}
/** parched, cracked earth from y down; k 0..1 = how far the cracks have opened */
function parched(y, k = 1) {
  ground(y, '#C79A62'); if (k <= 0) return; ctx.save(); ctx.strokeStyle = '#7A5230'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 9; i++) { let px = -20 + i * 140, py = y + 14; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(px, py); for (let j = 0; j < 7 * k; j++) { px += (rnd(i * 9 + j) - 0.5) * 120; py += 34 + rnd(i + j * 5) * 22; ctx.lineTo(px, py); if (j % 2) { ctx.lineTo(px + 60 * (rnd(i + j) > 0.5 ? 1 : -1), py + 12); ctx.moveTo(px, py); } } ctx.stroke(); }
  ctx.restore();
}
function dryLand(seed, t, k = 1) { skyPage(seed, '#EBC488'); wash('#D9803A', 0.13); sun(800, 620, 110, t, 1); hills(1340); parched(1430, k); }
/** a brass plate of laddoos */
function laddoos(x, y, s = 1, n = 6) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const at = [[-70, -40], [0, -40], [70, -40], [-35, -96], [35, -96], [0, -150]];
  for (let i = 0; i < Math.min(n, 6); i++) { const [a, b] = at[i]; cut(P_circ(a, b, 38), '#E0A03C', { shadow: 0.4, edge: 4 }); for (let j = 0; j < 6; j++) circle(a - 20 + rnd(i * 7 + j) * 40, b - 20 + rnd(i * 5 + j + 40) * 40, 4, j % 2 ? '#B8742A' : '#F4D48A'); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 160, 30, 0, 0, TAU); }, P.gold, { shadow: 0.5, edge: 4 }); ctx.restore();
}
/** a wooden hill temple with stacked pagoda roofs, base at (x, y) */
function hillTemple(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-240, -50, 480, 50, 4), P.stone, { shadow: 0.5, edge: 4 });
  for (const [w, yy, hh] of [[190, -50, 230], [140, -330, 150], [95, -530, 110]]) { cut(P_rr(-w, yy - hh, w * 2, hh, 4), '#8A5A34', { shadow: 0.4, edge: 4 }); for (let i = 1; i < 6; i++) line([[-w + i * w / 3, yy - hh + 8], [-w + i * w / 3, yy - 6]], '#6B4028', 6); cut(P_poly([[-w - 100, yy - hh + 18], [-w * 0.55, yy - hh - 84], [w * 0.55, yy - hh - 84], [w + 100, yy - hh + 18]]), '#5E646E', { shadow: 0.6, edge: 5 }); }
  cut(P_rr(-58, -210, 116, 160, [50, 50, 0, 0]), '#3E2C1E', { shadow: 0, edge: 4 }); diya(0, -56, 0.6, t);
  line([[0, -720], [0, -840]], P.gold, 10); cut(P_circ(0, -850, 16), P.gold, { shadow: 0.3, edge: 3 }); cut(P_poly([[6, -836], [110, -806 + Math.sin(t * 6) * 8], [6, -770]]), P.crimson, { shadow: 0.3, edge: 3 }); ctx.restore();
}
function angaPage(seed, t, wet = 0) { palaceDay(seed); if (wet) wash('#5E7A8E', 0.4 * wet); palace(540, 1340, 0.95, 1); ground(1340, wet ? '#8C9A5E' : '#C2A06C'); }
function angaHall(seed) { hall(seed); wash('#2E5F7A', 0.12); }
const walkBob = (t, k = 8) => -Math.abs(Math.sin(t * k)) * 9;

// ═════════════ SWAYAMPRABHA ADDITIONS ═════════════
const SWAY = { skin: '#E3B98F', robe: '#A8743E', trim: '#33261E', head: 'jata', sari: true, band: P.gold };
const HEMA = { skin: '#E3B98F', robe: '#C9575A', trim: P.gold, head: 'queen', sari: true };
const MAYD = { skin: '#6E5A7E', robe: '#3E3550', trim: P.gold, head: 'crown', sash: P.gold };
const sway = (x, y, h, t, o = {}) => { glow(x, y - h * 0.55, h * 0.75, (o.g ?? 0.9) * (0.85 + 0.15 * Math.sin(t * 4))); person({ ...SWAY, halo: 0.9, ...o, x, y, h }); };
const may = (x, y, h, o = {}) => { person({ ...MAYD, ...o, x, y, h }); horns(x, y + (o.bob || 0), h, o.dir || 1, '#2A2230'); };
const vmon = (i, x, y, h, t, o = {}) => vanara({ ...VANARA(i), ...o, x, y, h, t });
const hanu = (x, y, h, t, o = {}) => vanara({ ...HANU, halo: 0.6, ...o, x, y, h, t });
/** hands over the eyes, drawn over a vanara standing on (x, y) */
function coverEyes(o) {
  vanara({ ...o, noArms: 1 }); const s = (o.h || 640) / 640; ctx.save(); ctx.translate(o.x, o.y + (o.bob || 0)); ctx.scale(s * (o.dir || 1), s);
  for (const k of [-1, 1]) { cut(() => { ctx.beginPath(); ctx.moveTo(k * 62, -455); ctx.lineTo(k * 128, -420); ctx.lineTo(k * 58, -530); ctx.lineTo(k * 22, -556); ctx.closePath(); }, o.skin, { shadow: 0.4, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(k * 27 + 6, -556, 34, 25, k * 0.25, 0, TAU); }, o.muzzle || '#E8C9A0', { shadow: 0.4, edge: 4 }); }
  ctx.restore();
}
/** the dark cave: rock walls and stalactites; k = darkness */
function caveDark(seed, t, k = 1) {
  K.parchment(seed); wash('#241D2B', 0.93);
  for (const [c, off, n] of [['#3B3142', 0, 8], ['#2C2433', 70, 7]]) { cut(() => { ctx.beginPath(); ctx.moveTo(-300, -300); ctx.lineTo(-300, 420 - off); for (let i = 0; i <= n * 2; i++) ctx.lineTo(-200 + i * (1480 / (n * 2)), i % 2 ? 560 + rnd(i + seed) * 190 - off * 2 : 400 - off + rnd(i) * 50); ctx.lineTo(W + 300, -300); ctx.closePath(); }, c, { shadow: 0.6, edge: 3 }); }
  for (const d of [-1, 1]) cut(() => { ctx.beginPath(); const x0 = d < 0 ? 0 : W; ctx.moveTo(x0 + d * 300, 300); for (let i = 0; i < 9; i++) ctx.lineTo(x0 - d * (40 + (i % 2) * 70 + rnd(i + seed) * 40), 420 + i * 140); ctx.lineTo(x0 + d * 300, H); ctx.closePath(); }, '#33293B', { shadow: 0.6, edge: 3 });
  cut(P_rr(-300, 1480, W + 600, 900, 0), '#40364A', { shadow: 0.5, edge: 4 });
}
/** a rocky hill with the overgrown cave mouth of Rikshabila; the mouth is centred at (x, y - 210 s) */
function caveMouth(x, y, s = 1, t = 0, lit = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-560, 0); ctx.quadraticCurveTo(-500, -420, -300, -560); ctx.quadraticCurveTo(-60, -780, 180, -640); ctx.quadraticCurveTo(470, -520, 560, 0); ctx.closePath(); }, '#8E8676');
  cut(P_poly([[180, -640], [420, -470], [560, 0], [300, 0], [330, -300]]), '#756D60', { shadow: 0, edge: 0 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-230, 0); ctx.quadraticCurveTo(-270, -400, 0, -440); ctx.quadraticCurveTo(270, -400, 230, 0); ctx.closePath(); }, '#241D2B', { shadow: 0, edge: 8 });
  if (lit) glow(0, -190, 220, lit);
  for (let i = 0; i < 9; i++) { const vx = -210 + i * 52, top = -440 + Math.abs(i - 4) * 22, len = 60 + rnd(i + 2) * 110, sw = Math.sin(t * 2 + i) * 8; ctx.strokeStyle = '#4F6D33'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(vx, top - 10); ctx.quadraticCurveTo(vx + sw, top + len / 2, vx + sw, top + len); ctx.stroke(); for (let j = 1; j < 4; j++) ell(vx + sw * j / 3 + (j % 2 ? 11 : -11), top + len * j / 3.2, 15, 8, C.leaf, j % 2 ? 0.5 : -0.5); }
  for (const [px, py, r] of [[-330, -545, 70], [-240, -600, 60], [190, -640, 75], [290, -590, 55]]) cut(P_circ(px, py, r), P.forest, { shadow: 0.4, edge: 4 });
  ctx.restore();
}
function vindhya(seed, t, o = {}) { forestPage(seed, o.dark || 0); mountain(120, 1440, 0.95, '#B7A07A', '#9C8660'); mountain(960, 1440, 1.05, '#A89070', '#8E7856'); if (o.trees !== 0) { forestTree(60, 1460, 0.75, 0, t); forestTree(1020, 1460, 0.8, 0, t); } ground(1450, '#8C9A5E'); }
/** a white swan flying (dir 1 = right), dripping when wet */
function hamsa(x, y, s, t, dir = 1, wet = 1) {
  if (s <= 0) return; const f = Math.sin(t * 9 + x * 0.01); if (wet) { drops(x - 40 * s, y + 50 * s, t, 1); drops(x + 40 * s, y + 60 * s, t + 0.3, 1); }
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.lineCap = 'round';
  cut(P_poly([[10, -10], [-60, -130 * f - 30], [-100, -110 * f - 20], [-50, 6]]), '#D8D0BE', { shadow: 0.3, edge: 3 });
  cut(P_poly([[-90, -8], [-150, -30], [-140, 14]]), C.white, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 105, 42, -0.06, 0, TAU); }, C.white, { shadow: 0.5, edge: 4 });
  ctx.strokeStyle = C.white; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(84, -10); ctx.quadraticCurveTo(140, -14, 176, -58); ctx.stroke();
  cut(P_circ(182, -64, 23), C.white, { shadow: 0.3, edge: 3 }); cut(P_poly([[200, -74], [244, -58], [200, -50]]), '#E0862F', { shadow: 0.2, edge: 2 }); circle(188, -70, 5, P.ink);
  cut(P_poly([[40, -14], [0, -150 * f - 30], [-54, -130 * f - 20], [-40, 8]]), '#F8F4E8', { shadow: 0.5, edge: 4 }); ctx.restore();
}
/** a tree of gold with crimson buds */
function goldTree(x, y, s = 1, t = 0) {
  glow(x, y - 380 * s, 330 * s, 0.6); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-26, -290, 52, 290, 10), '#2E7D6B');
  for (const [a, b, r] of [[0, -420, 140], [-115, -330, 100], [115, -330, 100], [0, -290, 85]]) cut(P_circ(a, b, r), a ? '#D9A531' : '#EBC04E', { shadow: 0.5, edge: 4 });
  for (let i = 0; i < 9; i++) circle(-150 + rnd(i + 3) * 300, -500 + rnd(i + 7) * 240, 13, i % 3 ? '#F9E3A0' : P.crimson); ctx.restore(); sparkles(x, y - 390 * s, 210 * s, t, 0.7);
}
function goldPage(seed, t, o = {}) {
  K.parchment(seed); wash('#4A3320', 0.72); glow(540, 800, 900, 0.75);
  cut(() => { ctx.beginPath(); ctx.moveTo(-300, -300); ctx.lineTo(-300, 260); for (let i = 0; i <= 14; i++) ctx.lineTo(-200 + i * 106, i % 2 ? 250 + rnd(i + seed) * 90 : 150); ctx.lineTo(W + 300, -300); ctx.closePath(); }, '#5A4232', { shadow: 0.6, edge: 4 });
  if (o.palace) palace(540, 1360, 0.8, 0); if (o.trees !== 0) { goldTree(120, 1450, 0.95, t); goldTree(960, 1450, 1.0, t + 1); if (o.trees === 3) goldTree(540, 1400, 1.25, t + 2); }
  ground(1440, '#C9A048');
}
function goldFish(x, y, s, t, dir = 1) { const w = Math.sin(t * 8 + x) * 14; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); cut(P_poly([[-70, 0], [-140, -50 + w], [-120, 0], [-140, 50 + w]]), '#D9862F', { shadow: 0.3, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 95, 50, 0, 0, TAU); }, '#EBB83C', { shadow: 0.5, edge: 4 }); cut(P_poly([[-20, -40], [20, -84], [40, -38]]), '#D9862F', { shadow: 0.3, edge: 3 }); ctx.strokeStyle = '#B87A22'; ctx.lineWidth = 5; for (const a of [-40, -8, 24]) { ctx.beginPath(); ctx.arc(a - 16, 0, 24, -0.9, 0.9); ctx.stroke(); } circle(64, -10, 8, P.ink); ctx.restore(); }
/** three vanaras in a line holding hands, moving right */
function handChain(x, y, h, t, dark = 0) { const g = h * 0.62; for (let i = 0; i < 4; i++) { const o = { arm: 62, back: 62, bob: walkBob(t + i * 0.2) }; if (i === 3) hanu(x + i * g, y, h * 1.08, t, { ...o, halo: 0.8 }); else vmon(i, x + i * g, y, h, t, o); } }

// ═════════════ DUNDUBHI ADDITIONS ═════════════
const BH = '#4A4450', BHD = '#35303C', BHL = '#5E5766';
const MATANG = { ...SAGE, robe: '#C8702F', sash: '#8C9A5E', trim: '#5A4028' };
const matang = (x, y, h, o = {}) => person({ ...MATANG, x, y, h, halo: 0.8, ...o });
const sugr = (x, y, h, t, o = {}) => vanara({ ...SUGRIVA, ...o, x, y, h, t });
/** one big swept-back buffalo horn, base at (x, y) */
function bhHorn(x, y, k = 1, col = '#CDBD98') { cut(() => { ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x - 40, y - 90 * k, x - 170, y - 130 * k, x - 215, y - 30 * k); ctx.bezierCurveTo(x - 150, y - 75 * k, x - 80, y - 50 * k, x - 46, y + 16); ctx.closePath(); }, col, { shadow: 0.4, edge: 4 }); }
/** the buffalo demon standing on (x, y), facing dir. run, head (1 = lowered to charge), red eyes, rot */
function bhains(x, y, s = 1, t = 0, o = {}) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s); if (o.rot) { ctx.translate(0, -230); ctx.rotate(o.rot); ctx.translate(0, 230); }
  const sw = (o.run || 0) * Math.sin(t * 12) * 0.5, bob = -(o.run || 0) * Math.abs(Math.sin(t * 12)) * 16; ctx.translate(0, bob);
  [[-150, -1], [-100, 1], [95, -1], [145, 1]].forEach(([lx, k]) => { ctx.save(); ctx.translate(lx, -175); ctx.rotate(sw * k); cut(P_poly([[-32, 0], [32, 0], [22, 145], [-22, 145]]), k < 0 ? BHD : BH, { shadow: 0.3, edge: 3 }); cut(P_rr(-26, 143, 52, 32, 6), '#1F1B24', { shadow: 0.2, edge: 3 }); ctx.restore(); });
  ctx.strokeStyle = BHD; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-205, -290); ctx.quadraticCurveTo(-280, -240, -262 + Math.sin(t * 6) * 20, -130); ctx.stroke(); circle(-262 + Math.sin(t * 6) * 20, -122, 18, BHD);
  cut(() => { ctx.beginPath(); ctx.moveTo(-215, -250); ctx.bezierCurveTo(-225, -370, -80, -350, 10, -372); ctx.bezierCurveTo(90, -430, 215, -385, 225, -270); ctx.bezierCurveTo(220, -150, 90, -128, -20, -140); ctx.bezierCurveTo(-140, -130, -210, -150, -215, -250); ctx.closePath(); }, BH);
  cut(() => { ctx.beginPath(); ctx.moveTo(20, -368); ctx.bezierCurveTo(90, -424, 205, -380, 215, -290); ctx.quadraticCurveTo(110, -300, 20, -368); ctx.closePath(); }, BHL, { shadow: 0, edge: 0 });
  const hd = o.head || 0; ctx.translate(235, -330 + hd * 60); ctx.rotate(hd * 0.55 - (o.up || 0) * 0.55);
  bhHorn(-8, -52, 0.85, '#A8976F');
  cut(() => { ctx.beginPath(); ctx.moveTo(-60, -62); ctx.quadraticCurveTo(20, -84, 64, -34); ctx.lineTo(118, 62); ctx.quadraticCurveTo(122, 106, 78, 108); ctx.quadraticCurveTo(10, 90, -52, 44); ctx.closePath(); }, BHL, { shadow: 0.6, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(92, 78, 36, 28, 0.6, 0, TAU); }, '#7A6E78', { shadow: 0, edge: 2 }); circle(100, 70, 7, '#1F1B24');
  cut(P_poly([[-46, -20], [-120, 14], [-52, 24]]), BHD, { shadow: 0.3, edge: 3 });
  glow(34, -18, 46, o.dead ? 0 : 0.9, '220,60,50'); if (o.dead) line([[22, -18], [46, -14]], '#1F1B24', 7); else circle(34, -18, 10, '#E8543E');
  bhHorn(18, -58, 1.1); cut(P_rr(-6, -70, 40, 20, 8), P.gold, { shadow: 0.2, edge: 2 }); ctx.restore();
}
function snowMt(x, y, s) { whiteMount(x, y, s); for (const [px, py, k] of [[-20, -690, 54], [40, -670, 44], [8, -655, 48]]) cut(P_circ(x + px * s, y + py * s, k * s), '#FBF8F0', { shadow: 0.2, edge: 2 }); }
function himX(seed) { himalaya(seed); for (const [x, s] of [[80, 0.9], [1000, 1.0]]) for (const [px, py, k] of [[-20, -690, 54], [40, -670, 44], [8, -655, 48]]) cut(P_circ(x + px * s, 1500 + py * s, k * s), '#EFEBE2', { shadow: 0.2, edge: 2 }); }
/** angry breath from the nostrils */
function snort(x, y, t, dir = 1) { for (let i = 0; i < 4; i++) { const k = (t * 1.6 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 0.75 * (1 - k); circle(x + dir * k * 150, y + k * 40, 14 + k * 34, '#EDE4D0'); ctx.restore(); } }
/** the dried skeleton, lying on (x, y) = middle of the ground line */
function kankal(x, y, s = 1, rot = 0) {
  if (s <= 0) return; const B = '#F1E8D2', S2 = '#B8A67E'; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
  const bone = (pts, w) => { line(pts, '#7A6646', w + 10); line(pts, B, w); };
  for (const [a, b, c, d] of [[-170, -120, -250, -10], [-130, -110, -120, -8], [110, -110, 90, -8], [150, -120, 210, -8]]) { bone([[a, b], [c, d]], 20); circle(c, d - 6, 17, B); }
  const sp = (k) => [lerp(-200, 170, k), -170 - Math.sin(k * Math.PI) * 90];
  for (let i = 0; i < 8; i++) { const [rx, ry] = sp(0.2 + i * 0.09); for (const [c, w] of [['#7A6646', 24], [B, 14]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.bezierCurveTo(rx + 66, ry + 40, rx + 58, ry + 150, rx - 6, ry + 178); ctx.stroke(); } }
  const pts = []; for (let i = 0; i <= 12; i++) pts.push(sp(i / 12)); bone(pts, 22); pts.forEach(([a, b]) => cut(P_circ(a, b - 8, 15), B, { shadow: 0.2, edge: 2 }));
  ctx.translate(255, -130); ctx.rotate(0.35); bhHorn(-8, -40, 0.8, S2);
  cut(() => { ctx.beginPath(); ctx.moveTo(-62, -56); ctx.quadraticCurveTo(20, -76, 60, -28); ctx.lineTo(118, 54); ctx.quadraticCurveTo(112, 92, 74, 88); ctx.lineTo(-44, 46); ctx.closePath(); }, B, { shadow: 0.6, edge: 4 });
  cut(P_circ(22, -10, 21), '#3E2C1E', { shadow: 0, edge: 0 }); ell(92, 54, 13, 8, '#3E2C1E', 0.7); for (let i = 0; i < 5; i++) line([[6 + i * 15, 60 + i * 5], [6 + i * 15, 74 + i * 5]], '#7A6646', 4);
  bhHorn(12, -48, 1.05, S2); ctx.restore();
}
/** a tall straight sal tree; k = pierced (a bright hole at trunk height hy) */
function salTree(x, y, s = 1, k = 0, hy = -330, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(k > 0 ? Math.sin(t * 40) * 0.012 * (1 - clamp(k)) : 0); cut(P_poly([[-30, 0], [30, 0], [20, -640], [-20, -640]]), '#7A5A3E');
  for (const [a, b, r] of [[0, -860, 96], [-78, -760, 88], [78, -760, 88], [-60, -650, 78], [64, -650, 78], [0, -720, 100]]) cut(P_circ(a, b, r), b < -800 ? '#8C9A5E' : P.forest, { shadow: 0.4, edge: 4 });
  if (k > 0) { cut(P_circ(0, hy, 17), '#2A1E14', { shadow: 0, edge: 5 }); } ctx.restore();
}
/** Mt Rishyamuka with Matanga's hermitage at its foot */
function rishya(seed, t, o = {}) {
  forestPage(seed, o.dark || 0); mountain(150, 1450, 0.7, '#C4B48C', '#A89870'); mountain(o.x ?? 600, 1460, o.s ?? 1.3, '#A3A678', '#86895C');
  const mx = o.x ?? 600, ms = o.s ?? 1.3; for (const [dx, dy, r] of [[-120, -240, 48], [90, -300, 52], [-20, -430, 40], [170, -130, 56], [-200, -90, 50]]) cut(P_circ(mx + dx * ms, 1460 + dy * ms, r), P.forest, { shadow: 0.3, edge: 3 });
  ground(1450, '#8C9A5E'); if (o.kuti !== 0) kuti(o.kx ?? 850, 1500, 0.7); forestTree(o.kuti === 0 ? 990 : 1030, 1490, 0.7, 0, t);
}
function ashram(seed, t, dark = 0) { forestPage(seed, dark); forestTree(90, 1460, 1.0, 0, t); forestTree(1010, 1460, 0.95, 0, t); kuti(760, 1470, 1.15); ground(1460, '#A89A62'); }
/** crimson drops falling from the sky */
function redDrops(t, a = 1, y1 = 1400) { ctx.save(); ctx.globalAlpha = clamp(a); for (let i = 0; i < 14; i++) { const k = (t * 1.1 + rnd(i + 4)) % 1, x = 80 + rnd(i * 3 + 1) * 920, y = lerp(420, y1, k * k); cut(() => { ctx.beginPath(); ctx.moveTo(x, y - 34); ctx.quadraticCurveTo(x + 22, y + 4, x, y + 16); ctx.quadraticCurveTo(x - 22, y + 4, x, y - 34); }, P.crimson, { shadow: 0.2, edge: 3 }); } ctx.restore(); }
function gateK(seed, t) { kishkPage(seed, t); gopuram(790, 1460, 1.0, t); }
/** a foot seen from the side: heel left, big toe right, tapping at the toe; lift rotates the toe up */
function footSide(x, y, s, lift = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-lift * 0.2); cut(P_rr(-250, -470, 170, 420, 60), RAMA.skin, { shadow: 0.6, edge: 5 }); cut(P_poly([[-280, -480], [-50, -480], [-40, -330], [-290, -330]]), RAMA.robe, { shadow: 0.5, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-250, -110); ctx.quadraticCurveTo(-290, 0, -210, 0); ctx.lineTo(110, 0); ctx.quadraticCurveTo(140, -50, 60, -74); ctx.quadraticCurveTo(-40, -110, -84, -190); ctx.lineTo(-200, -190); ctx.closePath(); }, RAMA.skin, { shadow: 0.6, edge: 5 });
  ctx.translate(96, -34); ctx.rotate(-lift * 0.7); cut(P_rr(-30, -34, 120, 62, 31), RAMA.skin, { shadow: 0.5, edge: 5 }); cut(() => { ctx.beginPath(); ctx.ellipse(66, -14, 20, 12, 0.2, 0, TAU); }, '#A9C0DC', { shadow: 0, edge: 2 }); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-262, -220, 194, 24, 8); ctx.fillStyle = P.gold; ctx.fill(); ctx.restore();
}


// ═════════════ SHUKA & SARANA ADDITIONS ═════════════
const SHUKA = { skin: '#7F8A5A', robe: '#2E6B4A', trim: P.gold, head: 'none', sash: '#E0B23C' };
const SARANA = { skin: '#7A6080', robe: '#7A2E3A', trim: P.gold, head: 'none', sash: '#C8952F' };
const SPY = [SHUKA, SARANA];
/** a spy (0 Shuka, 1 Sarana) in his own rakshasa form */
function spy(i, x, y, h, o = {}) { person({ ...SPY[i], x, y, h, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1); }
/** the same spy disguised as a monkey: keeps his sash colours; the horns peek out when o.horn > 0 */
function spyV(i, x, y, h, t, o = {}) { if (o.horn > 0) { ctx.save(); ctx.globalAlpha = clamp(o.horn); horns(x, y + (o.bob || 0), h, o.dir || 1); ctx.restore(); } vanara({ ...VANARA(i), robe: SPY[i].robe, sash: SPY[i].sash, x, y, h, t: t + i, ...o }); }
/** the bridge of rocks, running from the lower left to Lanka's shore */
function setuB(k = 1) { for (let i = 0; i < 15; i++) { const u = i / 14; if (u > k) break; rock(lerp(-20, 800, u), lerp(1500, 1190, u), lerp(1.25, 0.5, u)); } }
/** rows of small monkeys filling a rectangle, far rows smaller */
function sena(x0, x1, y0, y1, rows, h0, h1, t, seed = 0) { for (let r = 0; r < rows; r++) { const u = rows > 1 ? r / (rows - 1) : 1, h = lerp(h0, h1, u), y = lerp(y0, y1, u), gap = h * 0.52, n = Math.ceil((x1 - x0) / gap); for (let i = 0; i <= n; i++) { const j = i * 7 + r * 13 + seed; vanara({ ...VANARA(j), x: x0 + i * gap + (r % 2) * gap * 0.5 + (rnd(j) - 0.5) * 18, y: y - Math.abs(Math.sin(t * 4 + j)) * h * 0.05, h: h * (0.92 + rnd(j + 3) * 0.16), dir: rnd(j + 5) > 0.5 ? 1 : -1, arm: rnd(j + 9) > 0.6 ? 150 : 20, back: 15, t: t + j }); } } }
/** the vanara camp by the shore at day */
function campPage(seed, t, dark = 0) { skyPage(seed, '#E9D3A0'); cloud(200 + Math.sin(t * 0.4) * 20, 560, 0.7, 0.85); cloud(880, 640, 0.6, 0.8); mountain(140, 1400, 0.75); mountain(960, 1400, 0.85); hills(1440); ground(1420, '#B7976A'); if (dark) wash(C.dusk, dark); }
const vibhi = (x, y, h, o = {}) => person({ ...VIBHI, x, y, h, halo: 0.3, ...o });
const laksh = (x, y, h, o = {}) => person({ ...LAKSH, x, y, h, halo: 0.6, ...o });
/** the battlement of Lanka in blocks that fall apart by p */
function wallBreak(y, p, t) { for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const j = r * 9 + i, near = Math.exp(-(((i - 4.4) / 2.2) ** 2)), k = clamp(p * 1.6 - (1 - near) * 0.9); const a = -0.4 - rnd(j) * 2.3; ctx.save(); ctx.translate(60 + i * 120 + Math.cos(a) * k * 420 + (r % 2) * 40, y + r * 95 + Math.sin(a) * k * 520 + k * k * 760); ctx.rotate((rnd(j + 4) - 0.5) * 5 * k); cut(P_rr(-58, -45, 116, 90, 6), r === 0 ? P.gold : (j % 2 ? '#D9B45A' : '#E2C47A'), { shadow: 0.4, edge: 4 }); ctx.restore(); } }
// ═════════════ SHATRUGHNA-MATHURA ADDITIONS ═════════════
const SHK = { ...SHATRU, head: 'crown' };
const LAVAN = { skin: '#5E5468', robe: '#7A2E3A', trim: P.gold, head: 'crown', sash: '#2A2230' };
const MADHU = { skin: '#8E7A8A', robe: '#EFE6D0', trim: P.gold, head: 'crown', beard: true, sash: P.crimson };
/** Shatrughna: crowned (SHK) or before the coronation (o.pre) */
const shat = (x, y, h, o = {}) => person({ ...(o.pre ? SHATRU : SHK), x, y, h, halo: 0.45, ...o });
/** with a bow in the front hand; o.draw 0..1 draws, o.astra puts the divine arrow on the string */
const shatBow = (x, y, h, t, o = {}) => shat(x, y, h, { arm: 90, back: 60, hold: (hx, hy) => { bow(hx + 60, hy, 1.05, o.draw || 0); if (o.draw > 0 && !o.astra) arrowShaft(hx + 40 - o.draw * 60, hy, 1.05); if (o.astra) brahmastra(hx + 60, hy, 0.62, 0, t, 0); }, ...o });
function lavan(x, y, h, o = {}) { person({ ...LAVAN, x, y, h, ...o }); horns(x, y + (o.bob || 0), h, o.dir || 1, '#2A2230'); }
/** a trident held upright in a hand (person-local) */
const holdTri = (hx, hy) => trishul(hx, hy + 330, 700);
/** a person falling backwards, k 0..1 */
function fallBack(fn, x, y, k, dir = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(-dir * rad(84) * clamp(k)); fn(0, 0); ctx.restore(); }
/** the trident standing on a glowing altar */
function triAltar(x, y, s, t, g = 0.8) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -520, 480, g * (0.85 + 0.15 * Math.sin(t * 4))); trishul(0, -90, 620); cut(P_rr(-170, -110, 340, 110, 8), P.wine, { shadow: 0.5, edge: 4 }); cut(P_rr(-200, -130, 400, 34, 8), P.gold, { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** the gate of Madhu's city by day */
function madhuGate(seed, t, open = 0, x = 540) { skyPage(seed, '#EBCB98'); cloud(180 + Math.sin(t * 0.4) * 20, 380, 0.7, 0.85); cloud(900, 480, 0.6, 0.8); palace(x - 390, 1060, 0.5, 1); palace(x + 390, 1060, 0.5, 1); goldWall(1000, t); lankaGate(x, 1480, 1.12, open, t); ground(1470, '#B7976A'); }
/** Mathura on the far bank of the Yamuna; k 0..1 builds it up */
function mathura(seed, t, k = 1, o = {}) {
  skyPage(seed, o.sky || '#EBD3A0'); cloud(200 + Math.sin(t * 0.4) * 20, 470, 0.7, 0.85); cloud(880, 560, 0.6, 0.8); const y = o.y0 ?? 1090;
  const b = [[() => palace(540, y, 0.72, 1), 540, 0], [() => gopuram(190, y, 0.62, t), 190, 0.18], [() => gopuram(890, y, 0.68, t), 890, 0.34], [() => palace(20, y + 20, 0.4, 1), 20, 0.5], [() => palace(1060, y + 20, 0.42, 1), 1060, 0.6]];
  for (const [fn, x, a] of b) popAt(x, y, k >= 1 ? 1 : eob(seg(k, a, a + 0.35)), fn); river(t, y + 30, o.y1 ?? 1400);
}
/** a hunter's sack over the shoulder */
const sack = (hx, hy) => { cut(() => { ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx - 190, hy + 40, hx - 170, hy + 220); ctx.quadraticCurveTo(hx - 60, hy + 320, hx + 60, hy + 210); ctx.quadraticCurveTo(hx + 70, hy + 60, hx, hy); }, '#8A6A48', { shadow: 0.5, edge: 4 }); circle(hx, hy + 6, 22, '#5A4028'); };
/** an uprooted tree swung as a club; (x, y) = trunk end */
function treeClub(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); forestTree(0, 0, s); ctx.strokeStyle = P.sepia; ctx.lineWidth = 12 * s; ctx.lineCap = 'round'; for (const k of [-2, -1, 0, 1, 2]) { ctx.beginPath(); ctx.moveTo(k * 9 * s, -4); ctx.lineTo(k * 34 * s, 60 * s); ctx.stroke(); } ctx.restore(); }
/** the plan of the city from above: a crescent of houses hugging the bend of the Yamuna */
function crescentPlan(t, k) {
  K.parchment(9441); wash('#8C9A5E', 0.35); ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = P.edge; ctx.lineWidth = 190; const rv = () => { ctx.beginPath(); ctx.moveTo(1250, 330); ctx.bezierCurveTo(500, 420, 380, 1180, 1250, 1500); ctx.stroke(); }; rv(); ctx.strokeStyle = WATER[0]; ctx.lineWidth = 168; rv(); ctx.strokeStyle = 'rgba(244,239,226,0.6)'; ctx.lineWidth = 7; ctx.setLineDash([60, 70]); ctx.lineDashOffset = -t * 90; rv(); ctx.restore();
  const cx = 760, cy = 930, moonPath = () => { ctx.beginPath(); ctx.arc(cx, cy, 560, Math.PI * 0.68, Math.PI * 1.32); ctx.bezierCurveTo(330, 680, 330, 1180, cx + 560 * Math.cos(Math.PI * 0.68), cy + 560 * Math.sin(Math.PI * 0.68)); ctx.closePath(); };
  glow(330, 930, 520, 0.9 * k); ctx.save(); ctx.globalAlpha = clamp(k * 2); cut(moonPath, '#F2D27A', { shadow: 0.7, edge: 6 }); ctx.restore();
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.76 + i * 0.06), r = 495 - Math.abs(i - 4) * -9, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); popAt(x, y + 26, eob(seg(k, i * 0.07, i * 0.07 + 0.3)), () => palace(x, y + 26, i % 2 ? 0.1 : 0.13, 1)); }
}

export function buildShots() {
  const S = [], CUES = [], cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const pop = (lt, a, dur = 0.35) => (lt > a ? eob(seg(lt, a, a + dur)) : 0);
  /** a shot on script line i, starting at the line or at `word`; draw(lt, t, at) with at(word) = seconds into the shot */
  const sc = (id, i, word, note, draw, o = {}) => {
    const st = id === 'H0a' ? 0 : word ? Wd(word, i) - (o.off ?? 0.12) : L(i) - 0.08, at = (x) => Wd(x, i) - st;
    S.push({ id, at: st, cam: o.cam || [540, 1000], zoom: o.zoom ?? 0.13, note, draw: (lt, d, t) => draw(lt, t, at, d) });
    cue(st || 0.05, 'whoosh', { gain: 0.5 });
    for (const [x, type, gain] of o.cues || []) cue(typeof x === 'number' ? st + x : Wd(x, i), type, type === 'sparkle' ? { dur: 0.7 } : gain ? { gain } : {});
  };
  const slip = (txt, k, size = 116, r = -0.03) => K.slip(txt, 540, 330, k, r, size);

  sc('H0a', 0, null, 'hook: Krishna with his flute before Mathura', (lt, t) => {
    mathura(9401, t); aura(540, 1000, 560, t, 0.9); person({ ...KR, x: 540, y: 1590, h: 800, halo: 1, arm: 118, back: 100, hold: flute }); slip('मथुरा', pop(lt, -0.4), 160);
  }, { cues: [[0.1, 'sparkle']] });
  sc('H0b', 0, 'राम', 'hook: Rama and his youngest brother', (lt, t, at) => {
    palaceDay(9402); palace(540, 1330, 0.95, 1); ground(1330, '#B7976A'); ramaBow(300, 1590, 780, { halo: 1 }); popAt(760, 1590, pop(lt, at('छोटे') - 0.3), () => shat(760, 1590, 680, { dir: -1, arm: 40 })); slip('सबसे छोटा भाई', pop(lt, at('छोटे') - 0.1), 116, 0.03);
  }, { cues: [['छोटे', 'pop']] });
  sc('H0c', 0, 'शत्रुघ्न', 'hook: Shatrughna, bow in hand, the city rising behind him', (lt, t) => {
    mathura(9403, t, seg(lt, -0.1, 0.7)); aura(420, 1050, 480, t, 0.8); shatBow(420, 1590, 780, t); slip('शत्रुघ्न', pop(lt, 0.02), 156);
  }, { cues: [[0.05, 'slam', 0.45]] });
  sc('H1', 1, null, 'title ribbon', (lt, t) => {
    mathura(9404, t, 1, { sky: '#F0C98A' }); glow(540, 850, 520, 0.7); sparkles(540, 800, 330, t, 1); shat(540, 1590, 640, { arm: 150, back: 20 }); K.ribbon('मथुरा की कहानी', 540, 330, pop(lt, 0.03, 0.4), 104);
  }, { cues: [[0.05, 'pop', 0.6]] });

  sc('S02', 2, null, 'Madhuvana on the Yamuna, a dark shape among the trees', (lt, t, at) => {
    madhuvan(9405, t, 0.25); reeds(170, 1500, 0.8, t); reeds(930, 1520, 0.8, t); forestTree(240, 1080, 0.6); rakshasaShadow(620, 1150, 420, seg(lt, 0.4, 0.9) * 0.9); slip('मधुवन', pop(lt, at('मधुवन') - 0.1), 150);
  }, { cues: [['मधुवन', 'pop']] });
  sc('S02b', 2, 'लवणासुर', 'Lavanasura', (lt, t) => {
    forestPage(9406, 0.45); ground(1470, '#6B6A48'); glow(540, 950, 620, 0.55, '217,96,60'); lavan(540, 1590, 860, { arm: 60 + Math.sin(t * 5) * 8, back: 50 }); slip('लवणासुर', pop(lt, 0.05), 150, 0.03);
  }, { cues: [[0.05, 'slam', 0.6]] });
  sc('S02c', 2, 'ऋषियों', 'he chases the sages', (lt, t) => {
    ashram(9407, t, 0.2); const x = lt * 90; for (const i of [0, 1]) sage(i, 620 + i * 230 + x, 1600, 440, { arm: 130, back: 120, bob: walkBob(t + i, 12) * 1.6 }); lavan(200 + x, 1590, 720, { arm: 95 + Math.sin(t * 9) * 8, back: 80, bob: walkBob(t, 9) * 1.4 }); slip('ऋषि भागे!', pop(lt, 0.15), 128);
  }, { cues: [[0.1, 'thud', 0.5], [0.45, 'thud', 0.5], [0.8, 'thud', 0.5]] });

  sc('S03', 3, null, 'the trident of Shiva in his hand', (lt, t, at) => {
    skyPage(9408, '#D9B98A'); wash(C.dusk, 0.4); ground(1470, '#5A5048'); glow(660, 760, 460, 0.9); lavan(440, 1590, 760, { arm: 70, back: 20, hold: holdTri }); slip('शिव का त्रिशूल', pop(lt, at('त्रिशूल') - 0.1), 124);
  }, { cues: [['त्रिशूल', 'sparkle']] });
  sc('S03b', 3, 'पिता', 'Shiva gives the trident to Madhu', (lt, t, at) => {
    himalaya(9409); snow(t, 0.7); ground(1470, '#E8E4DC'); aura(300, 1000, 460, t, 1); person({ ...SHIVA, x: 290, y: 1590, h: 780, halo: 1, arm: 78, back: 15, hold: holdTri }); bowing({ ...MADHU, x: 850, y: 1590, h: 560, dir: -1, arm: 80, back: 70 }, 0.35); slip('मधु को वरदान', pop(lt, at('मधु') - 0.05), 124, 0.03);
  }, { cues: [['मधु', 'pop']] });

  sc('S04', 4, null, 'trident up: a ring of protection', (lt, t) => {
    skyPage(9410, '#D9B98A'); wash(C.dusk, 0.35); ground(1470, '#5A5048'); abhayRing(540, 1080, 420, seg(lt, 0.2, 0.7), t); lavan(500, 1590, 720, { arm: 80, back: 20, hold: holdTri }); slip('त्रिशूल हाथ में', pop(lt, 0.1), 122);
  }, { cues: [[0.2, 'sparkle']] });
  sc('S04b', 4, 'कोई', 'arrows bounce off', (lt, t) => {
    skyPage(9411, '#D9B98A'); wash(C.dusk, 0.35); ground(1470, '#5A5048'); lavan(640, 1590, 740, { dir: -1, arm: 80, back: 20, hold: holdTri }); for (let i = 0; i < 4; i++) { const k = ((lt * 1.5 + i * 0.27) % 1), y = 880 + i * 150; if (k < 0.55) arrowShaft(lerp(-120, 330, k / 0.55), y, 1.1, 0); else { const q = (k - 0.55) / 0.45; arrowShaft(lerp(330, 130, q), y + q * q * 420, 1.1, -2.4 * q); impact(370, y, q * 0.9 + 0.05, 0.4); } } slip('कोई नहीं मार सकता!', pop(lt, 0.1), 100, 0.03);
  }, { cues: [[0.3, 'tock', 0.5], [0.65, 'tock', 0.5], [1.0, 'tock', 0.5]] });

  sc('S05', 5, null, 'the sages come to Rama court', (lt, t) => {
    court(); enthroned(800, 1560, 640, t, { dir: -1, arm: 40 }); const k = eo(seg(lt, 0, 0.7)); for (const i of [2, 1, 0]) sage(i, lerp(-80, 130, k) + i * 180, 1590 - (2 - i) * 6, 500, { ...NAMASTE, bob: walkBob(t + i) * (1 - k) }); slip('राम जी, बचाइए!', pop(lt, 0.4), 122);
  }, { cues: [[0.4, 'pop']] });
  sc('S05b', 5, 'शत्रुघ्न', 'Shatrughna steps forward', (lt, t, at) => {
    court(); person({ ...LAKSH, x: 150, y: 1520, h: 520 }); person({ ...BHARATK, x: 930, y: 1520, h: 520, dir: -1 }); aura(540, 1050, 480, t, 0.8); shat(540, 1590, 800, { pre: 1, arm: lt > at('मैं') - 0.2 ? 150 : 60, back: 15 }); slip('मैं जाऊँगा!', pop(lt, at('मैं') - 0.1), 144, 0.03);
  }, { cues: [['मैं', 'slam', 0.45]] });

  sc('S06', 6, null, 'Rama lowers a crown on Shatrughna', (lt, t, at) => {
    court(); ramaBow(250, 1590, 780, { arm: 118, halo: 1 }); const k = eio(seg(lt, 0.1, at('मधु') - 0.1)); aura(700, 1050, 420, t, k); shat(700, 1590, 640, { pre: 1, dir: -1, ...NAMASTE }); crown(700, lerp(700, 975, k), 0.95, t, 0.9); slip('पहले ही राजतिलक', pop(lt, at('पहले') - 0.1), 104);
  }, { cues: [['मधु', 'sparkle']] });
  sc('S06b', 6, 'राजा', 'the new king under the royal umbrella, petals', (lt, t) => {
    court(); aura(540, 1000, 560, t, 1); throne(540, 1580, 1.25); shat(540, 1590, 720, { arm: 130, back: 15, holdBack: null }); petalRain(t, 1, 3); slip('राजा शत्रुघ्न', pop(lt, 0), 132, 0.03);
  }, { cues: [[0.05, 'slam', 0.4]], off: 0.3 });

  sc('S07', 7, null, 'the divine arrow on Rama palm', (lt, t, at) => {
    cosmos(9412, t); aura(540, 900, 620, t, 1); ramaBow(300, 1600, 740, { arm: 105, halo: 1 }); shat(850, 1600, 600, { dir: -1, arm: 100, back: 90 }); brahmastra(600, 850 + Math.sin(t * 4) * 12, 1.5 * pop(lt, 0.15), -0.2, t, 0.6); slip('दिव्य बाण', pop(lt, at('दिव्य') - 0.05), 144);
  }, { cues: [['दिव्य', 'sparkle']] });
  sc('S07b', 7, 'रावण', 'not used even on Ravana', (lt, t, at) => {
    battlePage(9413, t); wash('#7A2E2A', 0.2); ravana(740, 1590, 640, { dir: -1, arm: 90, back: 30 }); ramaBow(180, 1590, 560, { halo: 1 }); brahmastra(430, 760, 1.0, 0, t, 0); crossOut(430, 760, pop(lt, at('नहीं') - 0.1), 0.75); slip('रावण पर भी नहीं!', pop(lt, 0.1), 112, 0.03);
  }, { cues: [['नहीं', 'slam', 0.5]] });

  sc('S08', 8, null, 'Rama whispers the secret', (lt, t, at) => {
    palaceDay(9414); court(); wash('#1E2440', 0.35); glow(540, 1000, 520, 0.7); ramaBow(330, 1590, 780, { arm: 78, halo: 1 }); shat(740, 1590, 700, { dir: -1, arm: 20 }); slip('एक राज़…', pop(lt, at('राज़') - 0.1), 144);
  }, { cues: [['राज़', 'pop']] });
  sc('S08b', 8, 'त्रिशूल', 'the trident stays home on its altar', (lt, t, at) => {
    court(); torches(t); triAltar(380, 1580, 1.25, t, 1); const k = seg(lt, at('शिकार') - 0.3, at('शिकार') + 0.9); lavan(lerp(780, 1010, k), 1590, 640, { arm: 20, bob: walkBob(t, 9), holdBack: sack }); slip('त्रिशूल घर पर', pop(lt, 0.1), 124, 0.03);
  }, { cues: [[0.1, 'pop'], ['शिकार', 'tock', 0.4]] });

  sc('S09', 9, null, 'the plan: block the gate', (lt, t, at) => {
    K.parchment(9415); card(540, 960, 860, 900, pop(lt, -0.05), () => { ctx.save(); ctx.translate(-110, -640); madhuGate(9416, t, 0); shat(540, 1500, 470, { arm: 90, back: -90 }); ctx.restore(); }, -0.02); slip('दरवाज़ा रोक लेना', pop(lt, at('दरवाज़ा') - 0.1), 112);
  }, { cues: [['दरवाज़ा', 'pop'], ['रोक', 'slam', 0.55]] });

  sc('S10', 10, null, 'Shatrughna drives off in a chariot', (lt, t) => {
    chitrakoot(9417, t); ratha(lerp(120, 330, seg(lt, 0, 1.4)), 1550, 0.78, t * 5, () => shat(0, -170, 400, { arm: 70 }), t, 1); dust(120, 1560, (t * 1.2) % 1, 1.4); slip('शत्रुघ्न चले', pop(lt, 0.1), 136);
  }, { cues: [[0.1, 'pop'], [0.4, 'tock', 0.4], [0.7, 'tock', 0.4]] });
  sc('S10b', 10, 'वाल्मीकि', 'Valmiki welcomes him at dusk', (lt, t) => {
    ashram(9418, t, 0.35); glow(300, 1000, 420, 0.6); valmiki(300, 1590, 660, { arm: 80, back: 20 }); shat(790, 1590, 640, { dir: -1, ...NAMASTE }); diya(560, 1570, 1.0, t); slip('वाल्मीकि आश्रम', pop(lt, 0.1), 116, 0.03);
  }, { cues: [[0.1, 'pop']] });

  sc('S11', 11, null, 'night over the hermitage', (lt, t) => {
    nightLand(9419, t); moon(820, 520, 84); forestTree(110, 1490, 0.9); kuti(540, 1500, 1.7); glow(540, 1400, 420, 0.7 + 0.2 * Math.sin(t * 5)); shat(930, 1580, 330, { dir: -1, arm: 20 }); slip('उसी रात…', pop(lt, 0.1), 140);
  }, { cues: [[0.1, 'pop']] });
  sc('S11b', 11, 'सीता', 'Sita with the twins', (lt, t, at) => {
    nightLand(9420, t); aura(540, 1050, 560, t, 1); person({ ...SITA_V, x: 540, y: 1590, h: 760, halo: 1, arm: 50, back: 50 }); baby(330, 1330, 1.25 * pop(lt, at('लव') - 0.1), '#E3B98F', 1, '#F2D27A'); baby(760, 1330, 1.25 * pop(lt, at('कुश') - 0.1), '#5A7FA8', 1, '#F4EFE2'); K.slip('लव', 300, 340, pop(lt, at('लव') - 0.05), -0.05, 140); K.slip('कुश', 780, 340, pop(lt, at('कुश') - 0.05), 0.05, 140); sparkles(540, 800, 380, t, 0.9);
  }, { cues: [['लव', 'pop'], ['कुश', 'pop'], ['जन्म', 'sparkle']] });

  sc('S12', 12, null, 'he crosses the Yamuna at dawn by boat', (lt, t) => {
    riverPage(9421, t, 0, 1010, 1500); sun(820, 640, 90, t, 0.8); const x = lerp(260, 640, seg(lt, 0, 1.5)), y = 1370 + Math.sin(t * 3) * 8; shat(x, y - 20, 480, { arm: 80, back: 15 }); cut(() => { ctx.beginPath(); ctx.moveTo(x - 270, y - 60); ctx.quadraticCurveTo(x, y + 10, x + 270, y - 60); ctx.quadraticCurveTo(x + 190, y + 70, x, y + 70); ctx.quadraticCurveTo(x - 190, y + 70, x - 270, y - 60); }, '#7A5634'); slip('यमुना पार', pop(lt, 0.1), 138);
  }, { cues: [[0.1, 'pop'], [0.3, 'plop', 0.5]] });
  sc('S12b', 12, 'धनुष', 'he takes his stand at the gate', (lt, t, at) => {
    madhuGate(9422, t, 0); aura(540, 1100, 460, t, 0.7); shatBow(540, 1590, 660, t); slip('दरवाज़ा बंद!', pop(lt, at('दरवाज़े') - 0.1), 132, 0.03);
  }, { cues: [['दरवाज़े', 'slam', 0.5]] });

  sc('S13', 13, null, 'noon: Lavana comes back from the hunt with a sack', (lt, t) => {
    skyPage(9423, '#F0D08A'); sun(820, 620, 120, t, 1); hills(1440); ground(1440, '#B7976A'); lavan(lerp(250, 460, seg(lt, 0, 1.2)), 1590, 800, { arm: 30, back: 150, holdBack: sack, bob: walkBob(t, 9) * 1.5 }); slip('दोपहर', pop(lt, 0.05), 144);
  }, { cues: [[0.15, 'thud', 0.6], [0.55, 'thud', 0.6]] });
  sc('S13b', 13, 'रुको', 'wait, let me fetch my weapon', (lt, t, at) => {
    madhuGate(9424, t, 0, 700); shatBow(800, 1590, 580, t, { dir: -1 }); lavan(270, 1590, 720, { arm: 125 + Math.sin(t * 7) * 6, back: 30 }); thoughtOf(300, 640, 0.95 * pop(lt, at('हथियार') - 0.2), () => trishul(0, 130, 190)); if (lt < at('हथियार') - 0.2) slip('रुको!', pop(lt, 0.03), 150); else slip('हथियार लाने दो', 1, 116);
  }, { cues: [[0.05, 'boing', 0.4], ['हथियार', 'pop']] });

  sc('S14', 14, null, 'Shatrughna refuses', (lt, t, at) => {
    madhuGate(9425, t, 0); aura(540, 1000, 540, t, 0.9); shatBow(480, 1590, 860, t, { draw: seg(lt, 0.3, 0.9) }); slip('जाने कौन देता है?', pop(lt, at('जाने') - 0.1), 112);
  }, { cues: [['जाने', 'slam', 0.45]] });

  sc('S15', 15, null, 'Lavana tears out a tree', (lt, t, at) => {
    forestPage(9426, 0.25); ground(1470, '#7A7A4E'); const k = eo(seg(lt, 0.15, 0.7)); shake(lt, 0.2, 0.6, 14); lavan(400, 1590, 780, { arm: lerp(60, 140, k), back: lerp(50, 130, k) }); treeClub(lerp(690, 610, k), lerp(1500, 980, k), 1.15, lerp(0, 0.35, k)); dust(690, 1520, seg(lt, 0.2, 1.1), 2.2); slip('पेड़ उखाड़ा!', pop(lt, at('उखाड़कर') - 0.1), 136);
  }, { cues: [[0.2, 'thud', 0.8]] });
  sc('S15b', 15, 'शत्रुघ्न', 'the blow; he falls', (lt, t, at) => {
    madhuGate(9427, t, 0, 640); const f = eio(seg(lt, 0.25, 0.8)); shake(lt, 0.2, 0.7, 24); const sw = lerp(-0.2, 1.25, eo(seg(lt, 0, 0.28))); lavan(170, 1590, 720, { arm: 110, back: 60 }); treeClub(330, 1200, 0.85, sw); fallBack((x, y) => shat(x, y, 520, { arm: lerp(30, 140, f), back: 30, dir: -1 }), 450, 1500, f, -1); impact(480, 1080, seg(lt, 0.18, 0.65), 1.5); if (f > 0.9) dizzy(900, 1330, t, 1); slip('बेहोश!', pop(lt, at('बेहोश') - 0.1), 150, 0.03);
  }, { cues: [[0.2, 'slam', 0.9], [0.75, 'thud', 0.7]] });

  sc('S16', 16, null, 'Lavana thinks he is dead and laughs', (lt, t, at) => {
    madhuGate(9428, t, 0, 640); wash(C.dusk, 0.25); fallBack((x, y) => shat(x, y, 500, { arm: 120, back: 30, dir: -1 }), 460, 1500, 1, -1); lavan(270, 1590, 780, { arm: 150, back: 140 }); laugh(780, 900, pop(lt, 0.2), t); slip('ये तो मर गया!', pop(lt, at('मर') - 0.2), 126);
  }, { cues: [[0.2, 'boing', 0.4]] });
  sc('S16b', 16, 'यही', 'his mistake: a big cross', (lt, t) => {
    skyPage(9429, '#D9A07A'); ground(1470, '#8A6A48'); lavan(540, 1590, 840, { dir: -1, arm: 20, back: 150, holdBack: sack, bob: walkBob(t, 9) * 1.4 }); bigText('!', 230, 900, 330, P.crimson, pop(lt, 0.1)); slip('सबसे बड़ी भूल', pop(lt, 0.05), 124, 0.03);
  }, { cues: [[0.08, 'slam', 0.6]] });
  sc('S16c', 16, 'त्रिशूल', 'the trident waits at home, alone', (lt, t) => {
    court(); torches(t); wash('#1E2440', 0.35); triAltar(540, 1590, 1.3, t, 1); bigText('?', 860, 900, 230, P.crimson, pop(lt, 0.25)); slip('त्रिशूल घर पर ही!', pop(lt, 0.05), 110);
  }, { cues: [[0.05, 'pop']] });

  sc('S17', 17, null, 'Shatrughna wakes and rises', (lt, t) => {
    madhuGate(9430, t, 0); const k = 1 - eio(seg(lt, 0.15, 0.85)); aura(540, 1100, 520, t, 1 - k); fallBack((x, y) => shat(x, y, 720, { arm: lerp(20, 120, k), back: 20 }), lerp(540, 860, k), 1590, k, 1); slip('होश आ गया!', pop(lt, 0.5), 134);
  }, { cues: [[0.4, 'sparkle']] });
  sc('S17b', 17, 'वही', 'he looses the divine arrow', (lt, t, at) => {
    cosmos(9431, t); const r = at('चला'); aura(330, 1050, 540, t, 1); shatBow(300, 1600, 800, t, { draw: lt < r ? seg(lt, 0, 0.5) : 0, astra: lt < r }); if (lt >= r) { const k = seg(lt, r, r + 0.45); brahmastra(lerp(560, 1500, k), 1050, 1.5, 0, t, 1); flash(0.5 * (1 - seg(lt, r, r + 0.25))); } slip('दिव्य बाण!', pop(lt, 0.1), 142, 0.03);
  }, { cues: [['चला', 'zip', 0.9]] });

  sc('S18', 18, null, 'Lavana falls like a mountain; his crown rolls', (lt, t) => {
    madhuGate(9432, t, 0); shake(lt, 0.55, 0.6, 22); const f = eio(seg(lt, 0.1, 0.6)); fallBack((x, y) => lavan(x, y, 700, { arm: lerp(60, 140, f), back: 60, dir: -1 }), 190, 1500, f, -1); glow(420, 1200, 500, 0.8 * (1 - seg(lt, 0, 0.6))); dust(620, 1530, seg(lt, 0.55, 1.4), 2.6); slip('लवण का अंत', pop(lt, 0.35), 138);
  }, { cues: [[0.55, 'slam', 0.9]] });
  sc('S18b', 18, 'त्रिशूल', 'the trident flies back to Shiva on Kailash', (lt, t, at) => {
    himalaya(9433); snow(t, 0.7); kailash(720, 1500, 1.0, 0.6, t); ground(1490, '#E8E4DC'); const k = eio(seg(lt, 0.05, at('पास'))); aura(740, 1080, 420, t, 1); person({ ...SHIVA, x: 740, y: 1590, h: 720, dir: -1, halo: 1, arm: 80, back: 15 }); const [hx, hy] = handPt(740, 1590, 720, 80, -1); const x = lerp(-80, hx, k), y = lerp(620, hy, k) - Math.sin(k * Math.PI) * 120; glow(x, y - 150, 300, 0.9); ctx.save(); ctx.translate(x, y); ctx.rotate((1 - k) * -1.1); trishul(0, 330, 700); ctx.restore(); sparkles(x, y, 200, t, 1); slip('शिव जी के पास', pop(lt, at('शिव') - 0.05), 122, 0.03);
  }, { cues: [[0.05, 'whoosh', 0.9], ['शिव', 'sparkle']] });

  sc('S19', 19, null, 'the new city pops up, building by building', (lt, t) => {
    mathura(9434, t, seg(lt, 0, 1.1)); shat(250, 1600, 560, { arm: 110, back: 15 }); villager(1, 720, 1600, 430, { dir: -1, arm: 150, back: 140 }); villager(0, 920, 1600, 430, { dir: -1, arm: 150, back: 140 }); slip('नई नगरी', pop(lt, 0.2), 140);
  }, { cues: [[0.05, 'pop'], [0.3, 'pop'], [0.5, 'pop'], [0.75, 'pop']] });
  sc('S19b', 19, 'यमुना', 'the plan from above: a half moon on the river bend', (lt, t, at) => {
    crescentPlan(t, seg(lt, 0, 1.1)); K.slip('यमुना', 850, 1240, pop(lt, 0.15), -0.08, 84); slip('आधे चाँद जैसी', pop(lt, at('आधे') - 0.05), 122, 0.03);
  }, { cues: [[0.15, 'pop'], ['आधे', 'sparkle']] });
  sc('S19c', 19, 'है', 'today Mathura: Krishna and Shatrughna', (lt, t, at) => {
    mathura(9435, t, 1, { sky: '#F0C98A' }); aura(720, 1050, 460, t, 1); shat(290, 1590, 660, { arm: 60 }); person({ ...KR, x: 740, y: 1590, h: 720, dir: -1, halo: 1, arm: 118, back: 100, hold: flute }); slip('आज की मथुरा', pop(lt, at('आज') - 0.1), 134);
  }, { cues: [['आज', 'sparkle']] });

  sc('S20', 20, null, 'viewers wonder', (lt, t, at) => {
    palaceDay(9436); ground(1480, '#C9A86A'); villager(0, 290, 1590, 600, { arm: 60 }); villager(1, 800, 1590, 580, { dir: -1, arm: 90 }); thought(560, 740, 1.5 * pop(lt, 0.1), t); slip('आपको पता था?', pop(lt, at('पता')), 116);
  }, { cues: [['पता', 'pop']] });
  sc('S20b', 20, 'कमेंट', 'comment', (lt, t) => {
    skyPage(9437, '#EBD9A8'); ground(1480, '#B7976A'); bubble(610, 760, 1.25 * pop(lt, 0.03, 0.4), t); villager(1, 330, 1590, 560, { arm: 130 + Math.sin(t * 8) * 12 }); K.slip('कमेंट कीजिए', 540, 340, pop(lt, 0.1), 0.03, 116);
  }, { cues: [[0.05, 'pop']] });

  sc('S21', 21, null, 'lesson: the trident unused on its altar', (lt, t, at) => {
    court(); torches(t); triAltar(540, 1590, 1.35, t, 0.6); K.slip('काम नहीं आया', 540, 1130, pop(lt, at('हथियार')), 0.03, 92); K.ribbon('सीख', 540, 330, pop(lt, 0.03, 0.4), 126);
  }, { cues: [[0.05, 'pop', 0.6], ['हथियार', 'slam', 0.4]] });
  sc('S21b', 21, 'सही', 'Shatrughna before his city at sunset, loops to the hook', (lt, t, at) => {
    mathura(9438, t, 1, { sky: '#F0C08A' }); aura(480, 1000, 540, t, 1); shatBow(460, 1590, 800, t); slip('सही मौक़ा', pop(lt, at('मौक़ा') - 0.05), 146, 0.03);
  }, { cues: [['मौक़ा', 'sparkle']] });

  return { shots: S, cues: CUES };
}
