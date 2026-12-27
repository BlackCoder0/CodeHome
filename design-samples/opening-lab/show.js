import { traceOriginal, shuffleOriginal } from './original-sketch.js?v=9';
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const ink = document.createElement('canvas');
ink.width = 1920;
ink.height = 1080;
const pen = ink.getContext('2d');
const replay = document.querySelector('#again');
const pause = document.querySelector('#pause');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = n => Math.max(0, Math.min(1, n));
const rand = n => Math.abs(Math.sin(n * 784.31 + 4) * 13943) % 1;
let image, sketchSource, sketchData, strokes, drawn = 0;
let w = 0, h = 0, scale = 1, artLeft = 0;
let startedAt = 0, lastFrame = 0, raf = 0, sketchFinishedAt = null;
let finished = false, held = false, paused = reducedMotion.matches;
let speed = 0, clock = 0, wind = 0.5, pointerX = 0.5;

function makeCanvas() {
  const node = document.createElement('canvas');
  node.width = 1920;
  node.height = 1080;
  return node.getContext('2d', { willReadFrequently: true });
}
function loadImage(url) {
  const node = new Image();
  node.src = url;
  return node.decode().then(() => node);
}
const tau = Math.PI * 2;
async function prepare() {
  const [mask, source] = await Promise.all([
    loadImage('mask.png?v=7'),
    loadImage('race.webp?v=7')
  ]);
  sketchSource = source;
  const portrait = makeCanvas();
  portrait.drawImage(source, 0, 0);
  const maskCanvas = makeCanvas();
  maskCanvas.drawImage(mask, 0, 0);
  const alpha = maskCanvas.getImageData(0, 0, 1920, 1080).data;
  const pixels = portrait.getImageData(0, 0, 1920, 1080);
  for (let i = 0; i < alpha.length; i += 4) pixels.data[i + 3] = alpha[i];
  portrait.putImageData(pixels, 0, 0);
  image = portrait.canvas;
  resize();
  begin(!paused);
}
function resize() {
  const ratio = Math.min(devicePixelRatio, 2, 2100 / Math.max(innerWidth, innerHeight));
  w = canvas.width = Math.round(innerWidth * ratio);
  h = canvas.height = Math.round(innerHeight * ratio);
  scale = h / 1080;
  artLeft = w / 2 - 986 * scale;
  if (sketchSource) {
    sketchData = traceOriginal(sketchSource, innerWidth, innerHeight);
    strokes = shuffleOriginal(sketchData.paths);
    drawn = 0;
    pen.clearRect(0, 0, 1920, 1080);
  }
  if (finished) drawPoster();
  else wake();
}
function wake() { if (image && !raf) raf = requestAnimationFrame(frame); }
function drawSketch(elapsed, skip = false) {
  const batches = Math.ceil(strokes.length / 3);
  const interval = Math.max(1000 / 60, 8500 / Math.max(1, batches));
  const target = skip ? strokes.length : Math.min(drawn + 3, Math.floor(elapsed / interval) * 3, strokes.length);
  pen.lineCap = pen.lineJoin = 'round';
  pen.lineWidth = sketchData.lineWidth;
  pen.strokeStyle = '#243d55';
  while (drawn < target) pen.stroke(strokes[drawn++]);
  fill(0, 0, w, h, '#f5f9ff');
  ctx.drawImage(ink, artLeft, 0, 1920 * scale, h);
}
function fill(x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}
function radialGlow(x, y, radius, color) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color.slice(0, 7) + '00');
  fill(x - radius, y - radius, radius * 2, radius * 2, gradient);
}
function drawPoster() {
  const cobalt = '#3e80c9';
  const ice = '#edf6ff';
  const midnight = '#121e37';
  const sky = ctx.createLinearGradient(0, 0, w*.25, h);
  sky.addColorStop(0, '#205aa7');
  sky.addColorStop(.52, cobalt);
  sky.addColorStop(1, '#69b6ed');
  fill(0, 0, w, h, sky);
  ctx.save();
  ctx.transform(1, -.155, -.32, 1, 0, 0);
  for (let i=0; i<9; i++) {
    const x = ((i*.27 + clock*(.00008 + .00004*rand(i)))%2 - .35)*w;
    fill(x, 0, w*(.025+.11*rand(i)), h*1.8, '#bdeaff24');
    fill(x, 0, 2, h*1.8, '#c4edff50');
  }
  for (let i=0; i<92; i++) {
    const x = (rand(i)*w + clock*h*(.00018+.0006*rand(i+101)))%(w*1.7);
    const y = rand(i+380)*(h+w*.16);
    fill(x,y,i%4 ? h*.005 : h*.23,h*.004,'#d2f1ff90');
  }
  ctx.restore();
  ctx.save();
  ctx.translate(0, h * 0.46);
  ctx.transform(1, -0.155, -0.28, 1, 0, 0);
  fill(-w, -h * 0.13, 3 * w, h * 0.32, midnight);
  for (let stripe = 0; stripe < 4; stripe++) fill(-w, h * (0.2 + 0.015 * stripe), 3 * w, h * 0.006, midnight);
  const tile = h * 0.046;
  for (let x = -1; x < w / tile + 12; x++) {
    for (let y = 0; y < 2; y++) {
      if ((x + y) % 2) fill(x * tile - (clock * h * .000095) % (2 * tile), -h * 0.239 + y * tile, tile + 1, tile + 1, ice);
    }
  }
  ctx.restore();
  ctx.font = 'italic 1000 ' + h * 0.37 + 'px Arial Black, Arial';
  ctx.fillStyle = ice;
  ctx.fillText('07', w * 0.022, h * 0.33, w * 0.37);
  ctx.save();
  ctx.translate(w * 0.97, h * 0.92);
  ctx.rotate(-Math.PI / 2);
  ctx.font = 'italic 900 ' + Math.min(h * 0.116, w * 0.14) + 'px Arial';
  ctx.fillText('OVERDRIVE', 0, 0, h * 0.65);
  ctx.restore();
  ctx.drawImage(image, artLeft, 0, 1920 * scale, h);
  for (let i = 0; i < 48; i++) {
    const x = ((rand(i) * w + clock * (0.13 + rand(i + 72) * 0.44)) % (w * 1.6)) - w * 0.3;
    const y = rand(i + 240) * h + (wind - 0.5) * (x - w / 2) * 0.24;
    if (y < h * .63 && x > artLeft + 750*scale && x < artLeft + 1330*scale + h*.45) continue;
    const length = h * (0.02 + rand(i + 91) * (0.12 + 0.32 * speed));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.153);
    fill(-length, 0, length, h * (0.001 + rand(i) * 0.004), i % 3 ? '#e1f3ffad' : '#317bc8');
    ctx.restore();
  }
  ctx.save();
  ctx.translate(artLeft, 0);
  ctx.scale(scale, scale);
  ctx.clip(new Path2D('M816 288 Q885 180 1076 214 Q1100 250 1080 277 Q1024 320 920 285 L853 358 L815 352Z'));
  const flareX = 960 + (pointerX - 0.5) * 250 + Math.sin(clock * 0.001) * 70;
  radialGlow(flareX, 275, 125, '#83caffdc');
  ctx.transform(1, 0, -0.5, 1, 140, 0);
  fill(flareX, 160, 12, 250, '#edf6ff');
  fill(flareX + 23, 160, 4, 250, '#9ed5ff');
  ctx.restore();
}
function frame(now) {
  raf = 0;
  const elapsedFrame = Math.min(50, now - lastFrame);
  lastFrame = now;
  speed += ((held ? 1 : 0) - speed) * 0.08;
  if (!paused) clock += elapsedFrame * (1 + speed * 4);
  if (!finished) {
    const elapsed = now - startedAt;
    drawSketch(elapsed);
    if (drawn === strokes.length) sketchFinishedAt ??= now;
    const transition = sketchFinishedAt === null ? 0 : clamp((now - sketchFinishedAt - 500) / 1900);
    if (transition > 0) {
      // Keep the character registered with the sketch as colour develops.
      ctx.save();
      ctx.globalAlpha = Math.min(1, transition*2.6);
      ctx.drawImage(image, artLeft, 0, 1920*scale, h);
      ctx.restore();
      const t = clamp((transition-.12)/.88);
      const edge = (w+h*.32+w*.26)*t*t*(3-2*t) - w*.13;
      ctx.save();
      ctx.beginPath();
      for (let i=0; i<9; i++) {
        const y = h*i/9, bottom = h*(i+1)/9+1;
        const x = edge + (rand(i)-.5)*w*.15;
        ctx.moveTo(0,y);
        ctx.lineTo(x-.32*y,y);
        ctx.lineTo(x-.32*bottom,bottom);
        ctx.lineTo(0,bottom);
        ctx.closePath();
      }
      ctx.clip();
      drawPoster();
      ctx.restore();
      ctx.save();
      ctx.transform(1,0,-.32,1,0,0);
      for (let i=0;i<9;i++) {
        const x = edge + (rand(i)-.5)*w*.15;
        const light = ctx.createLinearGradient(x-w*.08,0,x+w*.04,0);
        light.addColorStop(0,'#bfeaff00');
        light.addColorStop(.66,'#d6f4ffc0');
        light.addColorStop(1,'#ffffff00');
        fill(x-w*.08,i*h/9,w*.12,h/9+1,light);
      }
      ctx.restore();
    }
    if (transition === 1) {
      finished = true;
      document.body.classList.add('ready');
    }
  } else drawPoster();
  if (!finished || !paused) wake();
}
function begin(animate = true) {
  startedAt = performance.now();
  sketchFinishedAt = null;
  drawn = 0;
  strokes = shuffleOriginal(sketchData.paths);
  finished = !animate;
  held = false;
  speed = 0;
  pen.clearRect(0, 0, ink.width, ink.height);
  document.body.classList.toggle('ready', finished);
  pause.textContent = paused ? '继续动态' : '暂停动态';
  wake();
}
function setPointer(event) {
  pointerX = event.clientX / innerWidth;
  wind = pointerX;
  wake();
}
canvas.addEventListener('pointerdown', event => {
  if (!finished) {
    drawSketch(0, true);
    sketchFinishedAt = performance.now() - 2400;
    wake();
    return;
  }
  canvas.setPointerCapture(event.pointerId);
  setPointer(event);
  held = true;
});
canvas.addEventListener('pointermove', setPointer);
canvas.addEventListener('pointerup', () => { held = false; wake(); });
canvas.addEventListener('pointercancel', () => { held = false; });
window.addEventListener('resize', resize);
replay.addEventListener('click', () => begin(true));
pause.addEventListener('click', () => {
  paused = !paused;
  pause.textContent = paused ? '继续动态' : '暂停动态';
  wake();
});
reducedMotion.addEventListener('change', event => {
  paused = event.matches;
  pause.textContent = paused ? '继续动态' : '暂停动态';
  wake();
});
prepare().catch(error => {
  console.error(error);
  document.body.classList.add('failed');
  document.querySelector('.fallback').src = '../../public/assets/bg_big2.webp';
});
