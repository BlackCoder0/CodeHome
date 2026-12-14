const variants = [
  ['crt', '复古电脑', '开机后进入桌面。项目、文章和联系各有窗口，像在用一台旧电脑。', 'CodeRains OS'],
  ['index', '像素索引', '黑白点阵、文字目录和交互项目索引，访问即见个人简介。', 'Personal index'],
  ['workbench', '开发者工作台', '侧栏与编辑器分栏，从 README 切到项目，右侧同步看截图。', 'README.md'],
  ['room', '雨夜创作室', '从雨窗进入创作室，桌上的台灯、便笺和画夹对应不同内容。', '雨夜创作室'],
  ['magazine', '个人杂志', '一期一张封面，向下阅读卷首、跨页项目和文章目录。', '晓雨刊'],
  ['film', '线稿序章', '线稿转彩色，可以立即跳过。后续画面用横幅和章节推进。', '晓 雨'],
];

const sections = [
  ['about', '个人介绍'], ['projects', '项目'], ['articles', '文章'],
  ['anime', '追番'], ['oc', '阵雨 · 自设'], ['contact', '联系 / 友链 / 留言'],
];
const projects = [
  { name: 'MadokaRunes', type: 'Vue 3 / JavaScript', text: '《魔法少女小圆》同人工具站，包含魔女文字转换和孵化器相关工具。', image: 'MadokaRunes.png', repo: 'Madoka-Runes' },
  { name: 'myDiary', type: 'Android / Java', text: '复刻《你的名字》中的日记应用，包含日记管理、消失动画和地图标注。', image: 'mydiary.webp', repo: 'myDiary' },
  { name: '方舟粒子特效模拟', type: 'HTML / JavaScript', text: '用粒子重现《明日方舟》官网的流动视觉效果。', image: 'arkpoints.png', repo: 'Arknights-FlowingPoints' },
];
const articles = [
  ['2025-06-29', '2025.06 更新日志', 'chat/20250629UPDATE.html'],
  ['2025-06-23', '代码很好玩，虽然并不总是快乐', 'study/aboutstudy.html'],
  ['2025-06-23', 'Hello World', 'chat/hello.html'],
];
const anime = [['魔法少女小圆', 9717], ['BanG Dream! It’s MyGO!!!!!', 428735], ['末日后酒店', 509986]];
const outfits = [['初始之服', '白发、蓝瞳和浅浅的微笑，阵雨的第一套衣服。'], ['旗袍', '从青花瓷取色的蓝白服设。'], ['泳装', '偏水手服风格的泳装。'], ['黑客服', '宽松外套、凌乱头发和大腿绑带。'], ['赛车服', '护目镜与高马尾，原站开屏插画所用服设。'], ['校服', '深色长裙与古典配饰。'], ['礼服', '把初始服的山荷叶挂饰移到腰间。'], ['实验服', '白大褂、护目镜，以及扎起来的头发。']];
const root = '../public/';
const portrait = `${root}assets/logo/正方形.webp`;
const cover = `${root}assets/bg_big2.webp`;
const intro = '我是晓雨，喜欢做网页交互，也做过 Java 后端和 Android 应用。这里收录我做过的项目、写下的文章和一些喜欢的东西。';
const app = document.querySelector('#app');
const sampleUrl = id => `sample.html?view=${id}`;
const sectionNav = () => sections.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('');
const repoLink = project => `<a href="https://github.com/BlackCoder0/${project.repo}">查看源码 ↗</a>`;
const asset = name => `${root}assets/project/${name}`;
const projectImage = (project, lazy = true) => `<img src="${asset(project.image)}" alt="${project.name}项目图" ${lazy ? 'loading="lazy"' : ''}>`;
const articleList = () => `<ul class="article-list">${articles.map(([date, name, path], index) => `<li><a href="${root}articles/${path}" data-article="${index}"><time>${date}</time><span>${name}</span><span aria-hidden="true">↗</span></a></li>`).join('')}</ul>`;
const animeList = () => `<ul class="plain-list">${anime.map(([name, id]) => `<li><a href="https://bgm.tv/subject/${id}">${name} ↗</a></li>`).join('')}</ul>`;
const profile = () => `<p>${intro}</p><p class="skills">JavaScript · Vue · Next.js · Java · Android · Three.js</p><a href="https://github.com/BlackCoder0">GitHub ↗</a>`;
const contact = () => `
  <div class="contact-grid">
    <div><h3>联系方式</h3><ul class="plain-list"><li><a href="mailto:2943984952@qq.com">邮件 ↗</a></li><li><a href="https://github.com/BlackCoder0">GitHub ↗</a></li><li><a href="https://space.bilibili.com/335768850">哔哩哔哩 ↗</a></li></ul></div>
    <div><h3>友链</h3><ul class="plain-list"><li><a href="https://space.bilibili.com/24271342">墨间黑沢 ↗</a></li><li><a href="https://shiyin.cafe/">时隐重工 ↗</a></li><li><a href="https://miraii.cn/">MuXiaoChen ↗</a></li></ul></div>
    <div><h3>留言簿</h3><details><summary>历史留言存档</summary><p>这里预留给 Livere 历史留言，样板未导入数据。</p></details><details><summary>新留言</summary><p>独立留言系统接入后在此浏览和回复。</p></details></div>
  </div>`;
