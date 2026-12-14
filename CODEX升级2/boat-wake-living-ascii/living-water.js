import * as THREE from 'three';
import { loadImage, deriveMaps } from './vendor/living-ascii/maps.js';
import { buildField } from './vendor/living-ascii/field.js';
import { makePost } from './vendor/living-ascii/post.js';

const LIMIT = 1000 / 12;
const SIZE = 384;

export async function createLivingWater(canvas) {
  const original = await loadImage('./assets/water.png');
  const input = document.createElement('canvas');
  input.width = input.height = SIZE;
  input.getContext('2d').drawImage(original, 0, 0, SIZE, SIZE);
  canvas.width = canvas.height = SIZE;
  const maps = deriveMaps(input);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(1);
  renderer.setSize(SIZE, SIZE, false);
  const field = buildField(renderer, {
    image: input, maps, width: SIZE, height: SIZE,
    wind: maps.dominant, light: 130 * Math.PI / 180, amp: 0.35, density: 0.35,
  });
  const post = makePost(renderer, SIZE, SIZE, field);
  let frame = 0, previous = 0, phase = 0, paused = false, alive = true, tickCount = 0;
  function draw(time) {
    field.update(time);
    post.renderScene(Math.floor(time * 360) % 997);
    post.output('ascii');
    tickCount++;
  }
  draw(0);
  function tick(now) {
    frame = 0;
    if (!alive || paused || document.hidden) return;
    if (!previous || now - previous >= LIMIT) {
      if (previous) phase = (phase + (now - previous) / 12000) % 1;
      previous = now;
      draw(phase);
    }
    frame = requestAnimationFrame(tick);
  }
  function wake() { if (alive && !paused && !document.hidden && !frame) frame = requestAnimationFrame(tick); }
  function stop() { cancelAnimationFrame(frame); frame = 0; previous = 0; }
  const onVisibility = () => { stop(); wake(); };
  document.addEventListener('visibilitychange', onVisibility);
  wake();
  return {
    texture: canvas, tileSize: SIZE,
    pause() { paused = true; stop(); },
    resume() { paused = false; wake(); },
    dispose() {
      alive = false; stop(); document.removeEventListener('visibilitychange', onVisibility);
      post.dispose(); field.dispose(); renderer.dispose();
    },
    getState: () => ({ tickCount, phase, paused, field: field.count, width: SIZE, height: SIZE }),
  };
}
