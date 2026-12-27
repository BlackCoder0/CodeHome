import { setupSketch, setupAscii } from '../pixel-motion.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const inkColor = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export function mount(page, main, motion, signal, places) {
  if (page === 'visitors') {
    mountGlobe(main, signal, places);
  } else if (page === 'workroom') {
    mountWorkroom(main.querySelector('.workroom-screen'), motion, signal);
  } else if (main.querySelector('[data-px-sketch]')) {
    setupSketch(main, {
      get matches() { return motion.matches; },
      addEventListener(type, handler) { motion.addEventListener(type, handler, { signal }); },
    });
  } else {
    mountOpening(main, motion, signal);
  }
}

function mountWorkroom(screen, motion, signal) {
  const power = screen.querySelector('[data-power]');
  const sleep = screen.querySelector('[data-screen]');
  const tools = screen.querySelector('[data-tools]');
  const mode = screen.dataset.mode;
  const outlet = tools.querySelector('h2').nextElementSibling;
  const markup = outlet.outerHTML;
  let running;

  function switchPower(on) {
    running?.abort();
    screen.toggleAttribute('data-off', !on);
    sleep.hidden = on;
    tools.hidden = !on;
    power.textContent = on ? '关机' : '开机';
    power.setAttribute('aria-pressed', String(on));
    if (!on) return;
    if (running) tools.querySelector('h2').nextElementSibling.outerHTML = markup;
    running = new AbortController();
    const controller = running.signal;
    if (mode === 'rain') mountRain(tools, motion, controller);
    if (mode === 'lamp') mountLamp(tools, controller);
    if (mode === 'portrait') mountParticles(tools, motion, controller);
    if (mode === 'ascii') setupAscii(tools.querySelector('.ascii-surface'), motion, controller);
  }
  power.addEventListener('click', () => switchPower(screen.hasAttribute('data-off')), { signal });
  signal.addEventListener('abort', () => running?.abort(), { once: true });
  if (!screen.hasAttribute('data-off')) switchPower(true);
}

