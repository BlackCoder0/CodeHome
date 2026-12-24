const projects = [
  { name: 'bilibili-vue', type: 'Vue / 前后端分离', description: '弹幕视频站前端，包含视频播放、弹幕轨道、用户登录和 API 连接。', image: '../../public/assets/project/bilibili_vue.webp', links: [['GitHub', 'https://github.com/BlackCoder0/bilibili_vue']] },
  { name: 'bilibili-web', type: 'Spring Boot / 后端', description: '弹幕视频站后端，为用户、视频、评论和弹幕提供数据接口。', image: '../../public/assets/project/bilibili_vue.webp', links: [['GitHub', 'https://github.com/BlackCoder0/bilibili_web']] },
  { name: 'myDiary', type: 'Android / Java', description: '借鉴《你的名字》的 Android 日记应用，支持地图位置记录。', image: '../../public/assets/project/mydiary.webp', links: [['GitHub', 'https://github.com/BlackCoder0/myDiary'], ['演示', 'https://www.bilibili.com/video/BV1wdEYzfEYd/']] },
  { name: 'student-system', type: 'Java / MVC', description: '用于学生、教师和课程管理的 Java Web 课程设计。', image: '../../public/assets/project/stusym.webp', links: [['GitHub', 'https://github.com/BlackCoder0/Wuyi_StuSym']] },
  { name: 'arkpoints', type: 'HTML / Canvas', description: '从《明日方舟》官方网站的粒子效果获得灵感制作的交互模拟。', image: '../../public/assets/project/arkpoints.png', links: [['网站', 'https://arkpoints.top'], ['GitHub', 'https://github.com/BlackCoder0/Arknights-FlowingPoints']] },
  { name: 'MadokaRunes', type: 'Vue 3 / Vite', description: '《魔法少女小圆》同人地图及字体小工具。', image: '../../public/assets/project/MadokaRunes.png', links: [['网站', 'https://madorunes.cn'], ['GitHub', 'https://github.com/BlackCoder0/Madoka-Runes']] },
  { name: 'CodeHome', type: 'Next.js / Three.js', description: '正在重构的个人网站，记录项目、文章与日常兴趣。', image: '../../public/assets/logo/正方形.webp', links: [['网站', 'https://coderains.cn'], ['GitHub', 'https://github.com/BlackCoder0/CodeHome']] },
];

const articles = typeof pixelContent !== 'undefined' ? pixelContent.articles : [];
const desktop = document.querySelector('.windows-desktop');
const explorer = document.querySelector('#explorer-window');
const fileGrid = document.querySelector('#file-grid');
const previewCard = document.querySelector('#project-preview');
const selectionStatus = document.querySelector('#selection-status');
const taskItem = document.querySelector('#task-item');
const taskLabel = document.querySelector('#task-label');
const taskWindowList = document.querySelector('#task-window-list');
const startMenu = document.querySelector('#start-menu');
const monitorOsd = document.querySelector('#monitor-osd');
const computer = document.querySelector('.crt-computer');

let activeFiles = [];
let activeFileIndex = 0;
let windowIsMinimized = false;
let activeFolder = 'projects';
let activeFolderTitle = '项目';
let activeUtilityApp = null;
let articleDetailPages = [];
let articleDetailIndex = 0;
let folderHistory = [];
let folderHistoryIndex = -1;
let activeArticle;
let articlePages = [];
let activePage = 0;
let articleRequest = 0;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const bookshelf = document.querySelector('#bookshelf');
const openBook = document.querySelector('#open-book');
const openTitle = document.querySelector('#open-book-title');
const openSubtitle = document.querySelector('#open-book-subtitle');
const bookEdition = document.querySelector('#book-edition');
const bookProgress = document.querySelector('#book-progress');
const pageNumber = document.querySelector('#page-number');
const pageCaption = document.querySelector('#page-caption');
const bookCover = document.querySelector('#book-cover');
bookCover.addEventListener('error', () => { bookCover.hidden = true; });
const bookCopy = document.querySelector('#book-copy');
const bookLocation = document.querySelector('#book-location');
const previousPage = document.querySelector('[data-book-page="prev"]');
const nextPage = document.querySelector('[data-book-page="next"]');
let activeBookCategory = 'all';

// The shelf and the spread share the same room, restored from Canvas 05.
const readerShell = document.createElement('section');
readerShell.className = 'reader-shell';
readerShell.setAttribute('aria-label', '文章阅读');
readerShell.innerHTML = '<header class="reader-toolbar"><span>灯下阅读</span><button type="button">合上放回书架 ×</button></header>';
openBook.before(readerShell);
readerShell.append(openBook);
let readerOrigin;
let readerClosing = false;
function scrollToReader() {
  let host = window;
  try { if (window.frameElement) host = parent; } catch {}
  const frame = window.frameElement?.getBoundingClientRect();
  const nav = host === window ? 0 : host.document.querySelector('.masthead')?.offsetHeight || 0;
  const top = host.scrollY + (frame?.top || 0) + readerShell.getBoundingClientRect().top - nav - 12;
  host.scrollTo({top, behavior:'instant'});
}
async function closeReader() {
  if (readerClosing || !readerShell.open) return;
  readerClosing = true;
  ++articleRequest;
  await window.siteMotion.to(openBook, readerOrigin);
  readerShell.open = false;
  readerOrigin?.classList.remove('is-pulling');
  readerOrigin?.setAttribute('aria-pressed', 'false');
  openBook.dataset.state = 'closed';
  openTitle.textContent = '从书架选一篇文章';
  openSubtitle.textContent = '书会在这里展开';
  bookCover.hidden = true;
  bookCopy.innerHTML = '<p>挑一本书，慢慢读。</p>';
  bookProgress.textContent = '等待选书';
  bookLocation.textContent = '';
  previousPage.disabled = nextPage.disabled = true;
  readerShell.querySelector('button').disabled = true;
  history.replaceState(null, '', '#article-zone');
  if (window.parent !== window) window.parent.postMessage({ type: 'coderains-reader-close' }, location.origin);
  readerOrigin?.focus({ preventScroll: true });
  readerClosing = false;
}
readerShell.querySelector('button').disabled = true;
readerShell.querySelector('button').addEventListener('click', closeReader);
window.addEventListener('sceneviewportchange', scheduleBookLayout);


function selectFile(index) {
  const file = activeFiles[index];
  if (!file) return;
  activeFileIndex = index;
  fileGrid.querySelectorAll('[data-file-index]').forEach((item, itemIndex) => item.setAttribute('aria-selected', String(itemIndex === index)));
  selectionStatus.textContent = file.name + '　' + file.type;
  previewCard.replaceChildren();
  if (file.image) {
    const image = document.createElement('img');
    image.src = file.image;
    image.alt = '';
    image.loading = 'lazy';
    previewCard.append(image);
  }
  const heading = document.createElement('b');
  heading.textContent = file.name;
  const description = document.createElement('p');
  description.textContent = file.description;
  previewCard.append(heading, description);
  if (file.links?.length) {
    const links = document.createElement('div');
    links.className = 'preview-links';
    file.links.forEach(([label, url]) => {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label;
      links.append(link);
    });
    previewCard.append(links);
  }
  document.querySelector('#osd-project').textContent = String(index + 1).padStart(2, '0') + ' / ' + String(activeFiles.length).padStart(2, '0');
}

