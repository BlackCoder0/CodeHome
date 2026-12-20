(function () {
  'use strict';

  let mountedStage;
  let activeFlight;
  let flightGeneration = 0;

  function stopFlight() {
    if (!activeFlight) return;
    flightGeneration += 1;
    activeFlight.cancel();
    activeFlight = undefined;
    document.querySelectorAll('.reference-book-flight').forEach((flight) => flight.remove());
    document.querySelectorAll('.shelf-book.is-pulling').forEach((book) => {
      book.classList.remove('is-pulling');
      delete book.dataset.referenceFlight;
    });
  }

  function pullBook(book) {
    const stage = mountedStage;
    const openBook = stage?.querySelector('.open-book') || stage?.querySelector('.mobile-reader');
    if (!stage || !openBook || book.dataset.referenceFlight === 'true') return;
    const start = book.getBoundingClientRect();
    const end = openBook.getBoundingClientRect();
    if (start.width < 2 || start.height < 2 || end.width < 2 || end.height < 2) return;

    stopFlight();
    const generation = flightGeneration;
    book.dataset.referenceFlight = 'true';
    book.classList.add('is-pulling');
    const flight = book.cloneNode(true);
    flight.classList.remove('is-pulling');
    flight.classList.add('reference-book-flight');
    Object.assign(flight.style, {
      position: 'fixed',
      left: `${start.left}px`,
      top: `${start.top}px`,
      width: `${start.width}px`,
      height: `${start.height}px`,
      margin: '0',
      zIndex: '40',
      pointerEvents: 'none',
    });
    flight.setAttribute('aria-hidden', 'true');
    document.body.append(flight);

    const moveX = end.left + end.width * 0.35 - start.left;
    const moveY = end.top + 64 - start.top;
    activeFlight = flight.animate([
      { transform: 'translate3d(0,0,0) rotateY(0deg) scale(1)', offset: 0 },
      { transform: 'translate3d(14px,-8px,0) rotateY(-68deg) scale(1.03)', offset: 0.25 },
      { transform: `translate3d(${moveX}px,${moveY}px,0) rotateY(-18deg) scale(.46)` },
    ], { duration: 760, easing: 'cubic-bezier(.2,.72,.24,1)', fill: 'forwards' });
    activeFlight.finished.catch(() => undefined).finally(() => {
      flight.remove();
      book.classList.remove('is-pulling');
      delete book.dataset.referenceFlight;
      if (activeFlight?.effect?.target === flight) activeFlight = undefined;
      if (generation === flightGeneration) openBook.classList.remove('is-opening');
      stage.querySelector('canvas')?.dispatchEvent(new Event('paint'));
    });
    openBook.classList.remove('is-opening');
    void openBook.offsetWidth;
    openBook.classList.add('is-opening');
    requestAnimationFrame(() => {
      if (generation === flightGeneration) openBook.classList.add('is-opening');
    });
  }

  function mount() {
    const stage = document.querySelector('.stage');
    if (!stage || stage === mountedStage) return Boolean(stage);
    mountedStage = stage;
    stage.addEventListener('click', (event) => {
      const book = event.target.closest?.('.shelf-book');
      if (book && stage.contains(book)) pullBook(book);
    }, true);
    return true;
  }

  if (!mount()) {
    const observer = new MutationObserver(() => {
      if (mount()) observer.disconnect();
    });
    observer.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
  }
}());
