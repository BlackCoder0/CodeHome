(() => {
      const lightFrame = document.getElementById('lamp-study-frame');
      function routeArticle() {
        const match = location.hash.match(/^#article-(.+)$/);
        if (!match) return;
        let tries = 0;
        const choose = () => {
          if (location.hash !== match[0]) return;
          const frame = lightFrame.contentDocument;
          if (!frame?.querySelector('.surface')) {
            if (tries++ < 80) setTimeout(choose, 100);
            return;
          }
          let article;
          try { article = pixelContent.articles.find(item => item.id === decodeURIComponent(match[1])); } catch { return; }
          if (!article) return;
          const book = [...frame.querySelectorAll('.shelf-book')].find(item =>
            item.getAttribute('aria-label') === '翻开《' + article.title + '》');
          if (!book) {
            if (tries++ < 80) setTimeout(choose, 120);
            return;
          }
          if (book.getAttribute('aria-pressed') !== 'true') {
            book.click();
            if (tries++ < 80) setTimeout(choose, 120);
          }
        };
        choose();
      }
      function connectReadingBridge() {
        let tries = 0;
        const connect = () => {
          const doc = lightFrame.contentDocument;
          if (!doc?.querySelector('.surface')) {
            if (tries++ < 80) window.setTimeout(connect, 100);
            return;
          }
          if (doc.documentElement.dataset.readingBridge === 'connected') return;
          doc.documentElement.dataset.readingBridge = 'connected';
          doc.addEventListener('click', event => {
            const button = event.target.closest('.shelf-book');
            if (!button) return;
            window.setTimeout(() => {
              const selected = doc.querySelector('.shelf-book[aria-pressed="true"]');
              if (!selected) return;
              const article = pixelContent.articles.find(item =>
                '翻开《' + item.title + '》' === selected.getAttribute('aria-label'));
              if (!article) return;
              const hash = '#article-' + article.id;
              if (location.hash !== hash) {
                history.replaceState(null, '', hash);
                parent.postMessage({type:'coderains-article-route', hash}, location.origin);
              }
            }, 0);
          });
          const main = doc.querySelector('main');
          if (main) {
            const resizeLampFrame = () => {
              const height = Math.ceil(Math.max(main.scrollHeight, main.getBoundingClientRect().height));
              if (height <= 600 || height >= 4000) return;
              const currentHeight = Math.ceil(lightFrame.getBoundingClientRect().height);
              const delta = height - currentHeight;
              if (Math.abs(delta) < 2) return;
              const frameBottom = lightFrame.getBoundingClientRect().bottom;
              lightFrame.style.height = height + 'px';
              lightFrame.parentElement.style.height = height + 'px';
              if (frameBottom <= 0) window.scrollBy({ top: delta, behavior: 'instant' });
            };
            new ResizeObserver(resizeLampFrame).observe(main);
            resizeLampFrame();
          }
          routeArticle();
        };
        connect();
      }
      lightFrame.addEventListener('load', connectReadingBridge);
      window.addEventListener('hashchange', routeArticle);
      routeArticle();
      let resizeFrame;
      new ResizeObserver(() => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
          const main = document.querySelector('main');
          parent.postMessage({type:'coderains-redesign-height',height:Math.max(main.scrollHeight,main.getBoundingClientRect().height)},location.origin);
        });
      }).observe(document.querySelector('main'));
})();
