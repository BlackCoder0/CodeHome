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
const startMenu = document.querySelector('#start-menu');
const monitorOsd = document.querySelector('#monitor-osd');
const computer = document.querySelector('.crt-computer');

let activeFiles = [];
let activeFileIndex = 0;
let windowIsMinimized = false;
let activeFolder = 'projects';
let folderHistory = [];
let folderHistoryIndex = -1;
let activeArticle;
let articlePages = [];
let activePage = 0;
let articleRequest = 0;
let activeFlight;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const bookshelf = document.querySelector('#bookshelf');
const openBook = document.querySelector('#open-book');
const openTitle = document.querySelector('#open-book-title');
const openSubtitle = document.querySelector('#open-book-subtitle');
const bookEdition = document.querySelector('#book-edition');
const bookProgress = document.querySelector('#book-progress');
const pageNumber = document.querySelector('#page-number');
const pageCaption = document.querySelector('#page-caption');
const bookCopy = document.querySelector('#book-copy');
const bookLocation = document.querySelector('#book-location');
const previousPage = document.querySelector('[data-book-page="prev"]');
const nextPage = document.querySelector('[data-book-page="next"]');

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
  activeFileIndex = 0;
  const folderNames = {
    projects: ['项目', '我的电脑', projects],
    notes: ['文章', '我的文档', articles.map((entry) => ({
      name: entry.title,
      type: entry.publishDate.slice(0, 7) + ' / ' + entry.category,
      description: entry.subtitle,
      article: entry,
    }))],
    about: ['关于这台电脑', '系统信息', [{
      name: 'CodeRains-PC',
      type: 'Windows · 本地工作站',
      description: '一间安静的个人工作室，装着正在做的项目和写下来的文章。',
    }]],
  };
  const [title, paneName, files] = folderNames[folder] ?? folderNames.projects;
  activeFiles = files;
  document.querySelector('#window-title').textContent = title;
  document.querySelector('#address-folder').textContent = title;
  document.querySelector('#pane-title').textContent = paneName;
  taskLabel.textContent = title;
  document.querySelector('#file-count').textContent = files.length + ' 个对象';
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
      if (folder === 'notes') {
        const book = bookshelf.querySelector('[data-article-id="' + CSS.escape(file.article.id) + '"]');
        if (book) book.click();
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
  explorer.hidden = false;
  explorer.classList.remove('minimized');
  taskItem.hidden = false;
  windowIsMinimized = false;
  if (folderHistory[folderHistoryIndex] !== folder) {
    folderHistory = folderHistory.slice(0, folderHistoryIndex + 1);
    folderHistory.push(folder);
    folderHistoryIndex = folderHistory.length - 1;
  }
  document.querySelectorAll('.desktop-icon').forEach((icon) => icon.classList.toggle('selected', icon.dataset.folder === folder));
  renderFiles(folder);
}

function moveInFolderHistory(direction) {
  const nextIndex = folderHistoryIndex + direction;
  if (nextIndex < 0) {
    folderHistoryIndex = -1;
    explorer.hidden = true;
    taskItem.hidden = true;
    windowIsMinimized = false;
    return;
  }
  if (nextIndex >= folderHistory.length) return;
  folderHistoryIndex = nextIndex;
  explorer.hidden = false;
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
});

desktop.addEventListener('click', (event) => {
  if (!event.target.closest('.desktop-icon, .explorer-window, .start-menu, .taskbar, .monitor-osd')) {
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
  button.addEventListener('click', () => {
    if (index === 0) {
      explorer.hidden = true;
      windowIsMinimized = true;
    } else if (index === 1) {
      explorer.classList.toggle('maximized');
    } else {
      explorer.hidden = true;
      taskItem.hidden = true;
      windowIsMinimized = false;
    }
  });
});

taskItem.addEventListener('click', () => {
  const restore = windowIsMinimized || explorer.hidden;
  explorer.hidden = !restore;
  windowIsMinimized = !restore;
  startMenu.hidden = true;
});

document.querySelector('#toolbar-back').addEventListener('click', () => {
  moveInFolderHistory(-1);
});
document.querySelector('#toolbar-forward').addEventListener('click', () => moveInFolderHistory(1));
document.querySelector('#toolbar-up').addEventListener('click', () => openFolder('projects'));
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
document.querySelector('[data-monitor-action="power"]').addEventListener('click', () => {
  computer.dataset.power = computer.dataset.power === 'on' ? 'off' : 'on';
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('#start-menu, #start-button')) startMenu.hidden = true;
  if (!event.target.closest('#monitor-osd, [data-monitor-action="menu"]')) monitorOsd.hidden = true;
});

