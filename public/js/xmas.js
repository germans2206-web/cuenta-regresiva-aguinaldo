// Navidad en el taller: adornos, luces que se enredan en los engranajes, focos que se caen,
// y lo que los personajes tienen en la mano (copa de sidra, pan dulce, botella).
import { machineCtl, lightsY } from './machine.js';

const NS = 'http://www.w3.org/2000/svg';
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const BULB = ['#ff5a5f', '#ffd166', '#46d38b', '#fff1d0', '#7fd8ff'];

function layer(id, before, z) {
  const s = document.createElementNS(NS, 'svg');
  s.id = id; s.setAttribute('viewBox', '0 0 1920 1080'); s.setAttribute('aria-hidden', 'true');
  s.classList.add('xmas-layer');
  if (z != null) s.style.zIndex = z;
  before.parentNode.insertBefore(s, before);
  return s;
}
const g = (parent, html, cls) => { const e = document.createElementNS(NS, 'g'); if (cls) e.setAttribute('class', cls); e.innerHTML = html; parent.appendChild(e); return e; };

/* ---------- Piezas dibujadas ---------- */
const bauble = (x, y, r, c, cap = '#d9b25a') => `
  <circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#1d1612" stroke-width="2.5"/>
  <ellipse cx="${x - r * 0.35}" cy="${y - r * 0.35}" rx="${r * 0.28}" ry="${r * 0.18}" fill="#fff" opacity=".55" transform="rotate(-35 ${x - r * 0.35} ${y - r * 0.35})"/>
  <path d="M${x - r * 0.95} ${y} Q${x} ${y + r * 0.35} ${x + r * 0.95} ${y}" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>
  <rect x="${x - r * 0.32}" y="${y - r - 6}" width="${r * 0.64}" height="8" rx="2" fill="${cap}" stroke="#1d1612" stroke-width="2"/>`;
