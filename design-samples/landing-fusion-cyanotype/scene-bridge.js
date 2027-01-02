/* Keep the embedded rooms in the page's single scroll flow. */
(() => {
  const scene = document.getElementById('redesign-frame');
  const anchor = document.getElementById('articles');
  const mast = document.querySelector('.masthead');
  let previousHeight = 0;
  function sync() {
    const doc = scene.contentDocument;
    const main = doc?.querySelector('main');
    if (!main || !doc.getElementById('article-zone')) return;
    const next = Math.ceil(main.getBoundingClientRect().height);
    const delta = next - previousHeight;
    const above = scene.getBoundingClientRect().bottom <= mast.offsetHeight;
    if (scene.style.height !== next + 'px') scene.style.height = next + 'px';
    anchor.style.top = doc.getElementById('article-zone').offsetTop + 'px';
    if (previousHeight && above && Math.abs(delta) > 1) window.scrollBy({top:delta,behavior:'instant'});
    previousHeight = next;
  }
  window.navigateSite = (hash, instant = false) => {
    let target = document.querySelector(hash);
    if (!target) return;
    if (matchMedia('(min-width: 801px)').matches && ['#anime','#oc'].includes(hash)) target = target.closest('.interests-screen');
    if (hash === '#contact') target = target.closest('.closing');
    if (hash !== '#articles') scene.contentWindow?.dispatchEvent(new Event('leavereading'));
    const top = hash === '#top' ? 0 : scrollY + target.getBoundingClientRect().top - mast.offsetHeight;
    window.scrollTo({top,behavior:instant || hash === '#projects' || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  };
  function openLinkedArticle() {
    if (!location.hash.startsWith('#article-')) return;
    const doc = scene.contentDocument;
    const id = decodeURIComponent(location.hash.slice(9));
    const book = [...(doc?.querySelectorAll('[data-article-id]') || [])].find(el => el.dataset.articleId === id);
    if (!book) return;
    window.navigateSite('#articles',true);
    if (book.getAttribute('aria-pressed') !== 'true') book.click();
  }
  scene.addEventListener('load', () => {
    sync();
    const doc = scene.contentDocument;
    new ResizeObserver(sync).observe(doc.querySelector('main'));
    if (location.hash && !location.hash.startsWith('#article-')) window.navigateSite(location.hash,true);
    openLinkedArticle();
  });
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--mast-height',mast.offsetHeight+'px');
    document.documentElement.style.setProperty('--screen-available',Math.max(280,innerHeight-mast.offsetHeight)+'px');
    sync();
  }).observe(mast);
  window.addEventListener('resize', () => {
    document.documentElement.style.setProperty('--screen-available',Math.max(280,innerHeight-mast.offsetHeight)+'px');
    sync();
  });
  window.addEventListener('hashchange',openLinkedArticle);
  window.addEventListener('load', () => {
    sync();
    if (location.hash.startsWith('#article-')) openLinkedArticle();
    else if (location.hash) window.navigateSite(location.hash,true);
  }, {once:true});
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== scene.contentWindow) return;
    if (event.data?.type === 'coderains-article-route' && /^#article-[\w-]+$/.test(event.data.hash)) {
      history.replaceState(null,'',event.data.hash);
    }
    if (event.data?.type === 'coderains-reader-close') history.replaceState(null,'','#articles');
  });
})();
