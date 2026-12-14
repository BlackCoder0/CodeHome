(() => {
  const study = new URLSearchParams(location.search).get('design');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const routes = [
    ['log', '更新索引', '像素纸面上并排看履历、项目与更新记录。'],
    ['desktop', '桌面索引', '简介留在桌面，项目、文章和终端可以同时打开。'],
    ['sketch', '线稿索引', '线稿渐渐显色，首页目录始终可以直接打开。'],
    ['exhibit', '图像索引', '用展柜浏览作品、八套服设、友链和动态字符。'],
  ];
  const labels = { projects: '项目', articles: '文章', anime: '追番', oc: '自设', contact: '联系' };
  const portfolio = [...projects,
    { name: '仿 B 站弹幕视频站', type: 'Vue / Spring Boot', text: '前后端分离的视频站，包含播放、滚动弹幕与用户系统。', image: 'bilibili_vue.webp', repo: 'bilibili_vue' },
    { name: '大学学生管理系统', type: 'Java / MySQL', text: '基于 JSP、Servlet 和 JDBC 的选课与管理系统。', image: 'stusym.webp', repo: 'Wuyi_StuSym' },
  ];
  const stories = pixelContent.articles;
  const gallery = pixelContent.gallery;
  const friends = [
    ['墨间黑沢', 'https://space.bilibili.com/24271342', '墨间黑沢.webp'],
    ['时隐重工', 'https://shiyin.cafe/', 'shiyina.ico'],
    ['MuXiaoChen', 'https://miraii.cn/', 'MuXiaoChen.webp'],
    ['RainMorime', 'https://www.rainmorime.com', 'RainMorime.jpg'],
    ['Roxy_Magic の咖啡馆', 'https://blog.roxymagic.top/', 'Roxy_Magicの咖啡馆.png'],
  ];
  const socials = [
    ['GitHub', 'https://github.com/BlackCoder0', 'GH', 50, 30],
    ['Gitee', 'https://gitee.com/code-liang', 'GT', 70, 54],
    ['哔哩哔哩', 'https://space.bilibili.com/335768850', 'B', 78, 26],
    ['邮箱', 'mailto:2943984952@qq.com', '@', 21, 66],
    ['LOFTER', 'https://xinjinjumin4775442.lofter.com', 'L', 48, 78],
    ['Steam', 'https://steamcommunity.com/profiles/76561199350235965/', 'S', 87, 74],
    ['友链', '#friends', '↗', 12, 29],
  ];
  const categoryLabels = { chat: '杂谈', study: '学习', life: '生活', other: '随笔 / 同人' };
  const linkTo = design => `pixel.html?design=${design}`;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const coverAlt = '原站封面，阵雨穿着赛车服';
  const profileCopy = '我做网页交互，也写 Java 后端和 Android 应用。';
  const brand = `<a class="px-brand" href="#about">▦ CODERAINS</a>`;
  const nav = `<nav aria-label="站内目录">${Object.entries(labels).map(([id, title]) => `<a href="#${id}">${title}</a>`).join('')}</nav>`;
  const mast = `<header class="px-mast">${brand}${nav}</header>`;
  const avatar = `<div class="px-avatar"><img src="${portrait}" width="72" height="72" alt="晓雨头像"></div>`;
  const github = '<a href="https://github.com/BlackCoder0">GitHub ↗</a>';
  const section = (id, body) => `<section class="px-section" id="${id}"><h2>${labels[id]}</h2>${body}</section>`;

  function storyLink(entry) {
    const index = stories.indexOf(entry);
    const href = `${root}${entry.htmlPath.replace(/^\.\//, '')}`;
    return `<a href="${href}" data-px-story="${index}">${esc(entry.title)}</a>`;
  }

  function storyRows(entries = stories) {
    return `<ul class="px-stories">${entries.map(entry => `<li data-category="${entry.category}">
      <time datetime="${entry.publishDate}">${entry.publishDate.replaceAll('-', '.')}</time>${storyLink(entry)}
      <small>${categoryLabels[entry.category]}</small></li>`).join('')}</ul>`;
  }

  function articleArchive() {
    return `<div class="px-article-archive"><div class="px-filters" role="group" aria-label="筛选文章">
      ${[['all', '全部'], ...Object.entries(categoryLabels)].map(([id, title]) => `<button type="button" data-px-filter="${id}" aria-pressed="${id === 'all'}">${title}</button>`).join('')}
    </div>${storyRows()}</div>`;
  }

  function workDetail(project) {
    return `<div class="px-work-image">${projectImage(project, false)}</div>
      <div class="px-work-copy"><h3>${project.name}</h3><p class="px-mono">${project.type}</p><p>${project.text}</p>${repoLink(project)}</div>`;
  }

  function projectIndex() {
    return `<div class="px-project-index">
      <div class="px-work-list" role="group" aria-label="项目索引">${portfolio.map((project, index) => `<button type="button" data-px-project="${index}" aria-pressed="${index === 0}">
        <i aria-hidden="true"></i><span>${project.name}</span></button>`).join('')}</div>
      <article class="px-work-preview" aria-live="polite">${workDetail(portfolio[0])}</article>
    </div>`;
  }

  function galleryCopy(item) {
    return `<h3>${esc(item.name)}</h3><p>${esc(item.designation)}</p>
      <details class="px-quote"><summary>约稿与设定原文</summary>
        <p>${esc(item.quote).replaceAll('\n', '<br>').replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g, '<a href="$2">$1 ↗</a>')}</p>
      </details>`;
  }

  function wardrobeIndex() {
    return `<div class="px-wardrobe">
      <div class="px-outfit-focus">
        <figure><img data-px-outfit-art src="${root}${gallery[0].src}" alt="阵雨 · ${gallery[0].name}" width="450" height="500" loading="lazy"></figure>
        <div><p>阵雨 / 设定与服装<br><a href="https://space.bilibili.com/24271342">绘师：墨间黑沢</a></p>
          <div data-px-outfit-copy aria-live="polite">${galleryCopy(gallery[0])}</div>
        </div>
      </div>
      <div class="px-outfit-strip" role="group" aria-label="选择服装">
        ${gallery.map((item, index) => `<button type="button" data-px-outfit="${index}" aria-pressed="${index === 0}"><img loading="lazy" src="${root}${item.src}" alt="" width="72" height="58"><span>${item.name}</span></button>`).join('')}
      </div>
    </div>`;
  }

  function friendLinks() {
    return `<ul class="px-friends">${friends.map(([name, href, icon]) => `<li><a href="${href}">${
      icon.endsWith('.ico') ? '<span class="px-friend-dot" aria-hidden="true"></span>'
        : `<img src="${root}assets/friend/${icon}" alt="" loading="lazy" width="24" height="24">`
    }${name} ↗</a></li>`).join('')}</ul>`;
  }

  function contactIndex(orbits = false) {
    const linkList = `<ul class="px-links">${socials.slice(0, -1).map(([name, href]) => `<li><a href="${href}">${name} ↗</a></li>`).join('')}</ul>`;
    const map = `<div class="px-contact-map" aria-label="联系轨道">
      <i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
      <img class="px-sun" src="${root}assets/logo/白画透明.png" alt="" width="39" height="39">
      ${socials.map(([name, href, mark, x, y]) => `<a style="--x:${x}%;--y:${y}%" href="${href}" aria-label="${name}" title="${name}" ${mark === '@' ? 'data-px-email' : ''}>${mark}</a>`).join('')}
      <p class="px-copy-status" role="status"></p>
    </div>`;
    return `<div class="px-contact-grid">
      <div><h3>联系方式</h3>${orbits ? map : linkList}</div>
      <div id="friends"><h3>友链</h3>${friendLinks()}
        <details class="px-guest"><summary>留言簿</summary><p>历史留言与新留言入口预留。样板尚未导入 Livere 留言。</p></details>
      </div></div>`;
  }

  function secondary(orbits = false) {
    return `${section('anime', animeList())}${section('oc', wardrobeIndex())}${section('contact', contactIndex(orbits))}`;
  }

  function compareStudy() {
    return `<div class="px-compare"><header><a href="index.html">‹ 所有样板</a><a href="index-language/index.html">新版个人索引 ↗</a></header>
      <div class="px-compare-title"><span class="px-brand">▦ CODERAINS</span><h1>像素索引的四种拓展</h1></div>
      <div class="px-comparison">
        ${routes.map(([id, title, summary]) => `<a class="px-compare-card" href="${linkTo(id)}">
          <div class="px-thumb px-thumb-${id}" aria-hidden="true"><img src="pixel-assets/${id}-preview.webp" alt="" width="720" height="370"></div>
          <div class="px-compare-copy"><h2>${title}</h2><p>${summary}</p><span aria-hidden="true">↗</span></div>
        </a>`).join('')}
      </div>
    </div>`;
  }

  function logStudy() {
    return `<div class="px-shell">${mast}
      <div class="px-log-grid">
        <div>
          <section class="px-log-profile" id="about">
            <div class="px-log-title">${avatar}<h1>你好，我是晓雨。</h1></div>
            <p>${profileCopy} 这里收录我做过的项目、写下的文章和一些喜欢的东西。</p>
            <div class="px-log-skills"><span>网页</span> Vue / Next.js / Three.js<br><span>应用</span> Java / Android</div>
          </section>
          ${section('projects', projectIndex())}
          ${section('articles', articleArchive())}
          ${secondary()}
        </div>
        <aside class="px-timeline" aria-label="更新记录">
          <h2>最近写了</h2>
          <ol>${stories.slice(0, 4).map(entry => `<li><time datetime="${entry.publishDate}">${entry.publishDate.replaceAll('-', '.')}</time>${storyLink(entry)}</li>`).join('')}</ol>
          <a href="#articles">完整文章索引 ↓</a>
          <div class="px-index-links">${github}<a href="#anime">我在追的番 ↓</a><a href="#contact">联系与友链 ↓</a></div>
        </aside>
      </div></div>`;
  }

  const apps = [
    ['projects', '项目', '▥', projectIndex], ['articles', '文章', '▤', articleArchive],
    ['anime', '追番', '▷', animeList], ['oc', '自设', '✳', wardrobeIndex],
    ['contact', '联系', '✉', contactIndex],
    ['terminal', '终端', '>_', () => `<div class="px-terminal">
      <p class="px-console-output" data-terminal-output aria-live="polite">输入 help，查看可用指令。</p>
      <form data-terminal><label for="px-command">晓雨 ~ $</label><input id="px-command" name="command" autocomplete="off" spellcheck="false" required><button type="submit">运行</button></form>
    </div>`],
  ];

  function desktop() {
    return `<div class="px-desktop-shell">
      <header class="px-mast">${brand}<a href="https://github.com/BlackCoder0">GitHub ↗</a></header>
      <div class="px-desktop-grid">
        <aside class="px-desktop-identity" id="about">
          ${avatar}<h1>你好，<br>我是晓雨。</h1><p>${profileCopy}</p>
          <dl><dt>网页</dt><dd>Vue / Next.js / Three.js</dd><dt>应用</dt><dd>Java / Android</dd></dl>
        </aside>
        <section class="px-desktop" aria-label="晓雨的桌面">
          <nav class="px-launcher" aria-label="桌面应用">${apps.map(([id, title, icon]) => `<button type="button" data-px-open="${id}" aria-controls="px-app-${id}" aria-pressed="false"><span aria-hidden="true">${icon}</span>${title}</button>`).join('')}</nav>
          <div class="px-desktop-stage">
            ${apps.map(([id, title, , render], index) => `<section class="px-window px-window-${id}" id="px-app-${id}" data-px-window="${id}" style="--offset:${index % 3 * 28}px" aria-label="${title}窗口" hidden>
              <header><h2>${title}</h2><button data-px-close="${id}" type="button" aria-label="关闭${title}窗口">×</button></header><div class="px-window-body">${render()}</div>
            </section>`).join('')}
          </div>
          <p class="px-desktop-status" role="status"></p>
        </section>
      </div>
    </div>`;
  }

  function sketch() {
    return `<div class="px-shell px-sketch-shell">${mast}
      <section class="px-opening" id="about">
        <div class="px-opening-title">${avatar}<h1>你好，<br>我是晓雨。</h1><p>${profileCopy}</p>
          <a href="#projects" class="px-enter">进入索引 ↓</a>
        </div>
        <figure class="px-sketch-figure">
          <div class="px-sketch-art"><img src="${cover}" alt="${coverAlt}" fetchpriority="high"><canvas data-px-sketch aria-hidden="true"></canvas></div>
          <figcaption><span>阵雨 / 赛车服</span><button type="button" data-px-replay>重播线稿</button></figcaption>
        </figure>
      </section>
      ${section('projects', projectIndex())}
      ${section('articles', articleArchive())}
      ${secondary()}
    </div>`;
  }

  function exhibit() {
    return `<div class="px-shell px-exhibit-shell">${mast}
      <section class="px-exhibit-intro" id="about">
        <div><div class="px-exhibit-name">${avatar}<h1>晓雨</h1></div><p>${profileCopy}</p>${github}</div>
        <figure class="px-weather" aria-label="字符水面">
          <img src="pixel-assets/water.webp" alt="嵌入的海面纹理" width="850" height="400">
          <canvas data-px-ascii aria-hidden="true" hidden></canvas>
          <figcaption><span data-ascii-status role="status">字符水面</span><button type="button" data-ascii-play>播放水面</button></figcaption>
        </figure>
      </section>
      <section class="px-section px-exhibit-work" id="projects"><h2>项目</h2>
        <div class="px-work-wall">${portfolio.slice(0, 3).map(project => `<article>${projectImage(project, false)}<div><h3>${project.name}</h3><small>${project.type}</small><p>${project.text}</p>${repoLink(project)}</div></article>`).join('')}</div>
        <details class="px-more-work"><summary>更多开发项目</summary>${projectIndex()}</details>
      </section>
      ${section('articles', articleArchive())}
      ${secondary(true)}
    </div>`;
  }

  function setupDesktop() {
    const stage = app.querySelector('.px-desktop-stage');
    const status = app.querySelector('.px-desktop-status');
    let top = 1;
    function bringForward(panel) { panel.style.zIndex = ++top; }
    function activate(id, focus = true) {
      const trigger = app.querySelector(`[data-px-open="${id}"]`);
      const window = app.querySelector(`[data-px-window="${id}"]`);
      window.hidden = false;
      trigger.setAttribute('aria-pressed', 'true');
      bringForward(window);
      status.textContent = `已打开：${window.querySelector('h2').textContent}`;
      if (focus) window.querySelector('header button').focus();
    }
    app.querySelectorAll('[data-px-window]').forEach(window => {
      window.addEventListener('pointerdown', () => bringForward(window));
      window.addEventListener('focusin', () => bringForward(window));
      const bar = window.querySelector('header');
      let drag;
      bar.addEventListener('pointerdown', event => {
        if (event.button !== 0 || event.target.closest('button') || matchMedia('(max-width: 740px)').matches) return;
        const rect = window.getBoundingClientRect();
        const bounds = stage.getBoundingClientRect();
        drag = { x: event.clientX - rect.left, y: event.clientY - rect.top, bounds, width: rect.width, height: rect.height };
        bar.setPointerCapture(event.pointerId);
      });
      bar.addEventListener('pointermove', event => {
        if (!drag) return;
        const limit = (value, max) => Math.max(0, Math.min(value, max));
        window.style.setProperty('--left', `${limit(event.clientX - drag.x - drag.bounds.left, drag.bounds.width - drag.width)}px`);
        window.style.setProperty('--top', `${limit(event.clientY - drag.y - drag.bounds.top, drag.bounds.height - drag.height)}px`);
      });
      bar.addEventListener('lostpointercapture', () => { drag = null; });
    });
    app.addEventListener('click', event => {
      const open = event.target.closest('[data-px-open]');
      if (open) activate(open.dataset.pxOpen);
      const close = event.target.closest('[data-px-close]');
      if (!close) return;
      const window = close.closest('.px-window');
      window.hidden = true;
      const trigger = app.querySelector(`[data-px-open="${close.dataset.pxClose}"]`);
      trigger.setAttribute('aria-pressed', 'false');
      status.textContent = `已关闭：${window.querySelector('h2').textContent}`;
      trigger.focus();
    });
    app.querySelector('[data-terminal]').addEventListener('submit', event => {
      event.preventDefault();
      const input = event.currentTarget.elements.command;
      const command = input.value.trim().toLowerCase();
      const output = app.querySelector('[data-terminal-output]');
      const [verb, target] = command.split(/\s+/, 2);
      if (verb === 'open' && Object.hasOwn(labels, target)) {
        activate(target);
        output.textContent = `已打开 ${labels[target]}`;
      } else {
        const replies = new Map([
          ['help', 'ls（列出栏目） / open projects（打开项目） / whoami（关于晓雨）'],
          ['ls', Object.keys(labels).join('  ')],
          ['whoami', `晓雨 / CodeRains\n${profileCopy}`],
        ]);
        output.textContent = replies.get(command) ?? '未知指令。输入 help 查看可用指令。';
      }
      input.value = '';
    });
    if (matchMedia('(min-width: 1000px)').matches) activate('terminal', false);
    activate('projects', false);
  }

  const builders = { log: logStudy, desktop, sketch, exhibit };
  const choice = routes.find(([id]) => id === study);
  if (!choice) {
    app.innerHTML = compareStudy();
    return;
  }
  document.body.classList.add(`px-${study}`);
  document.title = `晓雨 · ${choice[1]}`;
  app.innerHTML = builders[study]();
  document.querySelector('.px-switch').innerHTML = `<a href="pixel.html">‹ 比较样板</a><nav aria-label="切换样板">
    ${routes.map(([id, title]) => `<a href="${linkTo(id)}" ${id === study ? 'aria-current="page"' : ''}>${title}</a>`).join('')}
    <a href="${sampleUrl('index')}">原版像素索引</a></nav>`;

  app.addEventListener('click', async event => {
    const story = event.target.closest('[data-px-story]');
    if (story && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      const entry = stories[Number(story.dataset.pxStory)];
      void readArticle(entry.id, [entry.publishDate, entry.title, entry.htmlPath.replace(/^\.\/articles\//, '')]);
      return;
    }
    const filter = event.target.closest('[data-px-filter]');
    if (filter) {
      const archive = filter.closest('.px-article-archive');
      archive.querySelectorAll('[data-px-filter]').forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
      archive.querySelectorAll('[data-category]').forEach(row => row.hidden = !['all', row.dataset.category].includes(filter.dataset.pxFilter));
    }
    const project = event.target.closest('[data-px-project]');
    if (project) {
      const component = project.closest('.px-project-index');
      component.querySelector('.px-work-preview').innerHTML = workDetail(portfolio[Number(project.dataset.pxProject)]);
      component.querySelectorAll('[data-px-project]').forEach(button => button.setAttribute('aria-pressed', String(button === project)));
    }
    const outfit = event.target.closest('[data-px-outfit]');
    if (outfit) {
      const component = outfit.closest('.px-wardrobe');
      const item = gallery[Number(outfit.dataset.pxOutfit)];
      const art = component.querySelector('[data-px-outfit-art]');
      art.src = `${root}${item.src}`;
      art.alt = `阵雨 · ${item.name}`;
      component.querySelector('[data-px-outfit-copy]').innerHTML = galleryCopy(item);
      component.querySelectorAll('[data-px-outfit]').forEach(button => button.setAttribute('aria-pressed', String(button === outfit)));
    }
    const email = event.target.closest('[data-px-email]');
    if (email && navigator.clipboard) {
      event.preventDefault();
      const status = email.closest('.px-contact-map').querySelector('[role=status]');
      try {
        await navigator.clipboard.writeText('2943984952@qq.com');
        status.textContent = '邮箱地址已复制';
      } catch {
        status.textContent = '邮箱：2943984952@qq.com';
      }
    }
  });
  if (study === 'desktop') setupDesktop();
  if (study === 'sketch' || study === 'exhibit') {
    import('./pixel-motion.js').then(module => {
      if (study === 'sketch') module.setupSketch(app, motion);
      else module.setupAscii(app, motion);
    }).catch(() => {
      const button = app.querySelector('[data-px-replay], [data-ascii-play]');
      button.disabled = true;
      button.textContent = '动画未加载';
    });
  }
})();