const wardrobe = () => `
  <div class="wardrobe">
    <img data-outfit-image src="${root}assets/oc/oc1.png" alt="阵雨 · 初始之服" loading="lazy" width="230" height="285">
    <div><h3>阵雨</h3><p>从初始之服到实验服。这是晓雨的自设，由墨间黑沢绘制。</p>
      <label>服装 <select data-outfit-picker>${outfits.map(([name], i) => `<option value="${i}">${name}</option>`).join('')}</select></label>
      <p data-outfit-caption aria-live="polite">${outfits[0][1]}</p>
      <details><summary>角色与约稿记录</summary><p>由朋友介绍认识画师，从第一套服设开始逐步补全角色。蓝白色旗袍、赛车服等造型来自各自的设计灵感。</p></details>
    </div>
  </div>`;
const projectList = () => `<div class="project-list">${projects.map(p => `<article><h3>${p.name}</h3><p class="skills">${p.type}</p><p>${p.text}</p>${repoLink(p)}</article>`).join('')}</div>`;
const extraSections = () => `
  <section id="anime"><h2>追番</h2>${animeList()}</section>
  <section id="oc"><h2>阵雨 · 自设</h2>${wardrobe()}</section>
  <section id="contact"><h2>联系</h2>${contact()}</section>`;

function compare() {
  app.innerHTML = `<div class="compare-inner"><header><a href="https://www.coderains.cn/">CodeRains ↗</a><span>首页重构</span></header>
    <p class="direction-invite"><span>以新锐原站为基准</span><a href="index-language/index.html">打开新版个人索引 <span aria-hidden="true">↗</span></a></p>
    <p class="direction-invite"><span>从「像素索引」出发</span><a href="pixel.html">比较四个拓展样板 <span aria-hidden="true">↗</span></a></p>
    <p class="direction-invite"><span>需要更鲜明的设计语言？</span><a href="direction.html">查看 3 个深入设计方向 <span aria-hidden="true">↗</span></a></p>
    <h1>晓雨的六个首页</h1><p class="compare-lede">打开样板，试着找一项项目、读一篇文章，再看看会不会想继续探索。</p>
    <div class="compare-grid">${variants.map(([id, name, desc, title]) => `<a class="sample-card" href="${sampleUrl(id)}"><div class="preview preview-${id}" aria-hidden="true"><span>${title}</span><i></i></div><div class="sample-caption"><h2>${name}</h2><p>${desc}</p><span aria-hidden="true">↗</span></div></a>`).join('')}</div></div>`;
}

