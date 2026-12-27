import { createAsciiSurface } from '../pixel-motion.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export function setupProjectAscii(monitor) {
  const scene = monitor.querySelector('[data-project-open]');
  let image;
  let canvas;
  let surface;
  let pending;
  let generation = 0;
  let frame = 0;
  let previousTime = 0;
  let phase = 0;
  let visible = false;
  let revealing = false;
  let unavailable = false;
  let x = 50;
  let y = 50;
  let hideTimer;

  function stopFrame() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
  }

  function draw(now) {
    frame = 0;
    if (!surface || !visible || !revealing || document.hidden) return;
    if (!previousTime || now - previousTime >= 64) {
      if (previousTime && !reduced.matches) {
        phase = (phase + Math.min(now - previousTime, 160) / 14000) % 1;
      }
      surface.draw(phase);
      previousTime = now;
    }
    if (!reduced.matches) frame = requestAnimationFrame(draw);
  }

  function schedule() {
    stopFrame();
    if (revealing && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function disposeSurface() {
    surface?.dispose();
    surface = undefined;
    canvas?.remove();
    canvas = undefined;
  }

  function updateLabel() {
    const title = monitor.querySelector('#desktop-title').textContent;
    scene.setAttribute('aria-label', `${title}项目预览。按Enter展开详情，移动指针或按方向键查看字符画影像。`);
  }

  async function prepareSurface() {
    if (surface || pending || unavailable || !image?.naturalWidth) return pending;

    const request = generation;
    const stage = document.createElement('canvas');
    stage.className = 'project-ascii';
    stage.setAttribute('aria-hidden', 'true');
    scene.append(stage);
    canvas = stage;

    pending = createAsciiSurface(stage, image, { width: 560, paper: '#fff' })
      .then(result => {
        if (request !== generation) {
          result.dispose();
          return null;
        }
        surface = result;
        result.draw(phase);
        schedule();
        return result;
      })
      .catch(() => {
        if (request === generation) {
          unavailable = true;
          stage.remove();
          canvas = undefined;
        }
        return null;
      })
      .finally(() => {
        if (request === generation) pending = undefined;
      });

    return pending;
  }

  function showAt(nextX, nextY) {
    const bounds = scene.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    x = Math.max(0, Math.min(100, nextX));
    y = Math.max(0, Math.min(100, nextY));
    scene.style.setProperty('--ascii-x', `${x}%`);
    scene.style.setProperty('--ascii-y', `${y}%`);
    revealing = true;
    scene.classList.add('is-revealing');
    void prepareSurface();
    schedule();
  }

  function showFromPointer(event) {
    if (event.pointerType === 'touch' && event.type === 'pointermove' && !event.buttons) return;
    clearTimeout(hideTimer);
    const bounds = scene.getBoundingClientRect();
    showAt(((event.clientX - bounds.left) / bounds.width) * 100,
      ((event.clientY - bounds.top) / bounds.height) * 100);
  }

  function hide() {
    revealing = false;
    scene.classList.remove('is-revealing');
    stopFrame();
  }

  function syncImage() {
    generation++;
    hide();
    disposeSurface();
    pending = undefined;
    phase = 0;
    unavailable = false;
    image = scene.querySelector('img');
    if (!image || !visible) return;

    if (image.complete && image.naturalWidth) {
      if (revealing) void prepareSurface();
      return;
    }

    image.addEventListener('load', () => {
      if (image === scene.querySelector('img') && revealing) void prepareSurface();
    }, { once: true });
  }

  scene.addEventListener('project-change', syncImage);
  scene.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') showFromPointer(event);
  });
  scene.addEventListener('pointermove', showFromPointer);
  scene.addEventListener('pointerdown', showFromPointer);
  scene.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, 850);
    } else {
      hide();
    }
  });
  scene.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, 850);
    }
  });
  scene.addEventListener('focus', () => showAt(x, y));
  scene.addEventListener('blur', hide);
  scene.addEventListener('keydown', event => {
    const step = 5;
    const positions = {
      ArrowLeft: [x - step, y],
      ArrowRight: [x + step, y],
      ArrowUp: [x, y - step],
      ArrowDown: [x, y + step],
    };
    if (!positions[event.key]) return;
    event.preventDefault();
    showAt(...positions[event.key]);
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      hide();
      return;
    }
    syncImage();
  }, { threshold: 0.15 }).observe(monitor);

  reduced.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  scene.addEventListener('project-change', () => {
    updateLabel();
  });
  updateLabel();
  syncImage();
}
