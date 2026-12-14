(() => {
  const main = document.querySelector('#content');
  const pageNav = document.querySelector('.site-nav');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const scheme = matchMedia('(prefers-color-scheme: dark)');
  const themeButton = document.querySelector('[data-theme-toggle]');
  const publicRoot = '../../public/';
  const articles = pixelContent.articles;
  const wardrobe = pixelContent.gallery;
  const openings = [['sketch', '线稿'], ['cut', '切页'], ['boat', '小船']];
  const tools = [['ascii', '字符水面'], ['rain', '雨窗'], ['lamp', '台灯'], ['portrait', '粒子头像']];
  const places = [
    { key: 'tokyo', name: '东京', lat: 35.68, lon: 139.69 },
    { key: 'singapore', name: '新加坡', lat: 1.35, lon: 103.82 },
    { key: 'helsinki', name: '赫尔辛基', lat: 60.17, lon: 24.94 },
    { key: 'vancouver', name: '温哥华', lat: 49.28, lon: -123.12 },
  ];
  const sections = [
    ['about', '关于', '开发方向和个人介绍'],
    ['projects', '项目', '网页、Java 后端和 Android 应用'],
    ['articles', '文章', '更新日志、学习、随笔与同人'],
    ['anime', '追番', '喜欢的作品和按季记录'],
    ['oc', '自设', '阵雨的立绘和约稿故事'],
    ['contact', '联系', '社交账号、友链和留言簿'],
  ];
  const topics = [['chat', '杂谈'], ['study', '学习'], ['life', '生活'], ['other', '随笔 / 同人']];
  const topicName = Object.fromEntries(topics);
  const socials = [
    ['GitHub', 'GH', 'https://github.com/BlackCoder0', 50, 15],
    ['Gitee', 'GT', 'https://gitee.com/code-liang', 73, 41],
    ['哔哩哔哩', 'B', 'https://space.bilibili.com/335768850', 81, 75],
    ['邮箱', '@', 'mailto:2943984952@qq.com', 49, 62],
    ['LOFTER', 'L', 'https://xinjinjumin4775442.lofter.com', 29, 76],
    ['Steam', 'S', 'https://steamcommunity.com/profiles/76561199350235965/', 22, 41],
    ['友链', '↗', '#friends', 48, 89],
  ];
  const friends = [
    ['墨间黑沢', 'https://space.bilibili.com/24271342'], ['时隐重工', 'https://shiyin.cafe/'],
    ['MuXiaoChen', 'https://miraii.cn/'], ['RainMorime', 'https://www.rainmorime.com'], ['Roxy_Magic の咖啡馆', 'https://blog.roxymagic.top/'],
  ];
  const displayDate = value => value.replaceAll('-', '.');
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const articleURL = entry => `#/article/${encodeURIComponent(entry.id)}`;
  const projectURL = entry => `#/project/${entry.id}`;
  const listLink = (text, href) => `<a href="${href}">${escapeHTML(text)}</a>`;
  const notes = notesText => escapeHTML(notesText).replaceAll('\n', '<br>').replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g, '<a href="$2">$1</a>');
  const heading = (label, title, text = '') => `<p class="eyebrow">${label}</p><h1>${escapeHTML(title)}</h1>${text ? `<p class="lede">${text}</p>` : ''}`;

  function theme() {
    const explicit = localStorage.getItem('coderains-index-extended-theme');
    const current = explicit || (scheme.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = current;
    themeButton.textContent = current === 'dark' ? '☼ 浅色' : '◐ 深色';
  }

  themeButton.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('coderains-index-extended-theme', next);
    theme();
  });
  scheme.addEventListener('change', theme);
  theme();

  function sky() {
    const drops = Array.from({ length: 28 }, (_, i) => {
      const left = (i * 37.83) % 100;
      const top = (i * 21.71) % 91;
      return `<i style="--left:${left}%;--top:${top}%;--delay:${(i % 9) * -.61}s"></i>`;
    });
    return `<div class="sky" aria-hidden="true">${drops.join('')}</div>`;
  }

  function timeline() {
    const byDate = [...articles].sort((a,b) => a.publishDate.localeCompare(b.publishDate));
    const min = Date.parse(byDate[0].publishDate);
    const max = Date.parse(byDate.at(-1).publishDate);
    const scale = stamp => 2 + 96 * (stamp - min) / Math.max(1, max - min);
    const monthList = [];
    const cursor = new Date(min);
    cursor.setUTCDate(1);
    while (cursor.getTime() <= max) {
      const tick = Math.max(min, cursor.getTime());
      monthList.push([`${cursor.getUTCMonth() + 1}月`, scale(tick)]);
      cursor.setUTCMonth(cursor.getUTCMonth() + 1);
    }
    const dateGroups = list => list.reduce((groups, entry) => {
      (groups[entry.publishDate] ??= []).push(entry);
      return groups;
    }, {});
    function markers(id) {
      let previousX = -100;
      let stagger = 14;
      return Object.entries(dateGroups(byDate.filter(entry => entry.category === id))).map(([date, list]) => {
        const x = scale(Date.parse(date));
        stagger = x - previousX < 13 ? -stagger || -14 : 14;
        const adjacent = Math.abs(x - previousX) < 13;
        const dy = adjacent ? stagger : 0;
        previousX = x;
        return `<button type="button" class="event event-${id}" style="--x:${x}%;--dy:${dy}px" data-event="${escapeHTML(list.map(entry => entry.id).join(','))}" aria-label="${escapeHTML(`${date}，${list.map(entry => entry.title).join('、')}`)}" aria-pressed="false"><span aria-hidden="true"></span>${list.length > 1 ? `<b>${list.length}</b>` : ''}</button>`;
      }).join('');
    }
    return `<figure class="timeline">
      <div class="figure-head"><h2>写作时间线</h2><span aria-hidden="true"></span><small>${displayDate(byDate[0].publishDate).slice(0, 7)} → ${displayDate(byDate.at(-1).publishDate).slice(0, 7)}</small></div>
      <div class="chart" aria-label="按发布日期和类别排列的文章">
        ${topics.map(([id, label]) => `<div class="chart-row"><div class="chart-label">${label}</div>
          <div class="chart-track">${monthList.map(([, x]) => `<i aria-hidden="true" style="--x:${x}%"></i>`).join('')}
            ${markers(id)}
          </div></div>`).join('')}
        <div class="chart-row chart-axis" aria-hidden="true"><span></span><div>${monthList.map(([label, x]) => `<span style="--x:${x}%">${label}</span>`).join('')}</div></div>
      </div>
      <div class="chart-caption">一个方点代表一天。角标表示同一类别当天的篇数。</div>
      <figcaption class="lens"><p class="eyebrow">文章摘录</p><div data-lens aria-live="polite"><p>选一个方点查看文章。</p></div></figcaption>
    </figure>`;
  }

  function home() {
    return `${sky()}<section class="hero">
      <div><figure class="avatar"><figcaption>CODERAINS / 64×64</figcaption><div><img src="avatar.png" alt="由晓雨的原站 Logo 转制的黑白点阵头像" width="128" height="128"></div></figure>
        <p class="eyebrow">个人索引</p><h1>你好，我是晓雨。</h1>
        <p class="intro">我做网页交互，也写 Java 后端和 Android 应用。这里收录我做过的项目、写下的东西和我的追番记录。</p>
      </div>
      <section class="now" aria-labelledby="now-title"><header><h2 id="now-title">近况</h2><span>开发记录</span></header>
        <dl><div><dt>网页</dt><dd>Vue / Next.js / Three.js</dd></div><div><dt>应用</dt><dd>Java / Android</dd></div>
        <div><dt>最近写了</dt><dd>${listLink(articles[0].title, articleURL(articles[0]))}</dd></div>
        <div><dt>追番记录</dt><dd><a href="#/anime">2026 年 1 月</a></dd></div>
        <div><dt>站点开场</dt><dd><a href="#/opening">选择序章</a></dd></div>
        <div><dt>背景</dt><dd><button type="button" class="quiet-button" data-rain aria-pressed="true">隐藏点阵雨</button></dd></div></dl>
      </section>
    </section>
    ${timeline()}
    <nav class="directory" aria-label="完整目录">${sections.map(([id, label, note]) => `<a href="#/${id}"><span aria-hidden="true">›</span><strong>${label}</strong><small>${note}</small></a>`).join('')}</nav>`;
  }

  function about() {
    return `<div class="page-text">${heading('个人介绍', '关于晓雨')}
      <div class="prose"><p>我是晓雨。我做网页界面和交互，也写 Java 后端和 Android 应用。</p>
      <h2>开发方向</h2><dl class="definition"><div><dt>网页与交互</dt><dd>Vue、Next.js、Three.js</dd></div><div><dt>后端</dt><dd>Java、Spring Boot、MySQL</dd></div><div><dt>移动端</dt><dd>Android 原生开发</dd></div></dl>
      <h2>做过的事</h2><p>把《你的名字》里的日记做成 Android 应用，写过《魔法少女小圆》的魔女文字工具，也做过《明日方舟》官网粒子效果的模拟。</p>
      <p><a href="#/projects">浏览项目</a>　<a href="https://github.com/BlackCoder0">GitHub</a></p></div></div>`;
  }

  function projectsPage() {
    return `${heading('项目索引', '项目', '网页交互、安卓应用与课程项目。')}
      <div class="cards">${indexData.projects.map(entry => `<article class="card">
        <p class="mono">${escapeHTML(entry.category)}</p><h2>${listLink(entry.title, projectURL(entry))}</h2>
        <p>${escapeHTML(entry.description)}</p><p class="card-note">${escapeHTML(entry.technologies.slice(0, 4).join(' / '))}</p>
      </article>`).join('')}</div>`;
  }

  function projectPage(id) {
    const entry = indexData.projects.find(item => item.id === id);
    if (!entry) return missing();
    const art = entry.image.startsWith('/assets/') ? `<figure class="project-art"><img src="${publicRoot}${entry.image.slice(1)}" alt="${escapeHTML(entry.title)}项目图"></figure>` : '';
    return `<a class="back" href="#/projects">← 项目索引</a>${heading(escapeHTML(entry.category), entry.title)}
      <div class="project-layout">${art}<div class="prose"><p>${notes(entry.detailedDescription)}</p><p class="mono">${escapeHTML(entry.technologies.join(' / '))}</p>
      <p>${listLink('GitHub', entry.githubUrl)}　${listLink('Gitee', entry.giteeUrl)}</p></div></div>`;
  }

  function articlesPage() {
    return `${heading('文章索引', '文章')}
      <div class="filters" role="group" aria-label="文章分类">
      ${[['all', '全部'], ...topics].map(([id, label]) => `<button type="button" data-topic="${id}" aria-pressed="${id === 'all'}">${label}</button>`).join('')}</div>
      <ul class="entries">${articles.map(entry => `<li data-entry-topic="${entry.category}"><time datetime="${entry.publishDate}">${displayDate(entry.publishDate)}</time>${listLink(entry.title, articleURL(entry))}<small>${topicName[entry.category]}</small></li>`).join('')}</ul>`;
  }

  async function articlePage(id, signal) {
    const entry = articles.find(item => item.id === id);
    if (!entry) {
      main.innerHTML = missing();
      return;
    }
    const original = `${publicRoot}${entry.htmlPath.slice(2)}`;
    main.innerHTML = `<article class="page-text"><a class="back" href="#/articles">← 文章索引</a>${heading(topicName[entry.category], entry.title)}
      <p class="mono">${displayDate(entry.publishDate)}</p><div data-article-body class="prose" aria-busy="true">正在读取正文…</div></article>`;
    const host = main.querySelector('[data-article-body]');
    try {
      const response = await fetch(original, { signal });
      if (!response.ok) throw new Error('article');
      const documentPart = new DOMParser().parseFromString(await response.text(), 'text/html');
      const body = documentPart.querySelector('article');
      if (!body) throw new Error('content');
      body.querySelectorAll('script, style, iframe').forEach(element => element.remove());
      body.querySelectorAll('img[src^="./"]').forEach(img => img.src = publicRoot + img.getAttribute('src').slice(2));
      if (!signal.aborted) host.replaceChildren(...body.childNodes);
    } catch {
      if (!signal.aborted) host.innerHTML = `<p>正文暂时无法读取。<a href="${original}">打开原文</a></p>`;
    } finally {
      host.removeAttribute('aria-busy');
    }
  }

  function anime() {
    return `${heading('按季记录', '追番')}
      <div class="cards anime-list">${Object.entries(indexData.anime).map(([group, entries]) => `<section class="card"><h2>${escapeHTML(group)}</h2>
        <ul>${entries.map(entry => `<li>${listLink(entry.note, `https://bgm.tv/subject/${entry.id}`)}</li>`).join('')}</ul>
      </section>`).join('')}</div>`;
  }

  function outfitStory(entry) {
    return `<p class="mono">${escapeHTML(entry.designation)}</p><h2>${escapeHTML(entry.name)}</h2>
      <details><summary>约稿与设定原文</summary><p>${notes(entry.quote)}</p></details>`;
  }

  function oc() {
    return `${heading('自设', '阵雨', '八套服设，包含原画和约稿记录。绘师 <a href="https://space.bilibili.com/24271342">墨间黑沢</a>。')}
      <div class="closet">
        <figure><img data-outfit-art src="${publicRoot}${wardrobe[0].src}" alt="阵雨 · 初始之服" width="380" height="450"></figure>
        <div data-outfit-story aria-live="polite">${outfitStory(wardrobe[0])}</div>
      </div>
      <div class="wardrobe" role="group" aria-label="选择一套服装">${wardrobe.map((entry, i) => `<button type="button" data-outfit="${i}" aria-pressed="${i === 0}"><img src="${publicRoot}${entry.src}" width="80" height="58" alt="" loading="lazy"><span>${escapeHTML(entry.name)}</span></button>`).join('')}</div>`;
  }

  function contact() {
    return `${heading('联系与友链', '给晓雨写信')}
      <div class="contact-grid"><div><a href="mailto:2943984952@qq.com">2943984952@qq.com</a>
        <button type="button" data-copy>复制邮箱</button><span class="mono" role="status" data-copy-result></span>
        <ul class="contact-links">${socials.slice(0, 6).map(([label, , url]) => `<li>${listLink(label, url)}</li>`).join('')}</ul>
      </div><figure class="orbit" aria-label="联系方式的轨道视图">
        <i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><b aria-hidden="true"></b>
        ${socials.map(([label, mark, url, x, y]) => `<a href="${url}" style="--x:${x}%;--y:${y}%" ${url === '#friends' ? 'data-jump="friends"' : ''} aria-label="${label}" title="${label}">${mark}</a>`).join('')}
      </figure></div>
      <section class="text-section" id="friends"><h2>友链</h2><ul>${friends.map(([name, url]) => `<li>${listLink(name, url)}</li>`).join('')}</ul></section>
      <section class="text-section"><h2>留言簿</h2><p>历史留言待从 Livere 导出。新留言区尚未开放。</p></section>`;
  }

  function opening(id) {
    const [mode, title] = openings.find(([key]) => key === id) || openings[0];
    const sketch = mode === 'sketch';
    const art = sketch
      ? `<img src="${publicRoot}assets/bg_big2.webp" alt="阵雨的赛车服插画" width="960" height="540"><canvas data-px-sketch aria-hidden="true"></canvas>`
      : `<div class="opening-destination"><img src="avatar.png" width="64" height="64" alt=""><p class="eyebrow">CODERAINS / 个人索引</p><p class="welcome">你好，我是晓雨。</p></div><canvas data-opening="${mode}" aria-hidden="true"></canvas>`;
    return `${heading('开屏', `${title}序章`)}
      <div class="opening-toolbar">
        <nav class="lab-nav" aria-label="选择序章">${openings.map(([key, name]) => `<a href="#/opening/${key}" ${mode === key ? 'aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
        <a class="button" href="#/">进入个人索引 ↓</a>
      </div>
      <figure class="opening-art"><div>${art}</div>
      <figcaption><span>${sketch ? '阵雨 / 墨间黑沢' : mode === 'boat' ? '拖船 / Kenney' : '双遮罩切页'}</span><button type="button" ${sketch ? 'data-px-replay' : 'data-opening-play'}>${sketch ? '重播线稿' : '重播序章'}</button></figcaption></figure>`;
  }

  const ascii = () => `<figure class="ascii-surface">
        <img src="../pixel-assets/water.webp" alt="用作字符渲染输入的水纹" width="850" height="400">
        <canvas data-px-ascii hidden aria-hidden="true"></canvas>
        <figcaption><span data-ascii-status role="status">水纹原图</span><button type="button" data-ascii-play>播放字符</button></figcaption>
      </figure>`;

  function workroom(id) {
    const [mode, title] = tools.find(([key]) => key === id) || tools[0];
    const panels = {
      ascii,
      rain: () => `<figure class="lab-frame rain-frame">
          <div class="lab-stage rain-stage"><img src="${publicRoot}assets/bg_big2.webp" alt="阵雨的赛车服插画"><canvas data-water aria-hidden="true"></canvas></div>
          <figcaption><span>拖动拨水</span><div><button type="button" data-water-mode aria-pressed="false">雾面</button><button type="button" data-water-drop>落一滴雨</button></div></figcaption>
        </figure>`,
      lamp: () => `<div class="lamp-panel" data-lit="true">
          <div class="lamp-stage">
            <div class="lamp-glow" aria-hidden="true"></div>
            <div class="lamp-handle" data-lamp-handle aria-hidden="true"><i></i></div>
            <article><p class="eyebrow">CodeRains / 随笔</p><h3>代码很好玩，虽然并不总是快乐</h3><time datetime="2025-06-23">2025.06.23</time><br><a href="#/article/aboutstudy">阅读原文 ↗</a></article>
          </div>
          <div class="lamp-controls"><button type="button" data-lamp-power aria-pressed="true">关灯</button><label>灯的位置 <input type="range" min="14" max="86" value="60" data-lamp-position></label></div>
        </div>`,
      portrait: () => `<figure class="lab-frame portrait-frame">
          <div class="lab-stage portrait-stage"><img src="avatar.png" alt="晓雨的黑白点阵头像" width="128" height="128"><canvas data-particles aria-hidden="true"></canvas></div>
          <figcaption><span>移动指针拨开像素</span><button type="button" data-particles-reset>让像素散开</button></figcaption>
        </figure>`,
    };
    return `${heading('交互与图形', '工作间')}
      <div class="workroom-screen" data-mode="${mode}" ${id ? '' : 'data-off'}>
      <header><span>CODERAINS / 工作间</span><button type="button" data-power aria-pressed="${Boolean(id)}">${id ? '关机' : '开机'}</button></header>
      <section data-screen ${id ? 'hidden' : ''}><p>显示器已关机</p></section>
      <section data-tools ${id ? '' : 'hidden'}><nav class="lab-nav" aria-label="工作间目录">
        ${tools.map(([key, name]) => `<a href="#/workroom/${key}" ${mode === key ? 'aria-current="page"' : ''}>${name}</a>`).join('')}
      </nav><h2>${title}</h2>${panels[mode]()}</section></div>`;
  }

  function visitors() {
    return `${heading('访客', '访客地球', '用示例地点预览访客分布。')}
      <div class="visitor-grid"><figure class="lab-frame">
        <canvas data-globe tabindex="0" aria-label="点阵地球，可拖动或用方向键旋转"></canvas>
        <figcaption><span>拖动地球或选择地点</span></figcaption>
      </figure><section class="visitor-list"><h2>示例地点</h2>
        ${places.map(({key, name}) => `<button type="button" data-place="${key}" aria-pressed="false">${name}</button>`).join('')}
        <p data-place-info role="status">选择地点可把它转到正面。</p>
      </section></div>`;
  }

  function missing() {
    return `${heading('个人索引', '没有找到这一页')}<p><a href="#/">返回首页</a></p>`;
  }

  function showEvent(button, selected) {
    const ids = button.dataset.event.split(',');
    const entries = articles.filter(entry => ids.includes(entry.id));
    const lens = main.querySelector('[data-lens]');
    if (selected) main.querySelectorAll('[data-event]').forEach(event => event.setAttribute('aria-pressed', String(event === button)));
    const links = entries.map(entry => listLink(entry.title, articleURL(entry))).join('<br>');
    lens.innerHTML = `<p class="mono">${displayDate(entries[0].publishDate)} / ${topicName[entries[0].category]}</p><p>${links}</p>`;
  }

  main.addEventListener('click', async event => {
    const target = event.target.closest('[data-event], [data-topic], [data-outfit], [data-rain], [data-copy], [data-jump]');
    if (!target) return;
    if (target.hasAttribute('data-event')) showEvent(target, true);
    if (target.hasAttribute('data-topic')) {
      main.querySelectorAll('[data-topic]').forEach(button => button.setAttribute('aria-pressed', String(button === target)));
      main.querySelectorAll('[data-entry-topic]').forEach(row => row.hidden = !['all', row.dataset.entryTopic].includes(target.dataset.topic));
    }
    if (target.hasAttribute('data-outfit')) {
      const entry = wardrobe[Number(target.dataset.outfit)];
      const photo = main.querySelector('[data-outfit-art]');
      photo.src = publicRoot + entry.src;
      photo.alt = `阵雨 · ${entry.name}`;
      main.querySelector('[data-outfit-story]').innerHTML = outfitStory(entry);
      main.querySelectorAll('[data-outfit]').forEach(button => button.setAttribute('aria-pressed', String(button === target)));
    }
    if (target.hasAttribute('data-rain')) {
      const rain = main.querySelector('.sky');
      rain.hidden = !rain.hidden;
      target.setAttribute('aria-pressed', String(!rain.hidden));
      target.textContent = rain.hidden ? '显示点阵雨' : '隐藏点阵雨';
    }
    if (target.hasAttribute('data-copy')) {
      const status = main.querySelector('[data-copy-result]');
      try {
        await navigator.clipboard.writeText('2943984952@qq.com');
        status.textContent = '已复制';
      } catch {
        status.textContent = '请从上方链接复制地址';
      }
    }
    if (target.hasAttribute('data-jump')) {
      event.preventDefault();
      document.getElementById(target.dataset.jump)?.scrollIntoView();
    }
  });
  main.addEventListener('pointerover', event => {
    const marker = event.target.closest('[data-event]');
    if (marker && event.pointerType === 'mouse') showEvent(marker, false);
  });
  main.addEventListener('focusin', event => {
    if (event.target.matches('[data-event]')) showEvent(event.target, false);
  });

  const pages = { about, projects: projectsPage, articles: articlesPage, anime, oc, contact, opening, workroom, visitors, project: projectPage };
  let pending;
  function route(focus = false) {
    if (location.hash === '#content') return;
    pending?.abort();
    pending = new AbortController();
    const { signal } = pending;
    const [page, id] = location.hash.startsWith('#/') ? location.hash.slice(2).split('/') : ['', ''];
    const active = { article: 'articles', project: 'projects' }[page] || page;
    pageNav.innerHTML = sections.map(([key, label]) => `<a href="#/${key}" ${key === active ? 'aria-current="page"' : ''}>${label}</a>`).join('');
    main.className = page ? 'page' : 'home';
    const moreTitles = new Map([['workroom', '工作间'], ['opening', '序章'], ['visitors', '访客地球']]);
    document.title = (sections.find(([key]) => key === active)?.[1] || moreTitles.get(page) || '个人索引') + ' · 晓雨';
    if (page === 'article') void articlePage(id, signal);
    else main.innerHTML = !page ? home() : Object.hasOwn(pages, page) ? pages[page](id) : missing();
    window.scrollTo(0, 0);
    if (focus) main.focus({ preventScroll: true });
    if (['opening', 'workroom', 'visitors'].includes(page)) {
      import('./extras.js').then(module => {
        if (!signal.aborted) module.mount(page, main, motion, signal, places);
      }).catch(error => {
        if (!signal.aborted) console.error(error);
      });
    }
  }
  addEventListener('hashchange', () => route(true));
  route();
})();
