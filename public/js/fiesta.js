// Fiesta en el taller: globos, serpentinas, lluvia de confeti, fuegos artificiales
// y la cuenta final gigante de los últimos 10 segundos.
const NS = 'http://www.w3.org/2000/svg';
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const FIESTA_COLS = ['#ff3b5c', '#ffd23f', '#3dd68c', '#4fc3ff', '#ff7bd5', '#ff9a3c', '#b18cff'];

let FX = null, STAGE = null;

/* ---------- Piezas dibujadas ---------- */
// globo con brillo, nudito e hilo (x, y = centro del globo)
export const balloon = (x, y, c, s = 1, string = 60, sway = 0) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 38 C ${6 + sway} ${38 + string * 0.35}, ${-8 + sway} ${38 + string * 0.7}, ${sway} ${38 + string}" fill="none" stroke="#e9e2d0" stroke-width="2" opacity=".85"/>
    <ellipse cx="0" cy="0" rx="29" ry="36" fill="${c}" stroke="#1d1612" stroke-width="3"/>
    <ellipse cx="-10" cy="-14" rx="7" ry="12" fill="#fff" opacity=".45" transform="rotate(-25 -10 -14)"/>
    <path d="M-6 36 L6 36 L3 42 L-3 42 Z" fill="${c}" stroke="#1d1612" stroke-width="2.5" stroke-linejoin="round"/>
  </g>`;

// ramo de globos atado en un punto (ax, ay)
function bunch(ax, ay, side) {
  const tops = side < 0
    ? [[-70, -300], [-20, -330], [-110, -250], [-40, -240], [10, -270]]
    : [[70, -300], [20, -330], [110, -250], [40, -240], [-10, -270]];
  return `<g class="fiesta-bunch" style="transform-origin:${ax}px ${ay}px">` + tops.map(([dx, dy], i) => {
    const x = ax + dx, y = ay + dy, c = FIESTA_COLS[(i * 2 + (side > 0 ? 1 : 0)) % FIESTA_COLS.length];
    return `<path d="M${ax} ${ay} Q${ax + dx * 0.4} ${ay + dy * 0.45} ${x} ${y + 42}" fill="none" stroke="#e9e2d0" stroke-width="2" opacity=".8"/>
      <g class="fiesta-bob" style="transform-origin:${x}px ${y + 40}px;animation-delay:${(-i * 0.55).toFixed(2)}s">${balloon(x, y, c, 1, 0)}</g>`;
  }).join('') + `<circle cx="${ax}" cy="${ay}" r="6" fill="#ffd23f" stroke="#1d1612" stroke-width="2.5"/></g>`;
}

// serpentina enrulada colgando
const streamer = (x, y, c, len = 120) => {
  let d = `M${x} ${y}`;
  for (let i = 1; i <= 6; i++) d += ` Q${x + (i % 2 ? 22 : -22)} ${y + (i - 0.5) * (len / 6)} ${x} ${y + i * (len / 6)}`;
  return `<path d="${d}" fill="none" stroke="#1d1612" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>`;
};

// cartelito colgante (texto cambia con la fase)
function hangingSign(svg) {
  const g = document.createElementNS(NS, 'g');
  g.id = 'fiestaSign';
  g.innerHTML = `
    <g class="fiesta-sign-swing" style="transform-origin:960px 170px">
      <path d="M760 170 L960 150 L1160 170" fill="none" stroke="#1d1612" stroke-width="3"/>
      <rect x="732" y="166" width="456" height="46" rx="23" fill="#ffd23f" stroke="#1d1612" stroke-width="4"/>
      <rect x="740" y="172" width="440" height="34" rx="17" fill="none" stroke="#ff3b5c" stroke-width="3" stroke-dasharray="10 8"/>
      <text id="fiestaSignText" x="960" y="198" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="24" fill="#1d1612" letter-spacing="1.5"></text>
    </g>`;
  svg.appendChild(g);
}

/* ---------- Armado ---------- */
export function buildFiesta() {
  STAGE = document.getElementById('stage');
  FX = document.getElementById('fx');
  const s = document.createElementNS(NS, 'svg');
  s.id = 'fiestaDeco'; s.setAttribute('viewBox', '0 0 1920 1080'); s.setAttribute('aria-hidden', 'true');
  s.classList.add('xmas-layer');
  STAGE.insertBefore(s, document.querySelector('.battery'));
  // ramos de globos atados a los bastones de caramelo del panel
  s.insertAdjacentHTML('beforeend', bunch(430, 560, -1) + bunch(1490, 560, 1));
  // serpentinas colgando de la tira de luces
  const st = [[150, 140, 0], [560, 150, 3], [700, 150, 5], [1240, 150, 1], [1360, 150, 2], [1790, 140, 4]];
  s.insertAdjacentHTML('beforeend', `<g class="fiesta-streamers">${st.map(([x, y, c], i) => `<g class="swing slow" style="transform-origin:${x}px ${y}px;animation-delay:${-i * 0.4}s">${streamer(x, y, FIESTA_COLS[c], 90 + (i % 3) * 30)}</g>`).join('')}</g>`);
  hangingSign(s);
  const big = document.createElement('div');
  big.id = 'bigCount'; big.setAttribute('aria-hidden', 'true');
  STAGE.appendChild(big);
}
export function setSign(text) {
  const t = document.getElementById('fiestaSignText');
  if (t && t.textContent !== text) t.textContent = text;
  document.getElementById('fiestaSign')?.classList.toggle('hidden', !text);
}

/* ---------- Efectos ---------- */
// lluvia de confeti (papelitos, serpentinas y, el día del aguinaldo, billetes)
export function confettiWave(n = 10, bills = false) {
  for (let i = 0; i < n; i++) {
    const k = Math.random();
    const p = document.createElement('div');
    if (bills && k < 0.18) { p.className = 'bill'; p.textContent = '₲'; }
    else if (k < 0.32) { p.className = 'confetti curl'; p.style.borderColor = pick(FIESTA_COLS); }
    else { p.className = 'confetti'; p.style.background = pick(FIESTA_COLS); if (Math.random() < 0.4) p.style.borderRadius = '50%'; }
    p.style.left = rnd(0, 1900) + 'px'; p.style.top = '-80px';
    FX.appendChild(p);
    p.animate([
      { transform: `translate(0,0) rotate(${rnd(0, 360)}deg) rotateY(0deg)` },
      { transform: `translate(${rnd(-220, 220)}px, 1200px) rotate(${rnd(360, 1080)}deg) rotateY(${rnd(360, 1440)}deg)` },
    ], { duration: rnd(3400, 6500), easing: 'cubic-bezier(.3,.1,.6,1)' }).finished.then(() => p.remove());
  }
}
// cañón de confeti desde abajo (para el instante exacto del 00:00)
export function confettiCannon(x, n = 40) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div');
    p.className = 'confetti'; p.style.background = pick(FIESTA_COLS);
    p.style.left = x + 'px'; p.style.top = '1060px';
    FX.appendChild(p);
    const vx = rnd(-420, 420), up = rnd(650, 1000);
    p.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${vx * 0.6}px, ${-up}px) rotate(${rnd(200, 600)}deg)`, offset: 0.45, easing: 'ease-in' },
      { transform: `translate(${vx}px, ${rnd(-200, 100)}px) rotate(${rnd(700, 1200)}deg)`, opacity: 0.9 },
    ], { duration: rnd(2600, 3600), easing: 'cubic-bezier(.15,.7,.4,1)' }).finished.then(() => p.remove());
  }
}
// globos que suben desde el piso; algunos revientan arriba
export function balloonRise(n = 8) {
  for (let i = 0; i < n; i++) {
    setTimeout(() => {
      const b = document.createElement('div');
      b.className = 'rise-balloon';
      const c = pick(FIESTA_COLS), s = rnd(0.8, 1.35), x = rnd(40, 1860);
      b.innerHTML = `<svg viewBox="-40 -45 80 160" width="${80 * s}" height="${160 * s}">${balloon(0, 0, c, 1, 70, rnd(-12, 12))}</svg>`;
      b.style.left = x + 'px'; b.style.top = '1100px';
      FX.appendChild(b);
      const dur = rnd(6500, 10000), pop = Math.random() < 0.35, end = pop ? rnd(-700, -450) : -1350;
      const dx = rnd(-120, 120);
      b.animate([
        { transform: 'translate(0,0) rotate(-6deg)' },
        { transform: `translate(${dx * 0.5}px, ${end * 0.5}px) rotate(6deg)` },
        { transform: `translate(${dx}px, ${end}px) rotate(-4deg)` },
      ], { duration: pop ? dur * 0.6 : dur, easing: 'ease-in-out' }).finished.then(() => {
        if (pop) {
          const r = b.getBoundingClientRect(), st = STAGE.getBoundingClientRect(), k = st.width / 1920;
          popText((r.left - st.left) / k + 40 * s, (r.top - st.top) / k + 20, '¡PUM! 🎈');
          for (let j = 0; j < 10; j++) sparkAt((r.left - st.left) / k + 40 * s, (r.top - st.top) / k + 40 * s, c);
        }
        b.remove();
      });
    }, i * rnd(180, 420));
  }
}
function sparkAt(x, y, c) {
  const p = document.createElement('div');
  p.className = 'xmas-spark'; p.style.background = c;
  Object.assign(p.style, { left: x + 'px', top: y + 'px' });
  FX.appendChild(p);
  const a = rnd(0, Math.PI * 2), d = rnd(30, 90);
  p.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(.2)`, opacity: 0 }], { duration: rnd(500, 900), easing: 'ease-out' }).finished.then(() => p.remove());
}
export function popText(x, y, text, cls = '') {
  const t = document.createElement('div');
  t.className = 'xmas-pop ' + cls; t.textContent = text;
  Object.assign(t.style, { left: x + 'px', top: y + 'px' });
  FX.appendChild(t);
  t.animate([{ transform: 'translate(-50%,0) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-30px) scale(1.15)', opacity: 1, offset: 0.25 }, { transform: 'translate(-50%,-70px) scale(1)', opacity: 0 }], { duration: 1600, easing: 'ease-out' }).finished.then(() => t.remove());
}
// fuegos artificiales: un cohete sube y estalla en estrellitas de colores
export function firework(x = rnd(200, 1720), y = rnd(140, 420)) {
  const c = pick(FIESTA_COLS), c2 = pick(FIESTA_COLS);
  const r = document.createElement('div');
  r.className = 'fw-rocket'; r.style.left = x + 'px'; r.style.top = '1080px'; r.style.background = c;
  FX.appendChild(r);
  r.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(0, ${y - 1080}px)`, opacity: 1 }], { duration: 900, easing: 'cubic-bezier(.2,.7,.4,1)' }).finished.then(() => {
    r.remove();
    const N = 26;
    for (let i = 0; i < N; i++) {
      const p = document.createElement('div');
      p.className = 'fw-spark'; p.style.background = i % 3 ? c : c2; p.style.color = i % 3 ? c : c2;
      Object.assign(p.style, { left: x + 'px', top: y + 'px' });
      FX.appendChild(p);
      const a = (i / N) * Math.PI * 2, d = rnd(110, 180);
      p.animate([
        { transform: 'translate(0,0) scale(1.2)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(.9)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${Math.cos(a) * d * 1.1}px, ${Math.sin(a) * d * 1.1 + 70}px) scale(.3)`, opacity: 0 },
      ], { duration: rnd(1300, 1800), easing: 'cubic-bezier(.1,.8,.3,1)' }).finished.then(() => p.remove());
    }
  });
}
// número gigante en los últimos 10 segundos
export function bigCount(n) {
  const el = document.getElementById('bigCount');
  if (!el) return;
  if (n == null) { el.classList.remove('on'); el.textContent = ''; return; }
  el.textContent = n;
  el.classList.add('on');
  el.animate([{ transform: 'translate(-50%,-50%) scale(1.9)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0.95, offset: 0.2 }, { transform: 'translate(-50%,-50%) scale(.92)', opacity: 0.9, offset: 0.8 }, { transform: 'translate(-50%,-50%) scale(.8)', opacity: 0 }], { duration: 960, easing: 'ease-out' });
}

/* ---------- Cotillón en la mano: globo y cornetita (se suman a los accesorios de xmas.js) ---------- */
export const PARTY_PROPS = {
  globo: { w: 70, h: 190, svg: `<g transform="translate(35 44)">${balloon(0, 0, '#ff3b5c', 1, 104, 6)}</g>` },
  globo2: { w: 70, h: 190, svg: `<g transform="translate(35 44)">${balloon(0, 0, '#4fc3ff', 1, 104, -6)}</g>` },
  globo3: { w: 70, h: 190, svg: `<g transform="translate(35 44)">${balloon(0, 0, '#ffd23f', 1, 104, 4)}</g>` },
  corneta: {
    w: 110, h: 60, svg: `
      <g transform="translate(6 46) rotate(-14)">
        <path d="M0 -7 L52 -15 L52 15 L0 7 Z" fill="#ffd23f" stroke="#1d1612" stroke-width="3" stroke-linejoin="round"/>
        <path d="M14 -9 L20 -10 L20 10 L14 9 Z M32 -12 L38 -13 L38 13 L32 12 Z" fill="#ff3b5c"/>
        <g class="horn-curl"><path d="M52 0 C70 0 92 -2 96 -14 C100 -26 84 -30 80 -20 C77 -12 86 -10 88 -14" fill="none" stroke="#1d1612" stroke-width="9" stroke-linecap="round"/>
        <path d="M52 0 C70 0 92 -2 96 -14 C100 -26 84 -30 80 -20 C77 -12 86 -10 88 -14" fill="none" stroke="#3dd68c" stroke-width="5" stroke-linecap="round"/></g>
      </g>` },
};