const bow = (x, y, s = 1, c = '#d7263d') => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0 C-26 -22 -40 4 -22 10 C-12 14 -4 6 0 0 Z" fill="${c}" stroke="#1d1612" stroke-width="2.5"/>
    <path d="M0 0 C26 -22 40 4 22 10 C12 14 4 6 0 0 Z" fill="${c}" stroke="#1d1612" stroke-width="2.5"/>
    <path d="M-3 4 L-14 34 L-6 30 L-2 38 Z M3 4 L14 34 L6 30 L2 38 Z" fill="${c}" stroke="#1d1612" stroke-width="2.5" stroke-linejoin="round"/>
    <circle r="7" fill="#a8172a" stroke="#1d1612" stroke-width="2.5"/>
  </g>`;
const bulb = (x, y, c, rot = 0) => `
  <g transform="rotate(${rot} ${x} ${y})"><rect x="${x - 4}" y="${y - 7}" width="8" height="7" fill="#c9a45a" stroke="#1d1612" stroke-width="1.2"/>
  <ellipse cx="${x}" cy="${y + 8}" rx="6.5" ry="9.5" fill="${c}" stroke="#1d1612" stroke-width="1.5"/>
  <circle cx="${x}" cy="${y + 8}" r="15" fill="${c}" opacity=".22"/></g>`;

/* Guirnalda de pino con esferas y moños sobre el borde del panel */
function garland(svg) {
  const x0 = 486, x1 = 1434, y = 230, n = 7, w = (x1 - x0) / n;
  let d = `M${x0} ${y}`;
  const dips = [];
  for (let i = 0; i < n; i++) { const a = x0 + i * w, b = a + w; d += ` Q${a + w / 2} ${y + 42} ${b} ${y}`; dips.push([a + w / 2, y + 21]); }
  const cols = ['#d7263d', '#ffd166', '#2bb673', '#d7263d', '#7fd8ff', '#ffd166', '#2bb673'];
  g(svg, `
    <path d="${d}" fill="none" stroke="#0c3d24" stroke-width="22" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#1f7a46" stroke-width="16" stroke-linecap="round" stroke-dasharray="3 5"/>
    <path d="${d}" fill="none" stroke="#3fae6a" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 9" opacity=".9"/>
    <path d="${d}" fill="none" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="1 14" stroke-linecap="round"/>
    ${dips.map(([x, yy], i) => `<g class="swing" style="transform-origin:${x}px ${yy}px;animation-delay:${(-i * 0.37).toFixed(2)}s"><line x1="${x}" y1="${yy}" x2="${x}" y2="${yy + 14}" stroke="#1d1612" stroke-width="2"/>${bauble(x, yy + 30, 11, cols[i])}</g>`).join('')}
    ${bow(x0 + 4, y + 2, 0.95)}${bow(x1 - 4, y + 2, 0.95)}`);
}

/* Gorro de Papá Noel en el manómetro (le queda grande) */
const santaHat = (x, y, s = 1, rot = -14) => `
  <g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M-46 4 C-40 -40 -6 -66 30 -60 C52 -56 64 -36 70 -12 C58 -30 40 -34 32 -24 C22 -10 34 0 40 4 Z" fill="#d7263d" stroke="#1d1612" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-10 -52 C4 -60 22 -58 30 -50" fill="none" stroke="#ff6b7a" stroke-width="5" stroke-linecap="round" opacity=".6"/>
    <rect x="-52" y="-4" width="98" height="20" rx="10" fill="#fffaf0" stroke="#1d1612" stroke-width="3"/>
    <circle cx="72" cy="-8" r="12" fill="#fffaf0" stroke="#1d1612" stroke-width="3"/>
  </g>`;

/* Media navideña colgada del caño, con el nombre del dueño */
const stocking = (x, y, c, name, rot = 0) => `
  <g class="swing slow" style="transform-origin:${x}px ${y}px" transform="rotate(${rot} ${x} ${y})">
    <line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y + 4}" stroke="#1d1612" stroke-width="2.5"/>
    <path d="M${x - 16} ${y + 2} L${x + 16} ${y + 2} L${x + 16} ${y + 52} Q${x + 16} ${y + 74} ${x - 6} ${y + 76} L${x - 30} ${y + 76} Q${x - 44} ${y + 74} ${x - 42} ${y + 62} Q${x - 40} ${y + 50} ${x - 16} ${y + 48} Z" fill="${c}" stroke="#1d1612" stroke-width="3" stroke-linejoin="round"/>
    <rect x="${x - 20}" y="${y - 4}" width="40" height="16" rx="5" fill="#fffaf0" stroke="#1d1612" stroke-width="3"/>
    <text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10" fill="#1d1612">${name}</text>
  </g>`;

/* Muñeco de nieve… en Paraguay, en diciembre. Tiene ventilador propio y suda */
const snowman = (x, y) => `
  <g id="snowman">
    <ellipse cx="${x}" cy="${y + 2}" rx="34" ry="6" fill="#9ec6ff" opacity=".45"/>
    <g class="melt" style="transform-origin:${x}px ${y}px">
      <circle cx="${x}" cy="${y - 22}" r="24" fill="#f4f8ff" stroke="#1d1612" stroke-width="3"/>
      <circle cx="${x}" cy="${y - 58}" r="17" fill="#f4f8ff" stroke="#1d1612" stroke-width="3"/>
      <circle cx="${x - 6}" cy="${y - 61}" r="2.5" fill="#1d1612"/><circle cx="${x + 6}" cy="${y - 61}" r="2.5" fill="#1d1612"/>
      <path d="M${x} ${y - 56} l14 3 l-14 3 Z" fill="#ff8c2a" stroke="#1d1612" stroke-width="1.5"/>
      <path d="M${x - 7} ${y - 49} Q${x} ${y - 46} ${x + 7} ${y - 49}" fill="none" stroke="#1d1612" stroke-width="2"/>
      <rect x="${x - 18}" y="${y - 44}" width="36" height="7" rx="3" fill="#d7263d" stroke="#1d1612" stroke-width="2"/>
      <path d="M${x + 10} ${y - 40} l6 18 l-8 -2 Z" fill="#d7263d" stroke="#1d1612" stroke-width="2"/>
      <circle cx="${x}" cy="${y - 28}" r="2.6" fill="#1d1612"/><circle cx="${x}" cy="${y - 18}" r="2.6" fill="#1d1612"/>
      <path class="drip" d="M${x - 19} ${y - 64} q-3 6 0 8 q3 -2 0 -8 Z" fill="#7fd8ff" stroke="#1d1612" stroke-width="1"/>
      <path class="drip d2" d="M${x + 17} ${y - 70} q-3 6 0 8 q3 -2 0 -8 Z" fill="#7fd8ff" stroke="#1d1612" stroke-width="1"/>
    </g>
    <g transform="translate(${x + 52} ${y - 24})">
      <line x1="0" y1="8" x2="0" y2="24" stroke="#1d1612" stroke-width="4"/><rect x="-12" y="22" width="24" height="5" rx="2" fill="#3b4656" stroke="#1d1612" stroke-width="2"/>
      <circle r="14" fill="#c8d3e0" stroke="#1d1612" stroke-width="2.5"/>
      <g class="minifan"><path d="M0 0 L-4 -12 Q0 -15 4 -12 Z M0 0 L12 -4 Q15 0 12 4 Z M0 0 L4 12 Q0 15 -4 12 Z M0 0 L-12 4 Q-15 0 -12 -4 Z" fill="#7a8696" stroke="#1d1612" stroke-width="1"/></g>
      <circle r="3" fill="#1d1612"/>
    </g>
  </g>`;

/* Regalos al pie del arbolito; el de «AGUINALDO» se mueve solo */
const gift = (x, y, w, h, c, rib, label, cls = '') => `
  <g class="${cls}" style="transform-origin:${x + w / 2}px ${y + h}px">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#1d1612" stroke-width="3"/>
    <rect x="${x + w / 2 - 5}" y="${y}" width="10" height="${h}" fill="${rib}" stroke="#1d1612" stroke-width="1.5"/>
    <rect x="${x - 3}" y="${y - 8}" width="${w + 6}" height="12" rx="3" fill="${c}" stroke="#1d1612" stroke-width="3"/>
    <path d="M${x + w / 2} ${y - 8} c-14 -16 -24 -2 -10 2 Z M${x + w / 2} ${y - 8} c14 -16 24 -2 10 2 Z" fill="${rib}" stroke="#1d1612" stroke-width="2"/>
    ${label ? `<rect x="${x + 6}" y="${y + h / 2 - 9}" width="${w - 12}" height="18" rx="4" fill="#fffaf0" stroke="#1d1612" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10" fill="#1d1612">${label}</text>` : ''}
  </g>`;

/* Mesita de las fiestas: pan dulce, sidra en el balde con hielo y copas */
const PANDULCE = (x, y, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-30 0 Q-32 -40 0 -44 Q32 -40 30 0 Z" fill="#c98a3a" stroke="#1d1612" stroke-width="3"/>
    <path d="M-28 -12 Q0 -6 28 -12" fill="none" stroke="#e8b062" stroke-width="3" opacity=".7"/>
    <path d="M-24 -30 Q-10 -46 8 -40 Q22 -38 26 -26" fill="none" stroke="#fff6dc" stroke-width="6" stroke-linecap="round" opacity=".85"/>
    <circle cx="-14" cy="-20" r="3.5" fill="#d7263d"/><circle cx="8" cy="-26" r="3.5" fill="#2bb673"/><circle cx="16" cy="-12" r="3" fill="#d7263d"/><circle cx="-4" cy="-10" r="3" fill="#ffd166"/>
    <rect x="-34" y="-2" width="68" height="6" rx="3" fill="#e9e2d0" stroke="#1d1612" stroke-width="2"/>
  </g>`;
