/* A dot-matrix globe for the Visitors page, drawn 1-bit on a canvas. No dependencies.
 *
 * Land comes from window.GLOBE_LAND (globe-land.js): rows of dots `step` degrees apart in
 * latitude, south to north, each row holding round(360 / step · cos lat) dots from west to
 * east, one bit per dot. Everything snaps to a 2 CSS px grid, the same pixel as the avatar.
 *
 *   const globe = createGlobe(canvas, { onPick(place) {} });
 *   globe.setPlaces([{ key, lat, lon, n }]);   // n = visits; bigger n, bigger square
 *   globe.setYou({ lat, lon });                 // a blinking crosshair, or null
 *   globe.ping(key);                            // a new visit: turn to it and ring it
 *   globe.mark([key, …]); globe.focus(lat, lon);
 *   globe.setActive(true);                      // only draws while its page is showing
 */
(() => {
  'use strict';

  const RAD = Math.PI / 180;
  const DEG = 180 / Math.PI;
  const PX = 2;                 // one pixel of the drawing, in CSS px
  const SPIN = 5;               // auto-rotation, degrees per second
  const FRAME_MS = 1000 / 30;   // a steady 30 fps is plenty for a 1-bit screen
  const FADE = 0.3;             // depth below which the edge of the globe dithers away
  const PING_MS = 1400;
  const TURN_MS = 1100;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const wrap = lon => ((lon + 540) % 360 + 360) % 360 - 180;

  // [sin lat, cos lat, lon in radians] per dot, flattened.
  function unpackLand(land) {
    if (!land || !land.bits) return new Float32Array(0);
    const bytes = atob(land.bits);
    const step = land.step || 2;
    const rows = Math.round(180 / step);
    const out = [];
    let i = 0;
    for (let r = 0; r < rows; r++) {
      const lat = -90 + (r + 0.5) * step;
      const n = Math.max(1, Math.floor(360 / step * Math.cos(lat * RAD) + 0.5));
      const s = Math.sin(lat * RAD), c = Math.cos(lat * RAD);
      for (let j = 0; j < n; j++, i++) {
        if (bytes.charCodeAt(i >> 3) & (1 << (i & 7))) out.push(s, c, (-180 + (j + 0.5) * 360 / n) * RAD);
      }
    }
    if (land.count && land.count !== i) console.warn(`globe: expected ${land.count} land cells, read ${i}`);
    return new Float32Array(out);
  }

  // Faint guide dots: parallels every 30°, meridians every 30°.
  function graticule() {
    const out = [];
    const add = (lat, lon) => out.push(Math.sin(lat * RAD), Math.cos(lat * RAD), lon * RAD);
    for (let lat = -60; lat <= 60; lat += 30) for (let lon = -180; lon < 180; lon += 3) add(lat, lon);
    for (let lon = -180; lon < 180; lon += 30) for (let lat = -81; lat <= 81; lat += 3) if (lat % 30) add(lat, lon);
    return new Float32Array(out);
  }

  window.createGlobe = function createGlobe(canvas, opts = {}) {
    const ctx = canvas.getContext('2d');
    const land = unpackLand(window.GLOBE_LAND);
    const grid = graticule();
    const onPick = opts.onPick || (() => {});

    const view = { lon: 0, lat: 18 };
    let places = [];            // sorted small to large, so big squares draw on top
    let byKey = new Map();
    let you = null;
    let pings = [];             // { key, t }
    let marked = new Set();
    let picked = null;          // key
    let tween = null;           // { lon, lat, dLon, dLat, t, ms }
    let drag = null;
    let holdUntil = 0;          // auto-rotation waits until then
    let active = false, onScreen = true, dirty = true;
    let raf = 0, lastDraw = 0, lastTick = 0;
    let W = 0, H = 0, dpr = 1, U = 2, R = 0, cx = 0, cy = 0;
    let rim = [];               // outline pixels, recomputed on resize
    let ink = '#111', paper = '#fff', muted = '#666';
    let shown = [];             // markers drawn last frame, for picking: { key, x, y, s }

    const motion = () => !reduceMotion.matches;
    const snap = v => Math.round(v / U) * U;

    /* ── size and colour ── */

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;
      dpr = clamp(window.devicePixelRatio || 1, 1, 3);
      const w = Math.round(rect.width * dpr), h = Math.round(rect.height * dpr);
      if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h; }
      W = w; H = h;
      U = Math.max(1, Math.round(PX * dpr));
      R = Math.floor((Math.min(W, H) / 2 - 4 * U) / U) * U;
      cx = snap(W / 2); cy = snap(H / 2);
      // The outline: a pixel circle with no gaps and no doubled pixels.
      const seen = new Set();
      rim = [];
      const steps = Math.ceil(2 * Math.PI * R / U) * 2;
      for (let k = 0; k < steps; k++) {
        const a = k / steps * 2 * Math.PI;
        const x = cx + snap(R * Math.cos(a)), y = cy + snap(R * Math.sin(a));
        const id = `${x},${y}`;
        if (!seen.has(id)) { seen.add(id); rim.push(x, y); }
      }
      return true;
    }

    function readColors() {
      const cs = getComputedStyle(canvas);
      ink = cs.getPropertyValue('--ink').trim() || ink;
      paper = cs.getPropertyValue('--paper').trim() || paper;
      muted = cs.getPropertyValue('--muted').trim() || muted;
    }

    /* ── drawing ── */

    // A hollow box, one pixel thick, with its top-left corner at (l, t) and outer size w.
    function box(l, t, w) {
      ctx.fillRect(l, t, w, U);
      ctx.fillRect(l, t + w - U, w, U);
      ctx.fillRect(l, t, U, w);
      ctx.fillRect(l + w - U, t, U, w);
    }

    // Visit count to square size, in pixels: 1–9 → 2, 10–99 → 3, 100–999 → 4, 1000+ → 5.
    const sizeOf = n => 2 + clamp(Math.floor(Math.log10(Math.max(1, n))), 0, 3);
    // Where a visitor square sits on screen this frame: { l, t, w } in device px, or null if hidden.
    function square(p, at) {
      const [x, y, z] = at(p.sp, p.cp, p.lam);
      if (z <= 0.04) return null;
      let s = sizeOf(p.n);
      if (z < 0.25) s = Math.max(2, s - 1);
      const o = Math.floor(s / 2) * U;
      return { l: x - o, t: y - o, w: s * U };
    }

    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      if (R <= 0) return;
      const lon0 = view.lon * RAD, sl0 = Math.sin(view.lat * RAD), cl0 = Math.cos(view.lat * RAD);
      const at = (sp, cp, lam) => {
        const d = lam - lon0, cd = Math.cos(d);
        return [cx + snap(R * cp * Math.sin(d)), cy - snap(R * (cl0 * sp - sl0 * cp * cd)), sl0 * sp + cl0 * cp * cd];
      };
      const dithered = (x, y, z) => z < FADE && BAYER[((x / U) & 3) + ((y / U) & 3) * 4] >= z / FADE * 16;

      // Guide dots, faint and sparse
      ctx.fillStyle = muted;
      for (let k = 0; k < grid.length; k += 3) {
        const [x, y, z] = at(grid[k], grid[k + 1], grid[k + 2]);
        if (z > 0.08 && !dithered(x, y, z)) ctx.fillRect(x, y, U, U);
      }

      // Land. Dots grow to 2×2 where they are far enough apart, and thin out toward the rim.
      ctx.fillStyle = ink;
      const spacing = R * 2 * RAD / U;   // distance between neighbouring dots, in pixels
      for (let k = 0; k < land.length; k += 3) {
        const [x, y, z] = at(land[k], land[k + 1], land[k + 2]);
        if (z <= 0 || dithered(x, y, z)) continue;
        if (spacing * z >= 2.6) ctx.fillRect(x - U, y - U, 2 * U, 2 * U);
        else ctx.fillRect(x, y, U, U);
      }

      // The rim
      for (let k = 0; k < rim.length; k += 2) ctx.fillRect(rim[k], rim[k + 1], U, U);

      // Visitors: ink squares knocked out of the land with a paper border.
      shown = [];
      for (const p of places) {
        const q = square(p, at);
        if (!q) continue;
        ctx.fillStyle = paper; ctx.fillRect(q.l - U, q.t - U, q.w + 2 * U, q.w + 2 * U);
        ctx.fillStyle = ink; ctx.fillRect(q.l, q.t, q.w, q.w);
        if (marked.has(p.key) || picked === p.key) box(q.l - 3 * U, q.t - 3 * U, q.w + 6 * U);
        shown.push({ key: p.key, x: q.l + q.w / 2, y: q.t + q.w / 2, s: q.w });
      }

      // New visits: square rings that step outward while the square blinks.
      pings = pings.filter(g => now - g.t < PING_MS);
      ctx.fillStyle = ink;
      for (const g of pings) {
        const p = byKey.get(g.key);
        if (!p || now < g.t) continue;
        const q = square(p, at);
        if (!q) continue;
        const step = Math.floor((now - g.t) / (PING_MS / 6));   // 0…5
        const ring = k => box(q.l - k * U, q.t - k * U, q.w + 2 * k * U);
        ring(3 + step * 2);
        if (step < 4) ring(1 + step * 2);
        if (step % 2 === 0) { ctx.fillStyle = paper; ctx.fillRect(q.l, q.t, q.w, q.w); ctx.fillStyle = ink; }
      }

      // You: a crosshair that blinks its centre, with a label.
      if (you) {
        const [x, y, z] = at(you.sp, you.cp, you.lam);
        if (z > 0.04) {
          const h = 4 * U;
          ctx.fillStyle = paper; ctx.fillRect(x - h - U, y - h - U, 2 * h + 3 * U, 2 * h + 3 * U);
          ctx.fillStyle = ink;
          box(x - h, y - h, 2 * h + U);
          ctx.fillRect(x, y - h - 3 * U, U, 2 * U); ctx.fillRect(x, y + h + 2 * U, U, 2 * U);
          ctx.fillRect(x - h - 3 * U, y, 2 * U, U); ctx.fillRect(x + h + 2 * U, y, 2 * U, U);
          if (!motion() || Math.floor(now / 550) % 2 === 0) ctx.fillRect(x - U, y - U, 3 * U, 3 * U);
          const size = Math.round(10 * dpr);
          ctx.font = `${size}px Silkscreen, "Courier New", monospace`;
          ctx.textBaseline = 'middle';
          const label = 'YOU';
          const tw = Math.ceil(ctx.measureText(label).width);
          // An ink tag an odd number of pixels tall, so it centres on the crosshair's middle pixel.
          const k = Math.ceil(size / 2 / U) + 1;
          const lx = x + h + 6 * U;
          ctx.fillStyle = ink; ctx.fillRect(lx - 2 * U, y - k * U, Math.ceil(tw / U) * U + 4 * U, (2 * k + 1) * U);
          ctx.fillStyle = paper; ctx.fillText(label, lx, y + U / 2);
        }
      }
    }

    /* ── the loop: runs only while the page is showing and something moves ── */

    function spinning(now) {
      return motion() && !drag && !tween && !picked && now >= holdUntil;
    }
    function moving(now) {
      return !!tween || pings.length > 0 || spinning(now) || (motion() && !!you) || (motion() && now < holdUntil);
    }
    function schedule() {
      if (!raf && active && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    }
    function invalidate() { dirty = true; schedule(); }

    function tick(now) {
      raf = 0;
      if (!active || !onScreen || document.hidden) { lastTick = 0; return; }
      if (!W && !resize()) return;
      const dt = lastTick ? Math.min(100, now - lastTick) : 0;
      lastTick = now;
      if (tween) {
        const k = Math.min(1, (now - tween.t) / tween.ms);
        const e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
        view.lon = wrap(tween.lon + tween.dLon * e);
        view.lat = tween.lat + tween.dLat * e;
        if (k >= 1) tween = null;
        dirty = true;
      } else if (spinning(now)) {
        view.lon = wrap(view.lon - SPIN * dt / 1000);
        dirty = true;
      }
      const busy = moving(now);
      if (dirty && (now - lastDraw >= FRAME_MS || !busy)) { draw(now); lastDraw = now; dirty = false; }
      if (busy) { dirty = true; schedule(); }
      else if (dirty) schedule();
    }

    function turnTo(lat, lon, ms = TURN_MS) {
      const toLat = clamp(lat, -50, 55);
      if (!motion() || ms <= 0) { view.lon = wrap(lon); view.lat = toLat; tween = null; invalidate(); return 0; }
      tween = { lon: view.lon, lat: view.lat, dLon: wrap(lon - view.lon), dLat: toLat - view.lat, t: performance.now(), ms };
      invalidate();
      return ms;
    }

    // How squarely a point faces us: 1 at the centre, 0 at the rim, negative behind.
    function facing(p) {
      const d = p.lam - view.lon * RAD;
      return Math.sin(view.lat * RAD) * p.sp + Math.cos(view.lat * RAD) * p.cp * Math.cos(d);
    }

    /* ── pointer and keyboard ── */

    function cssToDevice(e) {
      const rect = canvas.getBoundingClientRect();
      return [(e.clientX - rect.left) * (W / rect.width), (e.clientY - rect.top) * (H / rect.height)];
    }
    function hit(e) {
      const [x, y] = cssToDevice(e);
      let best = null, bestD = Infinity;
      for (const m of shown) {
        const d = Math.hypot(m.x - x, m.y - y);
        const reach = Math.max(m.s, 10 * dpr);
        if (d <= reach && d < bestD) { best = m.key; bestD = d; }
      }
      return best;
    }
    function setPicked(key) {
      if (key === picked) return;
      picked = key;
      if (!key) holdUntil = performance.now() + 1200;
      invalidate();
      onPick(key ? byKey.get(key) : null);
    }

    canvas.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, lon: view.lon, lat: view.lat, moved: false, type: e.pointerType };
      tween = null;
      canvas.setPointerCapture?.(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
        drag.moved = true;
        const k = DEG / (R / dpr);
        view.lon = wrap(drag.lon - dx * k);
        view.lat = clamp(drag.lat + dy * k, -60, 60);
        invalidate();
        return;
      }
      if (e.pointerType === 'mouse') setPicked(hit(e));
    });
    const release = e => {
      if (!drag) return;
      const wasTap = !drag.moved;
      drag = null;
      holdUntil = performance.now() + 2500;
      if (wasTap && e.type === 'pointerup') {
        const key = hit(e);
        setPicked(key && key === picked && e.pointerType !== 'mouse' ? null : key);
      }
      invalidate();
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !drag) setPicked(null); });
    canvas.addEventListener('keydown', e => {
      const turn = { ArrowLeft: [0, -20], ArrowRight: [0, 20], ArrowUp: [15, 0], ArrowDown: [-15, 0] }[e.key];
      if (turn) {
        e.preventDefault();
        holdUntil = performance.now() + 4000;
        turnTo(view.lat + turn[0], view.lon + turn[1], 350);
      } else if (e.key === 'Escape') {
        setPicked(null);
      }
    });

    /* ── staying cheap: pause when hidden, redraw on resize and theme changes ── */

    const resizeObserver = new ResizeObserver(() => { if (resize()) invalidate(); });
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(entries => {
      onScreen = entries[entries.length - 1].isIntersecting;
      if (onScreen) invalidate();
    });
    visibilityObserver.observe(canvas);
    document.addEventListener('visibilitychange', () => { lastTick = 0; invalidate(); }, { signal: opts.signal });
    const themeObserver = new MutationObserver(() => { readColors(); invalidate(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { readColors(); invalidate(); }, { signal: opts.signal });
    reduceMotion.addEventListener('change', invalidate, { signal: opts.signal });
    opts.signal?.addEventListener('abort', () => {
      active = false;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
    }, { once: true });
    document.fonts?.load(`${10}px Silkscreen`).then(invalidate, () => {});
    readColors();

    const prep = p => {
      const lat = clamp(+p.lat, -90, 90);
      return { ...p, sp: Math.sin(lat * RAD), cp: Math.cos(lat * RAD), lam: +p.lon * RAD };
    };

    return {
      setPlaces(list) {
        places = (list || [])
          .filter(p => Number.isFinite(+p.lat) && Number.isFinite(+p.lon))
          .map(prep)
          .sort((a, b) => a.n - b.n);
        byKey = new Map(places.map(p => [p.key, p]));
        if (picked && !byKey.has(picked)) picked = null;
        invalidate();
      },
      setYou(spot) {
        you = spot && Number.isFinite(+spot.lat) && Number.isFinite(+spot.lon) ? prep(spot) : null;
        invalidate();
      },
      // Point at (lat, lon) right away, without animating. For the first frame.
      look(lat, lon) { turnTo(lat, lon, 0); },
      focus(lat, lon) {
        holdUntil = performance.now() + 5000;
        turnTo(lat, lon);
      },
      ping(key) {
        const p = byKey.get(key);
        if (!p || !motion()) { invalidate(); return; }
        const now = performance.now();
        let wait = 0;
        // Turn to it if it is round the back or near the rim, unless someone is busy with the globe.
        if (facing(p) < 0.45 && !drag && !picked) wait = turnTo(p.lat, p.lon);
        pings.push({ key, t: now + wait });
        holdUntil = Math.max(holdUntil, now + wait + PING_MS + 1500);
        invalidate();
      },
      mark(keys) {
        marked = new Set(keys || []);
        invalidate();
      },
      setActive(on) {
        active = !!on;
        if (active) { lastTick = 0; readColors(); resize(); invalidate(); }
      },
    };
  };
})();
