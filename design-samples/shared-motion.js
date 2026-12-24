/* One surface travels between its source and expanded geometry. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new WeakMap();
  function morph(surface, origin, closing = false) {
    running.get(surface)?.cancel();
    if (reduced.matches || !origin) return Promise.resolve(true);
    const from = origin.getBoundingClientRect ? origin.getBoundingClientRect() : origin;
    const to = surface.getBoundingClientRect();
    if (!from.width || !from.height || !to.width || !to.height) return Promise.resolve(true);
    const base = getComputedStyle(surface).transform;
    const stable = base === 'none' ? '' : base;
    const small = stable + ' translate(' + (from.left + from.width / 2 - to.left - to.width / 2) + 'px,' +
      (from.top + from.height / 2 - to.top - to.height / 2) + 'px) scale(' +
      Math.max(.02, from.width / to.width) + ',' + Math.max(.02, from.height / to.height) + ')';
    const frames = [{ transform: small, opacity: .35 }, { transform: stable || 'none', opacity: 1 }];
    const duration = closing ? 240 : 380;
    const animation = surface.animate(closing ? frames.reverse() : frames, {
      duration, easing: 'cubic-bezier(.22,.75,.22,1)',
    });
    // Background iframes can suspend their animation timeline. Complete the
    // interaction on a wall-clock deadline so a paused preview cannot trap it.
    const deadline = setTimeout(() => {
      if (running.get(surface) === animation && animation.playState !== 'finished') animation.finish();
    }, duration + 200);
    running.set(surface, animation);
    return animation.finished.then(() => true, () => false).finally(() => {
      clearTimeout(deadline);
      if (running.get(surface) === animation) running.delete(surface);
    });
  }
  window.siteMotion = { from: (surface, origin) => morph(surface, origin), to: (surface, origin) => morph(surface, origin, true) };
})();
