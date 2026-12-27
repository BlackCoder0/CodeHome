/* 04 沙下：整幅画藏在沙层下面；沙面本身刻着线稿（深色沙纹）。鼠标 / 手指抹过或按住拖动，
   沙子按重力一格一格滑落、堆到边缘，露出底下发亮的彩色原画。 */
(async () => {
  const { clamp, lerp, smooth, easeOut, rng, loadImage, makeCanvas, coverRect, setHint } = Lab;
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  const btnSweep = document.getElementById('btn-sweep');
  const btnReplay = document.getElementById('btn-replay');
  const btnEnter = document.getElementById('btn-enter');
  const heroTitle = document.getElementById('heroTitle');
  const edge = document.getElementById('edge');
  const img = await loadImage('assets/bg_big2.webp');
  const random = rng(7071);

  const S = { W: 0, H: 0, dpr: 1, cols: 0, rows: 0, n: 0, mode: 'idle', autoAt: performance.now() + 5600, autoDone: false };
  let colorCv, gCv, gCtx, gImg, lut, occ, tone, tone0, jit;
  let grav = { x: 0, y: 1 }, gravT = { x: 0, y: 1 };
  let brush = { x: -9999, y: -9999, down: false, moved: -1e9, lastX: 0, lastY: 0 };
  let sweep = null;
  let acc = 0, tickNo = 0, dirty = true, lastMoved = 0, clearCheck = 0, cleared = 0;

  function buildLut() {
    lut = new Uint8Array(256 * 3);
    const sandStops = [[0, [251, 244, 230]], [90, [226, 209, 181]], [175, [168, 148, 118]]];
    const inkStops = [[176, [108, 106, 108]], [215, [58, 64, 80]], [255, [24, 30, 46]]];
    for (let t = 0; t < 256; t++) {
      const stops = t < 176 ? sandStops : inkStops;
      let a = stops[0], b = stops[stops.length - 1];
      for (let i = 0; i < stops.length - 1; i++) if (t >= stops[i][0] && t <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
      const k = b[0] === a[0] ? 0 : (t - a[0]) / (b[0] - a[0]);
      for (let c = 0; c < 3; c++) lut[t * 3 + c] = Math.round(lerp(a[1][c], b[1][c], k));
    }
  }

  function build() {
    S.W = innerWidth; S.H = innerHeight;
    S.dpr = Math.min(devicePixelRatio || 1, 1.6);
    cv.width = Math.round(S.W * S.dpr); cv.height = Math.round(S.H * S.dpr);
    ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
    const { W, H } = S;
    const f = { fx: 0.5, fy: Lab.isPortrait() ? 0.36 : 0.44 };

    colorCv = makeCanvas(W, H);
    const cr = coverRect(img.naturalWidth, img.naturalHeight, W, H, f.fx, f.fy);
    colorCv.getContext('2d').drawImage(img, cr.x, cr.y, cr.w, cr.h);

    const cell = W < 600 ? 2.6 : 5;
    S.cols = Math.ceil(W / cell); S.rows = Math.ceil(H / cell);
    S.n = S.cols * S.rows;
    const cols = S.cols, rows = S.rows, n = S.n;

    // 用显示尺寸的小图算沙面密度与刻线
    const sc = makeCanvas(cols, rows);
    const sx = sc.getContext('2d', { willReadFrequently: true });
    sx.imageSmoothingEnabled = true; sx.imageSmoothingQuality = 'high';
    sx.drawImage(colorCv, 0, 0, cols, rows);
    const d = sx.getImageData(0, 0, cols, rows).data;
    const lum = new Float32Array(n);
    for (let i = 0; i < n; i++) lum[i] = d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114;

    occ = new Uint8Array(n); tone = new Uint8Array(n); tone0 = new Uint8Array(n); jit = new Int8Array(n);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const l = lum[i];
      const rx = lum[y * cols + Math.min(cols - 1, x + 1)] - lum[y * cols + Math.max(0, x - 1)];
      const ry = lum[Math.min(rows - 1, y + 1) * cols + x] - lum[Math.max(0, y - 1) * cols + x];
      const mag = Math.hypot(rx, ry) / 255;
      const dune = 10 * Math.sin(x * 0.11 + y * 0.035) + 6 * Math.sin(x * 0.03 - y * 0.09);
      let t = 108 + dune + (l - 128) * 0.24 + (random() - 0.5) * 14;
      let ink = mag > 0.082;
      if (ink) t = 188 + clamp((mag - 0.082) * 420, 0, 46) + (random() - 0.5) * 12;
      t = Math.round(clamp(t, 4, 255));
      tone0[i] = t; tone[i] = t;
      occ[i] = 1;
      jit[i] = Math.round((random() - 0.5) * 12);
    }

    gCv = makeCanvas(cols, rows);
    gCtx = gCv.getContext('2d');
    gImg = gCtx.createImageData(cols, rows);
    dirty = true;
  }

  function reset() {
    if (occ) { occ.fill(1); tone.set(tone0); }
    S.mode = 'idle'; S.autoDone = false; S.autoAt = performance.now() + 5600;
    grav.x = 0; grav.y = 1; gravT.x = 0; gravT.y = 1;
    sweep = null; cleared = 0; acc = 0;
    heroTitle.classList.remove('is-on'); edge.classList.remove('is-on');
    btnSweep.hidden = false;
    setHint('hint', '抹开沙子，或<b>按住拖动</b>推着沙粒走；底下藏着一幅彩色的画');
    dirty = true;
  }

  function startSweep() {
    if (sweep) return;
    sweep = { start: performance.now(), dur: 1900 };
    btnSweep.hidden = true;
  }

  function hash(x, y, k) { return ((x * 73 + y * 151 + k * 29) ^ (x * y)) & 15; }

  function tick(now) {
    const cols = S.cols, rows = S.rows;
    const ax = Math.abs(grav.x), ay = Math.abs(grav.y);
    const k = tickNo++;
    let any = false;
    if (ay >= ax) {
      const sy = grav.y >= 0 ? 1 : -1;
      const lean = grav.x >= 0 ? 1 : -1;
      const yStart = sy > 0 ? rows - 2 : 1, yEnd = sy > 0 ? -1 : rows;
      for (let y = yStart; y !== yEnd; y += -sy) {
        for (let xi = 0; xi < cols; xi++) {
          const x = lean > 0 ? cols - 1 - xi : xi;
          if (x < 0 || x >= cols) continue;
          const i = y * cols + x;
          if (!occ[i]) continue;
          const ny = y + sy;
          if (ny < 0 || ny >= rows) continue;
          const b = ny * cols + x;
          if (!occ[b]) { occ[b] = 1; tone[b] = tone[i]; occ[i] = 0; any = true; continue; }
          const h = hash(x, y, k);
          const d1x = x + (h < 8 ? lean : -lean);
          if (d1x >= 0 && d1x < cols && !occ[ny * cols + d1x]) { occ[ny * cols + d1x] = 1; tone[ny * cols + d1x] = tone[i]; occ[i] = 0; any = true; continue; }
          const d2x = x + (h < 8 ? -lean : lean);
          if (d2x >= 0 && d2x < cols && !occ[ny * cols + d2x]) { occ[ny * cols + d2x] = 1; tone[ny * cols + d2x] = tone[i]; occ[i] = 0; any = true; continue; }
          // 抹动的横向带动力
          if (ax > 0.22 && h > 11) {
            const sdx = x + (grav.x >= 0 ? 1 : -1);
            if (sdx >= 0 && sdx < cols && !occ[y * cols + sdx]) { occ[y * cols + sdx] = 1; tone[y * cols + sdx] = tone[i]; occ[i] = 0; any = true; }
          }
        }
      }
    } else {
      const sx = grav.x >= 0 ? 1 : -1;
      const lean = grav.y >= 0 ? 1 : -1;
      const xStart = sx > 0 ? cols - 2 : 1, xEnd = sx > 0 ? -1 : cols;
      for (let x = xStart; x !== xEnd; x += -sx) {
        for (let yi = 0; yi < rows; yi++) {
          const y = lean > 0 ? rows - 1 - yi : yi;
          if (y < 0 || y >= rows) continue;
          const i = y * cols + x;
          if (!occ[i]) continue;
          const nx = x + sx;
          if (nx < 0 || nx >= cols) continue;
          if (!occ[y * cols + nx]) { occ[y * cols + nx] = 1; tone[y * cols + nx] = tone[i]; occ[i] = 0; any = true; continue; }
          const h = hash(x, y, k);
          const d1y = y + (h < 8 ? lean : -lean);
          if (d1y >= 0 && d1y < rows && !occ[d1y * cols + nx]) { occ[d1y * cols + nx] = 1; tone[d1y * cols + nx] = tone[i]; occ[i] = 0; any = true; continue; }
          const d2y = y + (h < 8 ? -lean : lean);
          if (d2y >= 0 && d2y < rows && !occ[d2y * cols + nx]) { occ[d2y * cols + nx] = 1; tone[d2y * cols + nx] = tone[i]; occ[i] = 0; any = true; continue; }
          if (ay > 0.22 && h > 11) {
            const sdy = y + (grav.y >= 0 ? 1 : -1);
            if (sdy >= 0 && sdy < rows && !occ[sdy * cols + x]) { occ[sdy * cols + x] = 1; tone[sdy * cols + x] = tone[i]; occ[i] = 0; any = true; }
          }
        }
      }
    }
    if (any) lastMoved = now;
  }

  function brushAt(px, py, rCss) {
    const cols = S.cols, rows = S.rows;
    const cx = px / S.W * cols, cy = py / S.H * rows;
    const r = rCss / S.W * cols;
    const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(cols - 1, Math.ceil(cx + r));
    const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(rows - 1, Math.ceil(cy + r));
    let cut = 0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
      if (dx * dx + dy * dy < r * r) {
        const i = y * cols + x;
        if (occ[i]) { occ[i] = 0; cut++; }
      }
    }
    if (cut) { dirty = true; lastMoved = performance.now(); }
  }

  /* ---------- 交互 ---------- */
  cv.addEventListener('pointerdown', e => {
    brush.down = true; brush.x = e.clientX; brush.y = e.clientY;
    brush.lastX = e.clientX; brush.lastY = e.clientY; brush.moved = performance.now();
    try { cv.setPointerCapture(e.pointerId); } catch {}
    btnSweep.hidden = true;
  });
  cv.addEventListener('pointermove', e => {
    const dx = e.clientX - brush.x, dy = e.clientY - brush.y;
    brush.x = e.clientX; brush.y = e.clientY; brush.moved = performance.now();
    if (brush.down) {
      const m = Math.hypot(dx, dy);
      if (m > 2.5) {
        const k = Math.min(1, m / 14);
        gravT.x = (dx / m) * k; gravT.y = (dy / m) * k;
        brush.vx = dx; brush.vy = dy;
      }
    }
  });
  const up = () => { brush.down = false; gravT.x = 0; gravT.y = 1; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', () => { if (!brush.down) { brush.x = -9999; brush.y = -9999; } });

  btnSweep.addEventListener('click', startSweep);
  btnReplay.addEventListener('click', reset);
  btnEnter.addEventListener('click', () => {
    if (S.mode === 'revealed') Lab.enterSite();
    else { startSweep(); setTimeout(() => Lab.enterSite(), 1500); }
  });
  Lab.setLeaveHandler(r => { if (r) reset(); });

  let resizeTimer = 0;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { build(); if (S.mode === 'revealed') { /* keep */ } }, 160); });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    const W = S.W, H = S.H, cols = S.cols, rows = S.rows, n = S.n;

    // 自动演示（无人操作 6 秒后自己扫开）与扫开动画
    if (!sweep && S.mode === 'idle' && !S.autoDone && !brush.down && now > S.autoAt) { S.autoDone = true; startSweep(); }
    if (sweep) {
      const p = clamp((now - sweep.start) / sweep.dur) * 1.22;
      const band = p * 1.04 - 0.12;
      gravT.x = 0.3; gravT.y = 0.95;
      let cut = false;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const fx = (x / cols) * 0.84 + (y / rows) * 0.16;
        if (fx < 0.80 && Math.abs(fx - band) < 0.075 + (hash(x, y, 3) % 5) * 0.008) {
          const i = y * cols + x;
          if (occ[i]) { occ[i] = 0; cut = true; }
        }
      }
      if (cut) dirty = true;
      if (p > 1.22) { sweep = null; gravT.x = 0; gravT.y = 1; }
    }

    // 指针抹沙（悬停轻抹，按住大抹）
    if (brush.x > -5000) {
      const active = brush.down || (now - brush.moved < 90);
      if (active) brushAt(brush.x, brush.y, brush.down ? 42 : 24);
    }

    // 重力平滑
    const gk = Math.min(1, dt * 9);
    grav.x += (gravT.x - grav.x) * gk; grav.y += (gravT.y - grav.y) * gk;
    const gl = Math.hypot(grav.x, grav.y) || 1;
    if (Math.abs(gl - 1) > 0.02) { grav.x /= gl; grav.y /= gl; }

    // 物理步进（30Hz）
    acc += dt;
    let stepped = false;
    while (acc >= 1 / 30) { tick(now); acc -= 1 / 30; stepped = true; }
    if (stepped && now - lastMoved < 140) dirty = true;

    // 清空比例检查 → 标题
    if (++clearCheck % 12 === 0) {
      let empty = 0;
      for (let i = 0; i < n; i += 3) if (!occ[i]) empty++;
      cleared = empty / (n / 3);
      if (S.mode === 'idle' && cleared > 0.46) {
        S.mode = 'revealed';
        heroTitle.classList.add('is-on'); edge.classList.add('is-on');
        btnSweep.hidden = true;
        setHint('hint', '沙面退到边上，底下的画亮了起来；「重新盖上」可以再来一次');
      }
    }

    // 绘制
    ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(colorCv, 0, 0, W, H);

    if (dirty) {
      const d = gImg.data;
      for (let i = 0; i < n; i++) {
        const k = i * 4;
        if (occ[i]) {
          let t = tone[i] + jit[i];
          t = t < 0 ? 0 : t > 255 ? 255 : t;
          d[k] = lut[t * 3]; d[k + 1] = lut[t * 3 + 1]; d[k + 2] = lut[t * 3 + 2]; d[k + 3] = 255;
        } else {
          d[k + 3] = 0;
        }
      }
      gCtx.putImageData(gImg, 0, 0);
      dirty = false;
    }
    // 沙层（带一点厚度阴影）
    ctx.save();
    ctx.shadowColor = 'rgba(52, 36, 14, 0.42)'; ctx.shadowBlur = 12; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 4;
    ctx.drawImage(gCv, 0, 0, cols, rows, 0, 0, W, H);
    ctx.restore();

    // 缓慢的光泽斜扫（让静止的沙面也有一点呼吸）
    const gt = (now / 1000) * 0.09;
    const gx = ((gt % 1) * 1.6 - 0.3) * W;
    const grad = ctx.createLinearGradient(gx - W * 0.25, 0, gx + W * 0.25, H * 0.5);
    grad.addColorStop(0, 'rgba(255,248,230,0)'); grad.addColorStop(0.5, `rgba(255,248,230,${0.06 + 0.03 * Math.sin(now / 1300)})`); grad.addColorStop(1, 'rgba(255,248,230,0)');
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';

    requestAnimationFrame(frame);
  }

  buildLut();
  build();
  requestAnimationFrame(frame);
})();
