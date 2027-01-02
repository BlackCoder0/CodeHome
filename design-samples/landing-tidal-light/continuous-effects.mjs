const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const small = matchMedia('(max-width: 590px)');
const publicRoot = '../../public/';

// From 重要参考/原站组件/线稿转彩色开屏/源码/LoadingCanvas.tsx.
// The original luminance gradient and eight-neighbor DFS build the strokes.
function traceLine(x, y, visited, line, width, height, data, threshold) {
  const stack = [[x, y]];
  const gray = i => data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
  while (stack.length) {
    const [cx, cy] = stack.pop();
    const key = cy * width + cx;
    if (visited.has(key)) continue;
    visited.add(key);
    line.push([cx, cy]);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 1 || nx >= width - 1 || ny < 1 || ny >= height - 1) continue;
        const index = (ny * width + nx) * 4;
        const g = gray(index);
        const dX = gray(index + 4) - g;
        const dY = gray(index + width * 4) - g;
        if (Math.sqrt(dX * dX + dY * dY) > threshold && !visited.has(ny * width + nx)) {
          stack.push([nx, ny]);
        }
      }
    }
  }
}

function opening() {
  const img = document.getElementById('cover-image');
  const canvas = document.getElementById('cover-ink');
  const button = document.getElementById('cover-action');
  const frame = canvas.parentElement;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  let animationId;
  let playing = false;
  let onScreen = false;
  let firstView = true;

  function finish() {
    cancelAnimationFrame(animationId);
    if (img.naturalWidth && canvas.width && canvas.height) {
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const iw = img.naturalWidth * scale;
      const ih = img.naturalHeight * scale;
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, (canvas.width - iw) / 2, (canvas.height - ih) / 2, iw, ih);
    }
    frame.classList.remove('is-drawing');
    frame.classList.add('is-finished');
    document.documentElement.classList.remove('opening-pending');
    playing = false;
    button.textContent = '重播线稿';
  }

  function start() {
    if (!img.naturalWidth || !onScreen || reduced.matches) return;
    const width = canvas.width = frame.clientWidth;
    const height = canvas.height = Math.round(width * frame.clientHeight / frame.clientWidth);
    if (width < 2 || height < 2) return;
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const iw = img.naturalWidth * scale;
    const ih = img.naturalHeight * scale;
    ctx.drawImage(img, (width - iw) / 2, (height - ih) / 2, iw, ih);
    const data = ctx.getImageData(0, 0, width, height).data;
    const lines = [];
    const visited = new Set();
    const gray = i => data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const i = (y * width + x) * 4;
        const g = gray(i);
        const dx = gray(i + 4) - g;
        const dy = gray(i + width * 4) - g;
        if (Math.sqrt(dx * dx + dy * dy) > 30 && !visited.has(y * width + x)) {
          const line = [];
          traceLine(x, y, visited, line, width, height, data, 30);
          if (line.length >= 5) lines.push(line);
        }
      }
    }
    lines.sort(() => Math.random() - 0.5);
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 0.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    frame.classList.add('is-drawing');
    document.documentElement.classList.add('opening-pending');
    playing = true;
    button.textContent = '跳过线稿';
    let drawnIndex = 0;
    function drawNext() {
      for (let count = 0; count < 3 && drawnIndex < lines.length; count++) {
        const [[x, y], ...points] = lines[drawnIndex++];
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (const [px, py] of points) ctx.lineTo(px, py);
        ctx.stroke();
      }
      if (drawnIndex >= lines.length) {
        const sketch = document.createElement('canvas');
        sketch.width = width;
        sketch.height = height;
        sketch.getContext('2d').drawImage(canvas, 0, 0);
        let began;
        const dissolve = now => {
          began ??= now;
          const progress = Math.min(1, Math.max(0, (now - began - 500) / 2200));
          const eased = progress * progress * (3 - 2 * progress);
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#808080';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(sketch, 0, 0);
          ctx.globalAlpha = eased;
          const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
          const iw = img.naturalWidth * scale;
          const ih = img.naturalHeight * scale;
          ctx.drawImage(img, (width - iw) / 2, (height - ih) / 2, iw, ih);
          ctx.globalAlpha = 1;
          if (progress >= 1) finish();
          else animationId = requestAnimationFrame(dissolve);
        };
        animationId = requestAnimationFrame(dissolve);
      }
      else animationId = requestAnimationFrame(drawNext);
    }
    animationId = requestAnimationFrame(drawNext);
  }

  function ready() {
    button.hidden = reduced.matches || !img.naturalWidth;
    if (button.hidden) document.documentElement.classList.remove('opening-pending');
    if (firstView && onScreen && !button.hidden) {
      firstView = false;
      start();
    }
  }
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) ready();
    else if (playing) finish();
  }, { threshold: 0.12 }).observe(frame);
  img.addEventListener('load', ready, { once: true });
  button.addEventListener('click', () => { if (playing) finish(); else start(); });
  reduced.addEventListener('change', () => { finish(); ready(); });
}

