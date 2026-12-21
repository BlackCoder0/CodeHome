// The rectangles include the tape, rotated paper corners and hard shadow.
function arrangeWallNotes(width, height, obstacles, notes, compact = false) {
  const size = Math.round(Math.max(80, Math.min(125, width / 11, height / 2)));
  const h = Math.round(size * .94);
  let spaces = [{ left: 0, top: 0, right: width, bottom: height }];
  function reserve(box) {
    // Keep maximal empty rectangles, including those spanning adjoining gaps.
    const next = [];
    for (const r of spaces) {
      if (box.left >= r.right || box.right <= r.left || box.top >= r.bottom || box.bottom <= r.top) {
        next.push(r);
        continue;
      }
      if (box.left - r.left >= size) next.push({ ...r, right: box.left });
      if (r.right - box.right >= size) next.push({ ...r, left: box.right });
      if (box.top - r.top >= h) next.push({ ...r, bottom: box.top });
      if (r.bottom - box.bottom >= h) next.push({ ...r, top: box.bottom });
    }
    spaces = next.filter((a, i) => !next.some((b, j) => i !== j &&
      b.left <= a.left && b.top <= a.top && b.right >= a.right && b.bottom >= a.bottom &&
      (j < i || b.left < a.left || b.top < a.top || b.right > a.right || b.bottom > a.bottom)));
  }
  obstacles.forEach(reserve);
  const emptyWall = spaces;
  const placements = [];
  for (const note of notes) {
    let seed = note.seed;
    const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    if (!spaces.length && !compact) {
      // Try closing gaps between scattered papers before starting a second layer.
      const tighter = arrangeWallNotes(width, height, obstacles, notes, true);
      if (tighter.filter(p => !p.stacked).length > placements.length) return tighter;
      compact = true;
    }
    const free = spaces.length ? spaces : emptyWall;
    if (!free.length) break;
    const r = free[Math.floor(random() * free.length)];
    function offset(slack, length) {
      if (!compact || !spaces.length) return random() * slack;
      const wiggle = random() * Math.min(slack % length, length * .16);
      return random() < .5 ? wiggle : slack - wiggle;
    }
    const left = r.left + offset(r.right - r.left - size, size);
    const top = r.top + offset(r.bottom - r.top - h, h);
    const box = { left, top, right: left + size, bottom: top + h };
    placements.push({ left, top, width: size, height: h, angle: random() * 12 - 6, stacked: !spaces.length });
    if (spaces.length) reserve(box);
  }
  return placements;
}

const wallNotes = (() => {
  const key = 'coderains-wall-notes-v1';
  const wall = document.querySelector('.posted-notes');
  const room = wall.closest('.room');
  const desk = room.querySelector('.room-desk');
  const obstacles = room.querySelectorAll('.wall-paper, .wall-photo, .wall-pin, .crt-computer, .desk-pencil-pot, .desk-fan, .desk-cup');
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
    viewer.close();
    loadNotes();
    render();
  });

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(notes));
      temporary = false;
    } catch { temporary = true; }
    render();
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
    const bounds = wall.getBoundingClientRect();
    if (!bounds.width || !wall.childElementCount) return;
    const blocked = Array.from(obstacles, el => el.getBoundingClientRect())
      .filter(r => r.width && r.height).map(r => ({
        left: r.left - bounds.left - 4, right: r.right - bounds.left + 8,
        top: r.top - bounds.top - 4, bottom: r.bottom - bounds.top + 8,
      }));
    const height = Math.min(bounds.bottom, desk.getBoundingClientRect().top) - bounds.top;
    const boxes = arrangeWallNotes(bounds.width, height, blocked, notes.filter(n => !n.trash));
    boxes.forEach(({ left, top, width, height, angle }, i) => {
      const button = wall.children[i];
      Object.assign(button.style, {
        left: left + 'px', top: top + 'px', width: width + 'px', height: height + 'px',
        rotate: angle + 'deg',
      });
    });
  }

  function render() {
    wall.replaceChildren();
    bin?.replaceChildren();
    room.querySelector('.desktop-icon[data-app="recycle"]').classList.toggle('has-paper', notes.some(n => n.trash));
    for (const note of notes) {
      const target = note.trash ? bin : wall;
      if (!target) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = note.trash ? 'discarded-note' : 'posted-note';
      button.setAttribute('aria-label', (note.trash ? '已撕下的' : '放大') +
        (note.image ? '画图便签' : '文字便签 ' + note.text.trim().slice(0, 28)));
      button.append(paper(note));
      button.addEventListener('click', () => show(note));
      target.append(button);
    }
    layout();
  }

  function fly(from, to, note) {
    if (reduced.matches || !from.width || !to.width) return;
    const slip = document.createElement('div');
    slip.className = 'posted-note flying-note';
    slip.setAttribute('aria-hidden', 'true');
    slip.append(paper(note));
    document.body.append(slip);
    const pose = (r, angle, scale) =>
      'translate(' + (r.left + r.width / 2 - 60) + 'px,' + (r.top + r.height / 2 - 56) +
      'px) rotate(' + angle + 'deg) scale(' + scale + ')';
    const animation = slip.animate([
      { transform: pose(from, -12, note.trash ? 1.5 : .35) },
      { transform: pose(to, note.trash ? 32 : 0, note.trash ? .12 : to.width / 120) },
    ], { duration: 450, easing: 'cubic-bezier(.22,.74,.36,1)' });
    animation.finished.then(() => slip.remove());
  }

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
        notes.push(note);
        save();
        const posted = wall.lastElementChild;
        fly(button.getBoundingClientRect(), posted.getBoundingClientRect(), note);
        posted.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth' });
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
    const rect = hostFrame?.getBoundingClientRect();
    const top = rect ? Math.max(0, -rect.top + 64) : 0;
    const bottom = rect ? Math.min(innerHeight, parent.innerHeight - rect.top) : innerHeight;
    viewer.style.top = (top + bottom) / 2 + 'px';
    viewer.style.maxHeight = Math.max(150, bottom - top - 28) + 'px';
  }
  const viewport = hostFrame ? parent : window;
  function followViewport() { if (viewer.open) positionViewer(); }
  viewport.addEventListener('scroll', followViewport, { passive: true });
  viewport.addEventListener('resize', followViewport);

  function show(note) {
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
  }
  viewer.querySelector('header button').onclick = () => viewer.close();
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  move.onclick = () => {
    const from = viewer.getBoundingClientRect();
    viewer.close();
    current.trash = !current.trash;
    notes = notes.filter(n => n !== current);
    notes.push(current);
    save();
    const target = current.trash ? room.querySelector('.desktop-icon[data-app="recycle"]') : wall.lastElementChild;
    fly(from, target.getBoundingClientRect(), current);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth' });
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
  obstacles.forEach(el => observer.observe(el));
  render();
  return { addPinButton, attachRecycleBin };
})();
