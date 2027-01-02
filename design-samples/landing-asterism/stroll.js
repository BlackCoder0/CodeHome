import './continuous-effects.mjs?v=pixel10';
import { appendArticleContent, readArticle } from './article-source.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function setupArrival() {
  const arrival = document.querySelector('.arrival');
  const layer = arrival.querySelector('.boat-layer');
  const canvas = layer.querySelector('canvas');
  const boat = layer.querySelector('img');
  const skip = arrival.querySelector('.wake-control');
  const link = arrival.querySelector('.arrival-link');
  const texture = new Image();
  texture.src = './references/wake-water.webp';
  const vessel = { ratio: .548105, anchorX: .610312, lengthMeters: 14, stern: .48, beam: .49, type: 'tug' };
  const state = { progress: 0, open: 0, fade: 1 };
  let geometry, renderer, timeline;
  let visited = false, inView = false;

  function renderBoat() {
    const pose = WakeGeometry.pose(geometry, state.progress);
    boat.style.transform = `translate3d(${pose.center.x}px,${pose.center.y}px,0)
      translate(-${vessel.anchorX * 100}%,-50%) rotate(${geometry.rotation}deg)`;
    renderer.render(geometry, state, timeline?.time() || 0);
  }

  function resizeBoat() {
    if (!renderer) return;
    geometry = WakeGeometry.create(arrival.clientWidth, arrival.clientHeight, vessel);
    renderer.resize(geometry);
    boat.style.height = `${geometry.length}px`;
    boat.style.width = `${geometry.length * vessel.ratio}px`;
    boat.style.transformOrigin = `${vessel.anchorX * 100}% 50%`;
    renderBoat();
  }

  function finish() {
    timeline?.kill();
    timeline = null;
    layer.hidden = true;
    if (document.activeElement === skip) link.focus({ preventScroll: true });
    skip.hidden = true;
    delete arrival.dataset.sailing;
  }

  async function sail() {
    if (reduced.matches) return;
    try {
      await Promise.all([boat.decode(), texture.decode()]);
      if (!inView || reduced.matches || document.hidden) return;
      renderer = new OceanRenderer(canvas, texture);
      resizeBoat();
      layer.hidden = false;
      skip.hidden = false;
      arrival.dataset.sailing = '';
      // Same travel, widening wake and fade sequence as the reference. The shorter strip plays it faster.
      gsap.ticker.lagSmoothing(0);
      timeline = gsap.timeline({ onUpdate: renderBoat, onComplete: finish })
        .to(state, { progress: 1, duration: WakeGeometry.TRAVEL_SECONDS, ease: 'none' })
        .to(state, { open: 1, duration: WakeGeometry.OPEN_SECONDS, ease: 'none' })
        .to(state, { fade: 0, duration: .35, ease: 'none' }, '-=.35');
      timeline.duration(2.4);
    } catch {
      finish();
    }
  }

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView && !visited) {
      visited = true;
      void sail();
    } else if (!inView && timeline) {
      finish();
    }
  }, { threshold: .42 }).observe(arrival);
  new ResizeObserver(() => { if (timeline) resizeBoat(); }).observe(arrival);
  skip.addEventListener('click', finish);
  link.addEventListener('click', finish);
  reduced.addEventListener('change', () => { if (reduced.matches) finish(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && timeline) finish();
  });
}

// Each entry remains a native disclosure. Its title also selects the adjacent preview.
function browseEntries(list, activate, initial) {
  const entries = [...list.querySelectorAll('details.entry')];
  const summaries = new Map(entries.map(entry => [entry.querySelector('summary'), entry]));
  const inReadingBand = new Set();
  let selected;

  function select(entry) {
    if (!entry || entry === selected) return;
    if (selected) delete selected.dataset.preview;
    selected = entry;
    entry.dataset.preview = '';
    activate(entry);
  }

  function followReadingPosition() {
    const summary = [...inReadingBand].reduce((nearest, candidate) => {
      const center = candidate.getBoundingClientRect().top + candidate.offsetHeight / 2;
      const nearestCenter = nearest
        ? nearest.getBoundingClientRect().top + nearest.offsetHeight / 2
        : Infinity;
      return Math.abs(center - innerHeight * 0.48) < Math.abs(nearestCenter - innerHeight * 0.48)
        ? candidate
        : nearest;
    }, null);

    if (summary) select(summaries.get(summary));
  }

  const readingObserver = new IntersectionObserver(records => {
    for (const record of records) {
      if (record.isIntersecting) inReadingBand.add(record.target);
      else inReadingBand.delete(record.target);
    }
    followReadingPosition();
  }, { rootMargin: '-43% 0px -47% 0px' });

  for (const entry of entries) {
    const title = entry.querySelector('summary');
    readingObserver.observe(title);
    title.addEventListener('focus', () => select(entry));
    title.addEventListener('click', () => select(entry));
    entry.addEventListener('toggle', () => { if (entry.open) select(entry); });
  }
  select(entries.find(entry => entry.open || '#' + entry.id === location.hash) || initial || entries[0]);
  return { entries, select };
}