// Particle and alpha sampling from 重要参考/原站组件/点阵交互/源码/App.tsx.
class Particle {
  constructor(x, y, color) {
    this.originalX = this.x = x;
    this.originalY = this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.baseColor = color;
  }

  update(mouseX, mouseY, isMobile = false) {
    const dx = this.x - mouseX;
    const dy = this.y - mouseY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const repulsionRadius = isMobile ? 60 : 100;
    const repulsionForce = 2.5;
    const friction = 0.08;
    const returnSpeed = 0.01;

    if (distance < repulsionRadius) {
      const angle = Math.atan2(dy, dx);
      const ratio = (repulsionRadius - distance) / repulsionRadius;
      const force = ratio * ratio * repulsionForce;
      this.vx += Math.cos(angle) * force;
      this.vy += Math.sin(angle) * force;
    }

    this.vx += (this.originalX - this.x) * returnSpeed;
    this.vy += (this.originalY - this.y) * returnSpeed;
    this.vx *= 1 - friction;
    this.vy *= 1 - friction;
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx) {
    ctx.fillStyle = this.baseColor;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function signature() {
  const canvas = document.getElementById('signature-ink');
  const box = canvas.parentElement;
  const img = box.querySelector('img');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let particles = [];
  let mouseX = -1000;
  let mouseY = -1000;
  let frameId;
  let visible = false;

  function paint() {
    frameId = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let settling = false;
    for (const particle of particles) {
      if (!reduced.matches) particle.update(mouseX, mouseY, small.matches);
      particle.draw(ctx);
      settling ||= Math.abs(particle.vx) + Math.abs(particle.vy) > 0.05 ||
        Math.abs(particle.x - particle.originalX) + Math.abs(particle.y - particle.originalY) > 0.5;
    }
    if (settling) requestPaint();
  }

  function requestPaint() {
    if (!frameId && visible && !reduced.matches) frameId = requestAnimationFrame(paint);
  }

  function sample() {
    if (!img.naturalWidth || reduced.matches || !box.clientWidth) return;
    canvas.width = box.clientWidth;
    canvas.height = box.clientHeight;
    const scale = Math.min(canvas.width * 0.79 / img.naturalWidth, canvas.height * 0.82 / img.naturalHeight);
    const sampleCanvas = document.createElement('canvas');
    const sampleCtx = sampleCanvas.getContext('2d');
    const width = sampleCanvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = sampleCanvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    sampleCtx.drawImage(img, 0, 0, width, height);
    const { data } = sampleCtx.getImageData(0, 0, width, height);
    particles = [];
    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x < width; x += 4) {
        if (data[(y * width + x) * 4 + 3] > 128) {
          particles.push(new Particle(x + (canvas.width - width) / 2, y + (canvas.height - height) / 2, '#141414'));
        }
      }
    }
    if (particles.length) box.classList.add('is-ready');
    paint();
  }

  function move(event) {
    const rect = canvas.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
    requestPaint();
  }
  function release() { mouseX = mouseY = -1000; requestPaint(); }
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerdown', move);
  for (const name of ['pointerleave', 'pointerup', 'pointercancel']) canvas.addEventListener(name, release);
  img.addEventListener('load', sample, { once: true });
  new ResizeObserver(sample).observe(box);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) requestPaint();
    else {
      cancelAnimationFrame(frameId);
      frameId = 0;
      mouseX = mouseY = -1000;
    }
  }).observe(box);
  reduced.addEventListener('change', () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
    box.classList.remove('is-ready');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sample();
  });
}

