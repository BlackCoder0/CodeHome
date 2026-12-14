export function setupSketch(app, motion) {
  const canvas = app.querySelector('[data-px-sketch]');
  const image = canvas.previousElementSibling;
  const button = app.querySelector('[data-px-replay]');
  const context = canvas.getContext('2d');
  if (!context) {
    button.disabled = true;
    return;
  }
  let frame = 0;
  let lines;

  function prepare() {
    const width = Math.min(image.naturalWidth, 880);
    const height = Math.round(width * image.naturalHeight / image.naturalWidth);
    const source = document.createElement('canvas');
    source.width = canvas.width = width;
    source.height = canvas.height = height;
    const sample = source.getContext('2d', { willReadFrequently: true });
    sample.drawImage(image, 0, 0, width, height);
    const pixels = sample.getImageData(0, 0, width, height).data;
    const luminance = offset => pixels[offset] * .299 + pixels[offset + 1] * .587 + pixels[offset + 2] * .114;
    const edges = [];
    for (let y = 2; y < height - 2; y += 2) {
      for (let x = 2; x < width - 2; x += 2) {
        const p = (y * width + x) * 4;
        const dx = luminance(p + 4) - luminance(p - 4);
        const dy = luminance(p + width * 4) - luminance(p - width * 4);
        const energy = Math.hypot(dx, dy);
        if (energy < 21) continue;
        edges.push({ x, y, u: -dy / energy * 1.4, v: dx / energy * 1.4, order: x * .25 + y + Math.sin(x * .2 + y) * 26 });
      }
    }
    return edges.sort((a, b) => a.order - b.order);
  }

  function finish() {
    cancelAnimationFrame(frame);
    frame = 0;
    canvas.style.opacity = '0';
    button.textContent = '重播线稿';
  }

  function play() {
    if (motion.matches || !image.naturalWidth) return;
    finish();
    lines ??= prepare();
    const start = performance.now();
    let drawn = 0;
    context.fillStyle = '#273849';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = '#f1ecdfbd';
    context.lineWidth = .8;
    canvas.style.opacity = '1';
    button.textContent = '直接显示彩色';
    function draw(now) {
      const progress = Math.max(0, now - start) / 2250;
      const until = Math.min(lines.length, Math.floor((.045 + progress * 1.7) * lines.length));
      context.beginPath();
      for (; drawn < until; drawn++) {
        const { x, y, u, v } = lines[drawn];
        context.moveTo(x - u, y - v);
        context.lineTo(x + u, y + v);
      }
      context.stroke();
      if (progress > .57) canvas.style.opacity = Math.max(0, (1 - progress) / .43);
      if (progress >= 1) finish();
      else frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }
  function syncPreference() {
    button.hidden = motion.matches;
    if (motion.matches) finish();
  }
  syncPreference();
  motion.addEventListener('change', syncPreference);
  button.addEventListener('click', () => frame ? finish() : play());
  if (image.complete) play();
  else image.addEventListener('load', play, { once: true });
}

export async function createAsciiSurface(canvas, image, { paper, width: targetWidth = 464, sourceCanvas } = {}) {
  const [THREE, maps, fields, output] = await Promise.all([
    import('three'),
    import('./pixel-assets/living-ascii/maps.js'),
    import('./pixel-assets/living-ascii/field.js'),
    import('./pixel-assets/living-ascii/post.js'),
  ]);
  const original = sourceCanvas ?? await maps.loadImage(image.src);
  const source = document.createElement('canvas');
  const width = source.width = targetWidth;
  const height = source.height = Math.round(width * original.height / original.width);
  const ctx = source.getContext('2d');
  if (paper) {
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(original, 0, 0, width, height);
  const direction = maps.deriveMaps(source);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  renderer.setSize(width, height, false);
  const field = fields.buildField(renderer, {
    image: source, maps: direction, width, height, wind: direction.dominant,
    light: 2.25, amp: .5, density: 1,
  });
  const post = output.makePost(renderer, width, height, field);
  return {
    draw(phase) {
      field.update(phase);
      post.renderScene(Math.floor(phase * 360));
      post.output('ascii');
    },
    dispose() {
      post.dispose();
      field.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

export function setupAscii(app, motion, signal) {
  const canvas = app.querySelector('[data-px-ascii]');
  const figure = canvas.closest('figure');
  const image = figure.querySelector('img');
  const button = figure.querySelector('[data-ascii-play]');
  const status = figure.querySelector('[data-ascii-status]');
  let running = false, visible = true, frame = 0, last = 0, phase = 0;
  let resources;

  function draw() {
    resources.draw(phase);
  }

  function tick(now) {
    frame = 0;
    if (!running || !visible || document.hidden || motion.matches) return;
    if (!last || now - last >= 55) {
      if (last) phase = (phase + Math.min(200, now - last) / 12000) % 1;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (running && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  observer.observe(figure);
  document.addEventListener('visibilitychange', sync, { signal });
  motion.addEventListener('change', () => {
    if (motion.matches && resources) {
      running = false;
      button.textContent = '查看原图';
      status.textContent = '静态字符';
    } else if (!canvas.hidden) {
      running = true;
      button.textContent = '暂停水面';
      status.textContent = '字符水面';
    }
    sync();
  }, { signal });
  function dispose() {
    resources?.dispose();
    resources = undefined;
  }
  signal?.addEventListener('abort', () => {
    running = false;
    sync();
    observer.disconnect();
    dispose();
  }, { once: true });
  button.addEventListener('click', async () => {
    if (!resources) {
      button.disabled = true;
      status.textContent = '正在准备字符…';
      try {
        resources = await createAsciiSurface(canvas, image);
        if (signal?.aborted) {
          dispose();
          return;
        }
        draw();
      } catch {
        status.textContent = '实时字符不可用，已显示原图';
        button.hidden = true;
        return;
      } finally {
        button.disabled = false;
      }
    }
    if (motion.matches) {
      canvas.hidden = !canvas.hidden;
      status.textContent = canvas.hidden ? '水面原图' : '静态字符';
      button.textContent = canvas.hidden ? '显示字符' : '查看原图';
    } else {
      canvas.hidden = false;
      running = !running;
      status.textContent = running ? '字符水面' : '水面已暂停';
      button.textContent = running ? '暂停水面' : '继续播放';
    }
    sync();
  });
  if (motion.matches) button.textContent = '显示字符';
}