function retro() {
  return `<div class="crt-room"><div class="monitor">
    <div class="crt-screen" data-screen>
      <div class="desktop" data-desktop hidden>
        <nav class="desktop-icons" aria-label="桌面应用">${sections.map(([id, label], i) => `<button type="button" data-window="${id}"><span aria-hidden="true">${['▣', '▰', '▤', '▷', '✿', '✉'][i]}</span>${label}</button>`).join('')}</nav>
        <section class="desktop-window" aria-labelledby="window-title" data-window-box>
          <header><h1 id="window-title">关于晓雨</h1><button type="button" data-close aria-label="关闭窗口">×</button></header>
          <div class="window-content" data-window-content></div>
        </section>
        <div class="taskbar"><button type="button" data-window="about">▣  开始</button><span data-task>个人介绍</span><span>CodeRains OS</span></div>
      </div>
      <div class="crt-off" data-off><span>CodeRains</span><button type="button" data-power>⏻　开启电脑</button></div>
    </div>
    <div class="bezel"><span>CodeRains</span><button type="button" data-power aria-label="打开或关闭显示器"><i></i> ⏻</button></div>
  </div></div>`;
}

function pixelIndex() {
  return `<div class="index-inner"><header><a href="#about">CODERAINS</a><nav aria-label="站内目录">${sectionNav()}</nav></header>
    <section class="index-hero" id="about">
      <div><div class="index-avatar"><img src="${portrait}" alt="晓雨头像" width="92" height="92"></div><h1>你好，我是晓雨。</h1><p>${intro}</p></div>
      <aside><h2>开发记录</h2><dl><dt>网页</dt><dd>Vue / Next.js / Three.js</dd><dt>应用</dt><dd>Java / Android</dd><dt>最近更新</dt><dd><a href="#articles">2025.06 更新日志 ↗</a></dd></dl></aside>
    </section>
    <section class="index-timeline" id="projects"><h2>项目索引</h2>
      <div class="rail" role="group" aria-label="选择项目">${projects.map((p, i) => `<button type="button" data-record="${i}" aria-pressed="${i === 0}"><span aria-hidden="true">■</span>${p.name}</button>`).join('')}</div><div data-record-content aria-live="polite"></div>
    </section>
    <section id="articles"><h2>文章</h2>${articleList()}</section>${extraSections()}</div>`;
}

function workbench() {
  return `<div class="editor"><header><span>◈</span><b>CodeRains / Portfolio</b><a href="https://github.com/BlackCoder0">GitHub ↗</a></header>
    <div class="editor-layout"><aside><h2>文件</h2>
      <nav class="files" aria-label="工作台文件"><button data-file="about">README.md</button><strong>项目</strong>${projects.map((p, i) => `<button data-file="project-${i}">${p.name}</button>`).join('')}<strong>其他内容</strong><button data-file="articles">articles.md</button><button data-file="anime">bangumi.md</button><button data-file="oc">oc / 阵雨</button><button data-file="contact">contact.md</button></nav>
    </aside><div class="editor-main"><div class="tab" data-tab>README.md</div><div class="editor-page" data-file-content></div></div>
    <aside class="editor-preview" data-preview aria-label="预览"></aside></div>
    <footer><span>◉ CodeRains</span><span data-editor-status>Markdown</span></footer></div>`;
}

function room() {
  return `<div class="studio"><header><a href="#about">晓雨 / CodeRains</a><a href="https://github.com/BlackCoder0">GitHub ↗</a></header>
    <div class="studio-scene"><div class="room-window" aria-hidden="true"></div><div class="room-desk" aria-hidden="true"></div>
      <div class="studio-intro" id="about"><h1>晓雨的<br>雨夜创作室</h1><p>${intro}</p><a href="#studio-content">查看房间里的内容 ↓</a></div>
      <div class="room-objects" aria-label="房间里的物件">
        <button class="room-lamp" data-light aria-pressed="true"><span></span>台灯</button>
        <a class="room-laptop" href="#projects"><span>CodeRains</span> 项目</a>
        <a class="room-note" href="#articles">文章<br>便笺</a>
        <a class="room-frame" href="#oc"><img src="${portrait}" alt="">自设</a>
        <a class="room-tape" href="#anime">追番</a><a class="room-mail" href="#contact">联系</a>
      </div>
    </div><div class="studio-content" id="studio-content"><section id="projects"><h2>打开电脑 · 项目</h2>${projectList()}</section><section id="articles"><h2>读一张便笺 · 文章</h2>${articleList()}</section>${extraSections()}</div></div>`;
}