function mountOpening(main, motion, signal) {
  const canvas = main.querySelector('[data-opening]');
  const button = main.querySelector('[data-opening-play]');
  const context = canvas.getContext('2d');
  const boat = new Image();
  const isBoat = canvas.dataset.opening === 'boat';
  if (isBoat) boat.src = 'boat-tug-a.png';
  const width = canvas.width = 750;
  const height = canvas.height = 422;
  let frame = 0;
  let playing = false;
  const duration = isBoat ? 2650 : 1350;

  function drawInk(x, y, width, height, ink) {
    context.fillStyle = ink;
    context.fillRect(x, y, width, height);
  }

  function drawCut(progress, paper, ink) {
    const spread = Math.max(0, (progress - .38) / .62) ** 2 * height * 1.12;
    for (const side of [-1, 1]) {
      context.save();
      context.beginPath();
      const start = height * .64 + side * spread;
      const end = height * .36 + side * spread;
      const edge = side < 0 ? 0 : height;
      context.moveTo(0, edge);
      context.lineTo(width, edge);
      context.lineTo(width, end);
      context.lineTo(0, start);
      context.closePath();
      context.clip();
      drawInk(0, 0, width, height, paper);
      for (let y = side < 0 ? 10 : 9; y < height; y += 6) {
        drawInk(0, y, width, 1, ink);
      }
      context.restore();
    }
    if (progress < .66) {
      const cut = Math.min(1, progress / .42);
      context.beginPath();
      context.moveTo(0, height * .64 - spread);
      context.lineTo(width * cut, height * (.64 - .28 * cut) - spread);
      context.strokeStyle = ink;
      context.lineWidth = 3;
      context.stroke();
    }
  }

  function drawBoat(progress, paper, ink) {
    const travel = Math.min(progress / .82, 1);
    const center = width * .5;
    const tip = -64 + travel * (height + 128);
    const flare = Math.max(0, (progress - .68) / .32);
    const spread = width * (.63 * travel + flare);
    drawInk(0, 0, width, height, paper);
    context.strokeStyle = ink;
    context.lineWidth = 1;
    for (let y = 0; y < height + 5; y += 7) {
      context.beginPath();
      for (let x = 0; x <= width + 10; x += 8) {
        const wave = 2.4 * Math.sin(x / 23 + y / 16 + travel * 5) + 2.7 * Math.sin(x / 86 - y / 39);
        if (x === 0) context.moveTo(x, y + wave);
        else context.lineTo(x, y + wave);
      }
      context.stroke();
    }
    context.save();
    context.globalCompositeOperation = 'destination-out';
    context.beginPath();
    const tail = Math.max(tip - 24, 0);
    context.moveTo(center - spread, 0);
    context.quadraticCurveTo(center - spread * .32, tail * .65, center, tail);
    context.quadraticCurveTo(center + spread * .32, tail * .65, center + spread, 0);
    context.fill();
    context.restore();
    if (boat.complete && boat.naturalWidth) {
      context.filter = 'grayscale(1) contrast(1.2)';
      context.drawImage(boat, center - 25, tip - 49, 50, 50 * boat.naturalHeight / boat.naturalWidth);
      context.filter = 'none';
    }
  }

  function finish() {
    cancelAnimationFrame(frame);
    playing = false;
    canvas.hidden = true;
    button.textContent = '重播序章';
  }
  function play() {
    if (playing) {
      finish();
      return;
    }
    if (motion.matches) return;
    playing = true;
    canvas.hidden = false;
    button.textContent = '跳过动画';
    const paper = inkColor('--paper');
    const ink = inkColor('--ink');
    const start = performance.now();
    function draw(now) {
      const progress = (now - start) / duration;
      if (progress >= 1) {
        finish();
        return;
      }
      context.clearRect(0, 0, width, height);
      canvas.style.opacity = isBoat && progress > .85 ? (1 - progress) / .15 : 1;
      if (isBoat) drawBoat(progress, paper, ink);
      else drawCut(progress, paper, ink);
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }
  function motionPreference() {
    button.hidden = motion.matches;
    if (motion.matches) finish();
  }
  button.addEventListener('click', play, { signal });
  motion.addEventListener('change', motionPreference, { signal });
  signal.addEventListener('abort', finish, { once: true });
  motionPreference();
  play();
}

function mountRain(panel, motion, signal) {
  const canvas = panel.querySelector('[data-water]');
  const pond = canvas.closest('.rain-stage');
  const photo = pond.querySelector('img');
  const mode = panel.querySelector('[data-water-mode]');
  const context = canvas.getContext('2d');
  const width = canvas.width = 226;
  const height = canvas.height = 127;
  let current = new Float32Array(width * height);
  let previous = new Float32Array(width * height);
  let source;
  let frames = 0;
  let frame = 0;
  let mist = false;
  const output = context.createImageData(width, height);
  const dither = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  function step() {
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const i = y * width + x;
        const neighbors = current[i - 1] + current[i + 1] + current[i - width] + current[i + width];
        previous[i] = (neighbors * .5 - previous[i]) * .964;
      }
    }
    [current, previous] = [previous, current];
  }

  function render() {
    if (!source) return;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        const interior = x > 0 && x < width - 1 && y > 0 && y < height - 1;
        const slopeX = interior ? current[i + 1] - current[i - 1] : 0;
        const slopeY = interior ? current[i + width] - current[i - width] : 0;
        const displacedX = clamp(Math.round(x + slopeX * 1.9), 0, width - 1);
        const displacedY = clamp(Math.round(y + slopeY * 1.9), 0, height - 1);
        const from = (displacedY * width + displacedX) * 4;
        const gray = source[from] * .299 + source[from + 1] * .587 + source[from + 2] * .114;
        const value = mist ? 172 + .24 * (gray - 128) + 15 * (slopeX + slopeY) : gray;
        const bit = value / 16 > dither[(y % 4) * 4 + x % 4] ? 255 : 17;
        const dest = i * 4;
        output.data[dest] = output.data[dest + 1] = output.data[dest + 2] = bit;
        output.data[dest + 3] = 255;
      }
    }
    context.putImageData(output, 0, 0);
  }

  function tick() {
    frame = 0;
    step();
    render();
    if (--frames > 0 && !motion.matches) frame = requestAnimationFrame(tick);
  }
  function drop(x, y) {
    if (!source) return;
    const radius = 5;
    for (let row = Math.max(1, y - radius); row < Math.min(height - 1, y + radius); row++) {
      for (let col = Math.max(1, x - radius); col < Math.min(width - 1, x + radius); col++) {
        const distance = Math.hypot(row - y, col - x);
        if (distance < radius) current[row * width + col] -= (1 - distance / radius) * 13;
      }
    }
    frames = 90;
    if (!frame) {
      if (motion.matches) {
        for (let i = 0; i < 13; i++) step();
        render();
        current.fill(0);
        previous.fill(0);
      } else {
        frame = requestAnimationFrame(tick);
      }
    }
  }
  function splash(event) {
    const rect = pond.getBoundingClientRect();
    drop(Math.round((event.clientX - rect.left) * width / rect.width), Math.round((event.clientY - rect.top) * height / rect.height));
  }
  function readPhoto() {
    if (!photo.naturalWidth) return;
    context.drawImage(photo, 0, 0, width, height);
    source = context.getImageData(0, 0, width, height).data;
    canvas.dataset.ready = 'true';
    render();
  }
  if (photo.complete) readPhoto();
  else photo.addEventListener('load', readPhoto, { once: true, signal });
  pond.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    pond.setPointerCapture?.(event.pointerId);
    splash(event);
  }, { signal });
  pond.addEventListener('pointermove', event => {
    if (event.buttons === 1) splash(event);
  }, { signal });
  mode.addEventListener('click', () => {
    mist = !mist;
    mode.setAttribute('aria-pressed', String(mist));
    render();
  }, { signal });
  panel.querySelector('[data-water-drop]').addEventListener('click', () => drop(width >> 1, height >> 1), { signal });
  signal.addEventListener('abort', () => cancelAnimationFrame(frame), { once: true });
}

