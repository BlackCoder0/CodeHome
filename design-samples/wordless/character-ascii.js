import { createAsciiSurface } from '../pixel-motion.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export function setupCharacterAscii() {
  const view = document.getElementById('wardrobe-view');
  const stack = view.querySelector('.closet-stack');
  const button = view.querySelector('.character-ascii-toggle');
  const hint = view.querySelector('.character-hint');
  let version = 0;
  let card;
  let surface;
  let pending;
  let canvas;
  let frame = 0;
  let previousTime = 0;
  let phase = 0;
  let visible = false;
  let active = false;
  function reveal() {
    active = true;
    stack.classList.add('is-revealing');
    button.setAttribute('aria-pressed', 'true');
    button.textContent = '恢复原画';
    hint.textContent = reduced.matches ? '整幅静态字符画' : '字符沿整幅立绘缓慢流动。';
    void prepare();
    schedule();
  }

  function draw(now) {
    frame = 0;
    if (!surface || !visible || !active || document.hidden) return;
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
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    if (active && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  async function prepare() {
    if (surface) return surface;
    if (pending || !card) return pending;

    const request = version;
    const stage = document.createElement('canvas');
    stage.className = 'outfit-ascii';
    stage.setAttribute('aria-hidden', 'true');
    card.append(stage);
    canvas = stage;

    pending = createAsciiSurface(stage, card.querySelector('img'), { width: 440, paper: '#fff' })
      .then(result => {
        if (version !== request) {
          result.dispose();
          return null;
        }
        surface = result;
        result.draw(phase);
        hint.textContent = reduced.matches ? '整幅静态字符画' : '字符沿整幅立绘缓慢流动。';
        schedule();
        return result;
      })
      .catch(() => {
        if (version === request) {
          stage.remove();
          canvas = undefined;
          hint.textContent = '这台设备暂时无法生成字符画，原画仍可查看。';
        }
        return null;
      })
      .finally(() => {
        if (version === request) pending = undefined;
      });

    return pending;
  }

  function hideReveal() {
    active = false;
    stack.classList.remove('is-revealing');
    button.setAttribute('aria-pressed', 'false');
    button.textContent = '显影整幅字符画';
    hint.textContent = '把整张立绘转成缓慢流动的字符影像。';
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
  }

  function switchOutfit() {
    version++;
    hideReveal();
    surface?.dispose();
    canvas?.remove();
    surface = canvas = pending = undefined;
    phase = 0;
    card = view.querySelector('.outfit-print[aria-hidden="false"]');
    hint.textContent = '把整张立绘转成缓慢流动的字符影像。';
  }

  button.addEventListener('click', () => {
    if (active) hideReveal();
    else reveal();
  });
  view.addEventListener('outfit-change', switchOutfit);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(view);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  switchOutfit();
}
