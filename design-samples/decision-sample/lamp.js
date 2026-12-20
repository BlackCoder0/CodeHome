(() => {
  const room = document.querySelector('.reading-room');
  const stage = document.querySelector('#reading-lamp-scene');
  const pendulum = document.querySelector('#lamp-pendulum');
  const spill = document.querySelector('#reading-light-spill');
  const toggle = document.querySelector('#lamp-power');
  if (!room || !stage || !pendulum || !spill || !toggle) return;

  const context = spill.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let enabled = true;
  let angle = 0;
  let velocity = 0;
  let pointerId = -1;
  let startX = 0;
  let startAngle = 0;
  let beamPointerId = -1;
  let beamStartX = 0;
  let beamAngle = 38;
  let frame = 0;
  let drawFrame = 0;
  let lastTime = performance.now();

  pendulum.style.setProperty('--shade-angle', '0deg');
  stage.style.setProperty('--swing-angle', '0deg');

  function drawLight() {
    drawFrame = 0;
    if (!context || !enabled) {
      context?.clearRect(0, 0, spill.width, spill.height);
      return;
    }
    const bounds = room.getBoundingClientRect();
    const lamp = stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height || !lamp.width) return;
    const cell = 6;
    const width = Math.max(1, Math.ceil(bounds.width / cell));
    const height = Math.max(1, Math.ceil(bounds.height / cell));
    if (spill.width !== width || spill.height !== height) {
      spill.width = width;
      spill.height = height;
    }
    context.clearRect(0, 0, width, height);
    const sourceX = (lamp.left + lamp.width / 2 + Math.sin(angle * Math.PI / 180) * lamp.width * .25 - bounds.left) / cell;
    const sourceY = (lamp.top + lamp.height * .52 - bounds.top) / cell;
    const matrix = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
    for (let y = Math.max(0, Math.floor(sourceY)); y < height; y += 1) {
      const down = (y - sourceY) / Math.max(1, height - sourceY);
      const spread = Math.max(3, width * (.035 + down * .58) * beamAngle / 38);
      const center = sourceX + Math.sin(angle * Math.PI / 180) * down * width * .18;
      for (let x = Math.max(0, Math.floor(center - spread)); x < Math.min(width, center + spread); x += 1) {
        const edge = Math.abs(x - center) / spread;
        const fade = Math.max(0, 1 - down * .52) * (edge < .62 ? 1 : edge < .88 ? .72 : .36);
        if (fade > matrix[y % 4][x % 4] / 18) {
          context.fillStyle = 'rgba(255,255,255,.92)';
          context.fillRect(x, y, 1, 1);
        }
      }
    }
    const book = document.querySelector('.bookshelf-wrap')?.getBoundingClientRect();
    const pages = document.querySelector('#open-book')?.getBoundingClientRect();
    const target = book?.width ? book : pages;
    if (target?.width) {
      const left = (target.left - bounds.left) / cell;
      const right = (target.right - bounds.left) / cell;
      const top = (target.top - bounds.top) / cell;
      const bottom = (target.bottom - bounds.top) / cell;
      const drift = Math.sin(angle * Math.PI / 180) * width * .28;
      context.fillStyle = 'rgba(0,0,0,.68)';
      context.beginPath();
      context.moveTo(sourceX - 4, sourceY);
      context.lineTo(left + drift - 5, top + 5);
      context.lineTo(right + drift + 5, top + 8);
      context.lineTo(right + drift + 12, bottom + 5);
      context.lineTo(left + drift + 3, bottom + 4);
      context.closePath();
      context.fill();
    }
  }

  function redraw() {
    if (!drawFrame) drawFrame = requestAnimationFrame(drawLight);
  }

  function animate(time) {
    frame = 0;
    const delta = Math.min(.035, Math.max(.001, (time - lastTime) / 1000));
    lastTime = time;
    const acceleration = pointerId >= 0 ? -velocity * 9 : -angle * 22 - velocity * 5.4;
    velocity += acceleration * delta;
    angle += velocity * delta;
    pendulum.style.setProperty('--swing-angle', angle.toFixed(2) + 'deg');
    stage.style.setProperty('--swing-angle', angle.toFixed(2) + 'deg');
    redraw();
    if (pointerId >= 0 || (!reduced && (Math.abs(angle) > .08 || Math.abs(velocity) > .08))) frame = requestAnimationFrame(animate);
  }

  function wake() {
    if (!frame) {
      lastTime = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  new ResizeObserver(redraw).observe(room);
  redraw();
  stage.addEventListener('contextmenu', event => event.preventDefault());
  stage.addEventListener('pointerdown', event => {
    if (event.button === 2) {
      beamPointerId = event.pointerId;
      beamStartX = event.clientX;
      stage.dataset.beamStart = String(beamAngle);
      stage.setPointerCapture(event.pointerId);
      return;
    }
    if (event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startAngle = angle;
    stage.setPointerCapture(event.pointerId);
    wake();
  });
  stage.addEventListener('pointermove', event => {
    if (event.pointerId === beamPointerId) {
      beamAngle = Math.max(18, Math.min(58, Number(stage.dataset.beamStart) + (event.clientX - beamStartX) * .12));
      pendulum.style.setProperty('--shade-angle', (beamAngle - 38) * .35 + 'deg');
      stage.style.setProperty('--beam-spread', beamAngle + 'deg');
      redraw();
      return;
    }
    if (event.pointerId !== pointerId) return;
    angle = Math.max(-32, Math.min(32, startAngle + (event.clientX - startX) * .16));
    velocity = (event.clientX - startX) * .03;
    pendulum.style.setProperty('--swing-angle', angle + 'deg');
    wake();
  });
  stage.addEventListener('pointerup', event => {
    if (event.pointerId === beamPointerId) beamPointerId = -1;
    if (event.pointerId === pointerId) pointerId = -1;
    wake();
  });
  stage.addEventListener('pointercancel', () => { pointerId = -1; beamPointerId = -1; wake(); });
  stage.addEventListener('dblclick', () => { angle = 0; velocity = 0; wake(); });
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    room.classList.toggle('light-off', !enabled);
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.querySelector('span').textContent = enabled ? '灯光已开启' : '灯光已关闭';
    redraw();
  });
})();