const BOTTLE = (x, y, s = 1, cork = true) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-11 0 L-11 -46 Q-11 -56 -5 -62 L-5 -80 L5 -80 L5 -62 Q11 -56 11 -46 L11 0 Z" fill="#1f6b3a" stroke="#1d1612" stroke-width="3"/>
    <rect x="-11" y="-36" width="22" height="18" fill="#ffd166" stroke="#1d1612" stroke-width="2"/>
    <path d="M-6 -80 L-6 -92 L6 -92 L6 -80 Z" fill="#d9b25a" stroke="#1d1612" stroke-width="2"/>
    ${cork ? `<rect class="cork" x="-5" y="-100" width="10" height="10" rx="3" fill="#b98b52" stroke="#1d1612" stroke-width="2"/>` : ''}
    <rect x="-7" y="-44" width="4" height="34" rx="2" fill="#fff" opacity=".25"/>
  </g>`;
const FLUTE = (x, y, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-9 -54 L9 -54 L6 -24 Q0 -18 -6 -24 Z" fill="#fff6d0" fill-opacity=".35" stroke="#1d1612" stroke-width="2.5"/>
    <path d="M-8 -44 L8 -44 L6 -25 Q0 -20 -6 -25 Z" fill="#ffd166" stroke="none"/>
    <circle class="fizz" cx="-2" cy="-30" r="1.6" fill="#fff"/><circle class="fizz f2" cx="3" cy="-34" r="1.3" fill="#fff"/>
    <line x1="0" y1="-20" x2="0" y2="-4" stroke="#1d1612" stroke-width="2.5"/>
    <ellipse cx="0" cy="-3" rx="9" ry="3" fill="#fff6d0" stroke="#1d1612" stroke-width="2"/>
  </g>`;