function renderFiles(folder) {
  activeFolder = folder;
  explorer.dataset.projectDetail = 'false';
  explorer.dataset.articleDetail = 'false';
  document.querySelector('#project-detail-view').hidden = true;
  document.querySelector('#article-detail-view').hidden = true;
  activeFileIndex = 0;
  const folderNames = {
    computer: ['此电脑', '位置', [{ name: '项目作品', type: '文件夹', description: '浏览个人项目与作品。', folder: 'projects' }, { name: '我的文档', type: '文件夹', description: '查看文章存档。', folder: 'notes' }, { name: '系统信息', type: '系统位置', description: '查看这台电脑的信息。', folder: 'about' }], '此电脑'],
    projects: ['项目', '项目作品', projects, '项目作品'],
    notes: ['文章', '我的文档', articles.map((entry) => ({
      name: entry.title,
      type: entry.publishDate.slice(0, 7) + ' / ' + entry.category,
      description: entry.subtitle,
      article: entry,
    })), '我的文档'],
    about: ['关于这台电脑', '系统信息', [{
      name: 'CodeRains-PC',
      type: 'Windows · 本地工作站',
      description: '一间安静的个人工作室，装着正在做的项目和写下来的文章。',
    }], '系统信息'],
  };
  const [title, paneName, files, pathName] = folderNames[folder] ?? folderNames.projects;
  activeFiles = files;
  activeFolderTitle = title;
  document.querySelector('#window-title').textContent = title;
  document.querySelector('#address-folder').textContent = pathName;
  document.querySelector('.breadcrumb-separator').hidden = folder === 'computer';
  document.querySelector('#address-folder').hidden = folder === 'computer';
  document.querySelector('#explorer-search').value = '';
  document.querySelector('#explorer-search').placeholder = '搜索 ' + pathName;
  document.querySelector('#pane-title').textContent = paneName;
  taskLabel.textContent = title;
  document.querySelector('#file-count').textContent = files.length + ' 个对象';
  syncFolderNavigation();
  fileGrid.replaceChildren();

  files.forEach((file, index) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'file-row';
    row.setAttribute('role', 'option');
    row.setAttribute('aria-selected', 'false');
    row.dataset.fileIndex = String(index);
    const glyph = document.createElement('span');
    glyph.className = 'file-row-glyph';
    glyph.setAttribute('aria-hidden', 'true');
    const name = document.createElement('span');
    name.className = 'file-row-name';
    name.textContent = file.name;
    const kind = document.createElement('span');
    kind.className = 'file-row-type';
    kind.textContent = file.type;
    row.append(glyph, name, kind);
    row.addEventListener('click', () => selectFile(index));
    row.addEventListener('dblclick', () => {
      if (file.folder) {
        openFolder(file.folder);
      } else if (folder === 'projects') {
        openProjectDetails(file);
      } else if (folder === 'notes') {
        openArticleDetails(file.article);
      } else if (file.links?.[0]) {
        window.open(file.links[0][1], '_blank', 'noopener,noreferrer');
      }
    });
    fileGrid.append(row);
  });

  if (files.length) selectFile(0);
  else {
    selectionStatus.textContent = '这里还没有文件';
    previewCard.textContent = '文章会在发布后自动出现在书架和此列表里。';
  }
}

function openFolder(folder) {
  startMenu.hidden = true;
  monitorOsd.hidden = true;
  const wasHidden = explorer.hidden;
  explorer.hidden = false;
  explorerMinimized = false;
  explorer.classList.remove('minimized');
  taskItem.hidden = false;
  taskItem.classList.add('active');
  taskWindowList.querySelectorAll('[data-task-app]').forEach((button) => button.classList.remove('active'));
  windowIsMinimized = false;
  if (folderHistory[folderHistoryIndex] !== folder) {
    folderHistory = folderHistory.slice(0, folderHistoryIndex + 1);
    folderHistory.push(folder);
    folderHistoryIndex = folderHistory.length - 1;
  }
  document.querySelectorAll('.desktop-icon').forEach((icon) => icon.classList.toggle('selected', icon.dataset.folder === folder));
  renderFiles(folder);
  constrainDesktopWindow(explorer);
  if (wasHidden) window.siteMotion.from(explorer, document.querySelector('.desktop-icon[data-folder="' + folder + '"]'));
}

function moveInFolderHistory(direction) {
  const nextIndex = folderHistoryIndex + direction;
  if (nextIndex < 0) {
    folderHistoryIndex = -1;
    explorer.hidden = true;
    explorerMinimized = true;
    taskItem.hidden = false;
    return;
  }
  if (nextIndex >= folderHistory.length) return;
  folderHistoryIndex = nextIndex;
  explorer.hidden = false;
  explorerMinimized = false;
  taskItem.hidden = false;
  windowIsMinimized = false;
  renderFiles(folderHistory[folderHistoryIndex]);
}

function stepProject(direction) {
  if (explorer.hidden || !activeFiles.length) {
    openFolder('projects');
    return;
  }
  selectFile((activeFileIndex + direction + activeFiles.length) % activeFiles.length);
}

document.querySelectorAll('.desktop-icon[data-folder]').forEach((icon) => {
  icon.addEventListener('click', () => {
    document.querySelectorAll('.desktop-icon').forEach((item) => item.classList.remove('selected'));
    icon.classList.add('selected');
  });
  icon.addEventListener('dblclick', () => openFolder(icon.dataset.folder));
  icon.addEventListener('keydown', (event) => { if (event.key === 'Enter') openFolder(icon.dataset.folder); });
});

desktop.addEventListener('click', (event) => {
  if (!event.target.closest('.desktop-icon, .explorer-window, .utility-window, .start-menu, .taskbar, .monitor-osd')) {
    document.querySelectorAll('.desktop-icon').forEach((item) => item.classList.remove('selected'));
  }
});

document.querySelector('#start-button').addEventListener('click', () => {
  startMenu.hidden = !startMenu.hidden;
  monitorOsd.hidden = true;
});

document.querySelectorAll('[data-start-folder], [data-open-folder]').forEach((button) => {
  button.addEventListener('click', () => openFolder(button.dataset.startFolder ?? button.dataset.openFolder));
});

document.querySelectorAll('.window-actions button').forEach((button, index) => {
  button.addEventListener('click', async () => {
    if (index === 0) {
      if (!await window.siteMotion.to(explorer, taskItem)) return;
      explorer.hidden = true;
      explorerMinimized = true;
    } else if (index === 1) {
      toggleDesktopWindow(explorer);
    } else {
      if (!await window.siteMotion.to(explorer, document.querySelector('.desktop-icon[data-folder]'))) return;
      explorer.hidden = true;
      taskItem.hidden = true;
      explorerMinimized = false;
    }
  });
});

taskItem.addEventListener('click', async () => {
  const restore = explorerMinimized || explorer.hidden;
  if (!restore && !await window.siteMotion.to(explorer, taskItem)) return;
  explorer.hidden = !restore;
  if (restore) window.siteMotion.from(explorer, taskItem);
  explorerMinimized = !restore;
  taskItem.classList.toggle('active', restore);
  if (restore) taskWindowList.querySelectorAll('[data-task-app]').forEach((button) => button.classList.remove('active'));
  startMenu.hidden = true;
});

document.querySelector('#toolbar-back').addEventListener('click', () => {
  moveInFolderHistory(-1);
});
document.querySelector('#toolbar-forward').addEventListener('click', () => moveInFolderHistory(1));
document.querySelector('#toolbar-up').addEventListener('click', () => openFolder('computer'));
document.querySelector('#view-button').addEventListener('click', (event) => {
  const useDetails = fileGrid.dataset.view !== 'details';
  fileGrid.dataset.view = useDetails ? 'details' : 'icons';
  event.currentTarget.textContent = useDetails ? '☷' : '▦';
  event.currentTarget.setAttribute('aria-label', useDetails ? '切换为图标视图' : '切换为详细信息视图');
});

document.querySelector('[data-monitor-action="menu"]').addEventListener('click', () => {
  monitorOsd.hidden = !monitorOsd.hidden;
  startMenu.hidden = true;
});

