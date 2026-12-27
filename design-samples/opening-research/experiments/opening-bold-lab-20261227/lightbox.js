/* 02 追光：由同一张原图分出“天空 / 人物”纸雕层。未照亮时是一张象牙纸上的线稿纸雕，
   一盏暖灯（指针 / 自动巡游）扫到哪里，哪里的纸面就显影成完整彩色。 */
(async () => {
  const { clamp, lerp, smooth, easeOut, loadImage, makeCanvas, coverRect, setHint } = Lab;
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  const btnFull = document.getElementById('btn-full');
  const btnReplay = document.getElementById('btn-replay');
  const btnEnter = document.getElementById('btn-enter');
  const heroTitle = document.getElementById('heroTitle');
  const IW = 2372, IH = 1334;

  const [skyC, skyP, charC, charP, charS] = await Promise.all([
    loadImage('assets/gen/sky_color.jpg'), loadImage('assets/gen/sky_paper.jpg'),
    loadImage('assets/gen/char_color.png'), loadImage('assets/gen/char_paper.png'),
    loadImage('assets/gen/char_sil.png'),
  ]);

  const HINT0 = '移动指针 / 拖动手指 <b>提着灯走</b>：光到哪里，颜色才亮到哪里；点「满灯」一次全亮';
  const S = {
    W: 0, H: 0, dpr: 1, lx: 0, ly: 0, R: 0, mode: 'roam', fullOn: false, full: 0,
    px: 0, py: 0, camX: 0, camY: 0, manualK: 0, mx: 0, my: 0, lastMove: -1e9,
    t0: performance.now(), entering: false,
  };
  let colorScene, colorCtx, vigCv;

  function resize() {
    S.W = innerWidth; S.H = innerHeight;
    S.dpr = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.round(S.W * S.dpr); cv.height = Math.round(S.H * S.dpr);
    colorScene = makeCanvas(cv.width, cv.height);
    colorCtx = colorScene.getContext('2d');
    vigCv = makeCanvas(S.W, S.H);
    const vc = vigCv.getContext('2d');
    const g = vc.createRadialGradient(S.W * 0.5, S.H * 0.45, Math.min(S.W, S.H) * 0.26, S.W * 0.52, S.H * 0.48, Math.max(S.W, S.H) * 0.8);
    g.addColorStop(0, 'rgba(10, 7, 3, 0)'); g.addColorStop(0.62, 'rgba(10, 7, 3, 0.42)'); g.addColorStop(1, 'rgba(8, 5, 2, 0.88)');
    vc.fillStyle = g; vc.fillRect(0, 0, S.W, S.H);
    if (!S.lx) { S.lx = S.W * 0.5; S.ly = S.H * 0.42; S.mx = S.lx; S.my = S.ly; }
  }
  resize();
  let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(resize, 140); });

  function baseRect() {
    const fx = Lab.isPortrait() ? 0.47 : 0.5, fy = 0.42;
    return coverRect(IW, IH, S.W, S.H, fx, fy);
  }

  const PAPER = [
    { img: skyP, d: -0.42 },
    { img: charS, d: -0.2, sh: ['rgba(24,14,4,.42)', 18, 7, 11] },
    { img: charP, d: 0, sh: ['rgba(24,14,4,.52)', 26, 11, 15] },
  ];
  const COLOR = [
    { img: skyC, d: -0.42 },
    { img: charC, d: 0, sh: ['rgba(12,8,4,.25)', 12, 4, 6] },
  ];

  function drawLayers(c, layers, base) {
    for (const L of layers) {
      c.save();
      if (L.sh) {
        c.shadowColor = L.sh[0]; c.shadowBlur = L.sh[1] * S.dpr;
        c.shadowOffsetX = L.sh[2] * S.dpr; c.shadowOffsetY = L.sh[3] * S.dpr;
      }
      c.drawImage(L.img, base.x + S.camX * L.d, base.y + S.camY * L.d, base.w, base.h);
      c.restore();
    }
  }

  /* ---------------- 交互 ---------------- */
  function pointerTo(e) {
    S.px = (e.clientX / S.W - 0.5) * 2; S.py = (e.clientY / S.H - 0.5) * 2;
    S.mx = e.clientX; S.my = e.clientY;
    S.lastMove = performance.now();
    if (S.mode !== 'full') S.mode = 'manual';
  }
  addEventListener('pointermove', pointerTo, { passive: true });
  addEventListener('pointerdown', pointerTo, { passive: true });

  function setFull(on, silent) {
    S.fullOn = on;
    S.mode = on ? 'full' : 'roam';
    btnFull.textContent = on ? '熄灯' : '满灯';
    heroTitle.classList.toggle('is-on', on);
    if (!silent) setHint('hint', on ? '满灯 —— 开场结束后的首屏；点「熄灯」回到纸雕线稿' : HINT0);
  }

  function reset() {
    S.entering = false;
    S.lastMove = -1e9; S.mode = 'roam';
    setFull(false, true);
    setHint('hint', HINT0);
  }

  btnFull.addEventListener('click', () => setFull(!S.fullOn));
  btnReplay.addEventListener('click', reset);
  btnEnter.addEventListener('click', () => {
    if (S.fullOn) { Lab.enterSite(); return; }
    setFull(true, true);
    setHint('hint', '灯全亮了 —— 正在进入站点');
    setTimeout(() => Lab.enterSite(), 760);
  });
  Lab.setLeaveHandler(r => { if (r) reset(); else { S.entering = false; } });

  /* ---------------- 主循环 ---------------- */
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = now; return; }
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    const t = now / 1000;
    const { W, H, dpr } = S;

    // 无人操作 4.5 秒后，灯自己开始巡游
    if (S.mode === 'manual' && now - S.lastMove > 4500) S.mode = 'roam';
    const targetK = S.mode === 'manual' ? 1 : 0;
    S.manualK += (targetK - S.manualK) * Math.min(1, dt * 2.4);

    // 满灯进度
    S.full += ((S.fullOn ? 1 : 0) - S.full) * Math.min(1, dt * 3.0);
    const diag = Math.hypot(W, H);

    // 自动巡游轨迹（绕着脸与抬起的手）
    const portrait = W < 600;
    const cx = W * (portrait ? 0.5 : 0.5), cy = H * (portrait ? 0.40 : 0.43);
    const ax = W * (portrait ? 0.27 : 0.23), ay = H * (portrait ? 0.15 : 0.2);
    const autoX = cx + Math.cos(t * 0.42) * ax + Math.cos(t * 0.17 + 1) * ax * 0.35;
    const autoY = cy + Math.sin(t * 0.63) * ay + Math.sin(t * 0.21) * ay * 0.3;
    let lx = lerp(autoX, S.mx, S.manualK), ly = lerp(autoY, S.my, S.manualK);
    // 满灯时收向画面中心
    lx = lerp(lx, W * 0.5, S.full); ly = lerp(ly, H * 0.42, S.full);
    const baseR = Math.min(W, H) * (portrait ? 0.46 : 0.37);
    S.R = lerp(baseR, diag * 1.25, easeOut(S.full));
    const R = S.R;

    // 镜头随指针轻微倾斜（分层视差）
    const tx = S.px * (portrait ? 8 : 20), ty = S.py * (portrait ? 6 : 12);
    S.camX += (tx - S.camX) * Math.min(1, dt * 4.2);
    S.camY += (ty - S.camY) * Math.min(1, dt * 4.2);

    // ---- 画纸雕层 ----
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#110c07'; ctx.fillRect(0, 0, W, H);
    const base = baseRect();
    drawLayers(ctx, PAPER, base);

    // ---- 画彩色层，用灯光做遮罩 ----
    colorCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    colorCtx.imageSmoothingEnabled = true; colorCtx.imageSmoothingQuality = 'high';
    colorCtx.globalCompositeOperation = 'source-over';
    colorCtx.clearRect(0, 0, W, H);
    drawLayers(colorCtx, COLOR, base);
    colorCtx.globalCompositeOperation = 'destination-in';
    const lg = colorCtx.createRadialGradient(lx, ly, R * 0.08, lx, ly, R);
    lg.addColorStop(0, 'rgba(0,0,0,1)');
    lg.addColorStop(0.58, 'rgba(0,0,0,1)');
    lg.addColorStop(0.84, 'rgba(0,0,0,0.42)');
    lg.addColorStop(1, 'rgba(0,0,0,0)');
    colorCtx.fillStyle = lg;
    colorCtx.fillRect(0, 0, W, H);
    colorCtx.globalCompositeOperation = 'source-over';
    ctx.drawImage(colorScene, 0, 0, W, H);

    // ---- 暖灯光晕 ----
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const gg = ctx.createRadialGradient(lx, ly, 0, lx, ly, R * 1.55);
    gg.addColorStop(0, `rgba(255, 224, 164, ${(0.25 * (1 - S.full * 0.55)).toFixed(3)})`);
    gg.addColorStop(0.5, 'rgba(255, 210, 140, 0.07)');
    gg.addColorStop(1, 'rgba(255, 210, 140, 0)');
    ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
    ctx.restore();

    // ---- 暗角（满灯后褪去）----
    ctx.save();
    ctx.globalAlpha = clamp(1 - S.full * 0.94);
    ctx.drawImage(vigCv, 0, 0, W, H);
    ctx.restore();
  }
  requestAnimationFrame(frame);
})();