function magazine() {
  return `<div class="paper"><header><a href="#about">CODERAINS JOURNAL</a><nav aria-label="杂志目录"><a href="#projects">作品</a><a href="#articles">文章</a><a href="#contact">联系</a></nav></header>
    <section class="paper-cover" id="about"><div class="paper-title"><h1>晓雨刊<span>.</span></h1><p>代码、作品与个人记录</p></div>
      <figure><img src="${cover}" alt="晓雨原站插画" fetchpriority="high"><figcaption>封面 / 阵雨 · 赛车服</figcaption></figure>
      <div class="paper-lede"><h2>卷首</h2><div><p>${intro}</p><a href="#projects">翻到作品 ↓</a></div></div></section>
    <section class="paper-feature" id="projects"><h2>作品</h2><article>${projectImage(projects[0])}<div><p class="skills">${projects[0].type}</p><h3>${projects[0].name}</h3><p>${projects[0].text}</p>${repoLink(projects[0])}</div></article><div class="paper-briefs">${projects.slice(1).map(p => `<article><h3>${p.name}</h3><p>${p.text}</p>${repoLink(p)}</article>`).join('')}</div></section>
    <section id="articles"><h2>文章目录</h2>${articleList()}</section>${extraSections()}</div>`;
}

function film() {
  return `<div class="film"><header><a href="#about">CODERAINS</a><nav aria-label="章节"><a href="#projects">项目</a><a href="#articles">文章</a><a href="#contact">联系</a></nav></header>
    <section class="film-cover play" id="opening"><div class="film-image" aria-hidden="true"><img src="art/line.webp" alt="" class="ink"><img src="${cover}" alt="" class="color"></div>
      <div class="film-title"><h1>晓 雨</h1><p>CodeRains</p><a href="#about" data-skip-intro>进入网站 ↓</a><button data-replay>重播线稿</button></div>
    </section>
    <div class="film-chapters"><nav aria-label="全部章节">${sectionNav()}</nav><section id="about"><h2>关于晓雨</h2>${profile()}</section>
      <section id="projects"><h2>项目</h2><div class="film-frames">${projects.map(p => `<article>${projectImage(p)}<div><h3>${p.name}</h3><p>${p.text}</p>${repoLink(p)}</div></article>`).join('')}</div></section>
      <section id="articles"><h2>文章</h2>${articleList()}</section>${extraSections()}
    </div></div>`;
}

const documentPanels = {
  about: ['关于晓雨', profile], projects: ['项目档案', projectList], articles: ['文章', articleList],
  anime: ['追番', animeList], oc: ['阵雨 · 自设', wardrobe], contact: ['联系、友链与留言', contact],
};
const views = { crt: retro, index: pixelIndex, workbench, room, magazine, film };
const isDesignStudy = document.body.hasAttribute('data-design-study');
const variant = isDesignStudy ? null : new URLSearchParams(location.search).get('view');

