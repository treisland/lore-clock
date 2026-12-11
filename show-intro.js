(() => {
  "use strict";

  // Lore Clock owns this catalog layer; Clock Hub still handles archives,
  // dossier deep links, and the directory's search/filter state.
  const dialog = document.getElementById('lore-show-intro');
  const directory = document.getElementById('ch-home-body');
  if (!dialog?.showModal || !directory) return;

  function youtubeId(value) {
    if (typeof value !== 'string') return null;
    const idPattern = /^[A-Za-z0-9_-]{11}$/;
    if (idPattern.test(value)) return value;
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:') return null;
      const host = url.hostname;
      const path = url.pathname.split('/').filter(Boolean);
      let id;
      if (host === 'youtu.be') id = path[0];
      else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(host)) {
        id = url.pathname === '/watch' ? url.searchParams.get('v') :
          (['embed', 'shorts'].includes(path[0]) ? path[1] : null);
      }
      return id && idPattern.test(id) ? id : null;
    } catch {
      return null;
    }
  }

  const byTitle = new Map();
  const byId = new Map();
  for (const entry of window.LORE_CATALOG || []) {
    const show = window.LORE_SHOWS?.[entry.id];
    if (entry.isExternal || !show || !(entry.overviewSynopsis || show.synopsis)) continue;
    const data = {
      ...entry,
      videoId: [entry.trailerUrl, entry.trailerId, show.trailerUrl, show.trailerId].map(youtubeId).find(Boolean),
      synopsis: entry.overviewSynopsis || show.synopsis,
      scope: [show.archiveStats?.seasons, show.archiveStats?.episodes].filter(Boolean).join(' · ')
    };
    byTitle.set(entry.title, data);
    byId.set(entry.id, data);
  }

  const img = dialog.querySelector('img');
  const heading = dialog.querySelector('h2');
  const trailerStage = dialog.querySelector('#lore-intro-trailer');
  const trailerButton = dialog.querySelector('[data-intro-trailer]');
  const trailerLink = dialog.querySelector('.lore-intro-trailer-link');
  const synopsis = dialog.querySelector('.lore-intro-synopsis');
  const scope = dialog.querySelector('.lore-intro-scope');
  const kicker = dialog.querySelector('.lore-intro-kicker');
  const browse = dialog.querySelector('.lore-intro-navigation');
  const position = dialog.querySelector('.lore-intro-position');
  const previous = browse.querySelector('[data-intro-previous]');
  const next = browse.querySelector('[data-intro-next]');
  const controls = '.show-tile-cover, .show-tile-open';
  const homeVisible = () => !document.getElementById('ch-hub-home').classList.contains('hidden');
  const allTiles = () => Array.from(directory.querySelectorAll('.show-tile'));
  const entryFor = tile => byTitle.get(tile?.querySelector('.show-tile-title')?.textContent.trim());
  const tilesFor = id => allTiles().filter(tile => entryFor(tile)?.id === id);
  const triggerAt = (saved) => {
    const tiles = tilesFor(saved.id);
    return (tiles[saved.index] || tiles[0])?.querySelector(saved.kind);
  };
  function visibleQueue() {
    const queue = new Map();
    for (const tile of allTiles()) {
      if (tile.closest('.folder-shelf.is-collapsed')) continue;
      const entry = entryFor(tile);
      if (entry && !queue.has(entry.id)) queue.set(entry.id, entry);
    }
    return [...queue.values()];
  }
  function labelTiles() {
    for (const tile of allTiles()) {
      const entry = entryFor(tile);
      if (!entry) continue;
      const button = tile.querySelector('.show-tile-open');
      if (button && button.textContent !== 'VIEW OVERVIEW') button.textContent = 'VIEW OVERVIEW';
      tile.querySelectorAll(controls).forEach(el => el.setAttribute('aria-haspopup', 'dialog'));
      tile.querySelector('.show-tile-cover')?.setAttribute('aria-label', `View ${entry.title} overview`);
    }
  }
  labelTiles();
  new MutationObserver(labelTiles).observe(directory, { childList: true, subtree: true });

  let origin;
  let archiveReturn;
  let current;
  let queue = [];
  let exploring = false;
  let bypass = false;
  const marker = 'lore-catalog-overview';
  const makeContext = (id, target) => ({
    id,
    scroll: window.scrollY,
    index: tilesFor(id).indexOf(target.closest('.show-tile')),
    kind: target.classList.contains('show-tile-open') ? '.show-tile-open' : '.show-tile-cover'
  });
  function restore(saved) {
    if (!saved || !homeVisible()) return;
    requestAnimationFrame(() => {
      (triggerAt(saved) || document.getElementById('ch-home-search'))?.focus({ preventScroll: true });
      window.scrollTo({ top: saved.scroll, behavior: 'instant' });
    });
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let trailerExitTimer;
  function finishTrailerExit() {
    window.clearTimeout(trailerExitTimer);
    trailerStage.classList.remove('is-leaving');
    dialog.classList.remove('is-trailer-exiting');
    trailerStage.hidden = true;
  }
  function stopTrailer(slideOut = false) {
    const playExit = slideOut && dialog.classList.contains('is-trailer') && !reduceMotion.matches;
    finishTrailerExit();
    // Remove the frame immediately. Only the empty player surface animates out;
    // playback must not continue while the poster comes back.
    trailerStage.replaceChildren();
    trailerLink.hidden = true;
    trailerLink.removeAttribute('href');
    dialog.classList.remove('is-trailer');
    img.hidden = !current?.coverImage;
    trailerButton.textContent = 'Watch trailer';
    trailerButton.setAttribute('aria-expanded', 'false');
    if (playExit) {
      trailerStage.classList.add('is-leaving');
      dialog.classList.add('is-trailer-exiting');
      trailerStage.hidden = false;
      trailerExitTimer = window.setTimeout(finishTrailerExit, 650);
    }
  }
  function toggleTrailer() {
    if (!current?.videoId) return;
    if (dialog.classList.contains('is-trailer')) {
      stopTrailer(true);
      return;
    }
    finishTrailerExit();
    const videoId = current.videoId;
    const iframe = document.createElement('iframe');
    iframe.title = `${current.title} trailer player`;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`;
    trailerLink.href = `https://www.youtube.com/watch?v=${videoId}`;
    trailerLink.hidden = false;
    trailerStage.replaceChildren(iframe);
    trailerStage.hidden = false;
    img.hidden = true;
    dialog.classList.add('is-trailer');
    trailerButton.textContent = 'Back to poster';
    trailerButton.setAttribute('aria-expanded', 'true');
  }
  function render(entry) {
    current = entry;
    stopTrailer();
    trailerButton.hidden = !entry.videoId;
    img.style.setProperty('--lore-overview-cover-position', entry.coverPos || 'center 18%');
    if (entry.coverImage) {
      img.src = entry.coverImage;
      img.hidden = false;
    } else {
      img.removeAttribute('src');
      img.hidden = true;
    }
    heading.textContent = entry.title;
    synopsis.textContent = entry.synopsis;
    scope.textContent = entry.scope;
    scope.hidden = !entry.scope;
    kicker.textContent = ({ tv: 'TV series', film: 'Film', universe: 'Universe' }[entry.medium] || 'Title') + ' overview';
    const index = queue.findIndex(item => item.id === entry.id);
    browse.hidden = index < 0 || queue.length < 2;
    const before = queue[index - 1];
    const after = index < 0 ? undefined : queue[index + 1];
    previous.disabled = !before;
    next.disabled = !after;
    previous.setAttribute('aria-label', before ? `Previous: ${before.title}` : 'Previous title');
    next.setAttribute('aria-label', after ? `Next: ${after.title}` : 'Next title');
    position.textContent = browse.hidden ? '' : `${index + 1} of ${queue.length}`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    heading.focus({ preventScroll: true });
  }
  function step(direction) {
    const index = queue.findIndex(item => item.id === current?.id);
    const entry = index < 0 ? undefined : queue[index + direction];
    if (!entry || exploring) return;
    render(entry);
    if (history.state?.loreIntro === marker) {
      history.replaceState({ ...history.state, selectedId: entry.id }, '');
    }
  }
  function startPreview(event) {
    if (bypass || dialog.open || !homeVisible() || !(event.target instanceof Element)) return;
    const trigger = event.target.closest(controls);
    if (!trigger || !directory.contains(trigger)) return;
    const entry = entryFor(trigger.closest('.show-tile'));
    if (!entry) return;
    if (event.type === 'keydown' && (!trigger.classList.contains('show-tile-cover') || !['Enter', ' '].includes(event.key))) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    origin = makeContext(entry.id, trigger);
    queue = visibleQueue();
    history.pushState({ loreIntro: marker, origin, selectedId: entry.id }, '');
    render(entry);
  }
  function finishPreview() {
    const selected = current;
    stopTrailer();
    dialog.close();
    if (!exploring || !selected || !homeVisible()) {
      exploring = false;
      restore(origin);
      return;
    }
    exploring = false;
    archiveReturn = origin;
    bypass = true;
    try {
      triggerAt({ id: selected.id, index: selected.id === origin.id ? origin.index : 0, kind: origin.kind })?.click();
    } finally {
      bypass = false;
    }
    if (homeVisible()) {
      restore(archiveReturn);
      archiveReturn = null;
    } else {
      const target = document.getElementById('ch-archive-label');
      target?.setAttribute('tabindex', '-1');
      target?.focus({ preventScroll: true });
    }
  }
  function leavePreview() {
    if (history.state?.loreIntro === marker) history.back();
    else finishPreview();
  }

  directory.addEventListener('click', startPreview, true);
  directory.addEventListener('keydown', startPreview, true);
  trailerButton.addEventListener('click', toggleTrailer);
  dialog.addEventListener('close', () => { if (!dialog.open) stopTrailer(); });
  trailerStage.addEventListener('animationend', event => {
    if (event.target === trailerStage && event.animationName === 'lore-intro-trailer-exit') finishTrailerExit();
  });
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    if (browse.hidden) return;
    event.preventDefault();
    event.stopPropagation();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });
  dialog.querySelector('[data-intro-back]').addEventListener('click', leavePreview);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    leavePreview();
  });
  dialog.querySelector('[data-intro-explore]').addEventListener('click', () => {
    if (exploring) return;
    exploring = true;
    leavePreview();
  });

  // The engine's listener runs first and recreates catalog tiles on Back.
  window.addEventListener('popstate', event => {
    if (event.state?.loreIntro === marker && homeVisible()) {
      const entry = byId.get(event.state.selectedId);
      if (entry) {
        // Clock Hub replaces the current entry state when it renders home.
        history.replaceState(event.state, '');
        origin = event.state.origin;
        queue = visibleQueue();
        render(entry);
        return;
      }
    }
    if (dialog.open) finishPreview();
    else if (homeVisible() && archiveReturn) restore(archiveReturn);
  });
  for (const id of ['ch-hub-home-btn', 'ch-hub-back-btn']) {
    document.getElementById(id)?.addEventListener('click', () => restore(archiveReturn));
  }
})();
