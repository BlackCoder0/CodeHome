/* Rope interaction adapted from Hanging Pass (MIT), see vendor/hanging-pass.LICENSE. */
(() => {
  const scene = document.querySelector('.lamp-pull-cord');
  const handle = scene?.querySelector('button');
  const path = scene?.querySelector('path');
  const frame = document.querySelector('#lamp-study-frame');
  if (!scene || !handle || !path || !frame) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pin = { x: 90, y: 8 };
  const restLength = 540;
  const sceneHeight = 740;
  const interactionStrength = .5;
  const points = Array.from({ length: 20 }, (_, i) => ({
    x: pin.x, y: pin.y + i * restLength / 19,
    ox: pin.x, oy: pin.y + i * restLength / 19,
  }));
  let length = restLength, velocity = 0, drag = null;
  let raf = 0, previous = 0, accumulator = 0, quiet = 0, visible = false;
  let lightEnabled = true;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  function command(action) {
    frame.contentWindow?.postMessage({ source: 'hybrid-lamp-command', action }, location.origin);
  }
  function reset() {
    length = restLength; velocity = 0;
    points.forEach((p, i) => { p.x = p.ox = pin.x; p.y = p.oy = pin.y + i * length / 19; });
  }
  function step(dt) {
    if (drag) {
      length = clamp(Math.hypot(drag.x - pin.x, drag.y - pin.y), restLength * .85, restLength * 1.14);
      velocity = 0;
    } else {
      velocity += ((restLength - length) * 150 - velocity * 20) * dt;
      length += velocity * dt;
    }
    for (let i = 1; i < points.length; i++) {
      const p = points[i], vx = (p.x - p.ox) * .984, vy = (p.y - p.oy) * .984;
      p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + 1900 * dt * dt;
    }
    for (let iteration = 0; iteration < 24; iteration++) {
      points[0].x = pin.x; points[0].y = pin.y;
      if (drag) Object.assign(points.at(-1), { x: drag.x, y: drag.y });
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i], b = points[i + 1];
        const dx = b.x - a.x, dy = b.y - a.y, distance = Math.hypot(dx, dy) || .0001;
        const error = (distance - length / 19) / distance;
        const wa = i === 0 ? 0 : .15;
        const wb = drag && i === points.length - 2 ? 0 : (i === points.length - 2 ? 1 : .15);
        const total = wa + wb;
        if (!total) continue;
        a.x += dx * error * wa / total; a.y += dy * error * wa / total;
        b.x -= dx * error * wb / total; b.y -= dy * error * wb / total;
      }
    }
    points[0].x = pin.x; points[0].y = pin.y;
  }
  function render() {
    let d = `M ${pin.x} ${pin.y}`;
    for (let i = 1; i < points.length - 1; i++) {
      const p = points[i], next = points[i + 1];
      d += ` Q ${p.x} ${p.y} ${(p.x + next.x) / 2} ${(p.y + next.y) / 2}`;
    }
    const tip = points.at(-1), before = points.at(-2);
    d += ` L ${tip.x} ${tip.y}`;
    path.setAttribute('d', d);
    handle.style.left = tip.x / 180 * 100 + '%';
    handle.style.top = tip.y / sceneHeight * 100 + '%';
    handle.style.setProperty('--cord-angle', Math.atan2(tip.x - before.x, tip.y - before.y) + 'rad');
  }
  function tick(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    accumulator += Math.min((now - previous) / 1000, .04); previous = now;
    while (accumulator >= 1 / 120) { step(1 / 120); accumulator -= 1 / 120; }
    render();
    const energy = points.reduce((sum, p) => sum + Math.hypot(p.x - p.ox, p.y - p.oy), 0);
    quiet = !drag && energy < .03 && Math.abs(length - restLength) < .1 ? quiet + 1 : 0;
    if (drag || quiet < 100) raf = requestAnimationFrame(tick);
  }
  function wake() {
    quiet = 0;
    if (!raf && visible && !document.hidden) { previous = performance.now(); raf = requestAnimationFrame(tick); }
  }
  handle.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    event.preventDefault();
    const tip = points.at(-1), rect = scene.getBoundingClientRect();
    drag = { id: event.pointerId, x: tip.x, y: tip.y,
      startX: tip.x, startY: tip.y,
      offsetX: (event.clientX - rect.left) * 180 / rect.width - tip.x,
      offsetY: (event.clientY - rect.top) * sceneHeight / rect.height - tip.y, pulled: false };
    handle.setPointerCapture(event.pointerId);
    scene.dataset.dragging = 'true'; wake();
  });
  handle.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const rect = scene.getBoundingClientRect();
    const pointerX = (event.clientX - rect.left) * 180 / rect.width - drag.offsetX;
    const pointerY = (event.clientY - rect.top) * sceneHeight / rect.height - drag.offsetY;
    drag.x = clamp(drag.startX + (pointerX - drag.startX) * interactionStrength, 58, 122);
    drag.y = clamp(drag.startY + (pointerY - drag.startY) * interactionStrength, restLength * .85, pin.y + restLength * 1.14);
    if (drag.y > drag.startY + 28 * interactionStrength) drag.pulled = true;
    scene.dataset.armed = String(drag.pulled);
    wake();
  });
  function release(event) {
    if (drag?.id !== event.pointerId) return;
    const toggle = event.type === 'pointerup' && drag.pulled;
    drag = null; scene.dataset.dragging = 'false'; scene.dataset.armed = 'false';
    if (toggle) command('toggle');
    points.forEach(p => {
      p.ox = p.x - (p.x - p.ox) * interactionStrength;
      p.oy = p.y - (p.y - p.oy) * interactionStrength;
    });
    if (reduced.matches) { reset(); render(); }
    else wake();
  }
  handle.addEventListener('pointerup', release);
  handle.addEventListener('pointercancel', release);
  handle.addEventListener('lostpointercapture', release);
  handle.addEventListener('click', event => { if (event.detail === 0) command('toggle'); });
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow || event.data?.source !== 'hybrid-lamp-state') return;
    lightEnabled = Boolean(event.data.enabled);
    handle.setAttribute('aria-pressed', String(lightEnabled));
    handle.setAttribute('aria-label', lightEnabled ? '向下拉动灯绳关灯，或按空格键' : '向下拉动灯绳开灯，或按空格键');
    scene.dataset.enabled = String(lightEnabled);
  });
  frame.addEventListener('load', () => command('state'));
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }, { rootMargin: '100px' }).observe(scene);
  document.addEventListener('visibilitychange', wake);
  reduced.addEventListener('change', () => { if (reduced.matches) { reset(); render(); } });
  render(); command('state');
})();
