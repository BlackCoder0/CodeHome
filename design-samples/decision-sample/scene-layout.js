(() => {
  let host = window;
  try { if (window.frameElement) host = parent; } catch {}
  function update() {
    const nav = host === window ? 0 : host.document.querySelector('.masthead')?.offsetHeight || 0;
    document.documentElement.style.setProperty('--scene-height', Math.max(280, host.innerHeight - nav) + 'px');
    document.documentElement.style.setProperty('--host-nav', nav + 'px');
    window.dispatchEvent(new CustomEvent('sceneviewportchange'));
  }
  window.sceneViewport = () => {
    const frame = window.frameElement?.getBoundingClientRect();
    const nav = host === window ? 0 : host.document.querySelector('.masthead')?.offsetHeight || 0;
    return {
      top: frame ? Math.max(0, nav - frame.top) : 0,
      bottom: frame ? Math.min(innerHeight, host.innerHeight - frame.top) : innerHeight,
    };
  };
  host.addEventListener('resize', update);
  update();
})();