function partyTable(svg) {
  const x = 1376, y = 790;
  g(svg, `
    <rect x="${x - 62}" y="${y}" width="124" height="10" rx="3" fill="#7a4a24" stroke="#1d1612" stroke-width="3"/>
    <path d="M${x - 66} ${y} L${x + 66} ${y} L${x + 58} ${y + 26} L${x - 58} ${y + 26} Z" fill="#d7263d" stroke="#1d1612" stroke-width="3"/>
    <path d="M${x - 58} ${y + 26} l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8" fill="none" stroke="#fffaf0" stroke-width="3"/>
    <rect x="${x - 54}" y="${y + 26}" width="7" height="30" fill="#5a3418" stroke="#1d1612" stroke-width="2"/><rect x="${x + 47}" y="${y + 26}" width="7" height="30" fill="#5a3418" stroke="#1d1612" stroke-width="2"/>
    <g id="tablePan">${PANDULCE(x - 28, y - 2, 0.85)}</g>
    <g id="tableBucket">
      <path d="M${x + 14} ${y} L${x + 18} ${y - 36} L${x + 58} ${y - 36} L${x + 62} ${y} Z" fill="#c8d3e0" stroke="#1d1612" stroke-width="3"/>
      <g id="tableBottle">${BOTTLE(x + 38, y - 22, 0.62)}</g>
      <path d="M${x + 20} ${y - 36} q6 -8 12 0 q6 -8 12 0 q6 -8 12 0" fill="#e8f6ff" stroke="#1d1612" stroke-width="2"/>
    </g>
    <g id="tableFlutes">${FLUTE(x + 4, y, 0.7)}${FLUTE(x - 58, y, 0.7)}</g>`);
}

