/* The sky over the front page: the weather where I am, drawn 1-bit on a canvas. No dependencies.
 *
 * Rain, drizzle, snow, fog, clouds, a thunderstorm, or stars on a clear night, from a WMO
 * weather code (what Open-Meteo reports). Everything snaps to a 2 CSS px grid, the same pixel
 * as the avatar and the globe, and the bottom of the sky dithers away instead of fading.
 *
 *   const sky = createWeather(host);    // host: an empty element; the canvas goes inside it
 *   sky.set({ code, isDay, windSpeed, windDir });   // km/h, degrees the wind comes from
 *                                       // → true if there is anything to draw
 *   sky.setActive(true);                // only draws while its page is showing
 *   sky.setEnabled(false);              // the visitor turned it off
 *   createWeather.describe(code)        // → { text: 'light rain', … } or null
 */
(() => {
  'use strict';

  const PX = 2;                 // one pixel of the drawing, in CSS px
  const FRAME_MS = 1000 / 30;   // a steady 30 fps is plenty for a 1-bit screen
  const CALM_MS = 1000 / 10;    // clouds and stars alone move a pixel every few frames: 10 fps will do
  const FADE = 48;              // pixels at the bottom over which the sky dithers away
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const RAD = Math.PI / 180;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);

  /* WMO weather interpretation codes. Levels run 0 (none) to 3 (heavy).
   * Clouds only when it is just cloudy: with rain or snow, the sky shows nothing but the rain or snow. */
  const kind = (text, o = {}) => ({ text, clouds: 0, rain: 0, drizzle: false, snow: 0, fog: false, storm: false, ...o });
  const CODES = {
    0: kind('clear'),
    1: kind('mostly clear', { clouds: 1 }),
    2: kind('partly cloudy', { clouds: 2 }),
    3: kind('overcast', { clouds: 3 }),
    45: kind('fog', { fog: true }),
    48: kind('freezing fog', { fog: true }),
    51: kind('light drizzle', { rain: 1, drizzle: true }),
    53: kind('drizzle', { rain: 2, drizzle: true }),
    55: kind('heavy drizzle', { rain: 3, drizzle: true }),
    56: kind('freezing drizzle', { rain: 1, drizzle: true }),
    57: kind('heavy freezing drizzle', { rain: 2, drizzle: true }),
    61: kind('light rain', { rain: 1 }),
    63: kind('rain', { rain: 2 }),
    65: kind('heavy rain', { rain: 3 }),
    66: kind('freezing rain', { rain: 1 }),
    67: kind('heavy freezing rain', { rain: 3 }),
    71: kind('light snow', { snow: 1 }),
    73: kind('snow', { snow: 2 }),
    75: kind('heavy snow', { snow: 3 }),
    77: kind('snow grains', { snow: 1 }),
    80: kind('light showers', { rain: 1 }),
    81: kind('showers', { rain: 2 }),
    82: kind('heavy showers', { rain: 3 }),
    85: kind('snow showers', { snow: 2 }),
    86: kind('heavy snow showers', { snow: 3 }),
    95: kind('thunderstorm', { rain: 3, storm: true }),
    96: kind('thunderstorm with hail', { rain: 3, storm: true }),
    99: kind('thunderstorm with heavy hail', { rain: 3, storm: true }),
  };

  // Particles per 1000 square pixels of sky, by level.
  const RAIN = [0, 0.3, 0.5, 0.75];
  const SNOW = [0, 0.12, 0.26, 0.5];
  const STARS = 0.14;
  const MAX_PARTICLES = 700;

  // ImageData wants RGBA bytes; one Uint32 per pixel is faster, in the machine's byte order.
  const LITTLE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
  function pack(str, fallback) {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(str).trim());
    if (!m) return fallback;
    const hex = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
    const n = parseInt(hex, 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (LITTLE ? (255 << 24) | (b << 16) | (g << 8) | r : (r << 24) | (g << 16) | (b << 8) | 255) >>> 0;
  }

  // Smooth value noise that wraps every gw × gh cells.
  function noise(gw, gh) {
    const g = new Float32Array(gw * gh).map(() => Math.random());
    return (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y);
      const fx = x - xi, fy = y - yi;
      const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
      const x0 = ((xi % gw) + gw) % gw, x1 = (x0 + 1) % gw;
      const y0 = ((yi % gh) + gh) % gh, y1 = (y0 + 1) % gh;
      const a = g[y0 * gw + x0], b = g[y0 * gw + x1], c = g[y1 * gw + x0], d = g[y1 * gw + x1];
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
  }

  // A cloud: a few round puffs on a flat base. 1 = inside, 2 = outline.
  function cloudSprite() {
    const w = Math.round(rand(28, 72));
    const h = Math.round(w * 0.36) + 4;
    const n = 3 + Math.floor(Math.random() * 3);
    const puffs = [];
    for (let i = 0; i < n; i++) {
      const k = n === 1 ? 0.5 : i / (n - 1);
      const r = h * (0.3 + Math.random() * 0.12) * (1.25 - Math.abs(k - 0.5) * 0.9);
      const cx = r + (w - 2 * r) * k + rand(-2, 2);
      puffs.push([cx, h - r * 0.8, r]);
    }
    // A flat base from the first puff's middle to the last's joins them into one cloud.
    const baseTop = Math.round(h * 0.55), left = puffs[0][0], right = puffs[n - 1][0];
    const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h - 1
      && ((y >= baseTop && x + 0.5 >= left && x + 0.5 <= right)
        || puffs.some(([cx, cy, r]) => (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r * r));
    const mask = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (!inside(x, y)) continue;
        const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
        mask[y * w + x] = edge ? 2 : 1;
      }
    }
    return { w, h, mask };
  }

  window.createWeather = function createWeather(host) {
    const canvas = document.createElement('canvas');
    host.append(canvas);
    const ctx = canvas.getContext('2d');

    let W = 0, H = 0, img = null, buf = null, fogBuf = null, cut = null;
    let col = { faint: 0, muted: 0, ink: 0 };
    let sky = null, isDay = true, slant = 0, drift = 1, windK = 1, starry = false;
    let drops = [], flakes = [], clouds = [], stars = [];
    let fogA = null, fogB = null, bolt = null, nextBolt = 0;
    let active = false, enabled = true, onScreen = true;
    let raf = 0, last = 0, time = 0, frame = 0, applied = '';

    const anything = () => !!sky && (sky.clouds > 0 || sky.rain > 0 || sky.snow > 0 || sky.fog || sky.storm || starry);
    const visible = () => active && enabled && anything();
    const moving = () => visible() && onScreen && !document.hidden && !reduceMotion.matches && W > 0;

    function readColors() {
      const cs = getComputedStyle(host);
      col = {
        faint: pack(cs.getPropertyValue('--faint'), pack('#c8c8c8')),
        muted: pack(cs.getPropertyValue('--muted'), pack('#666666')),
        ink: pack(cs.getPropertyValue('--ink'), pack('#111111')),
      };
    }

    function resize() {
      const rect = host.getBoundingClientRect();
      const w = Math.floor(rect.width / PX), h = Math.floor(rect.height / PX);
      if (!w || !h) return false;
      if (w === W && h === H) return true;
      const sameWidth = w === W;
      W = w; H = h;
      canvas.width = W; canvas.height = H;
      canvas.style.width = `${W * PX}px`;
      canvas.style.height = `${H * PX}px`;
      img = ctx.createImageData(W, H);
      buf = new Uint32Array(img.data.buffer);
      fogBuf = new Uint32Array(W * H);
      // How much of each row has dithered away, in sixteenths: 0 up top, 16 at the very bottom.
      cut = new Uint8Array(H);
      for (let y = 0; y < H; y++) cut[y] = Math.round(clamp((y - (H - FADE)) / FADE, 0, 1) * 16);
      // Only the height changed (the hero reflowed, say, as its fonts came in): leave the clouds and stars be.
      populate(sameWidth);
      return true;
    }

    /* ── the things in the sky ── */

    // Slanted rain and windy snow enter from the side too: starts spread far enough upwind
    // to cover the whole sky, and a drop only goes back to the top once it has left the sky.
    const reachOf = k => Math.abs(slant) * k * (H + 40) + 24;
    function startX(k) {
      const reach = reachOf(k);
      return rand(slant > 0 ? -reach : -24, W + (slant < 0 ? reach : 24));
    }
    function gone(x, y, len, k) {
      if (y - len > H) return true;
      const reach = reachOf(k);
      return x < -reach - len || x > W + reach + len;
    }
    function dropAt(d, top) {
      d.y = top ? -rand(0, 40) : rand(-d.len, H);
      d.x = startX(1);
    }
    function flakeAt(f, top) {
      f.y = top ? -rand(0, 20) : rand(-4, H);
      f.x = startX(0.6);
    }

    function populate(keepSky = false) {
      const kept = keepSky && { clouds, stars };
      drops = []; flakes = []; clouds = []; stars = [];
      if (!sky || !W) return;
      const area = W * H / 1000;

      const wide = 1 + reachOf(1) / W;   // slanted rain also starts off to the side
      const nRain = Math.min(MAX_PARTICLES, Math.round(area * wide * RAIN[sky.rain]));
      for (let i = 0; i < nRain; i++) {
        const near = i % 5 < 2;   // two in five are close by: longer, faster, darker
        const d = sky.drizzle
          ? { near, len: near ? 3 : 2, v: near ? rand(120, 150) : rand(80, 105) }
          : { near, len: (near ? 8 : 5) + (sky.rain === 3 ? 2 : 0), v: near ? rand(300, 360) : rand(190, 230) };
        dropAt(d, false);
        drops.push(d);
      }
      drops.sort((a, b) => a.near - b.near);

      const nSnow = Math.min(MAX_PARTICLES, Math.round(area * (1 + reachOf(0.6) / W) * SNOW[sky.snow]));
      for (let i = 0; i < nSnow; i++) {
        const near = i % 3 === 0;
        const f = {
          near, big: near && Math.random() < [0, 0, 0.25, 0.45][sky.snow],
          v: near ? rand(22, 32) : rand(11, 17),
          a: rand(1, near ? 4 : 2.5), w: rand(0.6, 1.4), p: rand(0, Math.PI * 2),
        };
        flakeAt(f, false);
        flakes.push(f);
      }
      flakes.sort((a, b) => a.near - b.near);

      if (kept) {
        clouds = kept.clouds;
        for (const cl of clouds) cl.y = Math.min(cl.y, Math.max(1, H - FADE - cl.h));
        stars = kept.stars.filter(s => s.y < H * 0.75);
      } else if (sky.clouds) {
        const n = Math.max(sky.clouds, Math.round(W / 320 * [0, 1, 1.8, 3][sky.clouds]));
        const band = Math.max(12, Math.round(H * 0.32));
        for (let i = 0; i < n; i++) {
          const s = cloudSprite();
          clouds.push({
            ...s,
            // Spread them across the width so they don't bunch up.
            x: (i + rand(0.1, 0.9)) * (W + s.w) / n - s.w,
            y: Math.round(rand(1, Math.max(2, band - s.h))),
            v: rand(0.7, 1.3),
          });
        }
        clouds.sort((a, b) => a.v - b.v);   // slower ones are farther away: drawn first, passed in front of
      }

      if (starry && !kept) {
        const n = Math.round(area * STARS);
        for (let i = 0; i < n; i++) {
          stars.push({
            x: Math.floor(rand(0, W)), y: Math.floor(rand(0, H * 0.75)),
            big: Math.random() < 0.18, bright: Math.random() < 0.3,
            w: rand(0.5, 1.6), p: rand(0, Math.PI * 2),
          });
        }
      }

      fogA = sky.fog ? noise(64, 16) : null;
      fogB = sky.fog ? noise(64, 16) : null;
      bolt = null;
      nextBolt = performance.now() + rand(1500, 4000);
    }

    function makeBolt(now) {
      const walk = (x, y, end, lean) => {
        x = Math.round(x); y = Math.round(y);
        const pts = [[x, y]];
        while (y < end) {
          y += 2 + Math.floor(Math.random() * 4);
          x += Math.round(rand(-3, 3) + lean);
          pts.push([x, y]);
        }
        return pts;
      };
      const main = walk(rand(W * 0.15, W * 0.85), 0, H * rand(0.45, 0.72), 0);
      const k = Math.min(main.length - 1, 2 + Math.floor(Math.random() * Math.max(1, main.length - 4)));
      const [bx, by] = main[k];
      const branch = walk(bx, by, by + H * rand(0.08, 0.16), Math.random() < 0.5 ? -1.5 : 1.5);
      return { main, branch, at: now };
    }

    /* ── drawing ── */

    function plot(x, y, c) {
      x = Math.round(x); y = Math.round(y);
      if (x < 0 || y < 0 || x >= W || y >= H) return;
      if (BAYER[((y & 3) << 2) | (x & 3)] < cut[y]) return;
      buf[y * W + x] = c;
    }
    function line(pts, c) {
      for (let i = 1; i < pts.length; i++) {
        let x0 = Math.round(pts[i - 1][0]), y0 = Math.round(pts[i - 1][1]);
        const x1 = Math.round(pts[i][0]), y1 = Math.round(pts[i][1]);
        const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
        const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
        let err = dx + dy;
        for (;;) {
          plot(x0, y0, c);
          if (x0 === x1 && y0 === y1) break;
          const e2 = 2 * err;
          if (e2 >= dy) { err += dy; x0 += sx; }
          if (e2 <= dx) { err += dx; y0 += sy; }
        }
      }
    }

    // Fog: drifting banks of ordered dither, thin enough to read through. Coverage is worked out every 2 pixels.
    function paintFog() {
      fogBuf.fill(0);
      const c = col.faint, tt = time * 0.09 * drift;
      for (let y = 0; y < H; y++) {
        const ct = cut[y];
        if (ct >= 16) continue;
        const row = y * W, by = (y & 3) << 2, y1 = y * 0.05, y2 = y * 0.11;
        for (let x0 = 0; x0 < W; x0 += 2) {
          const d = 0.6 * fogA(x0 * 0.015 + tt, y1) + 0.4 * fogB(x0 * 0.04 - tt * 0.6, y2);
          const level = clamp((d - 0.42) * 0.75, 0, 0.28) * 16;
          for (let x = x0; x < x0 + 2 && x < W; x++) {
            const b = BAYER[by | (x & 3)];
            if (b < level && b >= ct) fogBuf[row + x] = c;
          }
        }
      }
    }

    function drawCloud(cl) {
      const dark = sky.clouds === 3;
      const edge = dark ? col.muted : col.faint;
      const fill = col.faint;
      const level = dark ? 8 : 4;   // sixteenths of the inside that is inked
      const ox = Math.round(cl.x), oy = cl.y;
      for (let y = 0; y < cl.h; y++) {
        for (let x = 0; x < cl.w; x++) {
          const m = cl.mask[y * cl.w + x];
          if (m === 2) plot(ox + x, oy + y, edge);
          else if (m === 1) plot(ox + x, oy + y, BAYER[((y & 3) << 2) | (x & 3)] < level ? fill : 0);   // 0 hides the cloud behind
        }
      }
    }

    function draw(now, still) {
      if (!buf) return;
      if (sky.fog) {
        if (still || frame % 3 === 0) paintFog();
        buf.set(fogBuf);
      } else {
        buf.fill(0);
      }

      for (const s of stars) {
        const tw = still ? 0.5 : Math.sin(time * s.w + s.p);
        if (tw < -0.6) continue;
        const c = s.bright ? col.ink : col.muted;
        plot(s.x, s.y, c);
        if (s.big && tw > 0.7) {
          plot(s.x - 1, s.y, col.faint); plot(s.x + 1, s.y, col.faint);
          plot(s.x, s.y - 1, col.faint); plot(s.x, s.y + 1, col.faint);
        }
      }

      for (const cl of clouds) drawCloud(cl);

      for (const d of drops) {
        const c = d.near ? col.muted : col.faint;
        for (let i = 0; i < d.len; i++) plot(d.x - slant * i, d.y - i, c);
      }

      for (const f of flakes) {
        const x = f.x + (still ? 0 : Math.sin(time * f.w + f.p) * f.a), y = f.y;
        if (f.big) {
          plot(x, y, col.muted);
          plot(x - 1, y, col.muted); plot(x + 1, y, col.muted);
          plot(x, y - 1, col.muted); plot(x, y + 1, col.muted);
        } else if (f.near) {
          plot(x, y, col.muted); plot(x + 1, y, col.muted);
          plot(x, y + 1, col.muted); plot(x + 1, y + 1, col.muted);
        } else {
          plot(x, y, col.faint);
        }
      }

      // Lightning: one bolt, on twice for 70 ms with a short gap. Never more than two flashes a strike.
      if (bolt && !still) {
        const t = now - bolt.at;
        if (t < 70 || (t >= 140 && t < 210)) {
          for (let y = 0; y < H; y++) {
            const row = y * W, by = (y & 3) << 2;
            for (let x = 0; x < W; x++) {
              if (BAYER[by | (x & 3)] < 2 && BAYER[by | (x & 3)] >= cut[y] && !buf[row + x]) buf[row + x] = col.faint;
            }
          }
          line(bolt.branch, col.muted);
          line(bolt.main, col.ink);
        }
      }

      ctx.putImageData(img, 0, 0);
    }

    function step(dt, now) {
      time += dt;
      for (const d of drops) {
        d.y += d.v * dt;
        d.x += d.v * slant * dt;
        if (gone(d.x, d.y, d.len, 1)) dropAt(d, true);
      }
      for (const f of flakes) {
        f.y += f.v * dt;
        f.x += f.v * slant * 0.6 * dt;
        if (gone(f.x, f.y, 2, 0.6)) flakeAt(f, true);
      }
      for (const cl of clouds) {
        cl.x += drift * windK * cl.v * dt;
        if (drift > 0 && cl.x > W) cl.x = -cl.w;
        if (drift < 0 && cl.x < -cl.w) cl.x = W;
      }
      if (sky.storm) {
        if (bolt && now - bolt.at > 260) { bolt = null; nextBolt = now + rand(4500, 13000); }
        if (!bolt && now >= nextBolt) bolt = makeBolt(now);
      }
    }

    function tick(now) {
      raf = 0;
      if (!moving()) { last = 0; return; }
      const calm = !sky.rain && !sky.snow && !sky.fog && !sky.storm;
      if (last && now - last < (calm ? CALM_MS : FRAME_MS) - 4) { raf = requestAnimationFrame(tick); return; }
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      frame++;
      step(dt, now);
      draw(now, false);
      raf = requestAnimationFrame(tick);
    }

    // Show or hide, then either start the loop or (with reduced motion) draw one still frame.
    function update() {
      host.hidden = !visible();
      if (host.hidden || !resize()) return;
      if (reduceMotion.matches) { draw(performance.now(), true); return; }
      if (!raf && moving()) raf = requestAnimationFrame(tick);
    }

    new ResizeObserver(() => { if (visible() && resize()) update(); }).observe(host);
    new IntersectionObserver(entries => {
      onScreen = entries[entries.length - 1].isIntersecting;
      update();
    }).observe(host);
    document.addEventListener('visibilitychange', () => { last = 0; update(); });
    const recolor = () => { readColors(); if (visible() && (reduceMotion.matches || !raf)) update(); };
    new MutationObserver(recolor).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', recolor);
    reduceMotion.addEventListener('change', update);
    readColors();

    return {
      set(now) {
        sky = CODES[now && now.code] || null;
        isDay = !now || now.isDay !== false;
        starry = !!sky && !isDay && sky.clouds <= 2 && !sky.rain && !sky.snow && !sky.fog;
        // Wind: what matters on a flat page is how much of it blows east (+) or west (−).
        const speed = Number.isFinite(+now?.windSpeed) ? +now.windSpeed : 0;
        const from = Number.isFinite(+now?.windDir) ? +now.windDir : 270;
        const east = -speed * Math.sin(from * RAD);
        slant = clamp(east / 45, -0.6, 0.6);
        drift = east < 0 ? -1 : 1;
        windK = 2 + Math.abs(east) * 0.12;
        // Same weather as last time: keep the clouds and stars where they are.
        const key = `${now?.code}|${isDay}|${slant.toFixed(2)}|${drift}`;
        if (key !== applied) { applied = key; populate(); }
        update();
        return anything();
      },
      setActive(on) {
        active = !!on;
        if (active) { last = 0; readColors(); }
        update();
      },
      setEnabled(on) {
        enabled = !!on;
        update();
      },
    };
  };

  window.createWeather.describe = code => CODES[code] || null;
})();
