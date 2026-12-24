(() => {
  const publicRoot = '../../public/';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const html = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
  const get = id => document.getElementById(id);
  const urlFor = path => publicRoot + path.replace(/^(\.\/|\/)/, '');
  const projectMark = '<svg viewBox="0 0 36 30" aria-hidden="true"><path d="M3 6.5h11l3 3h16v16H3z"/><path d="M3 10h30"/></svg>';
  const projectList = get('projects-list');
  if (projectList) {
    projectList.innerHTML = indexData.projects.map(project => `
      <button class="desktop-icon" type="button" id="project-${html(project.id)}" data-project-select="${html(project.id)}" aria-pressed="false">
        <span class="desktop-icon-art">${projectMark}</span><span class="desktop-icon-title">${html(project.title)}</span>
      </button>`).join('');
  }

  const articles = [...pixelContent.articles].sort((a, b) => b.publishDate.localeCompare(a.publishDate));
  const shelfRows = [];
  for (let index = 0; index < articles.length; index += 5) shelfRows.push(articles.slice(index, index + 5));
  const articleList = get('articles-list');
  if (articleList) articleList.innerHTML = shelfRows.map((row, rowIndex) => `
    <div class="book-shelf-row" role="group" aria-label="第 ${rowIndex + 1} 层">
      ${row.map((entry, index) => `<button class="book-spine spine-${(rowIndex * 5 + index) % 7}" type="button" role="listitem"
        id="article-${html(entry.id)}" data-article-select="${html(entry.id)}" aria-pressed="false"
        aria-label="抽出《${html(entry.title)}》，${html(entry.publishDate)}">
        <span class="spine-title">${html(entry.title)}</span><time datetime="${html(entry.publishDate)}">${html(entry.publishDate.slice(2, 7))}</time>
      </button>`).join('')}
      <span class="shelf-board" aria-hidden="true"></span>
    </div>`).join('');
  const bookCount = get('book-count');
  if (bookCount) bookCount.textContent = `${articles.length} 本`;

  get('anime-list').innerHTML = `<div class="watch-seasons">${Object.entries(indexData.anime).map(([season, entries]) =>
    `<section><h3>${html(season)}</h3><ul>${entries.map(entry =>
      `<li><a href="https://bgm.tv/subject/${Number(entry.id)}">${html(entry.note)}</a></li>`).join('')}</ul></section>`).join('')}</div>`;

  const seasonPanels = [...document.querySelectorAll('.watch-seasons > section')];
  const seasonTabs = document.createElement('nav');
  seasonTabs.className = 'season-tabs';
  seasonTabs.setAttribute('aria-label', '选择追番分组');
  const compactSeasons = matchMedia('(min-width: 0px)');
  let selectedSeason = 0;
  function showSeason(index) {
    selectedSeason = index;
    seasonPanels.forEach((panel, i) => { panel.hidden = compactSeasons.matches && i !== index; });
    [...seasonTabs.children].forEach((button, i) => button.setAttribute('aria-pressed',String(i === index)));
  }
  seasonPanels.forEach((panel, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = panel.querySelector('h3').textContent;
    button.addEventListener('click', () => {
      const rect = seasonPanels[selectedSeason].getBoundingClientRect();
      showSeason(index);
      window.siteMotion.from(panel, { ...rect.toJSON(), height: panel.getBoundingClientRect().height });
    });
    seasonTabs.append(button);
  });
  get('anime-list').prepend(seasonTabs);
  compactSeasons.addEventListener('change', () => showSeason(selectedSeason));
  showSeason(0);

  const friends = [
    ['墨间黑沢', 'https://space.bilibili.com/24271342', '阵雨的绘师'],
    ['时隐重工', 'https://shiyin.cafe/', '兴趣使然的未来主义建造者'],
    ['MuXiaoChen', 'https://miraii.cn/', '柴米油盐酱醋茶'],
    ['RainMorime', 'https://www.rainmorime.com', '你我命运与此刻纠缠不休'],
    ['Roxy_Magic の咖啡馆', 'https://blog.roxymagic.top/', '今日之页当以真本事为墨'],
  ];
  get('friends-list').innerHTML = friends.map(([name, link, description]) =>
    `<li><a href="${link}"><span>${name} ↗</span><small>${description}</small></a></li>`).join('');

  const mailStatus = document.querySelector('.copy-status');
  document.addEventListener('click', async event => {
    const copy = event.target.closest('[data-copy-mail]');
    if (!copy) return;
    try {
      await navigator.clipboard.writeText('2943984952@qq.com');
      mailStatus.textContent = '已复制邮箱地址';
      clearTimeout(copyMailTimer);
      copyMailTimer = setTimeout(() => { mailStatus.textContent = ''; }, 2500);
    } catch {
      mailStatus.textContent = '可选中邮箱地址手动复制。';
    }
  });
  let copyMailTimer;

  const nav = [...document.querySelectorAll('.site-nav a')];
  const navCursor = document.createElement('span');
  navCursor.className = 'nav-cursor';
  navCursor.setAttribute('aria-hidden', 'true');
  nav[0].parentElement.prepend(navCursor);
  const chapters = nav.map(link => get(link.hash.slice(1)));
  const progress = document.querySelector('.read-progress');
  function updateScroll() {
    let current = chapters.findLastIndex(section => section.getBoundingClientRect().top <= 135);
    const interest = document.querySelector('.interests-screen')?.getBoundingClientRect();
    if (interest && matchMedia('(min-width: 801px)').matches && interest.top <= 135 && interest.bottom > 135) {
      current = nav.findIndex(link => link.hash === (location.hash === '#oc' ? '#oc' : '#anime'));
    }
    nav.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const active = nav[current];
    navCursor.hidden = !active;
    if (active) {
      navCursor.style.translate = active.offsetLeft + 'px ' + active.offsetTop + 'px';
      navCursor.style.width = active.offsetWidth + 'px';
      navCursor.style.height = active.offsetHeight + 'px';
    }
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--progress', total > 0 ? Math.min(1, scrollY / total) : 0);
    scrollFrame = 0;
  }
  let scrollFrame;
  function scheduleScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  new ResizeObserver(scheduleScroll).observe(get('content'));
  new ResizeObserver(scheduleScroll).observe(nav[0].parentElement);
  updateScroll();

  function followHash() {
    const old = location.hash.startsWith('#/');
    const alias = location.hash.replace(/^#\//, '');
    const legacy = { '': 'top', opening: 'top', workroom: 'about', visitors: 'guestbook' };
    const target = old ? (legacy[alias] ?? alias.replace(/^(article|project)\//, '$1-')) : location.hash.slice(1);
    const section = get(target);
    if (!section) return;
    if (old) history.replaceState(null, '', '#' + target);
    if (section instanceof HTMLButtonElement && section.dataset.articleSelect) section.click();
    if (section instanceof HTMLButtonElement && section.dataset.projectSelect) section.click();
    if (window.navigateSite) window.navigateSite('#' + target);
    else section.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', followHash);
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains('skip-link') || !get(link.hash.slice(1))) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    followHash();
  });
  followHash();
})();