// The original AnimatedTestimonials stack uses Motion, circular previous/next,
// rotations in [-10, 10], a [0, -80, 0] lift and a y:20 text entrance.
function wardrobes() {
  const outfits = pixelContent.gallery;
  const view = document.getElementById('wardrobe-view');
  view.className = 'closet';
  view.innerHTML = `<figure class="closet-figure">
    <div class="closet-stack" tabindex="0" role="group" aria-label="阵雨立绘。使用左右按钮切换服设。"></div>
  </figure><div>
    <div class="closet-controls"><button type="button" class="plain-button" data-dir="-1" aria-label="上一套服设">←</button>
    <output aria-label="当前套数"></output><button type="button" class="plain-button" data-dir="1" aria-label="下一套服设">→</button></div>
    <div class="closet-description"><h3></h3><p class="subtitle"></p>
    <details><summary>看设定与约稿手记</summary><div class="closet-notes"></div></details><a class="text-link original-art">打开原画 ↗</a></div>
    <p class="sr-only" aria-live="polite"></p></div>`;
  const get = selector => view.querySelector(selector);
  const stack = get('.closet-stack');
  const info = get('.closet-description');
  const notes = get('.closet-notes');
  const rotations = outfits.map(() => Math.floor(Math.random() * 21) - 10);
  let active = 0;
  let timeline = [];
  const prints = outfits.map(outfit => {
    const card = document.createElement('div');
    card.className = 'outfit-print';
    const img = document.createElement('img');
    img.dataset.src = './outfits/' + outfit.src.split('/').pop().replace(/\.png$/, '.webp');
    img.alt = '阵雨 · ' + outfit.name;
    img.draggable = false;
    img.decoding = 'async';
    card.append(img);
    stack.append(card);
    return card;
  });

  function writeNotes(quote) {
    notes.replaceChildren();
    for (const line of quote.split('\n').filter(Boolean)) {
      const p = document.createElement('p');
      let end = 0;
      for (const match of line.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g)) {
        p.append(line.slice(end, match.index));
        const link = document.createElement('a');
        link.textContent = match[1];
        link.href = match[2];
        p.append(link);
        end = match.index + match[0].length;
      }
      p.append(line.slice(end));
      notes.append(p);
    }
  }

  function show(index, moving) {
    const previousRects = prints.map(card => card.hidden ? null : card.getBoundingClientRect());
    active = (index + outfits.length) % outfits.length;
    const outfit = outfits[active];
    timeline.forEach(animation => animation.cancel());
    timeline = [];
    info.style.removeProperty('opacity');
    info.style.removeProperty('transform');
    prints.forEach((card, i) => {
      const offset = (i - active + outfits.length) % outfits.length;
      const layer = offset === outfits.length - 1 ? 2 : offset;
      const front = offset === 0;
      card.hidden = layer > 2;
      card.setAttribute('aria-hidden', String(!front));
      if (card.hidden) return;
      const img = card.firstElementChild;
      if (!img.getAttribute('src')) img.src = img.dataset.src;
      card.style.zIndex = front ? 40 : 10 - layer;
      card.style.opacity = front ? 1 : 0.7;
      const pose = front ? 'none' : `rotate(${rotations[i] || (layer === 1 ? -5 : 6)}deg) scale(.95)`;
      card.style.transform = pose;
      if (front && moving && !reduced.matches) {
        window.siteMotion.from(card, previousRects[i] || stack);
      }
    });
    get('h3').textContent = outfit.name;
    get('.subtitle').textContent = outfit.designation;
    get('output').value = `${active + 1} / ${outfits.length}`;
    get('.original-art').href = publicRoot + outfit.src;
    view.dataset.outfit = String(active);
    writeNotes(outfit.quote);
    if (moving) {
      get('.sr-only').textContent = `${active + 1} / ${outfits.length}，${outfit.name}`;
      if (!reduced.matches) timeline.push(info.animate(
        [{ opacity: .4, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 250, easing: 'ease-out' },
      ));
    }
  }

  view.addEventListener('click', event => {
    const button = event.target.closest('[data-dir]');
    if (button) show(active + Number(button.dataset.dir), true);
  });
  document.querySelector('[data-racing]').addEventListener('click', () => {
    const racing = outfits.findIndex(outfit => outfit.name === '赛车服');
    if (racing < 0) return;
    show(racing, false);
    get('details').open = true;
  });
  reduced.addEventListener('change', () => show(active, false));
  show(0, false);
}

