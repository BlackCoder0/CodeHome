// Adapted from JIEJOE-WEB-Tutorial/019-slash-loading (MIT).
// 两侧水面遮罩由同一 GSAP 时间轴更新；切口跟随船尾。
(() => {
  const $ = id => document.getElementById(id);
  const intro = $('intro'), boatImage = $('boat'), canvas = $('ocean');
  const destination = $('destination'), pauseButton = $('pause'), skipButton = $('skip');
  const picker = $('boat-picker');
  const surfaceToggle = $('surface-toggle');
  const caption = intro.querySelector('.intro-caption');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const vessels = {
    rowboat: { src: './assets/boat-row-small.png', ratio: 1.111307, anchorX: .485667, lengthMeters: 3.6, stern: .47, beam: .5, type: 'rowboat' },
    speedboat: { src: './assets/boat-speed-a.png', ratio: .520408, anchorX: .561095, lengthMeters: 6, stern: .48, beam: .48, type: 'speedboat' },
    sailboat: { src: './assets/boat-sail-a.png', ratio: .580175, anchorX: .648658, lengthMeters: 8.8, stern: .48, beam: .44, type: 'sailboat' },
    fishing: { src: './assets/boat-fishing-small.png', ratio: .5, anchorX: .617826, lengthMeters: 10.6, stern: .48, beam: .44, type: 'fishing' },
    tug: { src: './assets/boat-tug-a.png', ratio: .548105, anchorX: .610312, lengthMeters: 14, stern: .48, beam: .49, type: 'tug' },
  };
  let vessel = vessels.sailboat;
  const state = { progress: 0, open: 0, fade: 1 };
  let geometry, timeline, renderer, finished = false, ready = false, skippedBeforeReady = false;
  let pausedForVisibility = false;
  let resizeFrame = 0;
  let stats, lastFrame;
  let livingWater, asciiMode = true;

  function resize() {
    if (!renderer) return;
    geometry = WakeGeometry.create(innerWidth, innerHeight, vessel);
    renderer.resize(geometry);
    boatImage.style.height = `${geometry.length}px`;
    boatImage.style.width = `${geometry.length * vessel.ratio}px`;
    boatImage.style.transformOrigin = `${vessel.anchorX * 100}% 50%`;
    render();
  }

  function render() {
    if (!geometry || !renderer) return;
    const time = timeline ? timeline.time() : 0;
    const boat = WakeGeometry.pose(geometry, state.progress);
    boatImage.style.transform = `translate3d(${boat.center.x}px,${boat.center.y}px,0) translate(-${vessel.anchorX * 100}%,-50%) rotate(${geometry.rotation}deg)`;
    renderer.render(geometry, state, time, asciiMode);
    caption.style.opacity = Math.max(0, .8 - state.progress * 2);
    if (stats && !finished && timeline && !timeline.paused()) {
      const now = performance.now();
      if (lastFrame !== null) {
        const gap = now - lastFrame;
        stats.frames++;
        stats.elapsed += gap;
        stats.worstFrame = Math.max(stats.worstFrame, gap);
        if (gap > 34) stats.slowFrames++;
      }
      lastFrame = now;
    }
  }

  function complete() {
    if (finished) return;
    livingWater?.pause();
    if (stats) intro.dataset.frameStats = JSON.stringify({
      ...stats, fps: stats.elapsed ? stats.frames * 1000 / stats.elapsed : 0,
      renderer: renderer?.gl ? 'webgl' : 'canvas2d',
    });
    finished = true;
    intro.hidden = true;
    destination.inert = false;
    const controlHadFocus = document.activeElement === pauseButton || document.activeElement === skipButton;
    pauseButton.hidden = skipButton.hidden = true;
    $('status').textContent = '水面已打开';
    if (controlHadFocus) $('replay').focus({ preventScroll: true });
    window.dispatchEvent(new CustomEvent('boat-wake-complete'));
  }

  function skip() {
    if (!ready) skippedBeforeReady = true;
    timeline?.kill();
    complete();
  }

  function play() {
    if (!ready) return;
    timeline?.kill();
    finished = false;
    livingWater?.resume();
    pausedForVisibility = false;
    destination.inert = true;
    intro.hidden = false;
    pauseButton.hidden = skipButton.hidden = false;
    pauseButton.textContent = '暂停';
    $('status').textContent = '小船正在驶过';
    Object.assign(state, { progress: 0, open: 0, fade: 1 });
    if (reducedMotion.matches) {
      complete();
      $('status').textContent = '已按减少动态效果设置跳过';
      return;
    }
    stats = { frames: 0, elapsed: 0, worstFrame: 0, slowFrames: 0 };
    lastFrame = null;
    timeline = gsap.timeline({ onUpdate: render, onComplete: complete });
    timeline.to(state, { progress: 1, duration: WakeGeometry.TRAVEL_SECONDS, ease: 'none' }, .4)
      // The offscreen wake tip carries on at the boat's speed while its angle eases open.
      .to(state, { open: 1, duration: WakeGeometry.OPEN_SECONDS, ease: 'none' })
      .to(state, { fade: 0, duration: .35, ease: 'none' }, '-=.35');
    render();
    if (document.hidden) { timeline.pause(); pausedForVisibility = true; }
  }

  pauseButton.addEventListener('click', () => {
    if (!timeline || finished) return;
    const paused = !timeline.paused();
    lastFrame = null;
    timeline.paused(paused);
    (paused ? livingWater?.pause : livingWater?.resume)?.call(livingWater);
    pauseButton.textContent = paused ? '继续' : '暂停';
    $('status').textContent = paused ? '航行已暂停' : '小船正在驶过';
  });
  skipButton.addEventListener('click', skip);
  $('replay').addEventListener('click', play);
  surfaceToggle.addEventListener('click', () => {
    asciiMode = !asciiMode;
    surfaceToggle.textContent = asciiMode ? '原版海面' : '字符海面';
    surfaceToggle.setAttribute('aria-pressed', String(asciiMode));
    render();
  });
  addEventListener('keydown', event => { if (event.key === 'Escape') skip(); });
  addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(resize);
  });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) skip(); });
  document.addEventListener('visibilitychange', () => {
    if (!timeline || finished) return;
    lastFrame = null;
    if (document.hidden && !timeline.paused()) { timeline.pause(); pausedForVisibility = true; }
    else if (!document.hidden && pausedForVisibility) { timeline.resume(); pausedForVisibility = false; }
  });
  picker.addEventListener('change', event => {
    const next = vessels[event.target.value];
    if (!ready || !next) return;
    vessel = next;
    boatImage.src = next.src;
    resize();
    // 航行中换船保留进度；结束后选择船型直接开始新一轮。
    if (finished) play();
  });
  window.boatWake = { play, skip, getState: () => ({ ready, finished, asciiMode, paused: !!timeline?.paused(), surface: livingWater?.getState() }), getStats: () => stats && ({
    ...stats, fps: stats.elapsed ? stats.frames * 1000 / stats.elapsed : 0,
    renderer: renderer?.gl ? 'webgl' : 'canvas2d',
  }) };


  const waterImage = new Image();
  waterImage.src = './assets/water.png';
  const foamImage = new Image();
  foamImage.src = './assets/foam.png';
  const boatPreloads = Object.values(vessels).map(v => {
    const image = new Image(); image.src = v.src; return image;
  });
  const textureCanvas = $('living-texture');
  const livingReady = import('./living-water.js').then(async ({ createLivingWater }) => createLivingWater(textureCanvas));
  Promise.all([boatImage.decode(), waterImage.decode(), foamImage.decode(), ...boatPreloads.map(image => image.decode()), livingReady]).then((loaded) => {
    if (typeof gsap === 'undefined') throw new Error('动画组件不可用');
    livingWater = loaded[loaded.length - 1];
    // 独立页面只含此动画。长帧时保持真实时间，避免默认补偿将匀速播放拉成慢动作。
    gsap.ticker.lagSmoothing(0);
    renderer = new OceanRenderer(canvas, livingWater.texture, foamImage, livingWater.tileSize);
    surfaceToggle.hidden = false;
    picker.disabled = false;
    ready = true;
    boatImage.style.visibility = 'visible';
    resize();
    if (!skippedBeforeReady) play();
  }).catch(error => {
    console.error(error);
    finished = false;
    complete();
    $('status').textContent = location.protocol === 'file:'
      ? '请勿直接打开 index.html；请双击同目录的 start-local.cmd。'
      : `字符海面加载失败：${error.message || '请刷新重试'}`;
  });
  addEventListener('pagehide', () => livingWater?.dispose(), { once: true });
})();
