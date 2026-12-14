(() => {
  'use strict';
  const canvas = document.getElementById('fieldCanvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) { document.querySelector('.subtitle').textContent = '当前浏览器无法绘制 Canvas 点阵。'; return; }
  const background = document.createElement('canvas');
  const bg = background.getContext('2d');
  const particles = [], dust = [], echoes = [];
  const pointer = { x: -1000, y: -1000, active: false, down: false };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pause = document.getElementById('pause');
  const compare = document.getElementById('compare');
  const original = document.getElementById('original');
  const palette = [[82, 126, 148], [128, 177, 185], [192, 219, 211], [157, 116, 75]];
  const bins = Array.from({ length: palette.length * 12 }, () => []);
  const colors = bins.map((_, i) => 'rgba(' + palette[Math.floor(i / 12)].join(',') + ',' + (i % 12 + 1) / 12 + ')');
  const referenceImage = new Image();
  let referenceReady = false, referenceFailed = false;
  let width = 1, height = 1, frame = 0, frames = 0, last = 0, accumulator = 0, clock = 0, serial = 0;
  let paused = false, comparing = false;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

  class Particle {
    constructor(x, y, material, alpha, size, layer) {
      this.originalX = this.x = x; this.originalY = this.y = y;
      this.vx = 0; this.vy = 0; this.flash = 0; this.pulse = 0;
      this.material = material; this.alpha = alpha; this.size = size; this.layer = layer;
    }
    update() {
      const dx = this.x - pointer.x, dy = this.y - pointer.y;
      const distance = Math.hypot(dx, dy), radius = pointer.down ? 108 : 84;
      if (pointer.active && distance < radius) {
        const angle = distance > .001 ? Math.atan2(dy, dx) : 0;
        const force = ((radius - distance) / radius) ** 2 * (pointer.down ? 2.8 : 2.1);
        this.vx += Math.cos(angle) * force; this.vy += Math.sin(angle) * force;
        this.flash = Math.max(this.flash, .25 * (1 - distance / radius));
      }
      for (const echo of echoes) {
        if (this.pulse >= echo.id) continue;
        const dx = this.originalX - echo.x, dy = this.originalY - echo.y;
        const distance = Math.hypot(dx, dy);
        if (Math.abs(distance - echo.radius) < 16) {
          this.pulse = echo.id;
          const power = Math.max(0, 1 - echo.radius / echo.max);
          if (distance > .01) { this.vx += dx / distance * power * 1.4; this.vy += dy / distance * power * 1.4; }
          this.flash = Math.max(this.flash, power * .72);
        }
      }
      this.vx = (this.vx + (this.originalX - this.x) * .01) * .92;
      this.vy = (this.vy + (this.originalY - this.y) * .01) * .92;
      this.x += this.vx; this.y += this.vy;
      this.flash = Math.max(0, this.flash - .014);
      if (!pointer.active && Math.abs(this.vx) + Math.abs(this.vy) + Math.abs(this.x - this.originalX) + Math.abs(this.y - this.originalY) < .015) {
        this.x = this.originalX; this.y = this.originalY; this.vx = this.vy = 0;
      }
    }
  }

  function random01(x, y, seed=0) {
    const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
    return value - Math.floor(value);
  }

  function drawReference(target) {
    if (!referenceImage.naturalWidth) return;
    const scale = Math.max(width / referenceImage.naturalWidth, height / referenceImage.naturalHeight);
    const drawWidth = referenceImage.naturalWidth * scale;
    const drawHeight = referenceImage.naturalHeight * scale;
    const visibleWidth = width / drawWidth, visibleHeight = height / drawHeight;
    const focusX = width < 700 ? .65 : .57;
    const left = clamp(focusX - visibleWidth / 2, 0, 1 - visibleWidth);
    const top = clamp(.53 - visibleHeight / 2, 0, 1 - visibleHeight);
    target.drawImage(referenceImage, -left * drawWidth, -top * drawHeight, drawWidth, drawHeight);
  }

  function modelColumns() {
    const scale = Math.min(width, height);
    if (width < 700) return [{ x: width * .89, top: height * .47, bottom: height * 1.04, radius: scale * .065, lean: scale * -.035, opacity: .4 }];
    return [
      { x: width * .87, top: height * .43, bottom: height * 1.05, radius: scale * .058, lean: scale * -.045, opacity: .43 },
      { x: width * .68, top: height * .59, bottom: height * .98, radius: scale * .034, lean: scale * .012, opacity: .31 },
    ];
  }

  function drawModeledColumn(target, column) {
    const { x, top, bottom, radius } = column;
    const baseX = x + (column.lean || 0);
    const capX = x - (column.lean || 0) * .16;
    const shaftWidth = radius * .72;
    target.save();
    target.globalAlpha = column.opacity;

    const shadow = target.createRadialGradient(x, bottom - radius * .08, 0, x, bottom - radius * .08, radius * 2.7);
    shadow.addColorStop(0, 'rgba(1,8,13,.78)'); shadow.addColorStop(1, 'rgba(1,8,13,0)');
    target.fillStyle = shadow; target.fillRect(x - radius * 3, bottom - radius, radius * 6, radius * 2);

    const stone = target.createLinearGradient(x - shaftWidth, 0, x + shaftWidth, 0);
    stone.addColorStop(0, 'rgba(9,29,37,.93)'); stone.addColorStop(.2, 'rgba(68,102,105,.82)');
    stone.addColorStop(.49, 'rgba(125,151,143,.76)'); stone.addColorStop(.76, 'rgba(43,72,78,.9)'); stone.addColorStop(1, 'rgba(7,24,32,.96)');
    target.fillStyle = stone; target.beginPath();
    target.moveTo(capX - shaftWidth * .82, top + radius * .48);
    target.lineTo(capX + shaftWidth * .82, top + radius * .45);
    target.lineTo(baseX + shaftWidth, bottom - radius * .22);
    target.lineTo(baseX - shaftWidth * .94, bottom - radius * .14);
    target.closePath(); target.fill();

    target.fillStyle = 'rgba(151,174,158,.56)';
    for (const y of [top + radius * 1.05, top + radius * 2.35, top + radius * 3.9]) {
      if (y < bottom - radius * .4) target.fillRect(x - shaftWidth * .98, y, shaftWidth * 1.95, radius * .105);
    }

    target.fillStyle = 'rgba(79,109,108,.9)'; target.beginPath();
    target.moveTo(capX - radius * 1.12, top + radius * .48);
    target.lineTo(capX - radius * .9, top + radius * .16);
    target.lineTo(capX - radius * .42, top + radius * .08);
    target.lineTo(capX - radius * .12, top + radius * .19);
    target.lineTo(capX + radius * .24, top - radius * .015);
    target.lineTo(capX + radius * .63, top + radius * .1);
    target.lineTo(capX + radius * .98, top + radius * .02);
    target.lineTo(capX + radius * 1.22, top + radius * .45);
    target.lineTo(capX + radius * 1.06, top + radius * .78);
    target.lineTo(capX - radius * 1.1, top + radius * .82);
    target.closePath(); target.fill();
    target.fillStyle = 'rgba(165,184,163,.7)';
    target.beginPath();
    target.moveTo(capX - radius * .9, top + radius * .16);
    target.quadraticCurveTo(capX - radius * .56, top - radius * .13, capX - radius * .12, top + radius * .19);
    target.lineTo(capX + radius * .24, top - radius * .015);
    target.lineTo(capX + radius * .98, top + radius * .02);
    target.quadraticCurveTo(capX + radius * 1.08, top + radius * .2, capX + radius * 1.22, top + radius * .45);
    target.closePath(); target.fill();

    target.fillStyle = 'rgba(80,105,101,.82)'; target.beginPath();
    target.moveTo(baseX - radius * 1.08, bottom - radius * .2);
    target.lineTo(baseX - radius * .92, bottom - radius * .58);
    target.lineTo(baseX + radius * .9, bottom - radius * .56);
    target.lineTo(baseX + radius * 1.2, bottom - radius * .16);
    target.lineTo(baseX + radius * 1.13, bottom + radius * .02);
    target.lineTo(baseX - radius * 1.12, bottom + radius * .04);
    target.closePath(); target.fill();
    target.restore();
  }

  function buildSceneMap(target) {
    target.clearRect(0, 0, width, height);
    drawReference(target);
    const veil = target.createLinearGradient(0, 0, width * .86, height);
    veil.addColorStop(0, 'rgba(2,13,20,.18)'); veil.addColorStop(.58, 'rgba(2,13,20,.08)'); veil.addColorStop(1, 'rgba(2,13,20,.28)');
    target.fillStyle = veil; target.fillRect(0, 0, width, height);
    for (const column of modelColumns()) drawModeledColumn(target, column);
  }

  function sampleLuminance(data, sampleWidth, sampleHeight, x, y) {
    const px = clamp(x, 0, sampleWidth - 1), py = clamp(y, 0, sampleHeight - 1);
    const index = (py * sampleWidth + px) * 4;
    return data[index] * .2126 + data[index + 1] * .7152 + data[index + 2] * .0722;
  }

  function generateParticles() {
    particles.length = 0;
    const mask = document.createElement('canvas');
    mask.width = Math.ceil(width); mask.height = Math.ceil(height);
    const target = mask.getContext('2d', { willReadFrequently: true });
    if (!target) return;
    buildSceneMap(target);
    const data = target.getImageData(0, 0, mask.width, mask.height).data;
    const spacing = clamp(Math.sqrt(width * height / 30000), 5, 8.5);
    const columns = Math.ceil(width / spacing), rows = Math.ceil(height / spacing);
    const models = modelColumns();
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const seed = random01(column, row, 2);
        const x = clamp((column + .16 + random01(column,row,3) * .68) * spacing, 0, width - 1);
        const y = clamp((row + .16 + random01(column,row,4) * .68) * spacing, 0, height - 1);
        const nx = x / width, ny = y / height;
        const index = (Math.floor(y) * mask.width + Math.floor(x)) * 4;
        const red = data[index], green = data[index + 1], blue = data[index + 2];
        const luminance = red * .2126 + green * .7152 + blue * .0722;
        const pixelX = Math.floor(x), pixelY = Math.floor(y);
        const edgeX = Math.abs(sampleLuminance(data, mask.width, mask.height, pixelX - 2, pixelY) - sampleLuminance(data, mask.width, mask.height, pixelX + 2, pixelY));
        const edgeY = Math.abs(sampleLuminance(data, mask.width, mask.height, pixelX, pixelY - 2) - sampleLuminance(data, mask.width, mask.height, pixelX, pixelY + 2));
        const edge = clamp((edgeX + edgeY) / 150, 0, 1);
        let textSafe = 1;
        if (width < 700 && ny < .22) textSafe = .04;
        else if (nx < .39 && ny < .3) textSafe = .045;
        else if (nx < .43 && ny < .4) textSafe = .45;
        const density = clamp((.02 + Math.pow(luminance / 255, .72) * .68 + edge * .3) * textSafe, 0, .94);
        if (seed > density) continue;
        const modeled = models.some(part => Math.abs(x - part.x) < part.radius * 1.35 && y > part.top && y < part.bottom);
        const warmStone = red > green * 1.16 && red > blue * 1.4 && luminance > 75;
        const material = warmStone && random01(column,row,5) > .28 ? 3 : modeled ? 2 : luminance > 138 ? 2 : luminance > 48 ? 1 : 0;
        const layer = modeled ? 'model' : luminance < 42 ? 'water' : 'image';
        const alpha = modeled ? .82 : layer === 'water' ? .3 : clamp(.36 + luminance / 255 * .62, .32, .96);
        const size = layer === 'water' ? .75 + random01(column,row,8) * .8 : (modeled ? 2.15 : 1.8) + random01(column,row,8) * 1.25 + clamp(luminance / 255,0,1) * 1.4;
        particles.push(new Particle(x,y,material,alpha,size,layer));
      }
    }
  }

  function cacheBackground() {
    background.width = Math.ceil(width); background.height = Math.ceil(height);
    const gradient = bg.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#0a253a'); gradient.addColorStop(.46, '#04131f'); gradient.addColorStop(1, '#02080e');
    bg.fillStyle = gradient; bg.fillRect(0, 0, width, height);
    if (referenceReady && !referenceFailed) {
      bg.save();
      bg.globalAlpha = .58;
      bg.filter = 'brightness(.8) saturate(.84) contrast(1.1)';
      drawReference(bg);
      bg.restore();
      bg.fillStyle = 'rgba(2,11,18,.22)'; bg.fillRect(0, 0, width, height);
      const textVeil = bg.createLinearGradient(0, 0, width * .62, 0);
      textVeil.addColorStop(0, 'rgba(1,8,14,.72)'); textVeil.addColorStop(.55, 'rgba(1,8,14,.3)'); textVeil.addColorStop(1, 'rgba(1,8,14,0)');
      bg.fillStyle = textVeil; bg.fillRect(0, 0, width, height);
    }
    const glow = bg.createRadialGradient(width * .72, height * .55, 0, width * .72, height * .55, Math.max(width, height) * .68);
    glow.addColorStop(0, 'rgba(93,150,161,.075)'); glow.addColorStop(.6, 'rgba(53,104,125,.025)'); glow.addColorStop(1, 'rgba(53,104,125,0)');
    bg.fillStyle = glow; bg.fillRect(0, 0, width, height);
    const textShade = bg.createRadialGradient(width * .08, height * .08, 0, width * .08, height * .08, width * .7);
    textShade.addColorStop(0, 'rgba(1,10,17,.12)'); textShade.addColorStop(1, 'rgba(1,10,17,0)');
    bg.fillStyle = textShade; bg.fillRect(0, 0, width, height);
    for (const column of modelColumns()) drawModeledColumn(bg, { ...column, opacity: column.opacity * .58 });
  }

  function resize() {
    width = Math.max(1, innerWidth); height = Math.max(1, innerHeight);
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    cacheBackground(); generateParticles(); echoes.length = 0;
    dust.length = 0;
    const count = width < 700 ? 38 : 72;
    for (let i = 0; i < count; i++) dust.push({ x: Math.random() * width, y: Math.random() * height, size: .5 + Math.random() * 1.4, speed: 4 + Math.random() * 8, alpha: .04 + Math.random() * .11 });
    last = 0; accumulator = 0; wake();
  }

  function wake() {
    if (!frame && !document.hidden && !comparing) frame = requestAnimationFrame(render);
  }
  function stop() { if (frame) cancelAnimationFrame(frame); frame = 0; last = 0; accumulator = 0; }
  function clearPointer() { pointer.active = pointer.down = false; pointer.x = pointer.y = -1000; }
  function tick() {
    clock += 1 / 60;
    for (let i = echoes.length - 1; i >= 0; i--) {
      echoes[i].radius += 4;
      if (echoes[i].radius > echoes[i].max) echoes.splice(i, 1);
    }
    for (const p of particles) p.update();
    for (const mote of dust) { mote.y += mote.speed / 60; mote.x += Math.sin(clock * .4 + mote.y * .01) * .09; if (mote.y > height + 6) { mote.y = -6; mote.x = Math.random() * width; } }
  }
  function render(now) {
    frame = 0;
    if (document.hidden || comparing) return;
    const moving = !paused && !motion.matches;
    if (moving) {
      accumulator += last ? Math.min((now - last) / 1000, .05) : 1 / 60;
      while (accumulator >= 1 / 60) { tick(); accumulator -= 1 / 60; }
    }
    last = now; frames++;
    ctx.drawImage(background, 0, 0);
    for (const mote of dust) { ctx.fillStyle = `rgba(194,226,236,${mote.alpha})`; ctx.beginPath(); ctx.arc(mote.x, mote.y, mote.size, 0, Math.PI * 2); ctx.fill(); }
    for (const bin of bins) bin.length = 0;
    for (const p of particles) {
      let flash = p.flash;
      if (motion.matches) for (const echo of echoes) flash = Math.max(flash, Math.max(0, 1 - Math.hypot(p.originalX - echo.x, p.originalY - echo.y) / 120) * .5);
      const material = flash > .15 ? 2 : p.material;
      const level = clamp(Math.round((p.alpha + flash) * 11), 0, 11);
      bins[material * 12 + level].push(p);
    }
    for (let i = 0; i < bins.length; i++) {
      if (!bins[i].length) continue;
      ctx.fillStyle = colors[i]; ctx.beginPath();
      for (const p of bins[i]) {
        const radius = (p.size + p.flash * .45) * .5;
        ctx.moveTo(p.x + radius, p.y);
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    for (const echo of echoes) {
      const radius = motion.matches ? 65 : echo.radius;
      const fade = clamp(1 - radius / echo.max, 0, 1);
      ctx.strokeStyle = `rgba(143,232,255,${fade * .24})`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(echo.x, echo.y, radius, 0, Math.PI * 2); ctx.stroke();
    }
    if (moving) wake();
  }

  function setPointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top; pointer.active = true;
    wake();
  }
  function pulse(x, y) {
    if (paused || comparing) return;
    if (echoes.length >= 5) echoes.shift();
    echoes.push({ id: ++serial, x, y, radius: 0, max: Math.hypot(width, height) });
    wake();
  }
  function reset() {
    clearPointer(); echoes.length = 0;
    for (const p of particles) { p.x = p.originalX; p.y = p.originalY; p.vx = p.vy = p.flash = 0; }
    wake();
  }
  function syncPause() {
    pause.disabled = comparing || motion.matches;
    pause.textContent = motion.matches ? '静态预览' : paused ? '继续' : '暂停';
    pause.setAttribute('aria-pressed', String(paused));
  }
  function setComparison(on) {
    comparing = on; clearPointer(); stop();
    document.body.classList.toggle('comparing', on);
    compare.setAttribute('aria-pressed', String(on)); compare.textContent = on ? '返回实验' : '原版对照';
    original.hidden = !on;
    if (on) original.src = './source/previous.html'; else { original.removeAttribute('src'); wake(); }
    syncPause();
  }
  canvas.addEventListener('pointermove', setPointer);
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    setPointer(event); pointer.down = true; canvas.setPointerCapture(event.pointerId); pulse(pointer.x, pointer.y);
  });
  canvas.addEventListener('pointerup', event => { pointer.down = false; if (event.pointerType !== 'mouse') clearPointer(); wake(); });
  canvas.addEventListener('pointerleave', () => { if (!pointer.down) clearPointer(); wake(); });
  canvas.addEventListener('pointercancel', () => { clearPointer(); wake(); });
  canvas.addEventListener('lostpointercapture', event => { pointer.down = false; if (event.pointerType !== 'mouse') clearPointer(); });
  canvas.addEventListener('dblclick', reset);
  canvas.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); pulse(width * .74, height * .62); } });
  pause.addEventListener('click', () => { paused = !paused; clearPointer(); stop(); syncPause(); wake(); });
  compare.addEventListener('click', () => setComparison(!comparing));
  window.addEventListener('blur', () => { clearPointer(); wake(); });
  window.addEventListener('resize', resize);
  window.addEventListener('keydown', event => { if (event.key === 'Escape') { if (comparing) setComparison(false); else reset(); } });
  document.addEventListener('visibilitychange', () => { clearPointer(); stop(); if (!document.hidden) wake(); });
  motion.addEventListener('change', () => { reset(); stop(); syncPause(); wake(); });
  window.contactField = { getState: () => ({ width, height, particles: particles.length, imageDots: particles.filter(p => p.layer === 'image').length, modelDots: particles.filter(p => p.layer === 'model').length, waterDots: particles.filter(p => p.layer === 'water').length, referenceLoaded: referenceReady && !referenceFailed, frames, paused, comparing, reducedMotion: motion.matches, rendering: !!frame, pointerActive: pointer.active, echoes: echoes.length, maxDisplacement: particles.reduce((max, p) => Math.max(max, Math.hypot(p.x - p.originalX, p.y - p.originalY)), 0) }) };
  syncPause();
  referenceImage.addEventListener('load', () => { referenceReady = true; resize(); });
  referenceImage.addEventListener('error', () => { referenceFailed = true; referenceReady = true; document.querySelector('.subtitle').textContent = '参考图未能载入，请检查本地资源文件。'; resize(); });
  referenceImage.src = './assets/deep-sea-ruins.png';
  if (referenceImage.complete) { referenceReady = true; resize(); }
})();