/* ---------- Luces enredadas en los engranajes ---------- */
function tangledStrand(gear) {
  // arco de cable con focos sobre el borde de la rueda + una vuelta suelta
  const R = Math.ceil(gear.r + gear.h + 40), c = R, r = gear.r + 4;
  const P = (a, rr = r) => [c + Math.cos(a) * rr, c + Math.sin(a) * rr];
  let d = '';
  for (let k = 0, a0 = -0.9; k <= 24; k++) { const a = a0 + k * 0.1, [x, y] = P(a, r + Math.sin(k * 1.3) * 5); d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  const [ex, ey] = P(1.5, r + 4);
  d += ` Q${ex + 26} ${ey + 30} ${ex - 8} ${ey + 34}`;
  const bulbs = [-0.75, -0.3, 0.15, 0.6, 1.05].map((a, i) => { const [x, y] = P(a, r + 10); return bulb(x, y, BULB[i % BULB.length], (a * 180) / Math.PI - 90); }).join('');
  // las coordenadas son locales a la capa flotante del engranaje
  return `<svg viewBox="0 0 ${R * 2} ${R * 2}" width="${R * 2}" height="${R * 2}" style="overflow:visible">
    <path d="${d}" fill="none" stroke="#0d2418" stroke-width="4" stroke-linecap="round"/><g class="tangle-bulbs">${bulbs}</g></svg>`;
}
const orbitBauble = (gear, rr, c) => {
  const R = Math.ceil(gear.r + gear.h + 40);
  return `<svg viewBox="0 0 ${R * 2} ${R * 2}" width="${R * 2}" height="${R * 2}" style="overflow:visible">
    <line x1="${R - rr}" y1="${R}" x2="${R - rr + 14}" y2="${R}" stroke="#1d1612" stroke-width="2"/>${bauble(R - rr - 12, R, 13, c)}</svg>`;
};

/* ---------- Objetos en la mano de los personajes ---------- */
// punto de la mano (fracción del ancho/alto del personaje) y tamaño del objeto
const HAND = {
  bear: [0.66, 0.5], bird: [0.7, 0.5], octo: [0.74, 0.62], rabbit: [0.56, 0.46], duck: [0.55, 0.62],
  pinscher: [0.55, 0.45], pig: [0.66, 0.55], mouse: [0.6, 0.55], parrot: [0.66, 0.6], monkey: [0.66, 0.55],
};
const PROPS = {
  sidra: { w: 44, h: 80, svg: FLUTE(22, 77, 1.35) },
  pandulce: { w: 80, h: 60, svg: PANDULCE(40, 55, 1.08) },
  botella: { w: 36, h: 100, svg: BOTTLE(18, 97, 0.95) },
};
export const addProps = (o) => Object.assign(PROPS, o);
export function holdProp(actor, kind) {
  dropProp(actor);
  const p = PROPS[kind], [fx, fy] = HAND[actor.def.id] || [0.6, 0.5];
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', `0 0 ${p.w} ${p.h}`);
  s.setAttribute('class', 'held-prop prop-' + kind);
  Object.assign(s.style, { left: actor.w * fx - p.w / 2 + 'px', top: actor.h * fy - p.h + 'px', width: p.w + 'px', height: p.h + 'px' });
  s.innerHTML = p.svg;
  actor.el.querySelector('.flip').appendChild(s);
  actor.prop = s;
  return s;
}
export function dropProp(actor) { actor.prop?.remove(); actor.prop = null; }
// levantar la copa para el brindis
export function raiseProp(actor, ms = 700) {
  return actor.prop?.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-34px) rotate(-12deg)' }, { transform: 'translateY(-30px) rotate(8deg)' }, { transform: 'translateY(0) rotate(0)' }], { duration: ms * 2.4, easing: 'ease-in-out' }).finished;
}
export function nibble(actor) {
  return actor.prop?.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-14px,-22px) rotate(-10deg)' }, { transform: 'translate(0,0)' }], { duration: 900, iterations: 2, easing: 'ease-in-out' }).finished;
}