const titlebar = document.querySelector('.explorer-titlebar');
titlebar.addEventListener('pointerdown', (event) => {
  if (event.target.closest('button') || explorer.classList.contains('maximized')) return;
  const startX = event.clientX;
  const startY = event.clientY;
  const startingLeft = explorer.offsetLeft;
  const startingTop = explorer.offsetTop;
  titlebar.setPointerCapture(event.pointerId);
  function moveWindow(moveEvent) {
    const limitX = Math.max(0, desktop.clientWidth - explorer.offsetWidth);
    const limitY = Math.max(0, desktop.clientHeight - explorer.offsetHeight);
    explorer.style.left = Math.max(0, Math.min(limitX, startingLeft + moveEvent.clientX - startX)) + 'px';
    explorer.style.top = Math.max(0, Math.min(limitY, startingTop + moveEvent.clientY - startY)) + 'px';
  }
  function stopDragging() {
    titlebar.removeEventListener('pointermove', moveWindow);
    titlebar.removeEventListener('pointerup', stopDragging);
  }
  titlebar.addEventListener('pointermove', moveWindow);
  titlebar.addEventListener('pointerup', stopDragging, { once: true });
});

document.querySelector('#system-clock').textContent = new Intl.DateTimeFormat('zh-CN', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
}).format(new Date());

function renderBooks() {
  bookshelf.replaceChildren();
  const columns = window.matchMedia('(max-width: 520px)').matches
    ? 3
    : window.matchMedia('(max-width: 860px)').matches ? 4 : 6;

  articles.forEach((article, index) => {
    if (index % columns === 0) {
      const tier = document.createElement('div');
      tier.className = 'shelf-tier';
      bookshelf.append(tier);
    }
    const book = document.createElement('button');
    book.type = 'button';
    book.className = 'shelf-book';
    book.dataset.articleId = article.id;
    book.setAttribute('aria-label', '翻开《' + article.title + '》');
    const date = document.createElement('span');
    date.className = 'book-date';
    date.textContent = article.publishDate.slice(0, 7);
    const title = document.createElement('span');
    title.className = 'book-cover-title';
    title.textContent = article.title;
    const category = document.createElement('span');
    category.className = 'book-category';
    category.textContent = article.category;
    book.append(date, title, category);
    book.addEventListener('click', () => openArticle(article, book));
    bookshelf.lastElementChild.append(book);
  });
  document.querySelector('#article-count').textContent = String(articles.length).padStart(2, '0');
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
  if (!reducedMotion.matches) {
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
  activePage = 0;
  bookCopy.dataset.state = 'ready';
  pageCaption.textContent = article.subtitle;
  const count = [...sourceArticle.textContent].filter((character) => !/\s/u.test(character)).length;
  bookLocation.textContent = count.toLocaleString('zh-CN') + ' 字 · ' + article.title;
  showPage(0, 'next');
  await Promise.all([...bookCopy.querySelectorAll('img')].map((image) => image.decode().catch(() => undefined)));
}

async function openArticle(article, book) {
  const request = ++articleRequest;
  activeArticle = article;
  activePage = 0;
  articlePages = [];
  if (activeFlight) activeFlight.cancel();
  bookshelf.querySelectorAll('.shelf-book').forEach((item) => {
    item.classList.toggle('selected', item === book);
    item.setAttribute('aria-pressed', String(item === book));
  });
  if (!reducedMotion.matches) {
    const start = book.getBoundingClientRect();
    const end = openBook.getBoundingClientRect();
    const flight = book.cloneNode(true);
    Object.assign(flight.style, {
      position: 'fixed', left: start.left + 'px', top: start.top + 'px',
      width: start.width + 'px', height: start.height + 'px',
      margin: '0', zIndex: '30', pointerEvents: 'none',
    });
    flight.setAttribute('aria-hidden', 'true');
    document.body.append(flight);
    book.classList.add('is-pulling');
    const moveX = end.left + end.width * 0.35 - start.left;
    const moveY = end.top + 64 - start.top;
    activeFlight = flight.animate([
      { transform: 'translate3d(0,0,0) rotateY(0deg) scale(1)', offset: 0 },
      { transform: 'translate3d(14px,-8px,0) rotateY(-68deg) scale(1.03)', offset: 0.25 },
      { transform: 'translate3d(' + moveX + 'px,' + moveY + 'px,0) rotateY(-18deg) scale(.46)' },
    ], { duration: 760, easing: 'cubic-bezier(.2,.72,.24,1)', fill: 'forwards' });
    try {
      await activeFlight.finished;
    } catch {
      // A newly selected volume replaces the book in flight.
    }
    flight.remove();
    book.classList.remove('is-pulling');
    activeFlight = undefined;
    if (request !== articleRequest) return;
  }
  openTitle.textContent = article.title;
  openSubtitle.textContent = article.subtitle;
  bookEdition.textContent = article.category.toUpperCase() + ' / ' + article.publishDate.slice(0, 7);
  openBook.dataset.state = 'opening';
  if (!reducedMotion.matches) {
    await openBook.animate([
      { transform: 'perspective(1800px) rotateX(7deg) scale(.97)', opacity: 0.72 },
      { transform: 'perspective(1800px) rotateX(0) scale(1)', opacity: 1 },
    ], { duration: 430, easing: 'cubic-bezier(.2,.72,.24,1)' }).finished;
  }
  if (request !== articleRequest) return;
  openBook.dataset.state = 'open';
  openBook.setAttribute('aria-label', '阅读《' + article.title + '》');
  try {
    await loadArticle(article, request);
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
