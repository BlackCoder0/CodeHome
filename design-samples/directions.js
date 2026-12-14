const root = '../public/';
const routes = [
  ['nocturne', '夜雨片场', '全屏大图、克制文字、片尾章节。让来访者先感受到这个人，再看作品。'],
  ['fieldnotes', '点阵田野', '把个人网站当成一册会更新的索引本。信息清楚，像素点只出现在真正值得记住的地方。'],
  ['cutout', '阵雨创作刊', '用撞色、剪贴式裁切和边缘文字呈现作品与自设，像一份每期都在生长的个人刊物。'],
];
const projects = [
  { name: 'MadokaRunes', kind: '个人工具站', tech: 'Vue 3 / JavaScript', note: '围绕《魔法少女小圆》制作的工具集合。规则、转换和收藏入口组成了一个小型专题站。', image: 'MadokaRunes.png', repo: 'Madoka-Runes' },
  { name: 'myDiary', kind: 'Android 应用', tech: 'Android / Java', note: '从《你的名字》的日记意象出发，把记录、地图和消失动画放进同一段使用流程。', image: 'mydiary.webp', repo: 'myDiary' },
  { name: 'Arknights Flowing Points', kind: '交互实验', tech: 'HTML / Canvas', note: '用粒子重现《明日方舟》官网的流动图形。关注图形如何从受力变回原来的轮廓。', image: 'arkpoints.png', repo: 'Arknights-FlowingPoints' },
];
const article = { title: '代码很好玩，虽然并不总是快乐', date: '2025.06.23', url: `${root}articles/study/aboutstudy.html` };
const outfits = ['初始之服', '旗袍', '泳装', '黑客服', '赛车服', '校服', '礼服', '实验服'];
const picture = name => `${root}assets/project/${name}`;
const workLinks = () => projects.map((p,i) => `<a href="#project-${i}">${p.name}</a>`).join('');
const image = (p, alt = p.name) => `<img src="${picture(p.image)}" alt="${alt}" loading="lazy" width="960" height="600">`;
const profileText = '我是晓雨，喜欢把想法拆成界面、交互和可以运行的小东西。这里放着我做过的项目、写过的文章，以及一些长期喜欢的角色和故事。';

function projectsEditorial() {
  return `<section class="work-list" id="projects"><div class="section-heading"><p>几个做过的项目</p><h2>做过的事，<br>都留下痕迹。</h2></div>
    ${projects.map((p,i)=>`<article id="project-${i}" class="work-work work-${i}"><div class="work-copy"><p class="work-kind">${p.kind} / ${p.tech}</p><h3>${p.name}</h3><p>${p.note}</p><a href="https://github.com/BlackCoder0/${p.repo}">打开项目仓库 <span aria-hidden="true">↗</span></a></div><figure>${image(p)}<figcaption>${String(i+1).padStart(2,'0')}　界面记录</figcaption></figure></article>`).join('')}</section>`;
}

function articleSection() {
  return `<section class="article-section" id="articles"><p class="section-kicker">最近写下的东西</p><a href="${article.url}"><span>${article.date}</span><h2>${article.title}</h2><span class="read-word">阅读原文 ↗</span></a></section>`;
}

function contactSection() {
  return `<footer id="contact" class="contact-section"><div class="contact-top"><div><p>联系晓雨</p><a href="mailto:2943984952@qq.com">给晓雨写信 ↗</a></div><nav aria-label="晓雨的社交账号"><a href="https://github.com/BlackCoder0">GitHub</a><a href="https://gitee.com/code-liang">Gitee</a><a href="https://space.bilibili.com/335768850">哔哩哔哩</a></nav></div><div class="friend-strip" id="friends"><span>常去串门的朋友</span><nav aria-label="友链"><a href="https://space.bilibili.com/24271342">墨间黑沢</a><a href="https://shiyin.cafe/">时隐重工</a><a href="https://miraii.cn/">MuXiaoChen</a><a href="https://rainmorime.com/">RainMorime</a><a href="https://blog.roxymagic.top/">Roxy_Magic</a></nav><p>旧留言正在归档，独立留言簿正在筹备。</p></div></footer>`;
}

