import * as THREE from 'three';
import { loadImage, deriveMaps } from './vendor/living-ascii/maps.js';
import { buildField } from './vendor/living-ascii/field.js';
import { makePost } from './vendor/living-ascii/post.js';

const $ = (selector) => document.querySelector(selector);
const samples = {
  grass: { url: './assets/grass.png', title: '01 / 原版草地', amp: 1, note: '草叶的方向与字符一致。先观察这一组，确认原项目的摆动和光照表现。' },
  water: { url: './assets/water.png', title: '02 / 夜海水面', amp: 0.45, note: '来自小船开屏的海面纹理。观察水纹的方向与亮暗变化，判断它能否成为局部动态背景。' },
  ruins: { url: './assets/ruins.png', title: '03 / 海底遗址', amp: 0.2, note: '这是参考图片的流动化对照。算法会让石柱也像草叶一样弯曲；降低幅度可以减弱形变，但不等于保留建筑轮廓。' },
};
const modes = ['image', 'flow', 'ascii'];
const query = new URLSearchParams(location.search);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const stage = $('#stage'), canvas = $('#canvas'), original = $('#original');
let sample = Object.hasOwn(samples, query.get('sample')) ? query.get('sample') : 'grass';
let mode = modes.includes(query.get('mode')) ? query.get('mode') : 'ascii';
let renderer, field, post, sourceImage, customUrl, pending = 0, resizeTimer;
let paused = motion.matches, ready = false, frame = 0, frames = 0, lastTime = 0, phase = 0;
let amplitude = samples[sample].amp, renderWidth = 0, renderHeight = 0;

function sync() {
  for (const button of document.querySelectorAll('[data-sample]')) button.setAttribute('aria-pressed', String(button.dataset.sample === sample));
  for (const button of document.querySelectorAll('[data-mode]')) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  $('#pause').disabled = !ready || mode === 'image';
  $('#pause').setAttribute('aria-pressed', String(paused));
  $('#pause-label').textContent = paused ? '继续播放' : '暂停画面';
  $('#play-state').textContent = !ready ? '准备中' : mode === 'image' ? '原图' : paused ? '已暂停' : '实时';
  $('#play-state').classList.toggle('static', paused || mode === 'image');
  $('#amplitude').value = amplitude;
  $('#amplitude-value').value = amplitude.toFixed(2);
  original.hidden = ready && mode !== 'image';
  canvas.hidden = !ready || mode === 'image';
}

function stop() { cancelAnimationFrame(frame); frame = 0; lastTime = 0; }
function draw() {
  if (!ready || document.hidden || mode === 'image') return;
  field.update(phase);
  post.renderScene(Math.floor(phase * 360));
  post.output(mode);
  frames++;
}
function tick(now) {
  frame = 0;
  if (!ready || paused || document.hidden || mode === 'image') return;
  if (!lastTime || now - lastTime >= 1000 / 30 - 1) {
    if (lastTime) phase = (phase + (now - lastTime) / 12000) % 1;
    lastTime = now;
    draw();
  }
  frame = requestAnimationFrame(tick);
}
function wake() { if (ready && !frame && !paused && !document.hidden && mode !== 'image') frame = requestAnimationFrame(tick); }
function refresh() { stop(); sync(); draw(); wake(); }
function disposeScene() { post?.dispose(); field?.dispose(); post = field = null; }

