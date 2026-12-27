/* 01 起风：线稿由两千根“墨丝”构成，安静时随微风轻颤；挥手或起风时被吹散，露出底下的全彩画。 */
(async () => {
  const { clamp, lerp, smooth, easeOut, rng, loadImage, makeCanvas, coverRect, extractEdgesFromCanvas, setHint } = Lab;
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  const btnGust = document.getElementById('btn-gust');
  const btnReplay = document.getElementById('btn-replay');
  const btnEnter = document.getElementById('btn-enter');
  const heroTitle = document.getElementById('heroTitle');
  const wash = document.getElementById('wash');
  const img = await loadImage('assets/bg_big2.webp');
  const random = rng(20261227);

  const state = { mode: 'intro', t0: performance.now(), revealStart: 0, W: 0, H: 0, dpr: 1, autoDone: false };
  let colorCv, inkSkel, strokes = [], grid, gcols = 40, grows = 22, veilCv, veilCtx, veilImg;
  const pointer = { x: -999, y: -999, vx: 0, vy: 0, down: false, moved: -1e9, speed: 0 };
  let nextGust = 0;
  let gust = { start: -1e9, dur: 0, dir: 1, big: false };

  const coverFocus = () => ({ fx: 0.5, fy: Lab.isPortrait() ? 0.36 : 0.44 });

  function build() {
    state.W = innerWidth; state.H = innerHeight;
    state.dpr = Math.min(devicePixelRatio || 1, 1.75);
    cv.width = Math.round(state.W * state.dpr); cv.height = Math.round(state.H * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    const { W, H } = state;
    const f = coverFocus();

    colorCv = makeCanvas(W, H);
    const cr = coverRect(img.naturalWidth, img.naturalHeight, W, H, f.fx, f.fy);
    colorCv.getContext('2d').drawImage(img, cr.x, cr.y, cr.w, cr.h);

    const ew = W < 600 ? 300 : 520;
    const eh = Math.round(ew * H / W);
    const small = makeCanvas(ew, eh);
    const sr = coverRect(img.naturalWidth, img.naturalHeight, ew, eh, f.fx, f.fy);
    small.getContext('2d').drawImage(img, sr.x, sr.y, sr.w, sr.h);
    const lines = extractEdgesFromCanvas(small, 26, 4);

    // 静态骨架：线稿静止时依然读得清
    inkSkel = makeCanvas(W, H);
    const sk = inkSkel.getContext('2d');
    sk.strokeStyle = 'rgba(16, 36, 64, 0.52)'; sk.lineWidth = 1.15; sk.lineCap = 'round'; sk.lineJoin = 'round';
    for (const pts of lines) {
      sk.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const x = pts[i][0] * W, y = pts[i][1] * H;
        if (i) sk.lineTo(x, y); else sk.moveTo(x, y);
      }
      sk.stroke();
    }

    // 沿边缘采样成“墨丝”
    const scale = clamp(Math.min(W, H) / 760, 0.62, 1.35);
    const step = W < 600 ? 5.0 : 6.3;
    const maxStrokes = W < 600 ? 1400 : 2500;
    const ms = [];
    for (const pts of lines) {
      let acc = random() * step;
      for (let i = 1; i < pts.length; i++) {
        const ax = pts[i - 1][0] * W, ay = pts[i - 1][1] * H;
        const bx = pts[i][0] * W, by = pts[i][1] * H;
        const seg = Math.hypot(bx - ax, by - ay);
        if (seg < 0.01) continue;
        acc += seg;
        while (acc >= step) {
          acc -= step;
          const t = 1 - acc / seg;
          const hx = lerp(ax, bx, t) + (random() - 0.5) * 1.5;
          const hy = lerp(ay, by, t) + (random() - 0.5) * 1.5;
          const ang = Math.atan2(by - ay, bx - ax);
          const z = random();
          ms.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, ang, a: ang, len: (6.5 + random() * 6.5) * scale * (0.8 + z * 0.5), z, ph: random() * Math.PI * 2 });
        }
      }
    }
    if (ms.length > maxStrokes) {
      strokes = ms.filter(() => random() < maxStrokes / ms.length);
    } else strokes = ms;

    gcols = W < 600 ? 24 : 40;
    grows = Math.max(8, Math.round(gcols * H / W));
    grid = new Float32Array(gcols * grows);
    if (state.mode === 'revealed' || state.mode === 'revealing') grid.fill(1);
    veilCv = makeCanvas(gcols, grows);
    veilCtx = veilCv.getContext('2d');
    veilImg = veilCtx.createImageData(gcols, grows);
  }

  function startGust(big) {
    const now = performance.now();
    if (big) {
      gust = { start: now, dur: 4400, dir: 1, big: true };
      if (state.mode !== 'revealed' && state.mode !== 'revealing') {
        state.mode = 'revealing'; state.revealStart = now;
        heroTitle.classList.add('is-on'); wash.classList.add('is-on');
        btnGust.hidden = true;
        setHint('hint', '线稿被风吹走了 —— 底下是彩色的画');
      }
    } else {
      gust = { start: now, dur: 1700, dir: random() < 0.5 ? 1 : -1, big: false };
    }
  }

  function replay() {
    state.mode = 'intro'; state.t0 = performance.now(); state.autoDone = false;
    for (const s of strokes) { s.x = s.hx; s.y = s.hy; s.vx = 0; s.vy = 0; s.a = s.ang; }
    grid.fill(0);
    heroTitle.classList.remove('is-on'); wash.classList.remove('is-on');
    btnGust.hidden = false;
    nextGust = performance.now() + 6500;
    gust = { start: -1e9, dur: 0, dir: 1, big: false };
    setHint('hint', '在画面上<b>挥手 / 拖动</b>把线稿扫开，或者点「起风」');
  }

  function stampGrid(cx, cy, radius, amount, dt) {
    const gx = cx / state.W * gcols, gy = cy / state.H * grows;
    const rx = Math.max(1, radius / state.W * gcols), ry = Math.max(1, radius / state.H * grows);
    const x0 = Math.max(0, Math.floor(gx - rx)), x1 = Math.min(gcols - 1, Math.ceil(gx + rx));
    const y0 = Math.max(0, Math.floor(gy - ry)), y1 = Math.min(grows - 1, Math.ceil(gy + ry));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const dx = (x + 0.5 - gx) / rx, dy = (y + 0.5 - gy) / ry;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 1) {
        const k = y * gcols + x;
        grid[k] = Math.min(1, grid[k] + amount * dt * (1 - d * d));
      }
    }
  }

  cv.addEventListener('pointerdown', e => {
    pointer.down = true; pointer.x = e.clientX; pointer.y = e.clientY; pointer.moved = performance.now();
    try { cv.setPointerCapture(e.pointerId); } catch {}
  });
  cv.addEventListener('pointermove', e => {
    const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y;
    if (pointer.x > -900) pointer.speed = lerp(pointer.speed, Math.min(64, Math.hypot(dx, dy)), 0.35);
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.moved = performance.now();
    if (pointer.down) { pointer.vx = dx; pointer.vy = dy; }
  });
  const release = () => { pointer.down = false; pointer.vx = 0; pointer.vy = 0; };
  cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);
  cv.addEventListener('pointerleave', () => { if (!pointer.down) { pointer.x = -999; pointer.y = -999; } });

  btnGust.addEventListener('click', () => startGust(true));
  btnReplay.addEventListener('click', () => replay());
  btnEnter.addEventListener('click', () => {
    if (state.mode === 'revealed') Lab.enterSite();
    else { startGust(true); setTimeout(() => Lab.enterSite(), 1000); }
  });
  Lab.setLeaveHandler(r => { if (r) replay(); else if (state.mode === 'revealing') state.mode = 'revealed'; });

  let resizeTimer = 0;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(build, 150); });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    const t = now / 1000;
    const { W, H } = state;
    const intro = state.mode === 'intro';
    const revealing = state.mode === 'revealing';
    const revealed = state.mode === 'revealed';
    const introP = intro ? clamp((now - state.t0) / 850) : 1;
    if (intro && introP >= 1) { state.mode = 'palette'; nextGust = now + 5200; }
    if (revealing && now - state.revealStart > 3200) state.mode = 'revealed';

    // 自发小阵风 + 长时间无人操作时自动完整演示
    if (state.mode === 'palette' && !pointer.down) {
      if (now > nextGust && now - (gust.start + gust.dur) > 3600) {
        startGust(false); nextGust = now + 9000 + random() * 3000;
      }
      if (!state.autoDone && now - pointer.moved > 11000 && now - state.t0 > 12000) {
        state.autoDone = true; startGust(true);
      }
    }
    if (state.mode === 'palette' && !state.autoDone && now - pointer.moved > 11000 && now - state.t0 > 12000) {
      state.autoDone = true; startGust(true);
    }

    const gT = (now - gust.start) / 1000;
    const gDur = gust.dur / 1000;
    let gustEnv = 0;
    if (gT >= 0 && gT < gDur) gustEnv = Math.pow(Math.sin(Math.PI * clamp(gT / gDur)), 0.7);
    const revealK = revealing ? smooth(clamp((now - state.revealStart) / 1300)) : (revealed ? 1 : 0);
    const windX = Math.sin(t * 0.7) * 24 + Math.sin(t * 1.9 + 1) * 12 + gustEnv * gust.dir * (gust.big ? 860 : 250) * (1 - revealK * 0.85);
    const windY = gustEnv * gust.dir * (gust.big ? -200 : -46) * (1 - revealK * 0.85);

    // --- 网格：扫开与合拢 ---
    if (!revealed) {
      for (let i = 0; i < grid.length; i++) {
        if (revealing) grid[i] += (1 - grid[i]) * Math.min(1, dt * 3.0);
        else grid[i] = Math.max(0, grid[i] - dt / 4.2);
      }
      if (state.mode !== 'intro') {
        const active = pointer.down || (pointer.x > -500 && now - pointer.moved < 100);
        if (active) stampGrid(pointer.x, pointer.y, pointer.down ? 150 : 108, pointer.down ? 5.6 : 3.6, dt);
        if (gustEnv > 0.05 && gT < gDur * 0.92) {
          const p = clamp(gT / (gDur * 0.88));
          const band = lerp(-0.12, 1.12, p) * W;
          for (let j = 0; j < 26; j++) {
            const v = j / 25;
            stampGrid(band + gust.dir * (v - 0.5) * H * 0.55, v * H, gust.big ? 175 : 98, gust.big ? 4.2 : 1.6, dt);
          }
        }
      }
    }

    // --- 墨丝物理 ---
    const spring = (revealing ? Math.max(0.18, 1 - smooth(clamp((now - state.revealStart) / 900))) : 1) * 10.5 + (revealed ? 0 : 0);
    const damp = Math.exp(-dt * 2.8);
    const pr = (pointer.x > -500 && !revealed) ? (pointer.down ? 175 : 135) : 0;
    const drawStrokes = revealed ? 0 : (intro ? easeOut(introP) : 1);
    if (!revealed) {
      for (const s of strokes) {
        const wi = 0.55 + s.z * 0.9;
        let ax = (Math.sin(t * 0.7 + s.ph * 0.31) * 26 + Math.sin(t * 1.7 + s.ph) * 14 + windX) * wi * 2.5 + (s.hx - s.x) * spring;
        let ay = (Math.cos(t * 0.9 + s.ph) * 13 + windY) * wi * 2.5 + (s.hy - s.y) * spring + 22;
        if (pr) {
          const dx = s.x - pointer.x, dy = s.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < pr * pr) {
            const d = Math.sqrt(d2) + 0.001, f = 1 - d / pr;
            const nx = dx / d, ny = dy / d, sw = s.ph > Math.PI ? 1 : -1;
            ax += nx * f * 3200 + (-ny) * sw * f * 760;
            ay += ny * f * 3200 + nx * sw * f * 760;
            if (pointer.down) { ax += pointer.vx * f * 52; ay += pointer.vy * f * 52; }
          }
        }
        s.vx = (s.vx + ax * dt) * damp;
        s.vy = (s.vy + ay * dt) * damp;
        s.x += s.vx * dt; s.y += s.vy * dt;
        const sp = Math.hypot(s.vx, s.vy);
        const want = sp > 24 ? Math.atan2(s.vy, s.vx) : s.ang;
        let da = want - s.a;
        while (da > Math.PI) da -= Math.PI * 2;
        while (da < -Math.PI) da += Math.PI * 2;
        s.a += da * Math.min(1, dt * 9);
      }
    }

    // --- 绘制 ---
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(colorCv, 0, 0, W, H);

    if (!revealed) {
      const veilBase = 0.82 * (revealing ? 1 - revealK * 0.85 : 1);
      const d = veilImg.data;
      for (let i = 0; i < grid.length; i++) {
        const a = (1 - grid[i]) * veilBase;
        const k = i * 4;
        d[k] = 233; d[k + 1] = 241; d[k + 2] = 249; d[k + 3] = a * 255;
      }
      veilCtx.putImageData(veilImg, 0, 0);
      ctx.drawImage(veilCv, 0, 0, gcols, grows, 0, 0, W, H);

      const skA = (intro ? introP : 1) * (revealing ? 1 - clamp((now - state.revealStart) / 800) : 1);
      if (skA > 0.01) { ctx.globalAlpha = skA; ctx.drawImage(inkSkel, 0, 0, W, H); ctx.globalAlpha = 1; }
    }

    if (drawStrokes > 0) {
      ctx.lineCap = 'round';
      const fadeOut = revealing ? clamp(1 - (now - state.revealStart - 1500) / 900) : 1;
      for (let i = 0; i < strokes.length; i++) {
        const s = strokes[i];
        if (revealing && (s.x < -40 || s.x > W + 40 || s.y < -40 || s.y > H + 40)) continue;
        const alpha = (0.30 + 0.34 * s.z) * drawStrokes * fadeOut;
        if (alpha <= 0.012) continue;
        const c = Math.cos(s.a), sn = Math.sin(s.a), half = s.len * 0.5;
        const x1 = s.x - c * half, y1 = s.y - sn * half, x2 = s.x + c * half, y2 = s.y + sn * half;
        const bend = revealing ? 4 : clamp(Math.hypot(s.vx, s.vy) * 0.012, 0, 7) * (s.ph > Math.PI ? 1 : -1);
        ctx.strokeStyle = `rgba(15, 35, 62, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.7 + 0.75 * s.z;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(s.x - sn * bend, s.y + c * bend, x2, y2);
        ctx.stroke();
      }
    }
    requestAnimationFrame(frame);
  }

  build();
  requestAnimationFrame(frame);
})();