document.querySelector('[data-monitor-action="select"]').addEventListener('click', () => {
  if (explorer.hidden) openFolder('projects');
  else if (activeFiles[activeFileIndex]?.article) {
    const book = bookshelf.querySelector('[data-article-id="' + CSS.escape(activeFiles[activeFileIndex].article.id) + '"]');
    if (book) book.click();
  }
});

document.querySelector('[data-monitor-action="previous"]').addEventListener('click', () => stepProject(-1));
document.querySelector('[data-monitor-action="next"]').addEventListener('click', () => stepProject(1));
function keepComputerInView() {
  const bounds = computer.getBoundingClientRect();
  const margin = 24;
  if (bounds.top < margin) window.scrollBy({ top: bounds.top - margin, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  else if (bounds.bottom > window.innerHeight - margin) window.scrollBy({ top: bounds.bottom - window.innerHeight + margin, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
}
document.querySelectorAll('[data-monitor-action="previous"], [data-monitor-action="next"], [data-monitor-action="select"]').forEach((button) => button.addEventListener('click', keepComputerInView));
document.querySelector('[data-monitor-action="power"]').addEventListener('click', () => {
  computer.dataset.power = computer.dataset.power === 'on' ? 'off' : 'on';
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('#start-menu, #start-button')) startMenu.hidden = true;
  if (!event.target.closest('#monitor-osd, [data-monitor-action="menu"]')) monitorOsd.hidden = true;
});

function constrainDesktopWindow(element) {
  if (element.hidden) return;
  const inset = Math.max(12, Math.min(32, Math.round(desktop.clientWidth * .04)));
  const topInset = Math.max(12, Math.min(36, Math.round(desktop.clientHeight * .06)));
  const right = desktop.clientWidth - inset;
  const bottom = desktop.clientHeight - desktop.querySelector('.taskbar').offsetHeight - 10;
  element.style.maxWidth = Math.max(0, right - inset) + 'px';
  element.style.maxHeight = Math.max(0, bottom - topInset) + 'px';
  const maximized = element.classList.contains('maximized');
  element.style.left = Math.max(inset, Math.min(right - element.offsetWidth, maximized ? inset : element.offsetLeft)) + 'px';
  element.style.top = Math.max(topInset, Math.min(bottom - element.offsetHeight, maximized ? topInset : element.offsetTop)) + 'px';
}

function toggleDesktopWindow(element) {
  if (!element.classList.contains('maximized')) {
    element.dataset.restoreLeft = element.style.left;
    element.dataset.restoreTop = element.style.top;
    element.classList.add('maximized');
  } else {
    element.classList.remove('maximized');
    element.style.left = element.dataset.restoreLeft || '';
    element.style.top = element.dataset.restoreTop || '';
  }
  constrainDesktopWindow(element);
}

function makeDesktopWindowDraggable(element, handle) {
  let drag;
  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('button') || element.classList.contains('maximized')) return;
    event.preventDefault();
    const rect = desktop.getBoundingClientRect();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY,
      left: element.offsetLeft, top: element.offsetTop,
      scaleX: rect.width / desktop.offsetWidth, scaleY: rect.height / desktop.offsetHeight };
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    element.style.left = drag.left + (event.clientX - drag.x) / drag.scaleX + 'px';
    element.style.top = drag.top + (event.clientY - drag.y) / drag.scaleY + 'px';
    constrainDesktopWindow(element);
  });
  function finish() { drag = null; }
  handle.addEventListener('pointerup', finish);
  handle.addEventListener('pointercancel', finish);
  handle.addEventListener('lostpointercapture', finish);
  handle.addEventListener('dblclick', (event) => {
    if (!event.target.closest('button')) toggleDesktopWindow(element);
  });
  new ResizeObserver(() => constrainDesktopWindow(element)).observe(element);
}
makeDesktopWindowDraggable(explorer, document.querySelector('.explorer-titlebar'));
new ResizeObserver(() => {
  desktop.querySelectorAll('.explorer-window, .utility-window').forEach(constrainDesktopWindow);
}).observe(desktop);

document.querySelector('#system-clock').textContent = new Intl.DateTimeFormat('zh-CN', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
}).format(new Date());

function renderBooks() {
  bookshelf.replaceChildren();
  const visibleArticles = articles.filter((article) => activeBookCategory === 'all' || article.category === activeBookCategory);
  const columns = window.matchMedia('(max-width: 520px)').matches ? 2 : 4;

  visibleArticles.forEach((article, index) => {
    if (index % columns === 0) {
      const tier = document.createElement('div');
      tier.className = 'shelf-tier';
      bookshelf.append(tier);
    }
    const book = document.createElement('button');
    book.type = 'button';
    book.className = 'shelf-book';
    book.dataset.articleId = article.id;
    book.dataset.category = article.category;
    book.setAttribute('aria-label', '翻开《' + article.title + '》');
    book.setAttribute('aria-pressed', 'false');
    const solid = document.createElement('span');
    solid.className = 'book-solid';
    solid.setAttribute('aria-hidden', 'true');
    const spineFace = document.createElement('span');
    spineFace.className = 'book-face book-face-spine';
    const frontFace = document.createElement('span');
    frontFace.className = 'book-face book-face-cover';
    const coverMark = document.createElement('span');
    coverMark.className = 'cover-mark';
    coverMark.textContent = '▦';
    const coverTitle = document.createElement('span');
    coverTitle.className = 'cover-face-title';
    coverTitle.textContent = article.title;
    const coverMeta = document.createElement('span');
    coverMeta.className = 'cover-face-meta';
    coverMeta.textContent = article.category + ' / ' + article.publishDate.slice(0, 7);
    frontFace.append(coverMark, coverTitle, coverMeta);
    const topFace = document.createElement('span');
    topFace.className = 'book-face book-face-top';
    solid.append(spineFace, frontFace, topFace);
    book.append(solid);
    const spineContent = document.createElement('span');
    spineContent.className = 'spine-content';
    const date = document.createElement('span');
    date.className = 'book-date';
    date.textContent = article.publishDate.slice(0, 7);
    const title = document.createElement('span');
    title.className = 'book-cover-title';
    title.textContent = article.title;
    const category = document.createElement('span');
    category.className = 'book-category';
    category.textContent = article.category;
    spineContent.append(date, title, category);
    book.append(spineContent);
    book.addEventListener('click', () => openArticle(article, book));
    bookshelf.lastElementChild.append(book);
  });
  document.querySelector('#article-count').textContent = String(visibleArticles.length).padStart(2, '0');
}

// Scale the complete shelf, including its frame, labels and books, as one unit.
const shelfViewport = document.querySelector('.bookshelf-viewport');
const shelfCabinet = shelfViewport?.querySelector('.bookshelf-wrap');
if (shelfViewport && shelfCabinet) {
  let shelfLayoutFrame = 0;
  function fitBookshelf() {
    cancelAnimationFrame(shelfLayoutFrame);
    shelfLayoutFrame = requestAnimationFrame(() => {
      const available = shelfViewport.clientWidth;
      if (!available) return;
      const designWidth = window.matchMedia('(max-width: 700px)').matches ? 650 : Math.max(1280, available - 12);
      const scale = Math.min(1, available / (designWidth + 12));
      shelfCabinet.style.width = designWidth + 'px';
      shelfCabinet.style.transform = 'scale(' + scale + ')';
      shelfViewport.style.height = Math.ceil((shelfCabinet.offsetHeight + 12) * scale) + 'px';
    });
  }
  const shelfObserver = new ResizeObserver(fitBookshelf);
  shelfObserver.observe(shelfViewport);
  shelfObserver.observe(shelfCabinet);
}

