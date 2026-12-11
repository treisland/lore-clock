(() => {
  "use strict";

  // This prototype is opt-in for one catalog entry. Clock Hub still owns
  // loading archives, dossier deep links, and the directory filters.
  const show = window.LORE_SHOWS?.supernatural;
  const dialog = document.getElementById('lore-show-intro');
  const directory = document.getElementById('ch-home-body');
  if (!show?.synopsis || !dialog?.showModal || !directory) return;

  const cover = dialog.querySelector('img');
  cover.src = show.coverImage;
  dialog.querySelector('h2').textContent = show.title;
  dialog.querySelector('.lore-intro-synopsis').textContent = show.synopsis;
  dialog.querySelector('.lore-intro-scope').textContent =
    [show.archiveStats.seasons, show.archiveStats.episodes].join(' · ');

  const controls = '.show-tile-cover, .show-tile-open';
  const homeVisible = () => !document.getElementById('ch-hub-home')?.classList.contains('hidden');
  const isShowTile = (tile) => tile?.querySelector('.show-tile-cover img')?.getAttribute('src') === show.coverImage;
  const matchingTiles = () => Array.from(directory.querySelectorAll('.show-tile')).filter(isShowTile);
  const triggerAt = (saved) => {
    const tiles = matchingTiles();
    return (tiles[saved.index] || tiles[0])?.querySelector(saved.kind);
  };
  function labelTile() {
    for (const tile of matchingTiles()) {
      const button = tile.querySelector('.show-tile-open');
      if (button && button.textContent !== 'VIEW OVERVIEW') button.textContent = 'VIEW OVERVIEW';
      tile.querySelectorAll(controls).forEach(el => el.setAttribute('aria-haspopup', 'dialog'));
      tile.querySelector('.show-tile-cover')?.setAttribute('aria-label', 'View Supernatural overview');
    }
  }
  labelTile();
  new MutationObserver(labelTile).observe(directory, { childList: true, subtree: true });

  let previewContext;
  let archiveReturn;
  let exploring = false;
  let bypass = false;
  const context = (target) => ({
    scroll: window.scrollY,
    index: matchingTiles().indexOf(target.closest('.show-tile')),
    kind: target?.classList.contains('show-tile-open') ? '.show-tile-open' : '.show-tile-cover'
  });
  function restore(saved) {
    if (!saved || !homeVisible()) return;
    requestAnimationFrame(() => {
      triggerAt(saved)?.focus({ preventScroll: true });
      window.scrollTo({ top: saved.scroll, behavior: 'instant' });
    });
  }
  function openPreview() {
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('h2').focus({ preventScroll: true });
  }
  function startPreview(event) {
    if (bypass || dialog.open || !homeVisible() || !(event.target instanceof Element)) return;
    const trigger = event.target.closest(controls);
    if (!trigger || !directory.contains(trigger) || !isShowTile(trigger.closest('.show-tile'))) return;
    if (event.type === 'keydown' && (!trigger.classList.contains('show-tile-cover') || !['Enter', ' '].includes(event.key))) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    previewContext = context(trigger);
    history.pushState({ loreIntro: show.id, ...previewContext }, '');
    openPreview();
  }
  function backToCatalog() {
    if (history.state?.loreIntro === show.id) history.back();
    else {
      dialog.close();
      restore(previewContext);
    }
  }
  directory.addEventListener('click', startPreview, true);
  directory.addEventListener('keydown', startPreview, true);
  dialog.querySelector('[data-intro-back]').addEventListener('click', backToCatalog);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    backToCatalog();
  });
  dialog.querySelector('[data-intro-explore]').addEventListener('click', () => {
    if (exploring) return;
    exploring = true;
    backToCatalog();
  });

  // Registered after Clock Hub's history handler: it recreates the tile
  // before we restore focus or hand the original open action back to it.
  window.addEventListener('popstate', event => {
    if (event.state?.loreIntro === show.id && homeVisible()) {
      // The engine replaces the entry state while rendering the directory.
      history.replaceState(event.state, '');
      previewContext = { scroll: event.state.scroll, kind: event.state.kind, index: event.state.index };
      openPreview();
      return;
    }
    if (dialog.open) {
      dialog.close();
      if (exploring && homeVisible()) {
        exploring = false;
        archiveReturn = previewContext;
        bypass = true;
        try {
          triggerAt(archiveReturn)?.click();
        } finally {
          bypass = false;
        }
        if (homeVisible()) {
          restore(archiveReturn);
          archiveReturn = null;
        } else {
          const heading = document.getElementById('ch-archive-label');
          heading?.setAttribute('tabindex', '-1');
          heading?.focus({ preventScroll: true });
        }
      } else {
        exploring = false;
        restore(previewContext);
      }
    } else if (homeVisible() && archiveReturn) {
      restore(archiveReturn);
    }
  });
  for (const id of ['ch-hub-home-btn', 'ch-hub-back-btn']) {
    document.getElementById(id)?.addEventListener('click', () => restore(archiveReturn));
  }
})();