function setupMonitor() {
  const list = document.getElementById('projects-list');
  let shortcuts;
  const desktop = document.getElementById('desktop-workspace');
  if (!desktop) return;
  const computerScreen = desktop.closest('.crt-screen');
  if (!computerScreen) return;
  const projectWindow = document.getElementById('project-window');
  const terminalWindow = document.querySelector('[data-desktop-window="terminal"]');
  const projectFileList = document.getElementById('project-file-list');
  const explorerSearch = document.querySelector('.explorer-search input');
  const currentFolder = document.getElementById('explorer-current-folder');
  const startButton = document.querySelector('.taskbar-start');
  const startMenu = document.getElementById('start-menu');
  let terminalShortcut;
  const detail = document.getElementById('project-detail');
  const title = document.getElementById('desktop-title');
  const live = document.querySelector('.monitor-live');
  const projectPosition = document.querySelector('.project-position');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-command');
  const windows = new Map([['projects', projectWindow], ['terminal', terminalWindow]]);
  const taskbarButtons = new Map([...document.querySelectorAll('[data-window-restore]')]
    .map(button => [button.dataset.windowRestore, button]));
  let activeIndex = 0;
  let layer = 3;
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

  const projectMark = '<svg viewBox="0 0 36 30" aria-hidden="true"><path d="M3 6.5h11l3 3h16v16H3z"/><path d="M3 10h30"/></svg>';
  const terminalMark = '<svg viewBox="0 0 36 30" aria-hidden="true"><path d="M3 4h30v22H3z"/><path d="m9 11 5 4-5 4M18 19h9"/></svg>';
  list.innerHTML = indexData.projects.map(project => `
    <button class="desktop-icon" type="button" id="project-${escape(project.id)}" data-project-select="${escape(project.id)}" aria-controls="project-window" aria-pressed="false">
      <span class="desktop-icon-art">${projectMark}</span><span class="desktop-icon-title">${escape(project.title)}</span>
    </button>`).join('') + `
    <button class="desktop-icon desktop-terminal" type="button" data-window-open="terminal" aria-controls="${terminalWindow.id}" aria-pressed="false">
      <span class="desktop-icon-art">${terminalMark}</span><span class="desktop-icon-title">终端</span>
    </button>`;
  shortcuts = [...list.querySelectorAll('[data-project-select]')];
  terminalShortcut = list.querySelector('[data-window-open="terminal"]');

  const folderMark = '<svg viewBox="0 0 36 30" aria-hidden="true"><path d="M3 7h11l3 3h16v15H3z"/><path d="M3 12h30"/></svg>';
  projectFileList.innerHTML = indexData.projects.map(project => `
    <button class="project-file" type="button" role="listitem" data-project-select="${escape(project.id)}" aria-pressed="false">
      <span class="project-file-icon">${folderMark}</span>
      <span class="project-file-name">${escape(project.title)}</span>
      <small>${escape(project.category)}</small>
    </button>`).join('') + '<p class="project-file-empty" role="status" hidden>没有找到匹配的项目。</p>';
  const projectButtons = [...computerScreen.querySelectorAll('[data-project-select]')];
  const projectRows = [...projectFileList.querySelectorAll('[data-project-select]')];
  const emptySearch = projectFileList.querySelector('.project-file-empty');

  function closeStartMenu() {
    startMenu.hidden = true;
    startButton.setAttribute('aria-expanded', 'false');
  }

  function announce(message) {
    live.textContent = message;
  }

  function bringForward(panel) {
    panel.style.zIndex = String(++layer);
  }

  function focusPanel(panel) {
    panel.querySelector('[data-window-close]')?.focus({ preventScroll: true });
  }

  function openWindow(name, focus = true) {
    const panel = windows.get(name);
    const wasHidden = panel.hidden;
    panel.hidden = false;
    bringForward(panel);
    taskbarButtons.get(name).setAttribute('aria-pressed', 'true');
    if (name === 'terminal') terminalShortcut.setAttribute('aria-pressed', 'true');
    announce(`已打开${name === 'projects' ? '项目' : '终端'}`);
    if (focus && wasHidden) focusPanel(panel);
  }

  function hideWindow(name, message) {
    const panel = windows.get(name);
    panel.hidden = true;
    panel.classList.remove('is-maximized');
    panel.querySelector('[data-window-maximize]').setAttribute('aria-pressed', 'false');
    taskbarButtons.get(name).setAttribute('aria-pressed', 'false');
    if (name === 'terminal') terminalShortcut.setAttribute('aria-pressed', 'false');
    announce(message);
    taskbarButtons.get(name).focus({ preventScroll: true });
  }

  function makeDraggable(panel) {
    const bar = panel.querySelector('[data-window-titlebar]');
    let drag;

    panel.addEventListener('pointerdown', () => bringForward(panel));
    panel.addEventListener('focusin', () => bringForward(panel));
    bar.addEventListener('pointerdown', event => {
      if (event.button !== 0 || event.target.closest('button') || panel.classList.contains('is-maximized') || matchMedia('(max-width: 620px)').matches) return;
      const rect = panel.getBoundingClientRect();
      const bounds = desktop.getBoundingClientRect();
      drag = { pointerId: event.pointerId, x: event.clientX - rect.left, y: event.clientY - rect.top, bounds, width: rect.width, height: rect.height };
      bar.setPointerCapture(event.pointerId);
      bringForward(panel);
    });
    bar.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const left = Math.max(0, Math.min(drag.bounds.width - drag.width, event.clientX - drag.x - drag.bounds.left));
      const top = Math.max(0, Math.min(drag.bounds.height - drag.height, event.clientY - drag.y - drag.bounds.top));
      panel.style.setProperty('--window-left', `${left}px`);
      panel.style.setProperty('--window-top', `${top}px`);
    });
    bar.addEventListener('lostpointercapture', () => { drag = undefined; });
  }

  function renderProject(index, updateHash = true) {
    activeIndex = (index + indexData.projects.length) % indexData.projects.length;
    const project = indexData.projects[activeIndex];
    shortcuts.forEach((button, buttonIndex) => {
      button.setAttribute('aria-pressed', String(buttonIndex === activeIndex));
    });
    projectButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.projectSelect === project.id));
    });
    title.textContent = project.title;
    currentFolder.textContent = project.title;
    projectWindow.dataset.project = project.id;
    projectPosition.textContent = `${activeIndex + 1} / ${indexData.projects.length}`;

    const paragraphs = project.detailedDescription.split('\n').filter(Boolean)
      .map(line => `<p>${escape(line)}</p>`).join('');
    const technology = project.technologies.map(item => `<li>${escape(item)}</li>`).join('');
    const image = project.image.startsWith('/assets/')
      ? `<img class="project-detail-image" src="../../public${escape(project.image)}" alt="${escape(project.title)}项目画面" loading="lazy">`
      : '';
    const rawDemo = project.demoUrl;
    const demo = rawDemo && (rawDemo.match(/https?:\/\/\S+/)?.[0] || `https://${rawDemo}`);
    const links = [['GitHub', project.githubUrl], ['Gitee', project.giteeUrl], ['演示', demo]]
      .filter(([, url]) => url)
      .map(([label, url]) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`)
      .join('');

    detail.innerHTML = `<div class="project-detail-meta"><span>${escape(project.category)}</span><span>${project.status === 'in-progress' ? '进行中' : '已完成'}</span></div>
      <p class="project-summary">${escape(project.description)}</p><ul class="project-technologies">${technology}</ul>
      ${image}<div class="project-description">${paragraphs}</div><nav class="project-links" aria-label="项目链接">${links}</nav>`;
    if (updateHash) history.replaceState(null, '', '#project-' + project.id);
  }

  desktop.querySelectorAll('[data-desktop-window]').forEach(makeDraggable);
  computerScreen.addEventListener('click', event => {
    if (!event.target.closest('.start-menu, .taskbar-start')) closeStartMenu();

    if (event.target.closest('.taskbar-start')) {
      const expanded = startButton.getAttribute('aria-expanded') === 'true';
      startMenu.hidden = expanded;
      startButton.setAttribute('aria-expanded', String(!expanded));
      return;
    }

    const startApp = event.target.closest('[data-start-window]');
    if (startApp) {
      closeStartMenu();
      openWindow(startApp.dataset.startWindow, false);
      return;
    }

    if (event.target.closest('.taskbar-search')) {
      closeStartMenu();
      openWindow('projects', false);
      explorerSearch.focus({ preventScroll: true });
      return;
    }

    const projectButton = event.target.closest('[data-project-select]');
    if (projectButton) {
      const index = indexData.projects.findIndex(project => project.id === projectButton.dataset.projectSelect);
      if (index < 0) return;
      renderProject(index);
      openWindow('projects', false);
      return;
    }

    const openButton = event.target.closest('[data-window-open]');
    if (openButton) {
      openWindow(openButton.dataset.windowOpen);
      return;
    }

    const minimizeButton = event.target.closest('[data-window-minimize]');
    if (minimizeButton) {
      const name = minimizeButton.dataset.windowMinimize;
      hideWindow(name, `已最小化${name === 'projects' ? '项目' : '终端'}`);
      return;
    }

    const closeButton = event.target.closest('[data-window-close]');
    if (closeButton) {
      const name = closeButton.dataset.windowClose;
      hideWindow(name, `已关闭${name === 'projects' ? '项目' : '终端'}`);
      return;
    }

    const maximizeButton = event.target.closest('[data-window-maximize]');
    if (maximizeButton) {
      const panel = windows.get(maximizeButton.dataset.windowMaximize);
      const maximized = panel.classList.toggle('is-maximized');
      maximizeButton.setAttribute('aria-pressed', String(maximized));
      maximizeButton.setAttribute('aria-label', `${maximized ? '还原' : '最大化'}${panel === projectWindow ? '项目' : '终端'}窗口`);
      bringForward(panel);
      return;
    }

    const restoreButton = event.target.closest('[data-window-restore]');
    if (restoreButton) {
      const name = restoreButton.dataset.windowRestore;
      const panel = windows.get(name);
      if (panel.hidden) openWindow(name);
      else {
        bringForward(panel);
        focusPanel(panel);
      }
    }
  });

  explorerSearch.addEventListener('input', () => {
    const query = explorerSearch.value.trim().toLocaleLowerCase();
    const matches = projectRows.filter(button => {
      const project = indexData.projects.find(entry => entry.id === button.dataset.projectSelect);
      const searchable = [project.title, project.description, project.detailedDescription, project.category, ...project.technologies]
        .join(' ')
        .toLocaleLowerCase();
      const visible = !query || searchable.includes(query);
      button.hidden = !visible;
      return visible;
    });
    emptySearch.hidden = matches.length > 0;
    const selectedVisible = matches.some(button => button.dataset.projectSelect === indexData.projects[activeIndex].id);
    if (matches.length && !selectedVisible) {
      const index = indexData.projects.findIndex(project => project.id === matches[0].dataset.projectSelect);
      renderProject(index);
    }
  });

  list.addEventListener('keydown', event => {
    if (!event.target.closest('[data-project-select]')) return;

    const horizontal = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : undefined;
    const mobile = matchMedia('(max-width: 620px)').matches;
    const movement = horizontal ?? (mobile ? undefined : {
      ArrowUp: -2,
      ArrowDown: 2,
    }[event.key]) ?? {
      Home: -activeIndex,
      End: shortcuts.length - activeIndex - 1,
    }[event.key];

    if (movement === undefined) return;
    event.preventDefault();
    const nextIndex = Math.max(0, Math.min(shortcuts.length - 1, activeIndex + movement));
    shortcuts[nextIndex].focus();
    renderProject(nextIndex);
    openWindow('projects', false);
    announce(`已选择 ${indexData.projects[nextIndex].title}，按 Enter 打开项目`);
  });

  terminalForm.addEventListener('submit', event => {
    event.preventDefault();
    const [command, argument] = terminalInput.value.trim().toLowerCase().split(/\s+/, 2);
    const output = new Map([
      ['help', 'help   查看命令\nls     列出项目\nwhoami 查看个人简介\nopen n 打开第 n 个项目'],
      ['ls', indexData.projects.map((project, index) => `${index + 1}  ${project.title}`).join('\n')],
      ['whoami', '晓雨 / CodeRains\n前端、Java 后端与 Android 开发。'],
    ]);

    if (command === 'clear') {
      terminalOutput.textContent = '';
    } else if (command === 'open') {
      const index = Number(argument) - 1;
      if (Number.isInteger(index) && index >= 0 && index < indexData.projects.length) {
        renderProject(index);
        openWindow('projects');
        terminalOutput.textContent = `已在项目窗口打开 ${indexData.projects[index].title}`;
      } else {
        terminalOutput.textContent = '项目序号无效。输入 ls 查看可用项目。';
      }
    } else {
      terminalOutput.textContent = output.get(command) || '没有这个命令。输入 help 查看可用命令。';
    }
    terminalInput.value = '';
  });

  const initialIndex = shortcuts.findIndex(button => `#${button.id}` === location.hash);
  renderProject(initialIndex >= 0 ? initialIndex : 0, false);
  openWindow('projects', false);

  const clock = document.querySelector('.desktop-clock');
  function updateClock() {
    clock.textContent = new Intl.DateTimeFormat('zh-CN', { hour: '2-digit', minute: '2-digit' }).format(new Date());
  }
  updateClock();
  setInterval(updateClock, 60_000);
}