function mountLamp(panel, signal) {
  const scene = panel.querySelector('.lamp-panel');
  const stage = panel.querySelector('.lamp-stage');
  const handle = panel.querySelector('[data-lamp-handle]');
  const slider = panel.querySelector('[data-lamp-position]');
  const power = panel.querySelector('[data-lamp-power]');
  function position(value) {
    slider.value = value;
    scene.style.setProperty('--beam-x', `${slider.value}%`);
  }
  slider.addEventListener('input', () => position(slider.value), { signal });
  power.addEventListener('click', () => {
    const on = scene.dataset.lit === 'false';
    scene.dataset.lit = String(on);
    power.setAttribute('aria-pressed', String(on));
    power.textContent = on ? '关灯' : '开灯';
  }, { signal });
  handle.addEventListener('pointerdown', event => {
    if (event.button === 0) handle.setPointerCapture(event.pointerId);
  }, { signal });
  handle.addEventListener('pointermove', event => {
    if (!handle.hasPointerCapture(event.pointerId)) return;
    const rect = stage.getBoundingClientRect();
    position(Math.round(clamp((event.clientX - rect.left) / rect.width * 100, 14, 86)));
  }, { signal });
}

function mountParticles(panel, motion, signal) {
  const canvas = panel.querySelector('[data-particles]');
  const stage = canvas.parentElement;
  const image = stage.querySelector('img');
  const button = panel.querySelector('[data-particles-reset]');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const pointSize = 3;
  const dots = [];
  canvas.width = 440;
  canvas.height = 250;
  let frame = 0;
  let remaining = 0;
  let ink = inkColor('--ink');

  function prepare() {
    if (!image.naturalWidth) return;
    context.drawImage(image, 0, 0, 64, 64);
    const source = context.getImageData(0, 0, 64, 64).data;
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        if (source[(y * 64 + x) * 4] > 127) continue;
        const homeX = canvas.width / 2 + (x - 32) * pointSize;
        const homeY = canvas.height / 2 + (y - 32) * pointSize;
        dots.push({ homeX, homeY, x: homeX, y: homeY, vx: 0, vy: 0 });
      }
    }
    canvas.dataset.ready = 'true';
    paint();
  }

  function paint() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = ink;
    for (const dot of dots) context.fillRect(Math.round(dot.x), Math.round(dot.y), pointSize - 1, pointSize - 1);
  }
  function spring() {
    frame = 0;
    for (const dot of dots) {
      dot.vx = (dot.vx + (dot.homeX - dot.x) * .065) * .78;
      dot.vy = (dot.vy + (dot.homeY - dot.y) * .065) * .78;
      dot.x += dot.vx;
      dot.y += dot.vy;
    }
    paint();
    if (--remaining > 0 && !motion.matches) frame = requestAnimationFrame(spring);
  }
  function push(x, y, radius) {
    if (!dots.length) return;
    for (const dot of dots) {
      const dx = dot.x - x;
      const dy = dot.y - y;
      const distance = Math.hypot(dx, dy) || 1;
      if (distance > radius) continue;
      const force = (1 - distance / radius) * 9;
      dot.vx += dx / distance * force;
      dot.vy += dy / distance * force;
    }
    remaining = 70;
    if (!frame) frame = requestAnimationFrame(spring);
  }
  stage.addEventListener('pointermove', event => {
    if (motion.matches || (event.pointerType === 'touch' && event.buttons === 0)) return;
    const rect = canvas.getBoundingClientRect();
    push((event.clientX - rect.left) * canvas.width / rect.width, (event.clientY - rect.top) * canvas.height / rect.height, 45);
  }, { signal });
  button.addEventListener('click', () => {
    if (!motion.matches) {
      push(canvas.width / 2, canvas.height / 2, 113);
      return;
    }
    if (!dots.length) return;
    const dispersed = button.textContent !== '恢复头像';
    dots.forEach(dot => {
      dot.x = dot.homeX + (dispersed ? (dot.homeX - canvas.width / 2) * .24 : 0);
      dot.y = dot.homeY + (dispersed ? (dot.homeY - canvas.height / 2) * .24 : 0);
    });
    button.textContent = dispersed ? '恢复头像' : '让像素散开';
    paint();
  }, { signal });
  const theme = new MutationObserver(() => { ink = inkColor('--ink'); paint(); });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  signal.addEventListener('abort', () => { cancelAnimationFrame(frame); theme.disconnect(); }, { once: true });
  if (image.complete) prepare();
  else image.addEventListener('load', prepare, { once: true, signal });
}

function mountGlobe(main, signal, places) {
  const canvas = main.querySelector('[data-globe]');
  const controls = [...main.querySelectorAll('[data-place]')];
  const status = main.querySelector('[data-place-info]');
  const globe = window.createGlobe(canvas, {
    signal,
    onPick(place) { if (place) status.textContent = `${place.name} · 示例地点`; },
  });
  globe.setPlaces(places.map(place => ({ ...place, n: 1 })));
  globe.look(24, 114);
  globe.setActive(true);
  controls.forEach(button => button.addEventListener('click', () => {
    const place = places.find(item => item.key === button.dataset.place);
    globe.focus(place.lat, place.lon);
    globe.mark([place.key]);
    controls.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    status.textContent = `${place.name} · 示例地点`;
  }, { signal }));
}
