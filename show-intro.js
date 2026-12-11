(() => {
  "use strict";

  // Lore Clock owns this catalog layer; Clock Hub still handles archives,
  // dossier deep links, and the directory's search/filter state.
  const dialog = document.getElementById('lore-show-intro');
  const directory = document.getElementById('ch-home-body');
  if (!dialog?.showModal || !directory) return;

  const byTitle = new Map();
  const byId = new Map();
  for (const entry of window.LORE_CATALOG || []) {
    const show = window.LORE_SHOWS?.[entry.id];
    if (entry.isExternal || !show || !(entry.overviewSynopsis || show.synopsis)) continue;
    const data = {
      ...entry,
      synopsis: entry.overviewSynopsis || show.synopsis,
      scope: [show.archiveStats?.seasons, show.archiveStats?.episodes].filter(Boolean).join(' · ')
    };
    byTitle.set(entry.title, data);
    byId.set(entry.id, data);
  }

  const img = dialog.querySelector('img');
  const heading = dialog.querySelector('h2');
  const trailerButton = dialog.querySelector('[data-intro-trailer]');
  const synopsis = dialog.querySelector('.lore-intro-synopsis');
  const scope = dialog.querySelector('.lore-intro-scope');
  const kicker = dialog.querySelector('.lore-intro-kicker');
  const browse = dialog.querySelector('.lore-intro-navigation');
  const position = dialog.querySelector('.lore-intro-position');
  const previous = browse.querySelector('[data-intro-previous]');
  const next = browse.querySelector('[data-intro-next]');
  const theater = document.getElementById('ch-theater-modal');
  const theaterClose = document.getElementById('ch-theater-close');
  const theaterBridge = document.createElement('dialog');
  theaterBridge.className = 'lore-theater-bridge';
  theaterBridge.setAttribute('aria-labelledby', 'ch-theater-title');
  const theaterSlot = document.createComment('Clock Hub theater original position');
  const theaterAria = ['role', 'aria-modal', 'aria-label'].map(name => [name, theater?.getAttribute(name)]);
  if (theater && theaterClose) {
    theater.before(theaterSlot);
    theater.after(theaterBridge);
  }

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
      if (!homeVisible()) return;
      (triggerAt(saved) || document.getElementById('ch-home-search'))?.focus({ preventScroll: true });
      window.scrollTo({ top: saved.scroll, behavior: 'instant' });
    });
  }
  function catalogTrailer(id) {
    return tilesFor(id).find(tile => tile.querySelector('.show-tile-trailer'))
      ?.querySelector('.show-tile-trailer');
  }
  function returnFromTheater(restoreFocus = true) {
    if (!theaterBridge.open) return;
    theaterBridge.close();
    theaterSlot.after(theater);
    for (const [name, value] of theaterAria) {
      if (value !== null) theater.setAttribute(name, value);
    }
    dialog.classList.remove('is-behind-theater');
    trailerButton.setAttribute('aria-expanded', 'false');
    if (restoreFocus && dialog.open) trailerButton.focus({ preventScroll: true });
  }
  function closeOverviewTheater() {
    if (!theaterBridge.open) return;
    theaterClose.click(); // Clock Hub clears the existing player immediately.
    returnFromTheater(false);
  }
  function openOverviewTheater() {
    const source = catalogTrailer(current?.id);
    if (!source || !theaterClose || !theater || theaterBridge.open || !theater.classList.contains('hidden')) return;
    // Native dialogs are above ordinary page overlays. Temporarily move the
    // existing theater into a top-layer host, before Clock Hub loads its iframe.
    // The catalog button still supplies the title and player behavior.
    for (const [name] of theaterAria) theater.removeAttribute(name);
    theaterBridge.append(theater);
    theaterBridge.showModal();
    dialog.classList.add('is-behind-theater');
    trailerButton.setAttribute('aria-expanded', 'true');
    source.click();
    if (theater.classList.contains('hidden')) {
      returnFromTheater();
      return;
    }
    theaterClose.focus({ preventScroll: true });
  }
  if (theater && theaterClose) {
    new MutationObserver(() => {
      if (theaterBridge.open && theater.classList.contains('hidden')) returnFromTheater();
    }).observe(theater, { attributes: true, attributeFilter: ['class'] });
    theaterBridge.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      // Consume Escape at the top layer so the underlying overview stays open.
      event.preventDefault();
      event.stopPropagation();
      theaterClose.click();
    });
    theaterBridge.addEventListener('cancel', event => {
      event.preventDefault();
      theaterClose.click();
    });
  }

  function render(entry) {
    current = entry;
    trailerButton.hidden = !theater || !theaterClose || !catalogTrailer(entry.id);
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
    closeOverviewTheater();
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
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
  function leavePreview() {
    if (history.state?.loreIntro === marker) history.back();
    else finishPreview();
  }

  directory.addEventListener('click', startPreview, true);
  directory.addEventListener('keydown', startPreview, true);
  trailerButton.addEventListener('click', openOverviewTheater);
  dialog.addEventListener('close', () => { if (!dialog.open) closeOverviewTheater(); });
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
    if (dialog.open && exploring) {
      // Let history restore the catalog scroll before replacing the catalog with the archive.
      requestAnimationFrame(() => {
        if (dialog.open && exploring) finishPreview();
      });
    } else if (dialog.open) finishPreview();
    else if (homeVisible() && archiveReturn) restore(archiveReturn);
  });
  for (const id of ['ch-hub-home-btn', 'ch-hub-back-btn']) {
    document.getElementById(id)?.addEventListener('click', () => restore(archiveReturn));
  }
})();