function nocturne() {
  document.body.className = 'direction nocturne';
  return `<header class="nocturne-nav"><a href="#top">CODERAINS</a><nav aria-label="页面目录"><a href="#about">关于</a><a href="#projects">项目</a><a href="#articles">文章</a></nav><span class="weather-line">晓雨的个人网站</span></header>
    <section class="nocturne-hero" id="top"><div class="poster-art"><img src="${root}assets/bg_big2.webp" alt="晓雨网站的原始插画" fetchpriority="high"><span class="poster-mark">晓雨的个人主页<br>阵雨赛车服</span><span class="poster-cross" aria-hidden="true">✳</span></div>
      <div class="hero-type"><p class="small-title">晓雨的个人主页　2026</p><h1>你好，<br>我是晓雨。</h1><p class="hero-intro">做网页，写点东西，<br>把喜欢的事留在这里。</p><a href="#about" class="discover">认识一下晓雨 <span aria-hidden="true">↓</span></a></div>
      <div class="hero-edge" aria-hidden="true">滚动，继续看　/　SCROLL TO EXPLORE</div></section>
    <section class="about-nocturne" id="about"><p class="section-kicker">ABOUT XIAOYU</p><h2>${profileText}</h2><div class="skill-line"><span>主要方向</span><p>Web UI / Creative Coding / Android</p></div></section>
    ${projectsEditorial()}${articleSection()}${contactSection()}`;
}

function fieldnotes() {
  document.body.className = 'direction fieldnotes';
  const rows = projects.map((p,i)=>`<button class="field-row" type="button" data-entry="${i}" aria-pressed="${i===0}"><span class="field-pixel" aria-hidden="true"></span><span><strong>${p.name}</strong><small>${p.kind}　${p.tech}</small></span><span class="field-open" aria-hidden="true">↗</span></button>`).join('');
  return `<header class="field-header"><a href="#top">晓雨的个人索引</a><span>个人站点　持续更新</span><a href="#contact">打个招呼</a></header>
    <div class="field-layout"><aside class="field-index"><p class="field-label">你好，我是</p><h1>晓雨<span>。</span></h1><p>${profileText}</p><ul><li>开发记录</li><li>个人项目</li><li>文章笔记</li><li>正在追番</li></ul><a href="#projects">进入项目索引 ↓</a></aside>
      <section class="field-main" id="projects"><div class="field-heading"><div><p>项目索引 / 03 项</p><h2>造过的东西</h2></div><span class="field-coord">WEB<br>JAVA<br>ANDROID</span></div>
        <div class="field-content"><div class="field-list" role="group" aria-label="选择一个项目">${rows}</div><article class="field-detail" data-entry-detail aria-live="polite"></article></div>
        <section class="field-margin" id="articles"><p>最近写下的东西</p><a href="${article.url}"><time>${article.date}</time><strong>${article.title}</strong><span aria-hidden="true">↗</span></a><p class="field-margin-note">偶尔记录，持续更新。</p></section>
      </section>
    </div><section class="field-elsewhere" id="contact"><div><p>下班后的页面</p><strong>追番 / 写信 / 串门</strong></div><nav><a href="#contact">联系方式</a><a href="#contact">友链</a><a href="#contact">留言</a></nav></section>`;
}