if (Object.hasOwn(views, variant)) {
  const chosen = variants.find(([id]) => id === variant);
  document.body.className = `sample ${variant}`;
  document.title = `晓雨 · ${chosen[1]}`;
  app.innerHTML = views[variant]();
  document.querySelector('.review-bar').innerHTML = `<a href="index.html">← 样板总览</a><nav aria-label="切换样板">${variants.map(([id, name]) => `<a href="${sampleUrl(id)}" ${id === variant ? 'aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
} else if (!isDesignStudy) {
  compare();
}

function openDesktopPanel(id) {
  const [title, markup] = documentPanels[id];
  document.querySelector('[data-window-box]').hidden = false;
  document.querySelector('#window-title').textContent = title;
  document.querySelector('[data-task]').textContent = title;
  const content = document.querySelector('[data-window-content]');
  content.innerHTML = markup();
  content.scrollTop = 0;
}

function openFile(id) {
  const file = document.querySelector(`[data-file="${id}"]`);
  const project = id.startsWith('project-') ? projects[Number(id.slice(8))] : null;
  const [title, markup] = project
    ? [project.name, () => `<p class="skills">${project.type}</p><p>${project.text}</p><p>${repoLink(project)}</p>`]
    : documentPanels[id];
  document.querySelector('[data-tab]').textContent = file.textContent;
  document.querySelector('[data-file-content]').innerHTML = `<h1>${title}</h1>${markup()}${id === 'about' ? `<h2>项目</h2>${projectList()}` : ''}`;
  document.querySelector('[data-preview]').innerHTML = project
    ? `<h2>项目预览</h2>${projectImage(project, false)}`
    : `<h2>个人资料</h2><img src="${portrait}" alt="晓雨头像"><p>晓雨 / CodeRains</p><p>网页交互 · Android 应用</p>`;
  document.querySelector('[data-editor-status]').textContent = project ? project.type : 'Markdown';
  document.querySelectorAll('[data-file]').forEach(button => button.setAttribute('aria-pressed', String(button === file)));
}

function showRecord(index) {
  const project = projects[index];
  document.querySelector('[data-record-content]').innerHTML = `<h3>${project.name}</h3><p>${project.text}</p>${repoLink(project)}`;
  document.querySelectorAll('[data-record]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.record) === index)));
}

if (variant === 'index') showRecord(0);
if (variant === 'workbench') openFile('about');
if (variant === 'crt') openDesktopPanel('about');

async function readArticle(index, [date, name, path] = articles[index]) {
  const reader = document.querySelector('#reader');
  reader.dataset.article = index;
  const body = reader.querySelector('.reader-body');
  reader.querySelector('#reader-title').textContent = name;
  reader.querySelector('time').textContent = date;
  body.textContent = '正在打开文章…';
  reader.showModal();
  body.scrollTop = 0;

  try {
    const response = await fetch(`${root}articles/${path}`);
    if (!response.ok) throw new Error('Article unavailable');
    const parsed = new DOMParser().parseFromString(await response.text(), 'text/html');
    const source = parsed.querySelector('article');
    if (!source) throw new Error('Article body unavailable');
    source.querySelectorAll('script, style, iframe').forEach(element => element.remove());
    source.querySelectorAll('img[src^="./"]').forEach(img => {
      img.setAttribute('src', root + img.getAttribute('src').slice(2));
      img.loading = 'lazy';
    });
    if (reader.open && reader.dataset.article === String(index)) body.replaceChildren(source);
  } catch {
    if (reader.open && reader.dataset.article === String(index)) {
      body.innerHTML = `<p>暂时无法打开阅读器。<a href="${root}articles/${path}">查看原文</a></p>`;
    }
  }
}

app.addEventListener('click', event => {
  const article = event.target.closest('[data-article]');
  if (article && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    void readArticle(Number(article.dataset.article));
    return;
  }
  const button = event.target.closest('button');
  if (!button) {
    if (event.target.closest('[data-skip-intro]')) document.querySelector('.film-cover').classList.remove('play');
    return;
  }
  if (button.hasAttribute('data-power')) {
    const desktop = document.querySelector('[data-desktop]');
    desktop.hidden = !desktop.hidden;
    document.querySelector('[data-off]').hidden = !desktop.hidden;
    const target = desktop.hidden ? document.querySelector('[data-off] button') : document.querySelector('.desktop-icons button');
    target.focus();
  }
  if (button.hasAttribute('data-window')) openDesktopPanel(button.dataset.window);
  if (button.hasAttribute('data-close')) {
    document.querySelector('[data-window-box]').hidden = true;
    document.querySelector('.desktop-icons button').focus();
  }
  if (button.hasAttribute('data-file')) openFile(button.dataset.file);
  if (button.hasAttribute('data-record')) showRecord(Number(button.dataset.record));
  if (button.hasAttribute('data-light')) {
    const lightOn = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!lightOn));
    button.closest('.studio-scene').classList.toggle('dark-room', lightOn);
  }
  if (button.hasAttribute('data-replay')) {
    const opening = document.querySelector('.film-cover');
    opening.classList.remove('play');
    requestAnimationFrame(() => requestAnimationFrame(() => opening.classList.add('play')));
  }
});

app.addEventListener('change', event => {
  const select = event.target.closest('[data-outfit-picker]');
  if (!select) return;
  const outfit = outfits[Number(select.value)];
  const gallery = select.closest('.wardrobe');
  const image = gallery.querySelector('[data-outfit-image]');
  image.src = `${root}assets/oc/oc${Number(select.value) + 1}.png`;
  image.alt = `阵雨 · ${outfit[0]}`;
  gallery.querySelector('[data-outfit-caption]').textContent = outfit[1];
});