function safeArticleNode(source, articleUrl, publicRoot) {
  if (source.nodeType === Node.TEXT_NODE) return document.createTextNode(source.data);
  if (source.nodeType !== Node.ELEMENT_NODE) return null;
  const allowed = new Set([
    'P', 'H1', 'H2', 'H3', 'H4', 'BR', 'HR', 'BLOCKQUOTE', 'EM', 'STRONG',
    'SPAN', 'DIV', 'UL', 'OL', 'LI', 'A', 'PRE', 'CODE', 'B', 'I', 'DEL',
    'FIGURE', 'FIGCAPTION', 'IMG',
  ]);
  if (!allowed.has(source.tagName)) return null;
  const element = document.createElement(source.localName);
  if (source.tagName === 'IMG') {
    const imagePath = (source.getAttribute('src') || '').replace(/^(\.\/|\/)+/, '');
    const image = new URL(imagePath, publicRoot);
    if (image.origin !== publicRoot.origin || !image.pathname.startsWith(publicRoot.pathname)) return null;
    element.src = image.href;
    element.alt = source.getAttribute('alt') || '';
    element.loading = 'eager';
    return element;
  }
  if (source.tagName === 'A') {
    try {
      const link = new URL(source.getAttribute('href') || '', articleUrl);
      if (['https:', 'http:', 'mailto:'].includes(link.protocol)) {
        element.href = link.href;
        if (link.protocol !== 'mailto:') {
          element.target = '_blank';
          element.rel = 'noopener noreferrer';
        }
      }
    } catch {
      return null;
    }
  }
  source.childNodes.forEach((child) => {
    const safeChild = safeArticleNode(child, articleUrl, publicRoot);
    if (safeChild) element.append(safeChild);
  });
  return element;
}

function splitLongBlock(block, budget) {
  if (block.textContent.length <= budget) return [block];
  const fragments = [];
  const text = block.textContent.trim();
  const punctuation = /[。！？!?；;，,、]/u;
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  function pointAt(offset) {
    let consumed = 0;
    for (const node of textNodes) {
      if (offset <= consumed + node.length) return [node, offset - consumed];
      consumed += node.length;
    }
    const lastNode = textNodes[textNodes.length - 1];
    return [lastNode, lastNode ? lastNode.length : 0];
  }

  for (let offset = 0; offset < text.length;) {
    const hardEnd = Math.min(offset + budget, text.length);
    let end = hardEnd;
    while (end > offset + Math.floor(budget * 0.66) && !punctuation.test(text[end - 1])) end -= 1;
    if (end === offset + Math.floor(budget * 0.66)) end = hardEnd;
    const fragment = document.createElement(block.tagName.toLowerCase());
    const range = document.createRange();
    const [startNode, startOffset] = pointAt(offset);
    const [endNode, endOffset] = pointAt(end);
    if (startNode && endNode) {
      range.setStart(startNode, startOffset);
      range.setEnd(endNode, endOffset);
      fragment.append(range.cloneContents());
    }
    fragments.push(fragment);
    offset = end;
  }
  return fragments;
}

function makePages(blocks) {
  const narrow = window.matchMedia('(max-width: 620px)').matches;
  const budget = narrow ? 180 : 315;
  const maximumPageCharacters = narrow ? 215 : 365;
  const pages = [];
  let currentPage = [];
  let pageCharacters = 0;
  blocks.forEach((block) => splitLongBlock(block, budget).forEach((piece) => {
    const weight = Math.max(piece.textContent.length, piece.querySelector('img') ? 100 : 0);
    if (currentPage.length && pageCharacters + weight > maximumPageCharacters) {
      pages.push(currentPage);
      currentPage = [];
      pageCharacters = 0;
    }
    currentPage.push(piece);
    pageCharacters += weight;
  }));
  if (currentPage.length) pages.push(currentPage);
  return pages.length ? pages : [[document.createElement('p')]];
}

function collectArticleBlocks(sourceArticle, article, articleUrl, publicRoot) {
  const blocks = [];
  let removedTitle = false;
  function collect(source) {
    if (source.nodeType === Node.TEXT_NODE) {
      const text = source.textContent.trim();
      if (text) {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        blocks.push(paragraph);
      }
      return;
    }
    if (source.nodeType !== Node.ELEMENT_NODE) return;
    if (['H1', 'H2'].includes(source.tagName) && !removedTitle && source.textContent.trim() === article.title.trim()) {
      removedTitle = true;
      return;
    }
    if (source.matches('.subtitle, .article-subtitle')) return;
    if (['ARTICLE', 'SECTION', 'DIV'].includes(source.tagName)) {
      source.childNodes.forEach(collect);
      return;
    }
    const block = safeArticleNode(source, articleUrl, publicRoot);
    if (block) blocks.push(block);
  }
  sourceArticle.childNodes.forEach(collect);
  return makePages(blocks);
}

let bookLayoutVersion = 0;
let bookSourcePages = [];

function fitBookPages(blocks, probe, height) {
  const pending = [...blocks];
  const pages = [];
  let page = [];
  probe.replaceChildren();
  while (pending.length) {
    const block = pending.shift();
    const candidate = block.cloneNode(true);
    probe.append(candidate);
    const measuredHeight = probe.scrollHeight;
    if (measuredHeight > height && page.length) {
      pages.push(page);
      page = [];
      probe.replaceChildren();
      pending.unshift(block);
      continue;
    }
    if (measuredHeight > height && block.textContent.length > 1 && !block.querySelector('img') && block.tagName !== 'IMG') {
      const budget = Math.max(1, Math.min(block.textContent.length - 1,
        Math.floor(block.textContent.length * height / measuredHeight * .85)));
      const pieces = splitLongBlock(block, budget);
      if (pieces.length > 1) {
        probe.replaceChildren();
        pending.unshift(...pieces);
        continue;
      }
    }
    page.push(block);
  }
  if (page.length) pages.push(page);
  return pages;
}

async function sizeBookPages() {
  if (!readerShell.open || !bookSourcePages.length || !articlePages.length) return;
  const version = ++bookLayoutVersion;
  const sourcePages = bookSourcePages;
  const pages = makePages(sourcePages.flat());
  const readingOffset = articlePages.slice(0, activePage).flat()
    .reduce((sum, block) => sum + block.textContent.length, 0);
  const width = bookCopy.clientWidth;
  if (!width) return;
  const probes = pages.map((page) => {
    const probe = bookCopy.cloneNode(false);
    probe.removeAttribute('id');
    probe.removeAttribute('tabindex');
    probe.removeAttribute('aria-live');
    probe.setAttribute('aria-hidden', 'true');
    probe.dataset.bookMeasure = 'true';
    Object.assign(probe.style, {
      position: 'absolute', top: '0', left: '0', visibility: 'hidden',
      pointerEvents: 'none', width: width + 'px', height: 'auto',
      minHeight: '0', maxHeight: 'none', transform: 'none',
    });
    probe.append(...page.map((node) => node.cloneNode(true)));
    bookCopy.parentElement.append(probe);
    return probe;
  });
  try {
    await Promise.all([
      document.fonts.ready,
      ...probes.flatMap((probe) => [...probe.querySelectorAll('img')].map((image) => image.decode().catch(() => undefined))),
    ]);
    if (version !== bookLayoutVersion || sourcePages !== bookSourcePages) return;
    const rightPage = bookCopy.parentElement;
    const style = getComputedStyle(rightPage);
    const pageEdges = ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth']
      .reduce((sum, property) => sum + parseFloat(style[property]), 0);
    const pageChrome = [...rightPage.children]
      .filter((child) => child !== bookCopy && !child.hasAttribute('data-book-measure'))
      .reduce((sum, child) => sum + child.getBoundingClientRect().height, 0);
    const copyStyle = getComputedStyle(bookCopy);
    const height = Math.max(80, bookCopy.clientHeight - parseFloat(copyStyle.paddingTop) - parseFloat(copyStyle.paddingBottom));
    articlePages = fitBookPages(sourcePages.flat(), probes[0], height);
    openBook.style.setProperty('--reader-copy-height', height + 'px');
    openBook.style.setProperty('--reader-spread-height', Math.ceil(height + pageEdges + pageChrome) + 'px');
    let offset = 0;
    const pageIndex = articlePages.findIndex((page) => {
      offset += page.reduce((sum, block) => sum + block.textContent.length, 0);
      return offset > readingOffset;
    });
    showPage(pageIndex < 0 ? articlePages.length - 1 : pageIndex, 'layout');
  } finally {
    probes.forEach((probe) => probe.remove());
  }
}