/* ---------- Efectos ---------- */
let FX = null, STAGE = null, SNAG_AT = [1617, 300];
export const snagPoint = () => SNAG_AT;
export function popText(x, y, text, cls = '') {
  const t = document.createElement('div');
  t.className = 'xmas-pop ' + cls; t.textContent = text;
  Object.assign(t.style, { left: x + 'px', top: y + 'px' });
  FX.appendChild(t);
  t.animate([{ transform: 'translate(-50%,0) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-30px) scale(1.15)', opacity: 1, offset: 0.25 }, { transform: 'translate(-50%,-70px) scale(1)', opacity: 0 }], { duration: 1600, easing: 'ease-out' }).finished.then(() => t.remove());
}
export function sparkle(x, y, n = 10, cols = ['#ffd166', '#fff1d0', '#ff5a5f']) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div');
    p.className = 'xmas-spark'; p.style.background = pick(cols);
    Object.assign(p.style, { left: x + 'px', top: y + 'px' });
    FX.appendChild(p);
    const a = rnd(0, Math.PI * 2), d = rnd(30, 90);
    p.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(.2)`, opacity: 0 }], { duration: rnd(500, 900), easing: 'ease-out' }).finished.then(() => p.remove());
  }
}
// el corcho sale disparado (casi siempre hacia las luces)
export async function corkFly(x0, y0, x1, y1) {
  const c = document.createElement('div');
  c.className = 'xmas-cork';
  Object.assign(c.style, { left: x0 + 'px', top: y0 + 'px' });
  FX.appendChild(c);
  popText(x0, y0 - 30, '¡PUM! 🍾', 'big');
  const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 160;
  await c.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${mx - x0}px, ${my - y0}px) rotate(500deg)` }, { transform: `translate(${x1 - x0}px, ${y1 - y0}px) rotate(1000deg)` }], { duration: 900, easing: 'ease-out' }).finished;
  sparkle(x1, y1, 12);
  swingLights();
  await c.animate([{ transform: `translate(${x1 - x0}px, ${y1 - y0}px)`, opacity: 1 }, { transform: `translate(${x1 - x0 + 60}px, ${1046 - y0}px) rotate(1400deg)`, opacity: 0.2 }], { duration: 900, easing: 'ease-in' }).finished;
  c.remove();
}
// la tira de luces se hamaca (un golpe, un corcho, un tirón)
export function swingLights(ms = 1800) {
  STAGE.classList.remove('lights-swing'); void STAGE.offsetWidth;
  STAGE.classList.add('lights-swing');
  clearTimeout(swingLights.t); swingLights.t = setTimeout(() => STAGE.classList.remove('lights-swing'), ms);
}
// las luces quedan atoradas en el engranaje: tirones, parpadeo loco y la máquina pierde fuerza
export const snag = {
  on: false,
  start() { if (this.on) return; this.on = true; STAGE.classList.add('lights-snag'); machineCtl.ramp(0.25, 900); sparkle(...SNAG_AT, 14); },
  stop() { if (!this.on) return; this.on = false; STAGE.classList.remove('lights-snag'); if (!machineCtl.svg.classList.contains('stopped')) machineCtl.ramp(1, 1400); sparkle(...SNAG_AT, 18, ['#46d38b', '#ffd166', '#fff']); },
};
// un foco se suelta de la tira y cae rebotando al piso
export async function dropBulb(x = rnd(120, 1800)) {
  const y = lightsY(x) + 14, c = pick(BULB);
  const b = document.createElement('div');
  b.className = 'xmas-falling'; b.style.setProperty('--c', c);
  Object.assign(b.style, { left: x + 'px', top: y + 'px' });
  FX.appendChild(b);
  const fall = 1040 - y;
  await b.animate([
    { transform: 'translate(0,0) rotate(0)' },
    { transform: `translate(${rnd(-30, 30)}px, ${fall}px) rotate(${rnd(200, 400)}deg)`, offset: 0.55, easing: 'ease-out' },
    { transform: `translate(${rnd(30, 70)}px, ${fall - 40}px) rotate(500deg)`, offset: 0.72, easing: 'ease-in' },
    { transform: `translate(${rnd(80, 120)}px, ${fall}px) rotate(560deg)`, offset: 0.86 },
    { transform: `translate(${rnd(120, 150)}px, ${fall}px) rotate(600deg)`, opacity: 1, offset: 0.95 },
    { transform: `translate(${rnd(120, 150)}px, ${fall}px) rotate(600deg)`, opacity: 0 },
  ], { duration: 2600, easing: 'ease-in' }).finished;
  popText(x + 130, 1010, '¡plic!');
  b.remove();
}


