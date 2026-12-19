/* Colony growth on petri plates.
   Hub plate: colonies grow along the Incuzentric hexagon mark; pointer inoculates new ones.
   Product plates: small cultures that grow when scrolled into view. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Seeded PRNG so every visit grows the same plate.
  const rng = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const VIOLET = [58, 29, 107];
  const TEAL = [43, 120, 110];
  const PINK = [200, 51, 93];
  const CREAM = [255, 246, 222];

  // Logo mark traced from logoIncu.png (0..1 space, mark ~0.75 wide x 1 tall), centered later.
  const S = (x, y) => [x / 495, y / 495];
  const HEX = [
    { pts: [S(200, 15), S(330, 100)], c: VIOLET },
    { pts: [S(15, 320), S(15, 145), S(200, 15)], c: VIOLET },
    { pts: [S(45, 390), S(200, 485), S(290, 425)], c: VIOLET },
    { pts: [S(352, 165), S(352, 362), S(322, 402)], c: TEAL },
    { pts: [S(100, 185), S(100, 320)], c: TEAL },
    { pts: [S(190, 150), S(190, 330)], c: TEAL },
  ];
  const DOTS = [{ p: S(190, 150), r: 40 / 495 }, { p: S(190, 330), r: 40 / 495 }];

  function sampleLine(pts, step) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const len = Math.hypot(x2 - x1, y2 - y1);
      const n = Math.max(1, Math.round(len / step));
      for (let k = 0; k <= n; k++) out.push([x1 + (x2 - x1) * k / n, y1 + (y2 - y1) * k / n]);
    }
    return out;
  }

  function hubColonies() {
    const r = rng(48);
    const cols = [];
    const ox = (1 - 352 / 495) / 2 + 0.0, oy = 0.0; // center mark horizontally
    const scale = 0.56, off = (1 - scale) / 2;
    const place = (x, y) => [off + (x + ox) * scale - 0.02, off + (y + oy) * scale];
    HEX.forEach((seg) => {
      sampleLine(seg.pts, 0.028).forEach(([x, y]) => {
        const [px, py] = place(x + (r() - .5) * .012, y + (r() - .5) * .012);
        cols.push({ x: px, y: py, max: (0.012 + r() * 0.012), c: seg.c, t0: r() * 1.4 + (y * 1.2) });
      });
    });
    DOTS.forEach((d) => {
      for (let i = 0; i < 12; i++) {
        const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * d.r * 0.8;
        const [px, py] = place(d.p[0] + Math.cos(a) * rr, d.p[1] + Math.sin(a) * rr);
        cols.push({ x: px, y: py, max: 0.014 + r() * 0.008, c: TEAL, t0: 1.6 + r() * 1.2 });
      }
    });
    // sparse wild colonies around the rim
    for (let i = 0; i < 40; i++) {
      const a = r() * Math.PI * 2, rr = 0.36 + r() * 0.08;
      cols.push({ x: .5 + Math.cos(a) * rr, y: .5 + Math.sin(a) * rr, max: 0.004 + r() * 0.008, c: CREAM, t0: 2 + r() * 3 });
    }
    return cols;
  }

  function productColonies(kind) {
    const r = rng(kind === 'amorea' ? 7 : 19);
    const c = kind === 'amorea' ? PINK : TEAL;
    const cols = [];
    const clusters = kind === 'amorea' ? 3 : 4;
    for (let k = 0; k < clusters; k++) {
      const a = r() * Math.PI * 2, d = r() * 0.22;
      const cx = .5 + Math.cos(a) * d, cy = .5 + Math.sin(a) * d;
      for (let i = 0; i < 9; i++) {
        const b = r() * Math.PI * 2, e = Math.sqrt(r()) * 0.12;
        cols.push({ x: cx + Math.cos(b) * e, y: cy + Math.sin(b) * e, max: 0.03 + r() * 0.05, c, t0: k * 0.35 + r() * 0.8 });
      }
    }
    return cols;
  }

  const grown = (col, t) => {
    const dt = t - col.t0;
    if (dt <= 0) return 0;
    return col.max * (1 - Math.exp(-dt * 2.2));
  };

  function draw(ctx, w, cols, t) {
    ctx.clearRect(0, 0, w, w);
    ctx.save();
    ctx.beginPath(); ctx.arc(w / 2, w / 2, w * 0.47, 0, Math.PI * 2); ctx.clip();
    for (const col of cols) {
      const rad = grown(col, t) * w;
      if (rad < 0.3) continue;
      const [R, G, B] = col.c;
      const x = col.x * w, y = col.y * w;
      // halo of diffusion in the agar
      ctx.fillStyle = `rgba(${R},${G},${B},0.13)`;
      ctx.beginPath(); ctx.arc(x, y, rad * 1.55, 0, Math.PI * 2); ctx.fill();
      // colony body with a raised center
      const g = ctx.createRadialGradient(x - rad * .3, y - rad * .3, rad * .1, x, y, rad);
      g.addColorStop(0, `rgba(${Math.min(255, R + 70)},${Math.min(255, G + 70)},${Math.min(255, B + 70)},0.95)`);
      g.addColorStop(1, `rgba(${R},${G},${B},0.92)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function setup(canvas) {
    const kind = canvas.dataset.culture;
    const ctx = canvas.getContext('2d');
    const cols = kind === 'hub' ? hubColonies() : productColonies(kind);
    const end = Math.max(...cols.map((c) => c.t0)) + 2.5;
    let w = 0, start = null, running = false, extraUntil = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = canvas.clientWidth;
      w = Math.round(size * dpr);
      canvas.width = canvas.height = w;
    };

    const frame = (now) => {
      if (start === null) start = now;
      const t = reduce ? 1e6 : (now - start) / 1000;
      draw(ctx, w, cols, t);
      if (!reduce && (t < end || now < extraUntil)) requestAnimationFrame(frame);
      else running = false;
    };
    const run = () => { if (!running) { running = true; requestAnimationFrame(frame); } };

    resize();
    draw(ctx, w, cols, reduce ? 1e6 : 0);
    new ResizeObserver(() => { resize(); draw(ctx, w, cols, start === null ? (reduce ? 1e6 : 0) : (performance.now() - start) / 1000); }).observe(canvas);

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { run(); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(canvas);

    if (kind === 'hub') {
      const MAX_EXTRA = 160;
      let last = 0, added = 0;
      canvas.addEventListener('pointermove', (e) => {
        const now = performance.now();
        if (now - last < 70 || start === null) return;
        last = now;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width, y = (e.clientY - rect.top) / rect.height;
        if (Math.hypot(x - .5, y - .5) > .45) return;
        const t = (now - start) / 1000;
        const col = { x, y, max: 0.006 + Math.random() * 0.012, c: Math.random() < .5 ? VIOLET : TEAL, t0: reduce ? -10 : t };
        if (added >= MAX_EXTRA) cols.splice(cols.length - MAX_EXTRA, 1); else added++;
        cols.push(col);
        if (reduce) { draw(ctx, w, cols, 1e6); return; }
        extraUntil = now + 2500;
        run();
      });
    }
  }

  document.querySelectorAll('canvas.culture').forEach(setup);
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