function crop(image, width, height) {
  const cropped = document.createElement('canvas');
  cropped.width = width; cropped.height = height;
  const scale = Math.max(width / image.width, height / image.height);
  cropped.getContext('2d').drawImage(image, (width - image.width * scale) / 2, (height - image.height * scale) / 2, image.width * scale, image.height * scale);
  return cropped;
}
function dimensions() {
  const rect = stage.getBoundingClientRect();
  const scale = Math.min(1, 960 / rect.width, 800 / rect.height);
  return [Math.max(100, Math.round(rect.width * scale)), Math.max(100, Math.round(rect.height * scale))];
}
function fail(error) {
  ready = false; stop(); sync(); stage.setAttribute('aria-busy', 'false');
  $('#loading').hidden = false;
  $('#loading').textContent = '实时渲染未能启动，当前保留原图。请使用本地服务与支持 WebGL 2 的浏览器打开。';
  $('#play-state').textContent = '原图备用';
  console.error(error);
}
async function rebuild() {
  const ticket = ++pending;
  stop(); ready = false; sync();
  stage.setAttribute('aria-busy', 'true');
  $('#loading').hidden = false;
  $('#loading').textContent = '正在读取纹理与字符方向…';
  try {
    // Let the loading message paint before the image analysis runs.
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (ticket !== pending) return;
    const [width, height] = dimensions();
    const image = crop(sourceImage, width, height);
    const maps = deriveMaps(image);
    disposeScene();
    renderer ??= new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    renderWidth = width; renderHeight = height;
    field = buildField(renderer, { image, maps, width, height, wind: maps.dominant, light: 130 * Math.PI / 180, amp: amplitude, density: 1 });
    post = makePost(renderer, width, height, field);
    ready = true;
    $('#loading').hidden = true;
    stage.setAttribute('aria-busy', 'false');
    $('#render-info').textContent = `${width} × ${height} · ${field.count.toLocaleString()} 条细线 · 12 s 循环`;
    refresh();
  } catch (error) { if (ticket === pending) fail(error); }
}
async function selectSample(key, url) {
  const ticket = ++pending;
  stop(); ready = false; sample = key; sync();
  $('#loading').hidden = false;
  $('#loading').textContent = '正在加载图片…';
  stage.setAttribute('aria-busy', 'true');
  try {
    const image = await loadImage(url || samples[key].url);
    if (ticket !== pending) return;
    sourceImage = image;
    original.src = image.src;
    original.alt = key === 'custom' ? '本地选择的图片' : samples[key].title;
    amplitude = key === 'custom' ? 0.6 : samples[key].amp;
    phase = 0;
    $('#scene-label').textContent = key === 'custom' ? '04 / 自选图片' : samples[key].title;
    $('#sample-note').textContent = key === 'custom' ? '细长、具有方向的纹理更适合这个效果。图片只在本机浏览器中处理，刷新后恢复内置素材。' : samples[key].note;
    if (customUrl && customUrl !== url) { URL.revokeObjectURL(customUrl); customUrl = null; }
    if (key === 'custom') customUrl = url;
    await rebuild();
  } catch (error) { if (ticket === pending) fail(error); }
}

for (const button of document.querySelectorAll('[data-sample]')) button.addEventListener('click', () => {
  if (sample !== button.dataset.sample) { $('#upload-status').textContent = ''; selectSample(button.dataset.sample); }
});
function changeMode(next) { mode = next; refresh(); }
for (const button of document.querySelectorAll('[data-mode]')) button.addEventListener('click', () => changeMode(button.dataset.mode));
$('#pause').addEventListener('click', () => { paused = !paused; refresh(); });
$('#amplitude').addEventListener('input', (event) => { amplitude = Number(event.target.value); field?.setAmplitude(amplitude); $('#amplitude-value').value = amplitude.toFixed(2); if (paused) draw(); });
$('#upload').addEventListener('click', () => $('#file').click());
$('#file').addEventListener('change', async (event) => {
  const file = event.target.files[0]; event.target.value = '';
  if (!file) return;
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) {
    $('#upload-status').textContent = '请选择 20 MB 以内的 PNG、JPG 或 WebP 图片。'; return;
  }
  $('#upload-status').textContent = '';
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    if (image.width * image.height > 40000000) throw new Error('large image');
  } catch {
    URL.revokeObjectURL(url); $('#upload-status').textContent = '图片无法读取或超过 4000 万像素，请缩小后重试。'; return;
  }
  await selectSample('custom', url);
  if (customUrl !== url) URL.revokeObjectURL(url);
});
document.addEventListener('keydown', (event) => {
  if (event.target.closest('input,button,a,textarea,select') || event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  if (event.key.toLowerCase() === 'm') changeMode(modes[(modes.indexOf(mode) + 1) % modes.length]);
  if (event.code === 'Space' && ready && mode !== 'image') { event.preventDefault(); paused = !paused; refresh(); }
});
document.addEventListener('visibilitychange', () => { stop(); if (!document.hidden) wake(); });
motion.addEventListener('change', () => { if (motion.matches) { paused = true; refresh(); } });
new ResizeObserver(() => {
  clearTimeout(resizeTimer);
  if (!sourceImage || !ready) return;
  resizeTimer = setTimeout(() => {
    const [width, height] = dimensions();
    if (width !== renderWidth || height !== renderHeight) rebuild();
  }, 200);
}).observe(stage);
canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); fail(new Error('WebGL context lost')); });
window.addEventListener('pagehide', (event) => { stop(); if (!event.persisted) { pending++; disposeScene(); renderer?.dispose(); if (customUrl) URL.revokeObjectURL(customUrl); } });
window.addEventListener('pageshow', (event) => { if (event.persisted) wake(); });
window.livingAsciiLab = { getState: () => ({ ready, sample, mode, paused, frames, phase, amplitude, rendering: !!frame, width: renderWidth, height: renderHeight, strands: field?.count, memory: renderer ? { ...renderer.info.memory } : null }) };
selectSample(sample);