/* ---------- Más Navidad: estrella, bastones, flores de Pascua, banderines y purpurina ---------- */
const star = (x, y, r = 26) => {
  const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(' ');
  return `<g class="xstar" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="#ffd166" opacity=".18"/>
    <polygon points="${pts}" fill="#ffd166" stroke="#1d1612" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="${pts}" fill="#fff6c8" opacity=".55" transform="translate(${x * 0.3} ${y * 0.3}) scale(.7)"/></g>`;
};
const cane = (x, y, h = 120, flip = 1) => {
  const id = 'cane' + Math.round(x);
  return `<defs><pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="#fffaf0"/><rect width="8" height="18" fill="#d7263d"/></pattern></defs>
  <g transform="translate(${x} ${y}) scale(${flip} 1)">
    <path d="M0 0 L0 ${-h} A22 22 0 0 1 44 ${-h}" fill="none" stroke="#1d1612" stroke-width="18" stroke-linecap="round"/>
    <path d="M0 0 L0 ${-h} A22 22 0 0 1 44 ${-h}" fill="none" stroke="url(#${id})" stroke-width="12" stroke-linecap="round"/>
  </g>`;
};
const poinsettia = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0 0 C10 -10 10 -34 0 -46 C-10 -34 -10 -10 0 0 Z" fill="#2bb673" stroke="#1d1612" stroke-width="2.5" transform="rotate(${i * 60 + 30})"/>`).join('')}
  ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0 0 C9 -8 9 -30 0 -40 C-9 -30 -9 -8 0 0 Z" fill="#d7263d" stroke="#1d1612" stroke-width="2.5" transform="rotate(${i * 60})"/>`).join('')}
  <circle r="7" fill="#ffd166" stroke="#1d1612" stroke-width="2"/><circle cx="-3" cy="-2" r="2" fill="#2bb673"/><circle cx="3" cy="2" r="2" fill="#2bb673"/></g>`;
function pennants(svg, text, x0, x1, y) {
  const ch = [...text], n = ch.length, w = (x1 - x0) / n, cols = ['#d7263d', '#2bb673', '#ffd166'];
  let d = `M${x0 - 10} ${y - 6}`;
  for (let i = 0; i <= n; i++) d += ` L${x0 + i * w} ${y + (i % 2 ? 4 : 0)}`;
  d += ` L${x1 + 10} ${y - 6}`;
  g(svg, `<path d="${d}" fill="none" stroke="#1d1612" stroke-width="3"/>` + ch.map((c, i) => {
    if (c === ' ') return '';
    const cx = x0 + i * w + w / 2, yy = y + 2;
    return `<g class="swing slow" style="transform-origin:${cx}px ${yy}px;animation-delay:${(-i * 0.3).toFixed(1)}s">
      <path d="M${cx - w * 0.42} ${yy} L${cx + w * 0.42} ${yy} L${cx} ${yy + w * 1.05} Z" fill="${cols[i % 3]}" stroke="#1d1612" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="${cx}" y="${yy + w * 0.5}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="${Math.round(w * 0.5)}" fill="${i % 3 === 2 ? '#1d1612' : '#fffaf0'}">${c}</text></g>`;
  }).join(''));
}
// purpurina dorada que cae despacito (nieve no: es diciembre en Paraguay)
function glitter(stage, before) {
  const box = document.createElement('div');
  box.id = 'xmasGlitter'; box.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('i');
    p.textContent = pick(['✦', '✧', '❄', '★', '✦']);
    p.style.cssText = `left:${rnd(0, 1900).toFixed(0)}px;font-size:${rnd(12, 26).toFixed(0)}px;animation-duration:${rnd(14, 26).toFixed(1)}s,${rnd(2.5, 4.5).toFixed(1)}s;animation-delay:${(-rnd(0, 26)).toFixed(1)}s,${(-rnd(0, 4)).toFixed(1)}s;color:${pick(['#ffd166', '#fff6dc', '#ffd166', '#ff9aa5', '#9fe3b8'])}`;
    box.appendChild(p);
  }
  stage.insertBefore(box, before);
}

/* Gorrito de Papá Noel para cada personaje: se pone sobre la cabeza (y se mueve con ella) */
function putHat(el) {
  // el pulpo no tiene grupo de cabeza: el gorro va sobre el manto
  const box = el.classList.contains('c-octo') ? { x: 96, y: 34, width: 108, height: 120 } : null;
  const head = el.querySelector('svg .head') || (box && el.querySelector('svg .root'));
  if (!head) { el.dataset.hat = 'none'; return; }
  let b; try { b = box || head.getBBox(); } catch (e) { return; }
  if (!b || b.width < 4) return;
  const s = (b.width * 0.78) / 134, x = b.x + b.width * 0.5 - 8 * s, y = b.y + b.height * 0.16;
  const h = document.createElementNS(NS, 'g');
  h.setAttribute('class', 'santa-hat');
  h.innerHTML = santaHat(x, y, s, -10);
  head.appendChild(h);
  el.dataset.hat = '1';
}
export function hatsLoop() {
  const run = () => document.querySelectorAll('.char.on:not([data-hat])').forEach(putHat);
  run(); setInterval(run, 1200);
}