function setupBookshelf() {
  const list = document.getElementById('articles-list');
  const scene = document.getElementById('reading-lamp-scene');
  const room = document.getElementById('reading-room');
  if (!list || !scene || !room) return;
  const cover = document.getElementById('book-cover');
  const coverTitle = document.getElementById('book-cover-title');
  const coverDate = document.getElementById('book-cover-date');
  const bookTitle = document.getElementById('book-title');
  const publishDate = document.getElementById('book-publish-date');
  const reader = document.getElementById('article-reader-content');
  const excerptNote = document.getElementById('article-current-excerpt');
  const wordCount = document.getElementById('article-word-count');
  const readingTime = document.getElementById('article-reading-time');
  const readingProgress = document.getElementById('article-progress');
  const readingProgressText = document.getElementById('article-progress-text');
  const pageCount = document.getElementById('article-page-count');
  const previousPage = document.getElementById('article-page-previous');
  const nextPage = document.getElementById('article-page-next');
  const articles = [...pixelContent.articles].sort((a, b) => b.publishDate.localeCompare(a.publishDate));
  const books = [...list.querySelectorAll('[data-article-select]')];
  const entryById = new Map(articles.map(entry => [entry.id, entry]));
  const count = document.getElementById('book-count');
  const lightSpill = document.getElementById('reading-light-spill');
  const lightContext = lightSpill.getContext('2d');
  let current, page, light, near = false, started = false, generation = 0;
  let beamPointerId = null;
  let roomLightFrame = 0;
  let roomLightPosition = { x: 0.51, y: 0.1 };
  let activeFlight;
  let activeFlightElement;
  let activeFlightOrigin;
  let articlePages = [];
  let activePage = 0;
  const measurement = document.createElement('div');
  measurement.className = 'book-page-body pagination-measure';
  measurement.setAttribute('aria-hidden', 'true');
  document.body.append(measurement);

  function drawRoomLight() {
    if (!lightContext) return;
    const bounds = room.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const pixelSize = 8;
    const width = Math.max(1, Math.ceil(bounds.width / pixelSize));
    const height = Math.max(1, Math.ceil(bounds.height / pixelSize));
    if (lightSpill.width !== width || lightSpill.height !== height) {
      lightSpill.width = width;
      lightSpill.height = height;
    }
    lightContext.clearRect(0, 0, width, height);

    const sourceX = roomLightPosition.x * width;
    const sourceY = roomLightPosition.y * height;
    const radiusX = width * 1.02;
    const radiusY = height * 1.05;
    const orderedDither = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ];
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const dx = (x + 0.5 - sourceX) / radiusX;
        const dy = (y + 0.5 - sourceY) / radiusY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const strength = distance < 0.78 ? 1
          : distance < 0.98 ? 0.78
            : distance < 1.16 ? 0.54
              : distance < 1.34 ? 0.3
                : distance < 1.48 ? 0.12
                  : 0;
        const dither = orderedDither[y % 4][x % 4] / 16;
        if (strength === 0 || (strength < 1 && strength <= dither)) continue;
        lightContext.fillStyle = 'rgba(255, 255, 255, .96)';
        lightContext.fillRect(x, y, 1, 1);
      }
    }
  }

  function scheduleRoomLight() {
    if (roomLightFrame) return;
    roomLightFrame = requestAnimationFrame(() => {
      roomLightFrame = 0;
      drawRoomLight();
    });
  }

  function alignRoomLightWithLamp() {
    const roomBounds = room.getBoundingClientRect();
    const lampBounds = scene.getBoundingClientRect();
    if (!roomBounds.width || !roomBounds.height || !lampBounds.width || !lampBounds.height) return;
    roomLightPosition = {
      x: (lampBounds.left + lampBounds.width / 2 - roomBounds.left) / roomBounds.width,
      y: (lampBounds.top + lampBounds.height * 0.08 - roomBounds.top) / roomBounds.height,
    };
    scheduleRoomLight();
  }

  function moveRoomLight(event) {
    const bounds = scene.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    roomLightPosition = { x, y };
    scheduleRoomLight();
  }

  new ResizeObserver(alignRoomLightWithLamp).observe(room);
  alignRoomLightWithLamp();

  scene.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.target.closest('.webgl-canvas')) return;
    beamPointerId = event.pointerId;
    moveRoomLight(event);
  }, true);
  window.addEventListener('pointermove', event => {
    if (event.pointerId === beamPointerId) moveRoomLight(event);
  }, { passive: true });
  const releaseBeam = event => {
    if (event.pointerId === beamPointerId) beamPointerId = null;
  };
  window.addEventListener('pointerup', releaseBeam);
  window.addEventListener('pointercancel', releaseBeam);

  function cancelBookFlight() {
    activeFlight?.cancel();
    activeFlightElement?.remove();
    activeFlightOrigin?.classList.remove('is-pulling');
    activeFlight = undefined;
    activeFlightElement = undefined;
    activeFlightOrigin = undefined;
  }

  function update() {
    page = {
      title: current?.title || '从书柜选一本',
      reduced: reduced.matches,
      onPowerChange: enabled => room.classList.toggle('light-off', !enabled),
    };
    const canvas = scene.querySelector('.webgl-canvas');
    if (canvas) {
      const selectedArticle = current ? `当前文章是《${current.title}》。` : '当前没有打开文章。';
      canvas.setAttribute('aria-label', `拖动阅读台灯，让方格光域照亮书柜、整本书和阅读区域。${selectedArticle}`);
    }
    light?.update(page);
  }

  function setArticleSummary(text) {
    excerptNote.textContent = text;
  }

  function updateReadingProgress() {
    const pageTotal = articlePages.length;
    const progress = pageTotal ? Math.round(((activePage + 1) / pageTotal) * 100) : 0;
    readingProgress.value = progress;
    readingProgressText.textContent = `${progress}%`;
    pageCount.value = pageTotal ? `${activePage + 1} / ${pageTotal} 页` : '抽出文章后显示页码';
    previousPage.disabled = !pageTotal || activePage === 0;
    nextPage.disabled = !pageTotal || activePage >= pageTotal - 1;
  }

  function sliceTextRange(source, startOffset, endOffset) {
    const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    if (!textNodes.length) return source.cloneNode(true);

    function pointAt(offset, isStart) {
      let consumed = 0;
      for (let index = 0; index < textNodes.length; index++) {
        const node = textNodes[index];
        const end = consumed + node.textContent.length;
        if (offset < end || (!isStart && offset === end) || index === textNodes.length - 1) {
          return [node, Math.max(0, Math.min(node.textContent.length, offset - consumed))];
        }
        consumed = end;
      }
      const last = textNodes.at(-1);
      return [last, last.textContent.length];
    }

    const range = document.createRange();
    const [startNode, start] = pointAt(startOffset, true);
    const [endNode, end] = pointAt(endOffset, false);
    range.setStart(startNode, start);
    range.setEnd(endNode, end);
    const piece = source.cloneNode(false);
    piece.append(range.cloneContents());
    return piece;
  }

  function canSplitForPagination(source) {
    return source.nodeType === Node.ELEMENT_NODE
      && ['P', 'BLOCKQUOTE', 'LI', 'DIV', 'PRE'].includes(source.tagName)
      && !source.querySelector('img')
      && source.textContent.trim().length > 1;
  }

  function paginateContent(staging) {
    const pages = [[]];
    measurement.style.width = `${reader.clientWidth}px`;
    measurement.style.height = `${reader.clientHeight}px`;
    measurement.replaceChildren();
    let pageNodes = pages[0];

    function fits() {
      return measurement.scrollHeight <= measurement.clientHeight + 2;
    }

    function nextPage() {
      pages.push([]);
      pageNodes = pages.at(-1);
      measurement.replaceChildren();
    }

    function splitOversizedBlock(source) {
      const text = source.textContent;
      let start = 0;
      while (start < text.length) {
        let low = start + 1;
        let high = text.length;
        let end = start;
        while (low <= high) {
          const middle = Math.floor((low + high) / 2);
          const candidate = sliceTextRange(source, start, middle);
          measurement.replaceChildren(candidate);
          if (fits()) {
            end = middle;
            low = middle + 1;
          } else {
            high = middle - 1;
          }
        }

        if (end < text.length) {
          let naturalBreak = end;
          const minimumBreak = start + Math.floor((end - start) * 0.7);
          while (naturalBreak > minimumBreak && !/[。！？；，、,.!?;:\s]/u.test(text[naturalBreak - 1])) naturalBreak--;
          if (naturalBreak > start) end = naturalBreak;
        }
        if (end <= start) end = Math.min(start + 1, text.length);

        const piece = sliceTextRange(source, start, end);
        measurement.replaceChildren(piece);
        pageNodes.push(piece);
        start = end;
        if (start < text.length) nextPage();
      }
    }

    for (const source of staging.childNodes) {
      let candidate = source.cloneNode(true);
      measurement.append(candidate);
      if (fits()) {
        pageNodes.push(candidate);
        continue;
      }

      candidate.remove();
      if (pageNodes.length) nextPage();
      candidate = source.cloneNode(true);
      measurement.append(candidate);
      if (fits()) {
        pageNodes.push(candidate);
        continue;
      }

      candidate.remove();
      if (canSplitForPagination(source)) {
        splitOversizedBlock(source);
        continue;
      }

      candidate = source.cloneNode(true);
      measurement.append(candidate);
      pageNodes.push(candidate);
    }

    measurement.replaceChildren();
    return pages.filter(pageNodes => pageNodes.length);
  }

  function showPage(index, direction = 'next', animate = true) {
    if (!articlePages.length) return;
    activePage = Math.max(0, Math.min(articlePages.length - 1, index));
    reader.replaceChildren(...articlePages[activePage].map(node => node.cloneNode(true)));
    reader.dataset.state = 'ready';
    updateReadingProgress();
    if (animate && !reduced.matches) {
      const sign = direction === 'next' ? -1 : 1;
      reader.animate([
        { opacity: 0.4, transform: `perspective(1400px) rotateY(${sign * 5}deg) translateX(${sign * 12}px)` },
        { opacity: 1, transform: 'perspective(1400px) rotateY(0) translateX(0)' },
      ], { duration: 360, easing: 'cubic-bezier(.2,.72,.24,1)' });
    }
  }

  async function loadBook(entry, request, resumePage = 0) {
    reader.dataset.state = 'loading';
    reader.innerHTML = '<p class="book-loading">正在把文章放到书页上…</p>';
    try {
      const article = await readArticle(entry);
      if (generation !== request) return;
      const staging = document.createElement('div');
      appendArticleContent(article, staging, entry);
      await Promise.all([...staging.querySelectorAll('img')].map(image => image.decode().catch(() => undefined)));
      await document.fonts.ready;
      if (generation !== request) return;

      const characterCount = [...staging.textContent].filter(character => !/\s/u.test(character)).length;
      articlePages = paginateContent(staging);
      activePage = Math.min(resumePage, Math.max(0, articlePages.length - 1));
      wordCount.textContent = `${characterCount.toLocaleString('zh-CN')} 字`;
      readingTime.textContent = `${Math.max(1, Math.ceil(characterCount / 450))} 分钟`;
      showPage(activePage, 'next', false);
    } catch {
      if (generation !== request) return;
      articlePages = [];
      reader.dataset.state = 'error';
      reader.innerHTML = '<p>暂时读不到正文。可以合上这本，再重新抽取一次。</p>';
      updateReadingProgress();
    }
  }

  async function selectBook(button, animate = true) {
    const request = ++generation;
    cancelBookFlight();
    current = entryById.get(button.dataset.articleSelect);
    if (!current) return;
    books.forEach(book => book.setAttribute('aria-pressed', String(book === button)));
    room.dataset.book = animate && !reduced.matches ? 'opening' : 'open';
    coverTitle.textContent = current.title;
    coverDate.textContent = current.publishDate;
    bookTitle.textContent = current.title;
    publishDate.dateTime = current.publishDate;
    publishDate.textContent = current.publishDate;
    articlePages = [];
    activePage = 0;
    reader.innerHTML = '<p class="book-loading">正在把文章放到书页上…</p>';
    readingProgress.value = 0;
    readingProgressText.textContent = '0%';
    pageCount.value = '正在排版';
    previousPage.disabled = true;
    nextPage.disabled = true;
    setArticleSummary(current.subtitle);
    wordCount.textContent = '统计中';
    readingTime.textContent = '统计中';
    update();
    history.replaceState(null, '', '#article-' + current.id);

    let flight;
    if (animate && !reduced.matches) {
      const start = button.getBoundingClientRect();
      const end = cover.getBoundingClientRect();
      flight = button.cloneNode(true);
      flight.removeAttribute('id');
      flight.removeAttribute('aria-pressed');
      flight.removeAttribute('role');
      flight.setAttribute('aria-hidden', 'true');
      flight.tabIndex = -1;
      flight.classList.add('book-flight');
      Object.assign(flight.style, {
        position: 'fixed', left: `${start.left}px`, top: `${start.top}px`,
        width: `${start.width}px`, height: `${start.height}px`, margin: '0',
      });
      document.body.append(flight);
      button.classList.add('is-pulling');
      activeFlightOrigin = button;
      activeFlightElement = flight;
      const x = end.left + end.width * .42 - (start.left + start.width / 2);
      const y = end.top + end.height * .45 - (start.top + start.height / 2);
      const animation = flight.animate([
        { offset: 0, transform: 'translate3d(0, 0, 0) scale(1) rotateY(0deg)', easing: 'cubic-bezier(.28,.7,.3,1)' },
        { offset: .2, transform: 'translate3d(34px, 0, 0) scale(1.03) rotateY(-72deg)', easing: 'cubic-bezier(.24,.72,.22,1)' },
        { offset: .38, transform: 'translate3d(51px, -15px, 0) scale(.9) rotateY(-8deg)', easing: 'cubic-bezier(.2,.8,.2,1)' },
        { offset: 1, transform: `translate3d(${x}px, ${y}px, 0) scale(.48) rotateY(-24deg)` },
      ], { duration: 920, fill: 'forwards' });
      activeFlight = animation;
      try { await animation.finished; } catch { /* A newer book selection can cancel this transition. */ }
      flight.remove();
      button.classList.remove('is-pulling');
      if (activeFlight === animation) {
        activeFlight = undefined;
        activeFlightElement = undefined;
        activeFlightOrigin = undefined;
      }
      if (generation !== request) return;
      room.dataset.book = 'open';
    }
    void loadBook(current, request);
  }

  books.forEach(button => button.addEventListener('click', () => selectBook(button)));
  previousPage.addEventListener('click', () => showPage(activePage - 1, 'previous'));
  nextPage.addEventListener('click', () => showPage(activePage + 1, 'next'));
  reader.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' && activePage > 0) {
      event.preventDefault();
      showPage(activePage - 1, 'previous');
    }
    if (event.key === 'ArrowRight' && activePage < articlePages.length - 1) {
      event.preventDefault();
      showPage(activePage + 1, 'next');
    }
  });
  document.querySelector('[data-close-book]').addEventListener('click', () => {
    generation++;
    cancelBookFlight();
    current = undefined;
    articlePages = [];
    activePage = 0;
    books.forEach(book => book.setAttribute('aria-pressed', 'false'));
    room.dataset.book = 'closed';
    coverTitle.textContent = '从书柜里选一本';
    coverDate.textContent = '文章会在灯下展开';
    bookTitle.textContent = '选一本文章';
    publishDate.textContent = '';
    publishDate.removeAttribute('datetime');
    reader.replaceChildren(Object.assign(document.createElement('p'), {
      className: 'book-empty', textContent: '书页将在抽出后展开。',
    }));
    reader.dataset.state = 'empty';
    readingProgress.value = 0;
    readingProgressText.textContent = '0%';
    pageCount.value = '抽出文章后显示页码';
    previousPage.disabled = true;
    nextPage.disabled = true;
    setArticleSummary('抽出一本文章后，这里会显示简介和预计阅读时间。');
    wordCount.textContent = '—';
    readingTime.textContent = '—';
    update();
    history.replaceState(null, '', '#articles');
    count.textContent = `${books.length} 本`;
  });

  const initialBook = books.find(book => '#' + book.id === location.hash);
  if (initialBook) void selectBook(initialBook, false);
  else setArticleSummary('抽出一本文章后，这里会显示简介和预计阅读时间。');

  window.addEventListener('resize', () => {
    if (!current) return;
    const request = ++generation;
    void loadBook(current, request, activePage);
  }, { passive: true });

  new IntersectionObserver(async ([entry]) => {
    near = entry.isIntersecting;
    if (!near || started) return;
    started = true;
    try {
      const { mountLamp } = await import('./references/light/reader-light.js?v=3');
      light = mountLamp(scene, page);
      requestAnimationFrame(update);
    } catch (error) {
      console.error('阅读台灯无法加载。', error);
      scene.parentElement.querySelector('.lamp-fallback p').textContent = '台灯无法启动，文章书页仍可正常阅读。';
    }
  }, { rootMargin: '150px' }).observe(room);
  reduced.addEventListener('change', update);
}

function setupSkyAndGlobe() {
  const sky = document.querySelector('[data-weather]');
  const weather = window.createWeather(sky);
  weather.set({ code: 61, isDay: true, windSpeed: 10, windDir: 270 });
  new IntersectionObserver(([entry]) => weather.setActive(entry.isIntersecting)).observe(sky);

  const canvas = document.querySelector('.guest-globe canvas');
  const globe = window.createGlobe(canvas);
  globe.look(27, 109);
  new IntersectionObserver(([entry]) => globe.setActive(entry.isIntersecting)).observe(canvas);
}

setupArrival();
if (document.getElementById('desktop-workspace')) setupMonitor();
if (document.getElementById('reading-room')) setupBookshelf();
setupSkyAndGlobe();