let bookResizeTimer;
function scheduleBookLayout() {
  clearTimeout(bookResizeTimer);
  bookResizeTimer = setTimeout(sizeBookPages, 120);
}
let bookCopyWidth = 0;
new ResizeObserver(([entry]) => {
  if (Math.abs(entry.contentRect.width - bookCopyWidth) < 1) return;
  bookCopyWidth = entry.contentRect.width;
  scheduleBookLayout();
}).observe(bookCopy);
window.addEventListener('resize', scheduleBookLayout);

function showPage(index, direction) {
  if (!articlePages.length) return;
  activePage = Math.max(0, Math.min(articlePages.length - 1, index));
  bookCopy.replaceChildren(...articlePages[activePage].map((node) => node.cloneNode(true)));
  bookCopy.scrollTop = 0;
  bookProgress.textContent = '第 ' + (activePage + 1) + ' / ' + articlePages.length + ' 页';
  pageNumber.textContent = String(activePage + 1).padStart(2, '0') + ' / ' + String(articlePages.length).padStart(2, '0');
  bookLocation.textContent = activeArticle.title + ' · ' + (activePage + 1) + ' / ' + articlePages.length;
  previousPage.disabled = activePage === 0;
  nextPage.disabled = activePage === articlePages.length - 1;
  openBook.dataset.turn = direction;
  if (!reducedMotion.matches && direction !== 'layout') {
    const sign = direction === 'previous' ? 1 : -1;
    bookCopy.animate([
      { opacity: 0.42, transform: 'perspective(1200px) rotateY(' + sign * 4 + 'deg)' },
      { opacity: 1, transform: 'perspective(1200px) rotateY(0deg)' },
    ], { duration: 340, easing: 'cubic-bezier(.2,.72,.24,1)' });
  }
}

async function loadArticle(article, request) {
  const loading = document.createElement('p');
  loading.className = 'book-loading';
  loading.textContent = '正在把文章放到书页上…';
  bookCopy.replaceChildren(loading);
  bookCopy.dataset.state = 'loading';
  const publicRoot = new URL('../../public/', location.href);
  const articleUrl = new URL(article.htmlPath, publicRoot);
  const response = await fetch(articleUrl);
  if (!response.ok) throw new Error('Article unavailable');
  const documentSource = new DOMParser().parseFromString(await response.text(), 'text/html');
  const sourceArticle = documentSource.querySelector('article');
  if (!sourceArticle) throw new Error('Article body unavailable');
  if (request !== articleRequest) return;
  articlePages = collectArticleBlocks(sourceArticle, article, articleUrl, publicRoot);
  bookSourcePages = articlePages;
  activePage = 0;
  bookCopy.dataset.state = 'ready';
  pageCaption.textContent = (article.tags || []).join(' / ');
  const count = [...sourceArticle.textContent].filter((character) => !/\s/u.test(character)).length;
  bookLocation.textContent = count.toLocaleString('zh-CN') + ' 字 · ' + article.title;
  await sizeBookPages();
  if (request !== articleRequest) return;
  showPage(0, 'next');
  await Promise.all([...bookCopy.querySelectorAll('img')].map((image) => image.decode().catch(() => undefined)));
}

async function openArticle(article, book) {
  const request = ++articleRequest;
  activeArticle = article;
  const routeHash = '#article-' + encodeURIComponent(article.id);
  if (location.hash !== routeHash) history.replaceState(null, '', routeHash);
  if (window.parent !== window) {
    window.parent.postMessage({ type: 'coderains-article-route', hash: routeHash }, location.origin);
  }


  activePage = 0;
  articlePages = [];
  bookSourcePages = [];
  bookLayoutVersion += 1;
  openBook.style.removeProperty('--reader-copy-height');
  openBook.style.removeProperty('--reader-spread-height');
  readerOrigin?.classList.remove('is-pulling');
  readerOrigin = book;
  bookshelf.querySelectorAll('.shelf-book').forEach(item => {
    item.classList.toggle('selected', item === book);
    item.setAttribute('aria-pressed', String(item === book));
  });
  openTitle.textContent = article.title;
  openSubtitle.textContent = article.subtitle;
  bookCover.hidden = true;
  bookCover.removeAttribute('src');
  const thumbnail = article.thumbnail;
  if (thumbnail && thumbnail !== 'undefined') {
    bookCover.alt = '《' + article.title + '》封面';
    bookCover.src = new URL(thumbnail, new URL('../../public/', location.href)).href;
    bookCover.hidden = false;
  }
  bookEdition.textContent = article.category.toUpperCase() + ' / ' + article.publishDate.slice(0, 7);
  readerShell.append(openBook);
  openBook.dataset.state = 'open';
  readerShell.open = true;
  readerShell.querySelector('button').disabled = false;
  scrollToReader();
  book.classList.add('is-pulling');
  window.siteMotion.from(openBook, book);
  openBook.setAttribute('aria-label', '阅读《' + article.title + '》');
  try {
    await loadArticle(article, request);
    if (request === articleRequest) requestAnimationFrame(scrollToReader);
  } catch {
    if (request !== articleRequest) return;
    bookCopy.dataset.state = 'error';
    const message = document.createElement('p');
    message.textContent = '这篇文章暂时打不开。重新抽出书架上的这本书，再试一次。';
    bookCopy.replaceChildren(message);
    bookLocation.textContent = '文章加载失败';
  }
}

function setPage(direction) {
  showPage(activePage + (direction === 'next' ? 1 : -1), direction);
}

previousPage.addEventListener('click', () => setPage('previous'));
nextPage.addEventListener('click', () => setPage('next'));
bookCopy.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' && activePage > 0) setPage('previous');
  if (event.key === 'ArrowRight' && activePage < articlePages.length - 1) setPage('next');
});
renderBooks();
window.matchMedia('(max-width: 520px)').addEventListener('change', renderBooks);
window.matchMedia('(min-width: 521px) and (max-width: 860px)').addEventListener('change', renderBooks);
document.querySelectorAll('[data-book-category]').forEach((button) => button.addEventListener('click', () => {
  activeBookCategory = button.dataset.bookCategory;
  document.querySelectorAll('[data-book-category]').forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
  renderBooks();
}));

function syncFolderNavigation() {
  document.querySelector('#toolbar-back').disabled = folderHistoryIndex <= 0;
  document.querySelector('#toolbar-forward').disabled = folderHistoryIndex < 0 || folderHistoryIndex >= folderHistory.length - 1;
  document.querySelector('#toolbar-up').disabled = activeFolder === 'computer';
}
document.querySelector('#explorer-search').addEventListener('input', (event) => {
  const query = event.currentTarget.value.trim().toLocaleLowerCase();
  const rows = [...fileGrid.querySelectorAll('[data-file-index]')];
  let firstMatch = -1;
  let visibleCount = 0;
  rows.forEach((row) => {
    const matches = row.textContent.toLocaleLowerCase().includes(query);
    row.hidden = !matches;
    if (matches) {
      visibleCount += 1;
      if (firstMatch < 0) firstMatch = Number(row.dataset.fileIndex);
    }
  });
  document.querySelector('#file-count').textContent = query ? visibleCount + ' / ' + activeFiles.length + ' 个对象' : activeFiles.length + ' 个对象';
  if (firstMatch >= 0) selectFile(firstMatch);
});
document.querySelector('#address-root').addEventListener('click', () => openFolder('computer'));





