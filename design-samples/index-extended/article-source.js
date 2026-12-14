const articles = new Map();

export function readArticle(entry) {
  if (!articles.has(entry.htmlPath)) {
    const reading = fetch('../../public/' + entry.htmlPath).then(async response => {
      if (!response.ok) throw new Error('Article unavailable');
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const article = doc.querySelector('article');
      if (!article) throw new Error('Article missing');
      return article;
    }).catch(error => {
      articles.delete(entry.htmlPath);
      throw error;
    });
    articles.set(entry.htmlPath, reading);
  }
  return articles.get(entry.htmlPath);
}

export function appendArticleContent(article, target, entry) {
  const fragment = document.createDocumentFragment();
  const publicRoot = new URL('../../public/', location.href);
  const articleUrl = new URL(entry.htmlPath, publicRoot);
  const allowed = new Set([
    'ARTICLE', 'P', 'H1', 'H2', 'H3', 'H4', 'IMG', 'BR', 'HR', 'BLOCKQUOTE',
    'EM', 'STRONG', 'SPAN', 'DIV', 'UL', 'OL', 'LI', 'A', 'PRE', 'CODE', 'B',
    'I', 'DEL', 'FIGURE', 'FIGCAPTION',
  ]);
  let titleHeadingRemoved = false;

  function append(parent, source) {
    if (source.nodeType === Node.TEXT_NODE) {
      parent.append(source.data);
      return;
    }
    if (!allowed.has(source.tagName)) return;
    if (!titleHeadingRemoved && ['H1', 'H2'].includes(source.tagName)
      && source.textContent.trim() === entry.title.trim()) {
      titleHeadingRemoved = true;
      return;
    }

    const headingNames = { H1: 'h3', H2: 'h4', H3: 'h5', H4: 'h6' };
    const element = document.createElement(headingNames[source.tagName] || source.localName);
    if (source.tagName === 'IMG') {
      const imagePath = (source.getAttribute('src') || '').replace(/^(\.\/|\/)+/, '');
      const image = new URL(imagePath, publicRoot);
      if (image.origin !== publicRoot.origin || !image.pathname.startsWith(publicRoot.pathname)) return;
      element.src = image.href;
      element.alt = source.getAttribute('alt') || '';
      element.loading = 'eager';
    } else if (source.tagName === 'A') {
      try {
        const link = new URL(source.getAttribute('href') || '', articleUrl);
        if (['https:', 'http:', 'mailto:'].includes(link.protocol)) element.href = link.href;
      } catch {
        return;
      }
    }
    for (const child of source.childNodes) append(element, child);
    parent.append(element);
  }

  for (const child of article.childNodes) append(fragment, child);
  target.replaceChildren(fragment);
}
