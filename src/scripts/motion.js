// Movement that CSS cannot do alone. Without this script the site stays complete and readable.
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// 1. The pod cures as its steps pass the middle of the screen.
const tracks = [...document.querySelectorAll('.cure-track')];
if (tracks.length) {
  let queued = false;
  const update = () => {
    queued = false;
    const mid = innerHeight * 0.55;
    for (const track of tracks) {
      const steps = [...track.querySelectorAll('.steps li')];
      if (!steps.length) continue;
      const start = steps[0].getBoundingClientRect().top;
      const end = steps.at(-1).getBoundingClientRect().top + 60;
      const p = Math.min(1, Math.max(0, (mid - start) / Math.max(1, end - start)));
      track.style.setProperty('--p', p.toFixed(3));
      steps.forEach((s) => s.classList.toggle('done', s.getBoundingClientRect().top < mid));
    }
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  tracks.forEach((t) => t.classList.add('live'));
  update();
}

// 2. Vanilla seeds in the "request a quote" band move away from the pointer.
for (const canvas of document.querySelectorAll('.seeds')) {
  const band = canvas.parentElement;
  const text = band.querySelector('.cta-text');
  const ctx = canvas.getContext('2d');
  const pointer = { x: -999, y: -999 };
  let seeds = [], frame = 0, w = 0, h = 0;
  const draw = () => {
    frame = 0;
    let moving = false;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#2d1a0c';
    for (const s of seeds) {
      const dx = s.x - pointer.x, dy = s.y - pointer.y, d = Math.hypot(dx, dy) || 1;
      const push = Math.max(0, 110 - d) * 0.09;
      s.vx = (s.vx + (dx / d) * push + (s.hx - s.x) * 0.02) * 0.84;
      s.vy = (s.vy + (dy / d) * push + (s.hy - s.y) * 0.02) * 0.84;
      s.x += s.vx; s.y += s.vy;
      if (Math.abs(s.vx) + Math.abs(s.vy) > 0.03) moving = true;
      ctx.globalAlpha = s.a;
      ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r, s.r * 0.72, s.t, 0, 7); ctx.fill();
    }
    if (moving) frame = requestAnimationFrame(draw);
  };
  const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };
  const fill = () => {
    const box = band.getBoundingClientRect(), t = text.getBoundingClientRect();
    if (box.width === w && box.height === h) return;
    w = box.width; h = box.height;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const left = t.left - box.left - 14, right = left + t.width + 28, top = t.top - box.top - 10, bottom = top + t.height + 20;
    seeds = [];
    const count = Math.round(Math.min(420, (w * h) / 1700));
    for (let i = 0; i < count; i++) {
      const x = Math.random() * w, y = Math.random() * h;
      if (x > left && x < right && y > top && y < bottom) continue; // keep the text clear
      seeds.push({ x, y, hx: x, hy: y, vx: 0, vy: 0, r: 0.8 + Math.random() ** 3 * 2.4, a: 0.45 + Math.random() * 0.5, t: Math.random() * 3 });
    }
    wake();
  };
  new ResizeObserver(fill).observe(band);
  band.addEventListener('pointermove', (e) => {
    if (calm.matches) return;
    const box = band.getBoundingClientRect();
    pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top;
    wake();
  });
  band.addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; wake(); });
}

// 3. A product photo travels from its card to its page, and back.
const name = (card) => {
  document.querySelectorAll('.card-photo').forEach((p) => { p.style.viewTransitionName = ''; });
  if (card) card.querySelector('.card-photo').style.viewTransitionName = 'product';
};
const cardFor = (address) => {
  const path = address && new URL(address).pathname;
  const cards = [...document.querySelectorAll('.card')].filter((c) => c.pathname === path && c.offsetParent);
  return cards.find((c) => c.matches(':hover, :focus')) ?? cards[0];
};
const stage = () => document.querySelector('.stage');
addEventListener('pageswap', (e) => {
  if (!e.viewTransition) return;
  const card = cardFor(e.activation?.entry?.url);
  if (card) { if (stage()) stage().style.viewTransitionName = 'none'; name(card); }
});
addEventListener('pageshow', () => { name(null); if (stage()) stage().style.viewTransitionName = ''; });

// 4. "Find your vanilla": one use at a time.
for (const f of document.querySelectorAll('.finder-in')) {
  const buttons = [...f.querySelectorAll('button')], sets = [...f.querySelectorAll('.finder-set')];
  const show = (n) => {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
    sets.forEach((s, i) => { s.hidden = i !== n; });
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
  f.classList.add('live');
  show(0);
}

// 5. The calendar points at the current month.
for (const year of document.querySelectorAll('.year')) {
  const m = new Date().getMonth(), now = year.querySelector('.now');
  now.hidden = false;
  now.querySelector('strong').textContent = JSON.parse(year.dataset.months)[m];
  year.querySelector('.hand').style.transform = `rotate(${(m + 0.5) * 30}deg)`;
  year.querySelector(`.month[data-m="${m}"]`).classList.add('on');
  year.classList.add('live');
  year.querySelectorAll('.periods li').forEach((li) => {
    li.classList.toggle('on', (m + 1 - li.dataset.from + 12) % 12 < +li.dataset.length);
  });
}
document.querySelector('.print')?.addEventListener('click', () => print());