function openProjectDetails(file) {
  if (activeFolder !== 'projects' || !file) return;
  explorer.dataset.projectDetail = 'true';
  explorer.dataset.articleDetail = 'false';
  document.querySelector('#article-detail-view').hidden = true;
  document.querySelector('#window-title').textContent = file.name;
  const content = document.querySelector('#project-detail-content');
  content.replaceChildren();
  if (file.image) {
    const image = document.createElement('img');
    image.src = file.image;
    image.alt = file.name + ' 项目预览图';
    image.className = 'project-detail-image';
    content.append(image);
  }
  const copy = document.createElement('div');
  copy.className = 'project-detail-copy';
  const type = document.createElement('span');
  type.className = 'project-detail-type';
  type.textContent = file.type;
  const title = document.createElement('h2');
  title.textContent = file.name;
  const description = document.createElement('p');
  description.textContent = file.description;
  copy.append(type, title, description);
  if (file.links?.length) {
    const links = document.createElement('div');
    links.className = 'project-detail-links';
    file.links.forEach(([label, url]) => {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label + ' ↗';
      links.append(link);
    });
    copy.append(links);
  }
  content.append(copy);
  document.querySelector('#project-detail-view').hidden = false;
}
document.querySelector('#project-detail-back').addEventListener('click', () => {
  explorer.dataset.projectDetail = 'false';
  document.querySelector('#project-detail-view').hidden = true;
  document.querySelector('#window-title').textContent = activeFolderTitle;
});


async function openArticleDetails(article) {
  if (!article) return;
  const request = ++articleRequest;
  activeArticle = article;
  articleDetailPages = [];
  articleDetailIndex = 0;
  explorer.dataset.projectDetail = 'false';
  explorer.dataset.articleDetail = 'true';
  document.querySelector('#window-title').textContent = article.title;
  const content = document.querySelector('#article-detail-content');
  content.replaceChildren(Object.assign(document.createElement('p'), { textContent: '正在打开文章…' }));
  document.querySelector('#article-detail-view').hidden = false;
  try {
    const publicRoot = new URL('../../public/', location.href);
    const articleUrl = new URL(article.htmlPath, publicRoot);
    const response = await fetch(articleUrl);
    if (!response.ok) throw new Error('文章加载失败');
    const parsed = new DOMParser().parseFromString(await response.text(), 'text/html');
    const sourceArticle = parsed.querySelector('article');
    if (!sourceArticle) throw new Error('文章内容为空');
    if (request !== articleRequest) return;
    articleDetailPages = collectArticleBlocks(sourceArticle, article, articleUrl, publicRoot);
    articleDetailIndex = 0;
    renderArticleDetailPage();
  } catch {
    if (request !== articleRequest) return;
    content.replaceChildren(Object.assign(document.createElement('p'), { textContent: '文章暂时无法载入，请返回列表后重试。' }));
    document.querySelector('#article-detail-page').textContent = '—';
  }
}
function renderArticleDetailPage() {
  const content = document.querySelector('#article-detail-content');
  const page = articleDetailPages[articleDetailIndex] || [];
  const heading = document.createElement('header');
  heading.className = 'article-detail-title';
  const subtitle = document.createElement('p');
  subtitle.textContent = activeArticle.subtitle || '';
  const title = document.createElement('h2');
  title.textContent = activeArticle.title;
  const meta = document.createElement('span');
  meta.textContent = activeArticle.publishDate + ' · ' + activeArticle.category;
  heading.append(meta, title, subtitle);
  const body = document.createElement('div');
  body.className = 'article-detail-page';
  body.replaceChildren(...page.map((node) => node.cloneNode(true)));
  content.replaceChildren(heading, body);
  body.scrollTop = 0;
  document.querySelector('#article-detail-page').textContent = (articleDetailIndex + 1) + ' / ' + articleDetailPages.length;
  document.querySelector('#article-detail-prev').disabled = articleDetailIndex === 0;
  document.querySelector('#article-detail-next').disabled = articleDetailIndex >= articleDetailPages.length - 1;
}
document.querySelector('#article-detail-prev').addEventListener('click', () => {
  if (articleDetailIndex > 0) { articleDetailIndex -= 1; renderArticleDetailPage(); }
});
document.querySelector('#article-detail-next').addEventListener('click', () => {
  if (articleDetailIndex < articleDetailPages.length - 1) { articleDetailIndex += 1; renderArticleDetailPage(); }
});
document.querySelector('#article-detail-back').addEventListener('click', () => {
  explorer.dataset.articleDetail = 'false';
  document.querySelector('#article-detail-view').hidden = true;
  document.querySelector('#window-title').textContent = activeFolderTitle;
});

