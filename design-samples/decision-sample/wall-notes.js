// Each reservation includes the tape, rotated corners and hard shadow.
function arrangeWallNotes(width, height, fixtures, decorations, notes, shellSpaces = []) {
  const normal = Math.round(Math.max(80, Math.min(125, width / 11)));
  const small = Math.max(56, Math.round(normal * .54));
  const area = Math.round(width) + 'x' + Math.round(height);
  const fits = (r, size) => r.right - r.left >= size && r.bottom - r.top >= Math.round(size * .94);
  function reserve(spaces, box) {
    const next = [];
    for (const r of spaces) {
      if (box.left >= r.right || box.right <= r.left || box.top >= r.bottom || box.bottom <= r.top) {
        next.push(r);
        continue;
      }
      if (box.left > r.left) next.push({ ...r, right: box.left });
      if (box.right < r.right) next.push({ ...r, left: box.right });
      if (box.top > r.top) next.push({ ...r, bottom: box.top });
      if (box.bottom < r.bottom) next.push({ ...r, top: box.bottom });
    }
    // Preserve spanning gaps, dropping only contained or unusable rectangles.
    return next.filter((a, i) => fits(a, small) && !next.some((b, j) => i !== j &&
      b.left <= a.left && b.top <= a.top && b.right >= a.right && b.bottom >= a.bottom &&
      (j < i || b.left < a.left || b.top < a.top || b.right > a.right || b.bottom > a.bottom)));
  }

  const wall = fixtures.reduce(reserve, [{ left: 0, top: 0, right: width, bottom: height }]);
  let clear = decorations.reduce(reserve, wall);
  let available = wall;
  const placed = [];
  let shellCount = 0;
  let overflowCount = 0;
  for (const note of notes) {
    let box = note.spot;
    if (box?.area !== area || ![box.left, box.top, box.angle, box.width, box.height, box.right, box.bottom].every(Number.isFinite)) {
      let seed = note.seed;
      const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
      // Try gaps first, then allow the decorative papers and photo to be covered.
      // Once the wall is full, sample even its narrow edges, favouring exposed paper.
      const spaces = clear.length ? clear : available.length ? available : wall;
      const shell = !available.length && shellCount < 3 && overflowCount++ % 4 === 0;
      const shellChoices = shellSpaces.filter(r => r.right - r.left >= 40 && r.bottom - r.top >= 22);
      const onShell = shell && shellChoices.length > 0;
      if (!spaces.length && !onShell) break;
      const large = spaces.filter(r => fits(r, normal));
      const choices = onShell ? shellChoices : available.length && large.length ? large : spaces;
      let best = -Infinity;
      for (let i = 0; i < (available.length ? 1 : 12); i++) {
        const r = choices[Math.floor(random() * choices.length)];
        const w = Math.min(onShell ? 66 : normal, Math.floor(r.right - r.left),
          onShell ? 66 : Math.round((r.bottom - r.top) / .94));
        const h = Math.min(Math.floor(r.bottom - r.top), Math.round(w * .94));
        const left = r.left + random() * (r.right - r.left - w);
        const top = r.top + random() * (r.bottom - r.top - h);
        const right = left + w, bottom = top + h;
        let score = random() * .18;
        if (!available.length) {
          for (const p of placed) {
            score -= Math.max(0, Math.min(p.right, right) - Math.max(p.left, left)) *
              Math.max(0, Math.min(p.bottom, bottom) - Math.max(p.top, top)) / (w * h);
          }
        }
        if (score > best) {
          best = score;
          box = { area, left, top, right, bottom, width: w, height: h, angle: random() * 12 - 6, onShell };
        }
      }
      note.spot = box;
    }
    placed.push(box);
    if (box.onShell) shellCount++;
    clear = reserve(clear, box);
    available = reserve(available, box);
  }
  return placed;
}

