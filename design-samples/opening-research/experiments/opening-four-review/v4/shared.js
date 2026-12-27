/* 开屏实验室 · 共用脚本 */
window.Lab = (() => {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPortrait = () => innerHeight > innerWidth * 1.08;

  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function loadImage(src) {
    return new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = () => rej(new Error('图片加载失败：' + src));
      im.src = src;
    });
  }

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
    return c;
  }

  /** cover 映射：把 (iw, ih) 的图铺满 W×H，focal 0..1 决定裁切重心 */
  function coverRect(iw, ih, W, H, fx, fy) {
    const s = Math.max(W / iw, H / ih);
    const dw = iw * s, dh = ih * s;
    return { x: (W - dw) * fx, y: (H - dh) * fy, w: dw, h: dh, s };
  }

  /** 从一张已经裁好的画布提取边缘折线（归一化 0..1），沿用原站“灰度差 + 连通追踪”思路 */
  function extractEdgesFromCanvas(c, threshold = 28, minLen = 4) {
    const w = c.width, h = c.height;
    const data = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
    const gray = i => data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    const mag = i => {
      const g = gray(i);
      const dx = gray(i + 4) - g, dy = gray(i + w * 4) - g;
      return Math.sqrt(dx * dx + dy * dy);
    };
    const mask = new Uint8Array(w * h);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const k = y * w + x;
      if (mag(k * 4) > threshold) mask[k] = 1;
    }
    const visited = new Uint8Array(w * h), out = [];
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const k0 = y * w + x;
      if (!mask[k0] || visited[k0]) continue;
      const stack = [k0], pts = [];
      while (stack.length) {
        const k = stack.pop();
        if (visited[k]) continue;
        visited[k] = 1;
        if (!mask[k]) continue;
        const cy = (k / w) | 0, cx = k % w;
        pts.push([cx / w, cy / h]);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = cx + dx, ny = cy + dy;
          if (nx < 1 || nx >= w - 1 || ny < 1 || ny >= h - 1) continue;
          const nk = ny * w + nx;
          if (mask[nk] && !visited[nk]) stack.push(nk);
        }
      }
      if (pts.length >= minLen) out.push(pts);
    }
    return out;
  }

  /* ---------------- 进入站点后的封面外壳 ---------------- */
  let coverEl = null;
  let leaveHandler = null;

  function buildCover() {
    coverEl = document.createElement('div');
    coverEl.className = 'site-cover';
    coverEl.hidden = true;
    coverEl.innerHTML = `
      <div class="sc-bar"><span class="sc-word">▦ CODERAINS</span>
        <nav><span>关于</span><span>项目</span><span>文章</span><span>追番</span><span>自设</span><span>联系</span></nav></div>
      <button class="sc-back" id="sc-back" type="button">← 返回开屏实验</button>
      <div class="sc-inner">
        <div class="sc-art"><img src="assets/bg_big2.webp" alt="阵雨 · 赛车服，背景是蓝天"></div>
        <div class="sc-cap"><span>阵雨 · 赛车服 ↘</span><button type="button" id="sc-replay">重播开屏</button></div>
        <div class="sc-title">
          <div><h1>CodeRains 晓雨</h1><p>写代码，做网页，也记下一些喜欢的事。</p></div>
          <a class="sc-enter" href="#sc-arrival">向下浏览 ↓</a>
        </div>
        <div class="sc-arrival" id="sc-arrival">
          <b>你好，我是晓雨 ↘</b>
          <p>原型演示：开屏结束后不做额外跳转，直接落回同一条长页滚动。正式接入时，这里就是现有的 <code>#arrival</code> 海面与拖船过场，向下依次是关于我、电脑桌面与书房、追番与阵雨、联系。</p>
          <div class="sc-mocknext">
            <div><b>关于我</b><span>前端 · Java · Android</span></div>
            <div><b>电脑与书房</b><span>可拖动桌面 · 书架 · 台灯</span></div>
            <div><b>追番与阵雨</b><span>8 套服设 · 一点点成形</span></div>
            <div><b>联系我</b><span>邮件 · 轨道 · 留言簿</span></div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(coverEl);
    coverEl.querySelector('#sc-back').addEventListener('click', () => leaveSite(false));
    coverEl.querySelector('#sc-replay').addEventListener('click', () => leaveSite(true));
    coverEl.querySelector('.sc-enter').addEventListener('click', e => {
      e.preventDefault();
      coverEl.querySelector('#sc-arrival').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !coverEl.hidden) leaveSite(false); });
  }

  function enterSite() {
    if (!coverEl) buildCover();
    coverEl.hidden = false;
    coverEl.scrollTop = 0;
    coverEl.classList.remove('is-on');
    void coverEl.offsetWidth;
    coverEl.classList.add('is-on');
  }

  function leaveSite(replay) {
    if (!coverEl || coverEl.hidden) return;
    coverEl.classList.remove('is-on');
    setTimeout(() => { coverEl.hidden = true; }, 480);
    const fn = leaveHandler;
    if (fn) fn(replay);
  }

  /** 当访客从“进入站点”里返回时调用（replay=true 表示希望重播开屏） */
  function setLeaveHandler(fn) { leaveHandler = fn; }

  function setHint(id, html) {
    const el = document.getElementById(id || 'hint');
    if (!el) return;
    el.innerHTML = html;
    el.classList.remove('is-off');
  }
  function hideHint(id) {
    const el = document.getElementById(id || 'hint');
    if (el) el.classList.add('is-off');
  }

  return { clamp, lerp, smooth, easeOut, reduceMotion, isPortrait, rng, loadImage, makeCanvas, coverRect, extractEdgesFromCanvas, enterSite, leaveSite, setLeaveHandler, setHint, hideHint };
})();