let utilityWindow = null;
const utilityWindows = new Map();
let utilityWindowZ = 8;
let explorerMinimized = false;
const utilityApps = {
  paint: { title: '画图', icon: '▧' },
  minesweeper: { title: '扫雷', icon: '✹' },
  notepad: { title: '记事本', icon: '▤' },
  calculator: { title: '计算器', icon: '＋' },
  recycle: { title: '回收站', icon: '♻' },
};
function openUtilityApp(name) {
  const app = utilityApps[name];
  if (!app) return;
  if (!utilityWindows.has(name)) createUtilityWindow(name, app);
  utilityWindow = utilityWindows.get(name);
  activeUtilityApp = name;
  startMenu.hidden = true;
  const wasHidden = utilityWindow.hidden;
  utilityWindow.hidden = false;
  utilityWindow.style.zIndex = String(++utilityWindowZ);
  desktop.append(utilityWindow);
  constrainDesktopWindow(utilityWindow);
  if (wasHidden) window.siteMotion.from(utilityWindow, document.querySelector('.desktop-icon[data-app="' + name + '"]'));
  const taskButton = taskWindowList.querySelector('[data-task-app="' + name + '"]');
  taskButton.hidden = false;
  taskButton.classList.add('active');
  taskItem.classList.remove('active');
  taskWindowList.querySelectorAll('[data-task-app]').forEach((button) => button.classList.toggle('active', button === taskButton));
  windowIsMinimized = false;
}
function createUtilityWindow(name, app) {
  const windowElement = document.createElement('section');
  windowElement.className = 'utility-window';
  windowElement.id = 'utility-window-' + name;
  windowElement.setAttribute('aria-label', app.title + '应用窗口');
  windowElement.hidden = true;
  const position = utilityWindows.size;
  windowElement.style.left = (12 + (position % 4) * 5) + '%';
  windowElement.style.top = (10 + (position % 4) * 4) + '%';
  windowElement.style.zIndex = String(8 + position);
  windowElement.addEventListener('pointerdown', () => {
    utilityWindow = windowElement;
    activeUtilityApp = name;
    utilityWindowZ += 1;
    windowElement.style.zIndex = String(utilityWindowZ);
    taskWindowList.querySelectorAll('[data-task-app]').forEach((button) => button.classList.toggle('active', button.dataset.taskApp === name));
  });
  const taskButton = document.createElement('button');
  taskButton.className = 'task-item task-app-item';
  taskButton.type = 'button';
  taskButton.dataset.taskApp = name;
  taskButton.hidden = true;
  taskButton.textContent = app.title;
  taskWindowList.append(taskButton);
  taskButton.addEventListener('click', async () => {
    if (!windowElement.hidden && activeUtilityApp === name) {
      if (!await window.siteMotion.to(windowElement, taskButton)) return;
      windowElement.hidden = true;
      taskButton.classList.remove('active');
      windowIsMinimized = true;
      return;
    }
    windowElement.hidden = false;
    constrainDesktopWindow(windowElement);
    window.siteMotion.from(windowElement, taskButton);
    activeUtilityApp = name;
    utilityWindow = windowElement;
    windowElement.style.zIndex = String(++utilityWindowZ);
    taskItem.classList.remove('active');
    taskWindowList.querySelectorAll('[data-task-app]').forEach((button) => button.classList.toggle('active', button === taskButton));
    windowIsMinimized = false;
  });
  desktop.append(windowElement);
  utilityWindows.set(name, windowElement);
  utilityWindow = windowElement;
  utilityWindow.replaceChildren();
  utilityWindow.classList.remove('maximized');
  const head = document.createElement('header');
  head.className = 'utility-titlebar';
  head.innerHTML = '<span aria-hidden="true">' + app.icon + '</span><strong>' + app.title + '</strong><div class="window-actions"><button type="button" aria-label="最小化">_</button><button type="button" aria-label="最大化">□</button><button type="button" aria-label="关闭">×</button></div>';
  const body = document.createElement('div');
  body.className = 'utility-body';
  utilityWindow.append(head, body);
  makeDesktopWindowDraggable(windowElement, head);
  head.querySelectorAll('button').forEach((button, index) => button.addEventListener('click', async () => {
    if (index === 0) {
      if (!await window.siteMotion.to(windowElement, taskButton)) return;
      windowElement.hidden = true;
      if (activeUtilityApp === name) windowIsMinimized = true;
    } else if (index === 1) {
      toggleDesktopWindow(windowElement);
    } else {
      closeUtilityApp(name);
    }
  }));
  if (name === 'paint') buildPaintApp(body);
  if (name === 'minesweeper') buildMinesweeperApp(body);
  if (name === 'notepad') buildNotepadApp(body);
  if (name === 'calculator') buildCalculatorApp(body);
  if (name === 'recycle') buildRecycleApp(body);
}
async function closeUtilityApp(name = activeUtilityApp) {
  const windowElement = utilityWindows.get(name);
  if (windowElement) {
    if (!await window.siteMotion.to(windowElement, document.querySelector('.desktop-icon[data-app="' + name + '"]'))) return;
    windowElement.hidden = true;
    windowElement.classList.remove('maximized');
    const taskButton = taskWindowList.querySelector('[data-task-app="' + name + '"]');
    if (taskButton) {
      taskButton.hidden = true;
      taskButton.classList.remove('active');
    }
  }
  if (activeUtilityApp !== name) return;
  const otherOpenApp = [...utilityWindows.entries()].reverse().find(([appName, appWindow]) => appName !== name && !appWindow.hidden);
  if (otherOpenApp) {
    activeUtilityApp = otherOpenApp[0];
    utilityWindow = otherOpenApp[1];
    taskWindowList.querySelectorAll('[data-task-app]').forEach((button) => button.classList.toggle('active', button.dataset.taskApp === activeUtilityApp));
  } else {
    activeUtilityApp = null;
    utilityWindow = null;
    windowIsMinimized = false;
    taskItem.hidden = explorer.hidden;
    if (!explorer.hidden) taskLabel.textContent = activeFolderTitle;
  }
}

function buildRecycleApp(host) {
  host.classList.add('recycle-body');
  const intro = document.createElement('p');
  intro.textContent = '这里收藏着已经退休的 Bug。双击文件，看看它留下了什么。';
  const file = document.createElement('button');
  file.type = 'button';
  file.className = 'recycled-file';
  file.textContent = '最后一个Bug.txt';
  const note = document.createElement('div');
  note.className = 'recycle-note';
  note.hidden = true;
  const heading = document.createElement('h3');
  heading.textContent = '最后一个 Bug 的告别信';
  const message = document.createElement('p');
  message.textContent = '如果你能看到这封信，说明关闭按钮终于找得到了。\n\n我曾经把窗口拖到屏幕外，假装自己已经下班。现在这里有了边界，我决定正式退休。\n\n—— 一个被温柔修好的 Bug';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = '收好这封信';
  function openNote() { note.hidden = false; file.hidden = true; }
  file.addEventListener('dblclick', openNote);
  file.addEventListener('keydown', (event) => { if (event.key === 'Enter') openNote(); });
  back.addEventListener('click', () => { note.hidden = true; file.hidden = false; });
  note.append(heading, message, back);
  wallNotes.attachRecycleBin(host);
  host.append(intro, file, note);
}