const wallNotes = (() => {
  const key = 'coderains-wall-notes-v1';
  const wall = document.querySelector('.posted-notes');
  const room = wall.closest('.room');
  const backwall = wall.parentElement;
  room.append(wall);
  const desk = room.querySelector('.room-desk');
  const fixtures = room.querySelectorAll('.crt-computer, .desk-pencil-pot, .desk-fan, .desk-cup');
  const decorations = room.querySelectorAll('.wall-paper, .wall-photo, .wall-pin');
  const recycle = room.querySelector('.desktop-icon[data-app="recycle"]');
  const buttons = new WeakMap();
  const viewer = document.querySelector('.paper-view');
  const content = viewer.querySelector('.paper-content');
  const move = viewer.querySelector('[data-move]');
  const remove = viewer.querySelector('[data-remove]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let bin, current, notes = [];
  let temporary = false;
  function loadNotes() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      notes = saved.filter(n => n && Number.isInteger(n.seed) &&
        (typeof n.text === 'string' || (typeof n.image === 'string' && n.image.startsWith('data:image/png;base64,'))));
    } catch {
      // Opaque HTML Canvas previews have no persistent browser storage.
      temporary = true;
    }
  }
  loadNotes();
  window.addEventListener('storage', event => {
    if (event.key !== key || temporary) return;
    finishDrag();
    viewer.close();
    loadNotes();
    render();
  });

  function save() {
    render();
    try {
      localStorage.setItem(key, JSON.stringify(notes));
      temporary = false;
    } catch { temporary = true; }
  }

  function paper(note, full = false) {
    if (note.image) {
      const img = document.createElement('img');
      img.alt = '画图便签';
      img.src = note.image;
      img.style.aspectRatio = String(note.ratio);
      img.draggable = false;
      return img;
    }
    const text = document.createElement('span');
    text.textContent = full ? note.text : note.text.trim().slice(0, 120);
    return text;
  }

  function layout() {
    wall.style.height = (backwall.clientHeight - 6) + 'px';
    const bounds = wall.getBoundingClientRect();
    if (!bounds.width || !wall.childElementCount) return;
    const rectangles = elements => Array.from(elements, el => el.getBoundingClientRect())
      .filter(r => r.width && r.height).map(r => ({
        left: r.left - bounds.left - 4, right: r.right - bounds.left + 8,
        top: r.top - bounds.top - 4, bottom: r.bottom - bounds.top + 8,
      }));
    const height = Math.min(bounds.bottom, desk.getBoundingClientRect().top) - bounds.top;
    const active = notes.filter(n => !n.trash);
    const monitor = room.querySelector('.crt-computer').getBoundingClientRect();
    const glass = room.querySelector('.crt-screen').getBoundingClientRect();
    const controls = room.querySelector('.crt-controls').getBoundingClientRect();
    const shell = [
      { left: monitor.left + monitor.width * .1, right: monitor.right - monitor.width * .1,
        top: monitor.top + 6, bottom: glass.top - 6 },
      { left: monitor.left + monitor.width * .08, right: controls.left - 10,
        top: glass.bottom + 4, bottom: Math.min(monitor.bottom - 7, controls.bottom + 8) },
    ].map(r => ({ left:r.left-bounds.left,right:r.right-bounds.left,top:r.top-bounds.top,bottom:r.bottom-bounds.top }));
    const boxes = arrangeWallNotes(bounds.width, height, rectangles(fixtures), rectangles(decorations), active, shell);
    boxes.forEach(({ left, top, width, height, angle }, i) => {
      const button = buttons.get(active[i]);
      button.classList.toggle('on-monitor', !!active[i].spot.onShell);
      Object.assign(button.style, {
        left: left + 'px', top: top + 'px', width: width + 'px', height: height + 'px',
        rotate: angle + 'deg',
      });
    });
  }

  function render() {
    recycle.classList.toggle('has-paper', notes.some(n => n.trash));
    const keep = new Set();
    for (const note of notes) {
      const target = note.trash ? bin : wall;
      if (!target) continue;
      let button = buttons.get(note);
      if (!button || button.parentElement !== target) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = note.trash ? 'discarded-note' : 'posted-note';
        button.classList.toggle('tape-right', !!(note.seed % 2));
        button.setAttribute('aria-label', (note.trash ? '已撕下的' : '放大') +
          (note.image ? '画图便签' : '文字便签 ' + note.text.trim().slice(0, 28)));
        button.append(paper(note));
        button.addEventListener('click', event => {
          if (!event.detail || button !== suppressClick) show(note);
        });
        if (!note.trash) enableDrag(button, note);
        target.append(button);
        buttons.set(note, button);
      }
      keep.add(button);
    }
    for (const child of [...wall.children, ...(bin?.children || [])]) {
      if (!keep.has(child)) child.remove();
    }
    layout();
  }

  // Animate in document coordinates so scrolling the room cannot separate a
  // moving paper from its landing spot. Only one copy is ever painted.
  function flyingPaper(note) {
    const slip = document.createElement('div');
    slip.className = 'posted-note flying-note';
    slip.classList.toggle('tape-right', !!(note.seed % 2));
    slip.setAttribute('aria-hidden', 'true');
    slip.style.width = note.spot.width + 'px';
    slip.style.height = note.spot.height + 'px';
    slip.append(paper(note));
    document.body.append(slip);
    return slip;
  }

  function center(rect) {
    return { x: rect.left + rect.width / 2 + scrollX, y: rect.top + rect.height / 2 + scrollY };
  }

  function pose(point, angle, scale, tilt = 0) {
    return `translate(-50%, -50%) translate(${point.x}px, ${point.y}px) perspective(450px) rotate(${angle}deg) rotateX(${tilt}deg) scale(${scale})`;
  }

  async function fly(from, target, note, dragSlip = null) {
    const to = center(target.getBoundingClientRect());
    const landing = target !== recycle;
    const angle = note.spot.angle;
    if (!reduced.matches) {
      const slip = dragSlip || flyingPaper(note);
      if (landing) target.classList.add('in-flight');
      const direction = to.x > from.x ? 1 : -1;
      const distance = Math.hypot(to.x - from.x, to.y - from.y);
      const arc = Math.min(94, distance * .24);
      // Sample the arc independently of the tilt and final press into the wall.
      const path = t => ({
        x: from.x + (to.x - from.x) * t + direction * arc * 1.5 * t * (1 - t),
        y: from.y + (to.y - from.y) * t - arc * 4 * t * (1 - t),
      });
      const start = dragSlip ? slip.style.transform : pose(from, -direction * 12, landing ? .36 : 1.62, 20);
      const frames = [{ transform: start, opacity: 1 }];
      for (let i = 1; i <= 12; i++) {
        const t = i / 12;
        const bend = Math.sin(Math.PI * t);
        if (landing) {
          const scale = dragSlip ? 1.1 - .1 * t : .36 + .7 * t + .48 * bend;
          frames.push({ transform: pose(path(t), angle * t + direction * (13 * bend - 12 * (1 - t)),
            scale, 20 * (1 - t) - 34 * bend) });
        } else {
          const scale = (dragSlip ? .58 : 1.62) * (1 - t) + .06 * t;
          frames.push({ transform: pose(path(t), direction * (187 * t - 12), scale, 35 * bend),
            opacity: Math.min(1, 5 * (1 - t)) });
        }
      }
      if (landing) frames.push({ transform: pose(to, angle, 1) });
      const duration = Math.min(740, 360 + distance * .43);
      if (!landing) {
        slip.classList.add('crumpling');
        slip.style.animationDuration = duration + 'ms';
        recycle.classList.add('receiving');
      }
      try {
        await slip.animate(frames, { duration, easing: 'cubic-bezier(.28,.04,.28,1)', fill: 'both' }).finished;
      } finally {
        slip.remove();
        target.classList.remove('in-flight');
        if (!landing) {
          recycle.classList.remove('receiving');
          recycle.querySelector('img').animate([
            { transform: 'scale(1.18,.8)' }, { transform: 'scale(.94,1.12)' }, { transform: 'none' },
          ], { duration: 260 });
        }
      }
    } else dragSlip?.remove();
  }

  function post(note, from) {
    notes.push(note);
    save();
    const target = buttons.get(note);
    fly(from, target, note);
    target.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth' });
  }

  function discard(note, from, slip) {
    note.trash = true;
    notes = notes.filter(n => n !== note);
    notes.push(note);
    save();
    fly(from, recycle, note, slip);
    recycle.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth' });
  }

  let drag, suppressClick;
  function enableDrag(button, note) {
    button.title = '点击放大，长按拖入回收站';
    button.addEventListener('contextmenu', e => e.preventDefault());
    button.addEventListener('pointerdown', e => {
      if (drag || !e.isPrimary || e.button !== 0) return;
      suppressClick = null;
      button.setPointerCapture(e.pointerId);
      drag = { button, note, id: e.pointerId, x: e.clientX, y: e.clientY };
      drag.timer = setTimeout(lift, 350);
    });
  }

  function lift() {
    clearTimeout(drag.timer);
    suppressClick = drag.button;
    drag.slip = flyingPaper(drag.note);
    drag.button.classList.add('lifting');
    recycle.classList.add('receiving');
    document.body.classList.add('carrying-paper');
    followPointer();
  }

  function followPointer() {
    const d = drag;
    const rect = recycle.getBoundingClientRect();
    const pad = 14;
    d.over = d.x >= rect.left - pad && d.x <= rect.right + pad &&
      d.y >= rect.top - pad && d.y <= rect.bottom + pad;
    recycle.classList.toggle('drop-ready', d.over);
    d.slip.style.transform = pose({ x: d.x + scrollX, y: d.y + scrollY - 12 },
      d.over ? 14 : d.note.spot.angle - 9, d.over ? .58 : 1.1, 12);
    // A top-row note can be a full screen away from the bin on short screens.
    const pointerY = d.y + (hostFrame?.getBoundingClientRect().top || 0);
    const step = pointerY < 60 && rect.top < d.y ? -10 :
      pointerY > viewport.innerHeight - 60 && rect.bottom > d.y ? 10 : 0;
    if (step && !d.over) {
      const before = viewport.scrollY;
      viewport.scrollBy({ top: step, behavior: 'instant' });
      if (hostFrame) d.y += viewport.scrollY - before;
      if (viewport.scrollY !== before) d.frame = requestAnimationFrame(followPointer);
    }
  }

  wall.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    if (!drag.slip) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return;
      if (e.pointerType !== 'mouse') {
        suppressClick = drag.button;
        return finishDrag();
      }
      lift();
    }
    drag.x = e.clientX;
    drag.y = e.clientY;
    cancelAnimationFrame(drag.frame);
    followPointer();
  });

  function finishDrag(e) {
    if (!drag || (e?.pointerId != null && e.pointerId !== drag.id)) return;
    const d = drag;
    drag = null;
    clearTimeout(d.timer);
    cancelAnimationFrame(d.frame);
    if (!d.slip) return;
    document.body.classList.remove('carrying-paper');
    recycle.classList.remove('drop-ready', 'receiving');
    d.button.classList.remove('lifting');
    const from = center(d.slip.getBoundingClientRect());
    if (e?.type === 'pointerup' && d.over) {
      discard(d.note, from, d.slip);
    } else {
      fly(from, d.button, d.note, d.slip);
    }
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) wall.addEventListener(type, finishDrag);
  window.addEventListener('blur', () => finishDrag());
  window.addEventListener('keydown', e => { if (e.key === 'Escape') finishDrag(); });

  function addPinButton(toolbar, read) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pin-paper';
    button.textContent = '贴到墙上';
    button.setAttribute('aria-live', 'polite');
    let timer;
    button.addEventListener('click', () => {
      const draft = read();
      if (draft) {
        const note = { ...draft, seed: Math.floor(Math.random() * 4294967296), trash: false };
        post(note, center(button.getBoundingClientRect()));
      }
      button.textContent = !draft ? '内容为空' : temporary ? '已贴 · 临时' : '已贴上 ✓';
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = '贴到墙上'; }, 1700);
    });
    toolbar.append(button);
  }

  // The full site embeds both rooms in one tall iframe. Center within its visible slice.
  const hostFrame = window.frameElement;
  function positionViewer() {
    const { top, bottom } = window.sceneViewport();
    viewer.style.top = (top + bottom) / 2 + 'px';
    viewer.style.maxHeight = Math.max(150, bottom - top - 28) + 'px';
  }
  const viewport = hostFrame ? parent : window;
  function followViewport() { if (viewer.open) positionViewer(); }
  viewport.addEventListener('scroll', followViewport, { passive: true });
  viewport.addEventListener('resize', followViewport);

  function show(note) {
    const opening = !viewer.open;
    buttons.get(current)?.classList.remove('shared-source-hidden');
    current = note;
    const group = notes.filter(n => n.trash === note.trash);
    const index = group.indexOf(note);
    viewer.querySelector('header span').textContent =
      (note.trash ? '回收站' : note.image ? '画图' : '记事本') + '  /  ' +
      (index + 1) + ' · ' + group.length + (temporary ? '  临时' : '');
    content.replaceChildren(paper(note, true));
    content.scrollTop = 0;
    remove.hidden = !note.trash;
    remove.textContent = '永久删除';
    move.textContent = note.trash ? '贴回墙上' : '撕下放入回收站';
    for (const direction of [-1, 1]) {
      const arrow = viewer.querySelector(direction < 0 ? '[data-prev]' : '[data-next]');
      arrow.hidden = group.length < 2;
      arrow.onclick = () => show(group[(index + group.length + direction) % group.length]);
    }
    positionViewer();
    if (!viewer.open) viewer.showModal();
    if (opening) window.siteMotion.from(viewer, buttons.get(note));
    buttons.get(note)?.classList.add('shared-source-hidden');
  }
  async function closeViewer() {
    await window.siteMotion.to(viewer, buttons.get(current));
    viewer.close();
    buttons.get(current)?.classList.remove('shared-source-hidden');
  }
  viewer.querySelector('header button').onclick = closeViewer;
  viewer.addEventListener('cancel', event => { event.preventDefault(); closeViewer(); });
  viewer.addEventListener('close', () => buttons.get(current)?.classList.remove('shared-source-hidden'));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) closeViewer();
  });
  move.onclick = () => {
    const from = center(viewer.getBoundingClientRect());
    viewer.close();
    if (current.trash) {
      notes = notes.filter(n => n !== current);
      delete current.spot;
      current.trash = false;
      post(current, from);
    } else {
      discard(current, from);
      recycle.focus({ preventScroll: true });
    }
  };
  remove.onclick = () => {
    if (remove.textContent === '永久删除') {
      remove.textContent = '确认删除？';
      return;
    }
    viewer.close();
    notes = notes.filter(n => n !== current);
    save();
  };

  function attachRecycleBin(host) {
    bin = document.createElement('div');
    bin.className = 'discarded-notes';
    bin.setAttribute('aria-label', '撕下的便签');
    host.append(bin);
    render();
  }

  const observer = new ResizeObserver(layout);
  observer.observe(wall);
  observer.observe(backwall);
  [desk, ...fixtures, ...decorations].forEach(el => observer.observe(el));
  render();
  return { addPinButton, attachRecycleBin };
})();
