window.LORE_READY.then(() => {
  "use strict";

  // Lore Clock owns this catalog layer; Clock Hub still handles archives,
  // dossier deep links, and the directory's search/filter state.
  const dialog = document.getElementById('lore-show-intro');
  const directory = document.getElementById('ch-home-body');
  if (!dialog?.showModal || !directory) return;

  const byTitle = new Map();
  const byId = new Map();
  for (const entry of window.LORE_DIRECTORY.catalog) {
    const show = window.LORE_DIRECTORY.itemIndex[entry.id];
    if (entry.isExternal || !show || !(entry.overviewSynopsis || show.synopsis)) continue;
    const data = {
      ...entry,
      seasons: show.seasons || [],
      synopsis: entry.overviewSynopsis || show.synopsis,
      scope: [show.archiveStats?.seasons, show.archiveStats?.episodes].filter(Boolean).join(' · ')
    };
    byTitle.set(entry.title, data);
    byId.set(entry.id, data);
  }

  const status = dialog.querySelector('[data-intro-status]');
  let pendingArchive = null;
  const img = dialog.querySelector('img');
  const overview = dialog.querySelector('.lore-intro-grid');
  const panel = dialog.querySelector('.lore-intro-panel');
  const tabs = [...panel.querySelectorAll('[role="tab"]')];
  const panes = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const triggers = [dialog.querySelector('[data-intro-lens]'), dialog.querySelector('[data-intro-seasons]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 960px)');
  const animation = { duration: 600, easing: 'cubic-bezier(.4, 0, .2, 1)' };
  let panelAnimation;
  let cardAnimation;
  let activeTab = -1;
  let panelTrigger;
  let revealSelectedSeason;
  const activeAnimations = new Set();

  function lockScrollDuring(effect) {
    activeAnimations.add(effect);
    dialog.classList.add('is-title-panel-animating');
    const finish = () => {
      activeAnimations.delete(effect);
      if (!activeAnimations.size) dialog.classList.remove('is-title-panel-animating');
    };
    effect.finished.then(finish, finish);
    return effect;
  }

  function changeLayout(update) {
    const first = overview.getBoundingClientRect();
    cardAnimation?.cancel();
    update();
    if (motion.matches || !desktop.matches || !first.width) return;
    const last = overview.getBoundingClientRect();
    if (!last.width) return;
    cardAnimation = lockScrollDuring(overview.animate([
      { transformOrigin: 'top left', transform: `translate(${first.left - last.left}px, ${first.top - last.top}px) scale(${first.width / last.width}, ${first.height / last.height})` },
      { transformOrigin: 'top left', transform: 'none' }
    ], animation));
  }

  function setTab(index) {
    activeTab = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panes[i].hidden = i !== index;
      triggers[i].setAttribute('aria-expanded', String(i === index));
    });
  }

  function showPanel(index, trigger = triggers[index]) {
    if (triggers[index].hidden) return;
    const wasOpen = activeTab >= 0;
    if (!wasOpen || triggers.includes(trigger)) panelTrigger = trigger;
    setTab(index);
    if (!wasOpen) {
      panelAnimation?.cancel();
      changeLayout(() => {
        dialog.classList.add('has-title-panel');
        panel.hidden = false;
        panel.inert = false;
      });
      if (!motion.matches) panelAnimation = lockScrollDuring(panel.animate([
        { opacity: 0, transform: 'translateX(18px) scale(.97)' },
        { opacity: 1, transform: 'none' }
      ], animation));
    }
    tabs[index].focus({ preventScroll: desktop.matches });
    if (index === 1) revealSelectedSeason?.();
  }

  function closePanel({ restoreFocus = true, immediate = false } = {}) {
    if (activeTab < 0 && (panel.hidden || !immediate)) return;
    panelAnimation?.cancel();
    activeTab = -1;
    triggers.forEach(trigger => trigger.setAttribute('aria-expanded', 'false'));
    if (restoreFocus) panelTrigger?.focus({ preventScroll: true });
    panel.inert = true;
    const hide = () => {
      const update = () => {
        panel.hidden = true;
        dialog.classList.remove('has-title-panel');
        setTab(-1);
      };
      if (immediate) {
        cardAnimation?.cancel();
        update();
      } else changeLayout(update);
    };
    if (immediate || motion.matches) {
      hide();
      return;
    }
    const closing = lockScrollDuring(panel.animate([
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'translateX(18px) scale(.97)' }
    ], { ...animation, fill: 'forwards' }));
    panelAnimation = closing;
    closing.finished.then(() => {
      if (panelAnimation !== closing) return;
      hide();
      closing.cancel();
    }, () => {});
  }

  function togglePanel(index) {
    if (activeTab === index) closePanel();
    else showPanel(index);
  }

  triggers.forEach((trigger, index) => trigger.addEventListener('click', () => togglePanel(index)));
  tabs.forEach((tab, index) => tab.addEventListener('click', () => showPanel(index, tab)));
  panel.querySelector('[data-intro-panel-close]').addEventListener('click', () => closePanel());
  panel.querySelector('[role="tablist"]').addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const visible = tabs.map((tab, index) => tab.hidden ? -1 : index).filter(index => index >= 0);
    if (!visible.length) return;
    event.preventDefault();
    event.stopPropagation();
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    const index = event.key === 'Home' ? visible[0] : event.key === 'End' ? visible.at(-1)
      : visible[(visible.indexOf(activeTab) + step + visible.length) % visible.length];
    showPanel(index, tabs[index]);
  });

  function renderExtras(entry) {
    closePanel({ restoreFocus: false, immediate: true });
    panes.forEach(pane => pane.replaceChildren());
    revealSelectedSeason = undefined;
    const spoilerLevel = window.LORE_HUB?.getCatalogSpoilerLevel(entry.id) ?? 1;
    const allows = (threshold = 1) => threshold <= spoilerLevel;
    const notes = (entry.overviewLens || []).filter(note => allows(note.minSeason));
    triggers[0].hidden = tabs[0].hidden = !notes.length;
    triggers[0].querySelector('span').textContent = 'Catalog Lens (' + notes.length + ')';
    triggers[1].hidden = tabs[1].hidden = !entry.seasons.some(season => season.overview);
    if (notes.length) {
      for (const note of notes) {
        const card = document.createElement('article');
        const title = document.createElement('h3');
        const copy = document.createElement('p');
        title.textContent = note.title;
        copy.textContent = note.summary;
        card.append(title, copy);
        if (note.item) {
          const link = document.createElement('a');
          const route = new URLSearchParams({ show: note.item });
          for (const field of ['view', 'season', 'card', 'branch']) {
            if (note[field]) route.set(field, String(note[field]));
          }
          link.href = '?' + route;
          link.textContent = note.action || (note.card ? 'Open dossier'
            : note.season ? 'View episodes' : note.view === 'episodes' ? 'Open watch guide' : 'Explore archive');
          card.append(link);
        }
        panes[0].append(card);
      }
    }
    if (triggers[1].hidden) return;
    const layouts = ['Carousel', 'Grid', 'List'];
    let layout = 'Carousel';
    try {
      const saved = localStorage.getItem('loreclock_season_layout');
      if (layouts.includes(saved)) layout = saved;
    } catch {}
    const toolbar = document.createElement('div');
    toolbar.className = 'lore-season-toolbar';
    toolbar.setAttribute('role', 'group');
    toolbar.setAttribute('aria-label', 'Season layout');
    const layoutButtons = layouts.map(label => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'util-btn';
      button.textContent = label;
      button.onclick = () => {
        setLayout(label);
        try { localStorage.setItem('loreclock_season_layout', label); } catch {}
      };
      toolbar.append(button);
      return button;
    });
    const picker = document.createElement('div');
    picker.className = 'lore-season-picker';
    const previousSeason = document.createElement('button');
    const nextSeason = document.createElement('button');
    [previousSeason, nextSeason].forEach((button, index) => {
      button.type = 'button';
      button.className = 'util-btn lore-season-arrow';
      button.textContent = index ? '›' : '‹';
      button.setAttribute('aria-label', index ? 'Next season' : 'Previous season');
      button.onclick = () => select(entry.seasons[activeSeason + (index ? 1 : -1)]);
    });
    let activeSeason = 0;
    const rail = document.createElement('div');
    rail.className = 'lore-season-rail';
    rail.setAttribute('role', 'group');
    rail.setAttribute('aria-label', 'Seasons');
    const panel = document.createElement('div');
    panel.className = 'lore-season-panel';
    const buttons = entry.seasons.map(season => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'util-btn';
      const art = document.createElement('img');
      art.alt = '';
      const priorSeason = Math.max(1, season.season - 1);
      const cover = allows(season.overview?.coverMinSeason ?? season.overview?.minSeason ?? priorSeason)
        ? season.overview?.coverImage : "";
      art.src = cover || entry.coverImage;
      button.append(art, 'Season ' + season.season);
      button.onclick = () => select(season);
      rail.append(button);
      return button;
    });
    let watched = [];
    try {
      const saved = JSON.parse(localStorage.getItem('loreclock_watched_' + entry.id) || '[]');
      if (Array.isArray(saved)) watched = saved.filter(code => typeof code === 'string');
    } catch {}
    const watchedCounts = new Map(entry.seasons.map(season => [
      season.season,
      (season.episodes || []).filter((episode, index) => {
        const code = episode.code || ('S' + String(season.season).padStart(2, '0') +
          'E' + String(episode.episode || episode.number || index + 1).padStart(2, '0'));
        return watched.includes(code);
      }).length
    ]));
    revealSelectedSeason = (smooth = false) => {
      if (layout !== 'Carousel' || !rail.clientWidth) return;
      const selected = buttons[activeSeason].getBoundingClientRect();
      const viewport = rail.getBoundingClientRect();
      rail.scrollTo({
        left: rail.scrollLeft + selected.left - viewport.left - (viewport.width - selected.width) / 2,
        behavior: smooth && !motion.matches ? 'smooth' : 'instant'
      });
    };

    function setLayout(value) {
      layout = value;
      picker.dataset.layout = value.toLowerCase();
      layoutButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(layouts[index] === value)));
      previousSeason.hidden = nextSeason.hidden = value !== 'Carousel' || buttons.length < 2;
      revealSelectedSeason();
    }

    function select(season, smooth = true) {
      activeSeason = entry.seasons.indexOf(season);
      buttons.forEach((button, index) => {
        const selected = index === activeSeason;
        button.setAttribute('aria-pressed', String(selected));
        button.tabIndex = selected ? 0 : -1;
      });
      previousSeason.disabled = activeSeason === 0;
      nextSeason.disabled = activeSeason === buttons.length - 1;
      revealSelectedSeason(smooth);
      panel.replaceChildren();
      const title = document.createElement('h3');
      title.textContent = 'Season ' + season.season;
      panel.append(title);
      const progress = document.createElement('p');
      progress.textContent = (watchedCounts.get(season.season) || 0) + ' / ' + (season.episodes?.length || 0) + ' watched';
      panel.append(progress);
      const priorSeason = Math.max(1, season.season - 1);
      if (season.overview?.synopsis && allows(season.overview.minSeason ?? priorSeason)) {
        const copy = document.createElement('p');
        copy.textContent = season.overview.synopsis;
        panel.append(copy);
      }
      const episodes = document.createElement('button');
      episodes.className = 'util-btn';
      episodes.textContent = 'View episodes';
      episodes.onclick = () => exploreArchive(season.season);
      panel.append(episodes);
      if (season.overview?.trailer && allows(season.overview.trailerMinSeason ?? priorSeason)) {
        const link = document.createElement('a');
        link.href = season.overview.trailer;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = season.season > 1 ? 'Watch season trailer (prior-season spoilers)' : 'Watch season trailer';
        panel.append(link);
      } else if (season.overview?.trailer) {
        const locked = document.createElement('p');
        locked.textContent = 'Season trailer is locked by Spoiler Guard.';
        panel.append(locked);
      }
    }
    rail.onkeydown = event => {
      const row = layout === 'Grid' ? 2 : 1;
      const movement = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -row, ArrowDown: row };
      if (!(event.key in movement) && !['Home', 'End'].includes(event.key)) return;
      if (layout === 'Carousel' && ['ArrowUp', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
        : Math.min(buttons.length - 1, Math.max(0, activeSeason + movement[event.key]));
      select(entry.seasons[nextIndex]);
      buttons[nextIndex].focus({ preventScroll: layout === 'Carousel' });
    };
    picker.append(previousSeason, rail, nextSeason);
    panes[1].append(toolbar, picker, panel);
    setLayout(layout);
    select([...entry.seasons].reverse().find(season => watchedCounts.get(season.season)) || entry.seasons[0], false);
  }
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

  const cast = dialog.querySelector('.lore-intro-cast');
  let castOrigin;
  function renderCast(entry) {
    const rows = window.LORE_HUB?.catalogCredits?.(entry.id) || [];
    cast.replaceChildren();
    cast.hidden = !rows.length;
    if (!rows.length) return;
    function action(personId) {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.onclick = () => {
        if (!window.LORE_HUB.openCatalogCredits(entry.id, personId)) return;
        castOrigin = { index: [...cast.children].indexOf(button), top: dialog.scrollTop };
        dialog.close();
        document.getElementById(personId ? 'ch-person-close' : 'ch-credit-search')?.focus({preventScroll:true});
      };
      cast.append(button);
      return button;
    }
    const all = action();
    all.className = 'util-btn';
    all.textContent = 'Cast & crew · ' + rows.length + ' →';
    const seen = new Set();
    for (const {section, personId, person, character, followed} of rows) {
      if (section !== 'cast' || seen.has(personId)) continue;
      seen.add(personId);
      const button = action(personId);
      button.className = 'lore-featured-person';
      const avatar = document.createElement('span');
      avatar.textContent = person.name.split(/\s+/).slice(0,2).map(part => part[0]).join('');
      avatar.setAttribute('aria-hidden', 'true');
      if (person.image) {
        const portrait = new Image();
        portrait.alt = '';
        portrait.loading = 'lazy';
        portrait.onerror = () => portrait.remove();
        portrait.src = person.image;
        avatar.append(portrait);
      }
      const name = document.createElement('strong');
      name.textContent = (followed ? '★ ' : '') + person.name;
      const role = document.createElement('small');
      role.textContent = character || '';
      button.title = [name.textContent, character].filter(Boolean).join(' · ');
      button.append(avatar, name, role);
      if (seen.size === 5) break;
    }
  }

  // Suspend the native dialog while the engine's profile or credits overlay is open.
  const overlays = ['ch-person-modal', 'ch-credits-modal'].map(id => document.getElementById(id)).filter(Boolean);
  const restoreOverview = new MutationObserver(() => {
    if (!castOrigin || overlays.some(el => !el.classList.contains('hidden'))) return;
    const {index, top} = castOrigin;
    castOrigin = null;
    if (!homeVisible() || history.state?.loreIntro !== marker) return;
    renderCast(current);
    dialog.showModal();
    dialog.scrollTop = top;
    (cast.children[index] || heading).focus({preventScroll:true});
  });
  for (const overlay of overlays) {
    restoreOverview.observe(overlay, {attributes:true, attributeFilter:['class']});
    overlay.addEventListener('click', event => {
      if (event.target.closest('.person-jump-show,.person-jump-dossier,.credit-dossier-btn,[data-lens-show]')) castOrigin = null;
    }, true);
  }

  function render(entry) {
    pendingArchive = null;
    status.textContent = '';
    current = entry;
    renderExtras(entry);
    renderCast(entry);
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
    if (!entry) return;
    render(entry);
    if (history.state?.loreIntro === marker) {
      history.replaceState({ ...history.state, selectedId: entry.id }, '');
    }
  }
  function startPreview(event) {
    if (dialog.open || !homeVisible() || !(event.target instanceof Element)) return;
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
    closeOverviewTheater();
    dialog.close();
    restore(origin);
  }

  async function exploreArchive(season) {
    if (!dialog.open || !current || !origin || !homeVisible()) return;
    const tile = triggerAt({
      id: current.id,
      index: current.id === origin.id ? origin.index : 0,
      kind: origin.kind
    })?.closest('.show-tile');
    if (!tile) return;

    const entry = current;
    if (pendingArchive?.entry === entry) return;
    if (!window.LORE_SHOWS[entry.id]) {
      const request = { entry };
      pendingArchive = request;
      status.textContent = 'Loading archive…';
      try {
        await window.LORE_ARCHIVE_SOURCE.fetchShow(entry.id);
      } catch {
        if (pendingArchive === request) {
          pendingArchive = null;
          status.textContent = 'Could not load this archive. Select Explore dossier or View episodes to retry.';
        }
        return;
      }
      if (pendingArchive !== request || !dialog.open || current !== entry || !homeVisible()) return;
      pendingArchive = null;
      status.textContent = '';
    }

    archiveReturn = origin;
    closeOverviewTheater();
    dialog.close();
    // Replace the overview entry directly so history cannot restore catalog scroll during archive entry.
    tile.dispatchEvent(new Event('clockhub:open-archive'));
    if (Number.isInteger(season)) {
      document.dispatchEvent(new CustomEvent('clockhub:open-season', { detail: { season } }));
      return;
    }
    const heading = document.getElementById('ch-archive-label');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
  }

  function leavePreview() {
    if (history.state?.loreIntro === marker) history.back();
    else finishPreview();
  }

  directory.addEventListener('click', startPreview, true);
  directory.addEventListener('keydown', startPreview, true);
  trailerButton.addEventListener('click', openOverviewTheater);
  dialog.addEventListener('close', () => {
    if (!dialog.open) {
      pendingArchive = null;
      status.textContent = '';
      closeOverviewTheater();
      closePanel({ restoreFocus: false, immediate: true });
    }
  });
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key.toLowerCase() === 'l' && !event.repeat && !triggers[0].hidden &&
        !event.target.closest('input, textarea, select, [contenteditable="true"]')) {
      event.preventDefault();
      togglePanel(0);
      return;
    }
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || panel.contains(event.target) || browse.hidden) return;
    event.preventDefault();
    event.stopPropagation();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });
  dialog.querySelector('[data-intro-back]').addEventListener('click', leavePreview);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    if (!panel.hidden) {
      closePanel();
      return;
    }
    leavePreview();
  });
  dialog.querySelector('[data-intro-explore]').addEventListener('click', exploreArchive);

  // The engine's listener runs first and recreates catalog tiles on Back.
  window.addEventListener('popstate', event => {
    if (castOrigin) {
      castOrigin = null;
      for (const el of overlays) el.classList.add('hidden');
    }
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
});