function buildPaintApp(host) {
  const controls = document.createElement('div');
  controls.className = 'paint-toolbar';
  controls.innerHTML = '<button type="button" data-tool="pen" aria-pressed="true">铅笔</button><button type="button" data-tool="erase" aria-pressed="false">橡皮</button><label>笔宽 <input type="range" min="1" max="16" value="3" aria-label="笔宽"></label><button type="button" data-paint-clear>清空画布</button>';
  const swatches = document.createElement('div');
  swatches.className = 'paint-swatches';
  swatches.innerHTML = '<button type="button" data-color="#000" aria-label="黑色" aria-pressed="true"></button><button type="button" data-color="#fff" aria-label="白色" aria-pressed="false"></button>';
  const frame = document.createElement('div');
  frame.className = 'paint-canvas-frame';
  const canvas = document.createElement('canvas');
  canvas.className = 'paint-canvas';
  canvas.width = 900; canvas.height = 560;
  frame.append(canvas);
  host.append(controls, swatches, frame);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  wallNotes.addPinButton(swatches, () => {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i] < 255) return { image: canvas.toDataURL(), ratio: canvas.clientWidth / canvas.clientHeight };
    }
  });
  let drawing = false, color = '#000', erase = false;
  const point = (event) => {
    const rect = canvas.getBoundingClientRect();
    return [(event.clientX - rect.left) * canvas.width / rect.width, (event.clientY - rect.top) * canvas.height / rect.height];
  };
  canvas.addEventListener('pointerdown', (event) => { drawing = true; canvas.setPointerCapture(event.pointerId); const [x,y] = point(event); ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x + .1,y + .1); ctx.strokeStyle = erase ? '#fff' : color; ctx.lineWidth = Number(controls.querySelector('input').value); ctx.lineCap = 'square'; ctx.stroke(); });
  canvas.addEventListener('pointermove', (event) => { if (!drawing) return; const [x,y] = point(event); ctx.lineTo(x,y); ctx.strokeStyle = erase ? '#fff' : color; ctx.lineWidth = Number(controls.querySelector('input').value); ctx.lineCap = 'square'; ctx.stroke(); });
  canvas.addEventListener('pointerup', () => { drawing = false; });
  canvas.addEventListener('pointercancel', () => { drawing = false; });
  controls.querySelectorAll('[data-tool]').forEach((button) => button.addEventListener('click', () => { erase = button.dataset.tool === 'erase'; controls.querySelectorAll('[data-tool]').forEach((item) => item.setAttribute('aria-pressed', String(item === button))); }));
  swatches.querySelectorAll('[data-color]').forEach((button) => button.addEventListener('click', () => { color = button.dataset.color; erase = false; controls.querySelectorAll('[data-tool]').forEach((item) => item.setAttribute('aria-pressed', String(item.dataset.tool === 'pen'))); swatches.querySelectorAll('[data-color]').forEach((item) => item.setAttribute('aria-pressed', String(item === button))); }));
  controls.querySelector('[data-paint-clear]').addEventListener('click', () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); });
}
function buildMinesweeperApp(host) {
  const size = 8, mineCount = 10;
  const bar = document.createElement('div'); bar.className = 'mine-toolbar';
  const status = document.createElement('strong'); status.textContent = '扫雷  ·  10';
  const reset = document.createElement('button'); reset.type = 'button'; reset.textContent = '重新开始';
  const grid = document.createElement('div'); grid.className = 'mine-grid'; grid.setAttribute('role', 'grid'); grid.setAttribute('aria-label', '扫雷棋盘');
  bar.append(status, reset); host.append(bar, grid);
  let cells = [];
  function start() {
    cells = Array.from({length:size*size}, () => ({mine:false,open:false,flag:false,count:0}));
    let placed=0; while(placed<mineCount){const index=Math.floor(Math.random()*cells.length); if(!cells[index].mine){cells[index].mine=true;placed+=1;}}
    cells.forEach((cell,index)=>{const x=index%size,y=Math.floor(index/size);cell.count=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]].filter(([dx,dy])=>cells[(y+dy)*size+x+dx]&&x+dx>=0&&x+dx<size&&y+dy>=0&&y+dy<size&&cells[(y+dy)*size+x+dx].mine).length;});
    grid.replaceChildren();
    cells.forEach((cell,index)=>{const button=document.createElement('button');button.type='button';button.className='mine-cell';button.setAttribute('role','gridcell');button.setAttribute('aria-label','未揭开的格子');button.addEventListener('contextmenu',(event)=>{event.preventDefault();if(cell.open)return;cell.flag=!cell.flag;button.textContent=cell.flag?'⚑':'';button.classList.toggle('flagged',cell.flag);button.setAttribute('aria-label',cell.flag?'已标记':'未揭开的格子');});button.addEventListener('click',()=>{if(cell.open||cell.flag)return;cell.open=true;button.classList.add('revealed');if(cell.mine){button.textContent='✹';button.classList.add('mine-hit');status.textContent='踩到地雷了 · 重新开始？';cells.forEach((other,i)=>{if(other.mine){const tile=grid.children[i];tile.textContent='✹';tile.classList.add('revealed');}});grid.querySelectorAll('button').forEach(tile=>tile.disabled=true);return;}button.textContent=cell.count?String(cell.count):'';button.setAttribute('aria-label',cell.count?'数字 '+cell.count:'空白格');if(!cell.count)revealNeighbors(index);checkWin();});grid.append(button);});
    status.textContent='扫雷  ·  10'; reset.textContent='重新开始';
  }
  function revealNeighbors(index){const x=index%size,y=Math.floor(index/size);[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]].forEach(([dx,dy])=>{const nx=x+dx,ny=y+dy;if(nx<0||nx>=size||ny<0||ny>=size)return;const next=ny*size+nx,cell=cells[next],button=grid.children[next];if(cell.open||cell.mine||cell.flag)return;cell.open=true;button.classList.add('revealed');button.textContent=cell.count?String(cell.count):'';if(!cell.count)revealNeighbors(next);});}
  function checkWin(){if(cells.filter(cell=>!cell.mine&&cell.open).length===size*size-mineCount){status.textContent='扫雷成功！';grid.querySelectorAll('button').forEach(tile=>tile.disabled=true);}}
  reset.addEventListener('click',start); start();
}
function buildNotepadApp(host) {
  const bar = document.createElement('div'); bar.className='notepad-toolbar';
  const saved = document.createElement('span'); saved.textContent='自动保存在这台电脑'; bar.append(saved);
  const area=document.createElement('textarea');area.className='notepad-area';area.setAttribute('aria-label','记事本内容');area.placeholder='在这里写点什么…';
  try { area.value=localStorage.getItem('coderains-notepad')||''; } catch { saved.textContent='仅本次预览'; }
  let timer;
  area.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>{try{localStorage.setItem('coderains-notepad',area.value);saved.textContent='已保存';}catch{saved.textContent='仅本次预览';}},250);saved.textContent='正在保存…';});
  wallNotes.addPinButton(bar, () => area.value.trim() ? { text: area.value } : null);
  host.append(bar,area);
}
function buildCalculatorApp(host) {
  let expression='', replaceNext=false;
  const display=document.createElement('output');display.className='calculator-display';display.textContent='0';
  const keys=document.createElement('div');keys.className='calculator-keys';
  ['C','⌫','÷','×','7','8','9','−','4','5','6','＋','1','2','3','=','0','.'].forEach(value=>{const button=document.createElement('button');button.type='button';button.textContent=value;button.addEventListener('click',()=>press(value));keys.append(button);});
  host.append(display,keys);
  function press(value){
    if(value==='C'){expression='';display.textContent='0';replaceNext=false;return;}
    if(value==='⌫'){expression=expression.slice(0,-1);display.textContent=expression||'0';return;}
    if(value==='='){try{const tokens=expression.match(/(?:\d+(?:\.\d*)?|\.\d+)|[+\-*/]/g)||[];if(tokens.join('')!==expression.replaceAll(' ',''))throw 0;let total=Number(tokens[0]);for(let i=1;i<tokens.length;i+=2){const n=Number(tokens[i+1]);if(tokens[i]==='+')total+=n;else if(tokens[i]==='-')total-=n;else if(tokens[i]==='*')total*=n;else if(tokens[i]==='/')total/=n;}expression=String(Number.isFinite(total)?Number(total.toPrecision(10)):'错误');display.textContent=expression;replaceNext=true;}catch{display.textContent='错误';expression='';}return;}
    const op={'÷':'/','×':'*','−':'-','＋':'+'}[value]||value;
    if(replaceNext&&/[0-9.]/.test(op)){expression='';replaceNext=false;}
    if(/[+*/-]/.test(op)){if(!expression)return;if(/[+*/-]$/.test(expression))expression=expression.slice(0,-1);}
    expression+=op;display.textContent=expression;replaceNext=false;
  }
}

document.querySelectorAll('.desktop-icon[data-app]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.desktop-icon').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
  });
  button.addEventListener('dblclick', () => openUtilityApp(button.dataset.app));
  button.addEventListener('keydown', (event) => { if (event.key === 'Enter') openUtilityApp(button.dataset.app); });
});
document.querySelectorAll('.start-menu [data-app]').forEach((button) => button.addEventListener('click', () => openUtilityApp(button.dataset.app)));

(function connectHybridLampPointer(){
  const frame=document.getElementById('lamp-study-frame');
  const grip=document.querySelector('.hybrid-lamp-grip');
  if(!frame||!grip)return;
  let activePointer=null;
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin||event.source!==frame.contentWindow||event.data?.source!=='hybrid-lamp-bounds')return;
    const {left,top,width,height}=event.data;
    if(![left,top,width,height].every(Number.isFinite)||width<=0||height<=0)return;
    Object.assign(grip.style,{left:left+frame.offsetLeft+'px',top:top+frame.offsetTop+'px',width:width+'px',height:height+'px'});
  });
  function forward(type,event){
    const rect=frame.getBoundingClientRect();
    frame.contentWindow?.postMessage({source:'hybrid-lamp-pointer',type,x:(event.clientX-rect.left)*frame.clientWidth/rect.width,y:(event.clientY-rect.top)*frame.clientHeight/rect.height},location.origin);
  }
  grip.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    event.preventDefault();
    activePointer=event.pointerId;
    grip.setPointerCapture(event.pointerId);
    forward('pointerdown',event);
  });
  grip.addEventListener('pointermove',event=>{if(activePointer===event.pointerId)forward('pointermove',event);});
  function finish(event){if(activePointer!==event.pointerId)return;forward(event.type==='pointercancel'?'pointercancel':'pointerup',event);activePointer=null;}
  grip.addEventListener('pointerup',finish);
  grip.addEventListener('pointercancel',finish);
  grip.addEventListener('click',event=>{
    if(event.detail!==0)return;
    const rect=grip.getBoundingClientRect();
    const synthetic={clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2};
    forward('pointerdown',synthetic);forward('pointerup',synthetic);
  });
})();