/* ---------- Armado ---------- */
export function buildXmas() {
  STAGE = document.getElementById('stage');
  FX = document.getElementById('fx');
  const back = layer('xmasBack', document.getElementById('charsBack'));
  const panelDeco = layer('xmasPanel', document.querySelector('.battery'), 6);
  const front = layer('xmasFront', document.getElementById('darkness'));

  // Esferas colgando de las lámparas del taller
  [[300, 230], [1620, 230]].forEach(([x, y], k) => g(back, [-34, 0, 34].map((dx, i) =>
    `<g class="swing" style="transform-origin:${x + dx}px ${y + 2}px;animation-delay:${(-(i + k) * 0.6).toFixed(1)}s"><line x1="${x + dx}" y1="${y + 2}" x2="${x + dx}" y2="${y + 26 + (i % 2) * 18}" stroke="#1d1612" stroke-width="2"/>${bauble(x + dx, y + 44 + (i % 2) * 18, 10, BULB[(i + k * 2) % BULB.length])}</g>`).join('')));
  // Gorro de Papá Noel en el manómetro
  g(back, santaHat(1764, 282, 0.82, -16));
  // Medias en el caño (con nombre del dueño, el ratón ya puso la suya dos veces)
  g(back, stocking(372, 892, '#d7263d', 'OSO', -4) + stocking(436, 892, '#2bb673', 'PATO', 3) + stocking(1530, 892, '#d7263d', 'RATÓN', -3) + stocking(1594, 892, '#ffd166', 'RATÓN', 4));
  // Regalos al pie del arbolito
  g(back, gift(1716, 1002, 52, 44, '#d7263d', '#ffd166', '') + gift(1638, 980, 78, 66, '#2b6fd6', '#fffaf0', 'AGUINALDO', 'gift-shake') + gift(1744, 1018, 38, 28, '#2bb673', '#d7263d', ''));

  // Guirnalda sobre el panel y muñeco de nieve sufriendo el calor junto a la batería
  garland(panelDeco);
  g(panelDeco, snowman(560, 790));
  // Mesita con pan dulce y sidra (debajo del panel, a la derecha)
  partyTable(panelDeco);
  // Estrella en el medio de la guirnalda, bastones de caramelo y flores de Pascua en las esquinas del panel
  g(panelDeco, star(960, 226, 24));
  g(panelDeco, cane(452, 700, 150, 1) + cane(1468, 700, 150, -1));
  g(panelDeco, poinsettia(472, 712, 0.75) + poinsettia(1448, 712, 0.75));
  // Banderines «FELIZ NAVIDAD» colgando debajo del cartel de avisos
  pennants(back, 'FELIZ NAVIDAD', 640, 1280, 92);
  glitter(STAGE, document.getElementById('charsBack'));
  // Corona en el tanque de agua fría
  g(front, `<g transform="translate(170 862)">
    <circle r="30" fill="none" stroke="#0c3d24" stroke-width="18"/><circle r="30" fill="none" stroke="#1f7a46" stroke-width="12" stroke-dasharray="3 5"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => { const a = (i * Math.PI) / 3; return `<circle cx="${(Math.cos(a) * 30).toFixed(1)}" cy="${(Math.sin(a) * 30).toFixed(1)}" r="4.5" fill="${i % 2 ? '#ffd166' : '#d7263d'}" stroke="#1d1612" stroke-width="1.5"/>`; }).join('')}
    ${bow(0, 26, 0.6)}</g>`);

  // Luces enredadas en el engranaje de arriba (giran con él) y una esfera atrapada en la rueda grande
  const T = machineCtl.trains;
  if (T) {
    const G = T.right[1];                         // rueda de acero a la derecha, bien a la vista
    SNAG_AT = [G.cx, G.cy - G.r];
    machineCtl.rider(G, tangledStrand(G));
    // el pedazo de tira que se descolgó de las luces y terminó metido en la rueda
    const x0 = G.cx - 70, y0 = lightsY(G.cx - 70) + 4, x1 = G.cx - G.r * 0.55, y1 = G.cy - G.r * 0.8;
    g(back, `<path d="M${x0} ${y0} C${x0 - 30} ${y0 + 60} ${x1 - 40} ${y1 - 50} ${x1} ${y1}" fill="none" stroke="#0d2418" stroke-width="4" stroke-linecap="round"/>
      <g class="tangle-bulbs">${bulb(x0 - 14, y0 + 42, '#ff5a5f', 20)}${bulb(x1 - 30, y1 - 40, '#46d38b', -30)}</g>`);
    machineCtl.rider(T.left[0], orbitBauble(T.left[0], 92, '#d7263d'));
    machineCtl.rider(T.tl[0], orbitBauble(T.tl[0], 62, '#ffd166'));
  }
}

/* Gags del entorno sin personajes: cada tanto se cae un foco, las luces se traban un ratito o se hamacan */
export function ambientXmas(canRun) {
  const loop = async () => {
    await new Promise((r) => setTimeout(r, rnd(70000, 140000)));
    if (canRun()) {
      const k = Math.random();
      if (k < 0.45) dropBulb();
      else if (k < 0.75) { snag.start(); await new Promise((r) => setTimeout(r, 2600)); snag.stop(); }
      else swingLights();
    }
    loop();
  };
  loop();
}