function cutout() {
  document.body.className = 'direction cutout';
  return `<header class="cutout-header"><a href="#top">阵雨的边角料</a><span>晓雨的独立刊物　偶尔更新</span><a href="#contact">读者来信</a></header>
    <section class="cutout-cover" id="top"><div class="cover-words"><p>程序、创作与一些喜欢的事</p><h1>把喜欢的<br>事情做成<br>真的。</h1><a href="#projects">翻开作品目录 ↓</a></div><div class="cover-collage"><figure class="cover-main">${image(projects[0], 'MadokaRunes 项目图') }<figcaption>晓雨的工具小站</figcaption></figure><figure class="cover-portrait"><img src="${root}assets/oc/oc1.png" alt="阵雨的初始之服" width="420" height="620"><figcaption>角色：阵雨</figcaption></figure><span class="cover-sticker">从一个<br>想法开始</span><span class="cover-scribble" aria-hidden="true">✳</span></div></section>
    <section class="cutout-manifesto" id="about"><span>BY XIAOYU</span><p>${profileText}</p><a href="https://github.com/BlackCoder0">看看 GitHub ↗</a></section>
    <section class="cutout-work" id="projects"><div class="cutout-heading"><h2>一些<br>做出来的。</h2><p>把课程作业、兴趣和突然冒出的想法，各自变成可以打开的东西。</p></div>
      ${projects.map((p,i)=>`<article id="work-${i}" class="cutout-project cp-${i}"><div class="cutout-number">${String(i+1).padStart(2,'0')}</div><figure>${image(p)}<figcaption>${p.kind}</figcaption></figure><div><p>${p.tech}</p><h3>${p.name}</h3><p>${p.note}</p><a href="https://github.com/BlackCoder0/${p.repo}">打开项目 ↗</a></div></article>`).join('')}</section>
    <section class="cutout-note" id="articles"><p>夹在本期里的文章</p><a href="${article.url}"><time>${article.date}</time><h2>${article.title}</h2><span>去读这篇文章 ↗</span></a></section>
    <section class="cutout-wardrobe" id="wardrobe"><img src="${root}assets/oc/oc4.png" alt="阵雨身着黑客服设" loading="lazy" width="520" height="700"><div><p>另一个长期在做的系列</p><h2>给阵雨<br>试穿不同的人生。</h2><p>八套服设、八个时刻。约稿和设定的完整故事留在后面的章节。</p><a href="#contact">看阵雨的档案 ↗</a></div><span class="wardrobe-tag">阵雨服装档案　08套</span></section>
    ${contactSection()}`;
}

const builders = { nocturne, fieldnotes, cutout };
const selected = new URLSearchParams(location.search).get('direction');
const app = document.querySelector('#direction-app');
if (!builders[selected]) {
  document.body.className = 'direction-overview';
  app.innerHTML = `<header><a href="index.html">← 其他样板</a><span>DESIGN STUDY / CODERAINS</span></header><main><div class="overview-aside"><p>三个不同的<br>入口方式。</p><span>WEBSITE DESIGN / 2026</span></div><div class="overview-main"><h1>你会从哪里<br>开始认识晓雨？</h1><section>${routes.map(([id,name,summary])=>`<a href="direction.html?direction=${id}" class="direction-link dlink-${id}"><span class="direction-thumb" aria-hidden="true">${name}</span><span><strong>${name}</strong><small>${summary}</small></span><span aria-hidden="true">↗</span></a>`).join('')}</section></div></main>`;
} else {
  const current = routes.find(([id])=>id===selected);
  app.innerHTML = builders[selected]();
  document.title = `晓雨 · ${current[1]}`;
  document.querySelector('.switcher').innerHTML = `<a href="direction.html">← 三个设计方向</a><nav>${routes.map(([id,name])=>`<a href="direction.html?direction=${id}" ${id===selected?'aria-current="page"':''}>${name}</a>`).join('')}</nav>`;
}

function selectEntry(index) {
  const project = projects[index];
  const target = document.querySelector('[data-entry-detail]');
  target.innerHTML = `<div class="field-detail-image">${image(project, `${project.name} 项目画面`)}</div><div class="field-detail-copy"><p>${project.kind} / ${project.tech}</p><h3>${project.name}</h3><p>${project.note}</p><a href="https://github.com/BlackCoder0/${project.repo}">浏览项目 ↗</a></div>`;
  document.querySelectorAll('[data-entry]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.entry)===index)));
}

app.addEventListener('click',event=>{
  const entry = event.target.closest('[data-entry]');
  if (entry) selectEntry(Number(entry.dataset.entry));
});
if (selected==='fieldnotes') selectEntry(0);