// Radius ratios, spacing, negative animation delays and periods from
// 重要参考/原站组件/恒星系联系方式/源码/PlanetSystem.tsx.
function contacts() {
  const icon = mark => `<span aria-hidden="true">${mark}</span>`;
  const logo = name => `<img alt="" src="${publicRoot}assets/${name}.svg">`;
  const email = 'mailto:2943984952@qq.com';
  const ringData = [
    { radius: 150, items: [['GitHub', 'https://github.com/BlackCoder0', logo('github')], ['Gitee', 'https://gitee.com/code-liang', logo('gitee')]] },
    { radius: 250, items: [['哔哩哔哩', 'https://space.bilibili.com/335768850', logo('bilibili')], ['复制邮箱', email, icon('@')], ['LOFTER', 'https://xinjinjumin4775442.lofter.com', logo('lofter')]] },
    { radius: 350, items: [['友情链接', '#friends', icon('↘')], ['Steam', 'https://steamcommunity.com/profiles/76561199350235965/', icon('S')]] },
  ];
  document.getElementById('contact-links').innerHTML = ringData.flatMap(ring => ring.items)
    .filter(([, link]) => link !== email)
    .map(([label, link]) => `<a href="${link}">${label} ${link.startsWith('#') ? '↓' : '↗'}</a>`).join('');
  const orbit = document.getElementById('orbit-view');
  const cropped = matchMedia('(min-width: 801px)');
  orbit.className = 'orbit';
  orbit.innerHTML = '<div class="orbit-center" aria-hidden="true"></div>';
  ringData.forEach(({ radius, items }, ringIndex) => {
    const diameter = 84 * radius / 350 + '%';
    const guide = document.createElement('div');
    guide.className = 'orbit-guide';
    guide.style.setProperty('--diameter', diameter);
    orbit.append(guide);
    items.forEach(([label, link, markup], iconIndex) => {
      const angle = 360 / items.length * iconIndex;
      const offset = [10, 35, 75][ringIndex];
      const period = 15 + ringIndex * 5;
      const track = document.createElement('div');
      track.className = 'orbit-track is-moving';
      for (const [key, value] of Object.entries({
        diameter, angle: `${angle + offset}deg`, offset: `${offset}deg`, period: `${period}s`, delay: `${-(angle / 360) * period}s`,
      })) track.style.setProperty('--' + key, value);
      const planet = document.createElement(link === email ? 'button' : 'a');
      if (planet instanceof HTMLButtonElement) {
        planet.type = 'button';
        planet.dataset.copyMail = '';
      } else {
        planet.href = link;
        if (!link.startsWith('#')) {
          planet.target = '_blank';
          planet.rel = 'noopener noreferrer';
        }
      }
      planet.className = 'planet';
      planet.title = label;
      planet.setAttribute('aria-label', label);
      // When the system is cropped, the adjacent text links provide every keyboard target.
      planet.tabIndex = cropped.matches ? -1 : 0;
      planet.innerHTML = markup;
      track.append(planet);
      orbit.append(track);
    });
  });
  cropped.addEventListener('change', () => {
    orbit.querySelectorAll('.planet').forEach(planet => { planet.tabIndex = cropped.matches ? -1 : 0; });
  });
  new IntersectionObserver(([entry]) => {
    orbit.classList.toggle('is-visible', entry.isIntersecting);
  }, { threshold: 0.2 }).observe(orbit);
}

// The integrated pixel-opening frame now owns the opening sequence.
signature();
wardrobes();
contacts();
