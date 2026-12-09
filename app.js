(() => {
  // --- Audio Synthesizer (Muted by default) ---
  let sfxEnabled = false;
  let audioCtx = null;

  function playTone(freq = 480, duration = 0.045, type = "sine", gainVal = 0.035) {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore Web Audio errors
    }
  }

  const btnSfx = document.getElementById("btn-sfx");
  btnSfx.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    btnSfx.setAttribute("aria-pressed", String(sfxEnabled));
    btnSfx.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
    if (sfxEnabled) playTone(620, 0.07, "triangle", 0.05);
  });

  // --- Global App State ---
  let activeShow = null;
  let targetTime = Date.now();
  let epochTime = Date.now();
  let currentCategory = "all";
  let currentEra = "all";
  let spoilerLimit = 4;
  let searchQuery = "";
  let viewMode = "carousel";
  let filteredItems = [];
  let activeIndex = 0;
  let autoplayTimer = null;
  let stageHovered = false;
  const prevValues = { days: "", hours: "", minutes: "", seconds: "" };

  // --- DOM References ---
  const quickShowPillsEl = document.getElementById("quick-show-pills");
  const btnOpenShowPicker = document.getElementById("btn-open-show-picker");
  const showPickerModal = document.getElementById("show-picker-modal");
  const pickerClose = document.getElementById("picker-close");
  const showSearchInput = document.getElementById("show-search-input");
  const mediumFilterGroup = document.getElementById("medium-filter-group");
  const showGridEl = document.getElementById("show-grid");

  const showBadgeEl = document.getElementById("show-badge");
  const showArchiveLabelEl = document.getElementById("show-archive-label");
  const showStatusPillEl = document.getElementById("show-status-pill");
  const showEyebrowEl = document.getElementById("show-eyebrow");
  const showTitleEl = document.getElementById("show-title");
  const showSubtitleEl = document.getElementById("show-subtitle");
  const themeSwitcherEl = document.getElementById("theme-switcher");

  const countdownHud = document.getElementById("countdown-hud");
  const premiereSelect = document.getElementById("premiere-select");
  const customDatetime = document.getElementById("custom-datetime");
  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMinutes = document.getElementById("cd-minutes");
  const elSeconds = document.getElementById("cd-seconds");
  const elPhaseTag = document.getElementById("countdown-phase-tag");
  const elMeterLabel = document.getElementById("meter-label");
  const elMeterFill = document.getElementById("meter-fill");
  const elMeterPercent = document.getElementById("meter-percent");

  const filterPillsEl = document.getElementById("filter-pills");
  const eraFilterEl = document.getElementById("era-filter");
  const spoilerSelectEl = document.getElementById("spoiler-select");
  const searchInputEl = document.getElementById("search-input");
  const emptyStateEl = document.getElementById("empty-state");
  const btnResetFilters = document.getElementById("btn-reset-filters");

  const carouselStage = document.getElementById("carousel-stage");
  const viewport = document.getElementById("carousel-viewport");
  const track = document.getElementById("carousel-track");
  const dotsContainer = document.getElementById("dots-container");
  const carouselFooter = document.getElementById("carousel-footer");
  const activeCounter = document.getElementById("active-counter");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");

  const timelineView = document.getElementById("timeline-view");
  const timelineList = document.getElementById("timeline-list");
  const btnViewCarousel = document.getElementById("btn-view-carousel");
  const btnViewTimeline = document.getElementById("btn-view-timeline");
  const btnAutoplay = document.getElementById("btn-autoplay");

  const modalEl = document.getElementById("dossier-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalFallbackEmblem = document.getElementById("modal-fallback-emblem");
  const modalCategory = document.getElementById("modal-category");
  const modalTimelineDate = document.getElementById("modal-timeline-date");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalEra = document.getElementById("modal-era");
  const modalStatus = document.getElementById("modal-status");
  const modalBriefing = document.getElementById("modal-briefing");
  const modalIntelLabel = document.getElementById("modal-intel-label");
  const modalIntelValue = document.getElementById("modal-intel-value");
  const modalAppearances = document.getElementById("modal-appearances");
  const modalConnections = document.getElementById("modal-connections");

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function getIconSvg(iconKey) {
    if (!activeShow) return "";
    const firstKey = Object.keys(activeShow.icons)[0];
    return activeShow.icons[iconKey] || activeShow.icons[firstKey] || "";
  }

  function isSpoiled(item) {
    return (item.minSeason || 1) > spoilerLimit;
  }

  // --- Show Switcher & Directory ---
  let pickerMedium = "all";
  let pickerQuery = "";

  function renderQuickShowPills() {
    quickShowPillsEl.innerHTML = "";
    window.LORE_CATALOG.filter((s) => !s.isExternal).forEach((entry) => {
      const btn = document.createElement("button");
      btn.className = `util-btn${activeShow && activeShow.id === entry.id ? " active" : ""}`;
      btn.textContent = entry.title;
      btn.addEventListener("click", () => {
        if (!activeShow || activeShow.id !== entry.id) {
          loadShow(entry.id);
          playTone(640, 0.05, "triangle", 0.04);
        }
      });
      quickShowPillsEl.appendChild(btn);
    });
  }

  function renderShowDirectory() {
    showGridEl.innerHTML = "";
    const q = pickerQuery.trim().toLowerCase();
    const matches = window.LORE_CATALOG.filter((entry) => {
      const matchMed = pickerMedium === "all" || entry.medium === pickerMedium;
      const matchQ =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q));
      return matchMed && matchQ;
    });

    if (!matches.length) {
      showGridEl.innerHTML = `<p class="mono-label">No matching shows or films found.</p>`;
      return;
    }

    matches.forEach((entry) => {
      const tile = document.createElement("button");
      tile.className = `show-tile${activeShow && activeShow.id === entry.id ? " is-current" : ""}`;
      const mediumLabel = entry.isExternal
        ? "FILM // STANDALONE REPO"
        : entry.medium === "film"
        ? "FILM"
        : "TV SERIES";

      const coverHtml = entry.coverImage
        ? `<img src="${entry.coverImage}" alt="${entry.title}" loading="lazy" />`
        : `<div class="card-fallback-art"><span class="mono-label">${entry.title}</span></div>`;

      tile.innerHTML = `
        <div class="show-tile-cover">
          ${coverHtml}
          <span class="show-tile-medium">${mediumLabel}</span>
        </div>
        <div class="show-tile-body">
          <h3 class="show-tile-title">${entry.title}</h3>
          <p class="show-tile-desc">${entry.subtitle}</p>
        </div>
      `;

      tile.addEventListener("click", () => {
        if (entry.isExternal && entry.externalUrl) {
          window.open(entry.externalUrl, "_blank", "noopener,noreferrer");
        } else {
          loadShow(entry.id);
          closeShowPicker();
          playTone(680, 0.06, "triangle", 0.04);
        }
      });

      showGridEl.appendChild(tile);
    });
  }

  function openShowPicker() {
    renderShowDirectory();
    showPickerModal.classList.remove("hidden");
    showSearchInput.focus();
  }

  function closeShowPicker() {
    showPickerModal.classList.add("hidden");
  }

  btnOpenShowPicker.addEventListener("click", openShowPicker);
  pickerClose.addEventListener("click", closeShowPicker);
  showPickerModal.addEventListener("click", (e) => {
    if (e.target === showPickerModal) closeShowPicker();
  });

  showSearchInput.addEventListener("input", () => {
    pickerQuery = showSearchInput.value;
    renderShowDirectory();
  });

  Array.from(mediumFilterGroup.children).forEach((btn) => {
    btn.addEventListener("click", () => {
      pickerMedium = btn.dataset.medium;
      Array.from(mediumFilterGroup.children).forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderShowDirectory();
    });
  });

  // --- Load Show Configuration ---
  function applyTheme(themeId) {
    document.documentElement.setAttribute("data-theme", themeId);
    if (activeShow) {
      localStorage.setItem(`loreclock_theme_${activeShow.id}`, themeId);
    }
    Array.from(themeSwitcherEl.children).forEach((b) =>
      b.classList.toggle("active", b.dataset.themeChoice === themeId)
    );
  }

  function loadTargetTime() {
    if (!activeShow) return;
    const modeKey = `loreclock_preset_${activeShow.id}`;
    const customKey = `loreclock_custom_${activeShow.id}`;
    const mode = localStorage.getItem(modeKey) || activeShow.defaultPreset;
    const savedCustom = localStorage.getItem(customKey) || "2026-12-31T20:00";

    if (premiereSelect.querySelector(`option[value="${mode}"]`)) {
      premiereSelect.value = mode;
    } else {
      premiereSelect.value = activeShow.defaultPreset;
    }
    customDatetime.value = savedCustom;

    if (premiereSelect.value === "custom") {
      customDatetime.classList.remove("hidden");
      targetTime = new Date(savedCustom).getTime() || Date.now();
    } else {
      customDatetime.classList.add("hidden");
      const preset = activeShow.presets[premiereSelect.value];
      targetTime = preset ? new Date(preset.iso).getTime() : Date.now();
    }
  }

  function loadShow(showId) {
    const show = window.LORE_SHOWS[showId] || window.LORE_SHOWS.yellowjackets;
    activeShow = show;
    localStorage.setItem("loreclock_active_show", show.id);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("show", show.id);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history error on file://
    }

    document.title = `${show.title} // LORE-CLOCK`;
    showBadgeEl.textContent = show.badge;
    showArchiveLabelEl.textContent = show.archiveLabel;
    showStatusPillEl.textContent = show.statusPill;
    showEyebrowEl.textContent = show.eyebrow;
    showTitleEl.innerHTML = `<span class="title-avengers">${show.titleLeft}</span><span class="title-doomsday">${show.titleRight}</span>`;
    showSubtitleEl.textContent = show.subtitle;
    elMeterLabel.textContent = show.meterLabel || "PROGRESSION";

    // Themes
    themeSwitcherEl.innerHTML = "";
    show.themes.forEach((t) => {
      const btn = document.createElement("button");
      btn.className = "util-btn";
      btn.dataset.themeChoice = t.id;
      btn.textContent = t.label;
      btn.addEventListener("click", () => {
        applyTheme(t.id);
        playTone(540, 0.05, "sine", 0.03);
      });
      themeSwitcherEl.appendChild(btn);
    });
    const savedTheme = localStorage.getItem(`loreclock_theme_${show.id}`) || show.defaultTheme;
    applyTheme(savedTheme);

    // Countdown presets
    epochTime = new Date(show.epochIso).getTime();
    premiereSelect.innerHTML = "";
    Object.entries(show.presets).forEach(([key, val]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = val.label;
      premiereSelect.appendChild(opt);
    });
    const customOpt = document.createElement("option");
    customOpt.value = "custom";
    customOpt.textContent = "CUSTOM WATCH PARTY";
    premiereSelect.appendChild(customOpt);

    loadTargetTime();
    updateCountdown();

    // Filters & Dossiers
    currentCategory = "all";
    currentEra = "all";
    searchQuery = "";
    searchInputEl.value = "";
    initShowFilters();
    renderQuickShowPills();
    applyFilters();
    initParticles();
  }

  premiereSelect.addEventListener("change", () => {
    if (!activeShow) return;
    localStorage.setItem(`loreclock_preset_${activeShow.id}`, premiereSelect.value);
    loadTargetTime();
    updateCountdown();
    playTone(500, 0.05);
  });

  customDatetime.addEventListener("change", () => {
    if (activeShow && customDatetime.value) {
      localStorage.setItem(`loreclock_custom_${activeShow.id}`, customDatetime.value);
      loadTargetTime();
      updateCountdown();
    }
  });

  function updateDigit(el, key, value) {
    if (prevValues[key] !== value) {
      prevValues[key] = value;
      el.textContent = value;
      const card = el.closest(".digit-card");
      if (card) {
        card.classList.remove("tick");
        void card.offsetWidth;
        card.classList.add("tick");
        setTimeout(() => card.classList.remove("tick"), 240);
      }
    }
  }

  function updateCountdown() {
    if (!activeShow) return;
    const now = Date.now();
    const diff = Math.max(0, targetTime - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    updateDigit(elDays, "days", pad2(days));
    updateDigit(elHours, "hours", pad2(hours));
    updateDigit(elMinutes, "minutes", pad2(minutes));
    updateDigit(elSeconds, "seconds", pad2(seconds));

    if (diff === 0) {
      elPhaseTag.textContent = activeShow.phaseLabels.arrived;
      countdownHud.classList.add("arrived");
    } else if (days <= 3) {
      elPhaseTag.textContent = activeShow.phaseLabels.imminent;
      countdownHud.classList.remove("arrived");
    } else {
      elPhaseTag.textContent = activeShow.phaseLabels.default;
      countdownHud.classList.remove("arrived");
    }

    const totalSpan = Math.max(1, targetTime - epochTime);
    const elapsed = Math.min(totalSpan, Math.max(0, now - epochTime));
    const pct = (elapsed / totalSpan) * 100;
    elMeterFill.style.width = `${pct.toFixed(2)}%`;
    elMeterPercent.textContent = `${pct.toFixed(2)}%`;
  }

  setInterval(updateCountdown, 1000);

  // --- Dossier Filters & Rendering ---
  function initShowFilters() {
    filterPillsEl.innerHTML = "";
    activeShow.categories.forEach((cat) => {
      const count =
        cat.id === "all"
          ? activeShow.dossiers.length
          : activeShow.dossiers.filter((d) => d.type === cat.id).length;

      const btn = document.createElement("button");
      btn.className = `filter-btn${cat.id === currentCategory ? " active" : ""}`;
      btn.dataset.filter = cat.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat.id === currentCategory));
      btn.innerHTML = `${cat.label} <span class="count-badge">${count}</span>`;

      btn.addEventListener("click", () => {
        currentCategory = cat.id;
        Array.from(filterPillsEl.children).forEach((b) => {
          const selected = b === btn;
          b.classList.toggle("active", selected);
          b.setAttribute("aria-selected", String(selected));
        });
        applyFilters();
        playTone(540, 0.04);
      });

      filterPillsEl.appendChild(btn);
    });

    eraFilterEl.innerHTML = `<option value="all">ALL ZONES / ERAS</option>`;
    const eras = Array.from(new Set(activeShow.dossiers.map((d) => d.era)));
    eras.forEach((era) => {
      const opt = document.createElement("option");
      opt.value = era;
      opt.textContent = era;
      eraFilterEl.appendChild(opt);
    });
  }

  function applyFilters() {
    const q = searchQuery.trim().toLowerCase();
    filteredItems = activeShow.dossiers.filter((item) => {
      const matchCat = currentCategory === "all" || item.type === currentCategory;
      const matchEra = currentEra === "all" || item.era === currentEra;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.era.toLowerCase().includes(q);
      return matchCat && matchEra && matchQuery;
    });

    activeIndex = 0;
    renderCurrentView();
  }

  function resetAllFilters() {
    currentCategory = "all";
    currentEra = "all";
    searchQuery = "";
    eraFilterEl.value = "all";
    searchInputEl.value = "";
    Array.from(filterPillsEl.children).forEach((b) => {
      const isAll = b.dataset.filter === "all";
      b.classList.toggle("active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });
    applyFilters();
  }

  eraFilterEl.addEventListener("change", () => {
    currentEra = eraFilterEl.value;
    applyFilters();
  });

  spoilerSelectEl.addEventListener("change", () => {
    spoilerLimit = Number(spoilerSelectEl.value);
    renderCurrentView();
    playTone(460, 0.05);
  });

  searchInputEl.addEventListener("input", () => {
    searchQuery = searchInputEl.value;
    applyFilters();
  });

  btnResetFilters.addEventListener("click", resetAllFilters);

  function renderCurrentView() {
    const isEmpty = filteredItems.length === 0;
    emptyStateEl.classList.toggle("hidden", !isEmpty);

    if (isEmpty) {
      carouselStage.classList.add("hidden");
      carouselFooter.classList.add("hidden");
      timelineView.classList.add("hidden");
      activeCounter.textContent = "00 / 00";
      return;
    }

    if (viewMode === "carousel") {
      carouselStage.classList.remove("hidden");
      carouselFooter.classList.remove("hidden");
      timelineView.classList.add("hidden");
      renderCarousel();
    } else {
      carouselStage.classList.add("hidden");
      carouselFooter.classList.add("hidden");
      timelineView.classList.remove("hidden");
      renderTimeline();
    }
  }

  function renderCarousel() {
    track.innerHTML = "";
    dotsContainer.innerHTML = "";

    filteredItems.forEach((item, idx) => {
      const emblemSvg = getIconSvg(item.iconKey);
      const spoiled = isSpoiled(item);
      const card = document.createElement("article");
      card.className = `dossier-card${spoiled ? " is-spoiled" : ""}`;
      card.dataset.index = String(idx);
      card.dataset.accent = item.accent;
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", `${item.title}: ${item.subtitle}`);

      const spoilerOverlay = spoiled
        ? `<div class="spoiler-lock"><span>[REDACTED // SEASON ${item.minSeason} SPOILER]</span><small>Raise Spoiler Guard to unlock</small></div>`
        : "";

      const mediaHtml = item.image
        ? `<img class="card-promo-img" src="${item.image}" alt="${item.title} promotional still" loading="lazy" onerror="this.style.display='none'" />`
        : "";

      card.innerHTML = `
        ${spoilerOverlay}
        <div class="card-media">
          <div class="card-fallback-art" aria-hidden="true">
            <div class="fallback-emblem">${emblemSvg}</div>
          </div>
          ${mediaHtml}
          <div class="card-media-scrim" aria-hidden="true"></div>
          <span class="card-type-pill">${item.categoryLabel}</span>
          <div class="card-emblem" aria-hidden="true">${emblemSvg}</div>
        </div>
        <div class="card-body">
          <div class="card-title-block">
            <h2 class="card-title">${item.title}</h2>
            <p class="card-subtitle">${item.subtitle}</p>
          </div>
          <div class="card-badges">
            <span class="meta-badge">${item.era}</span>
            <span class="meta-badge">${item.status}</span>
          </div>
          <p class="card-summary">${item.summary}</p>
          <div class="card-intel">
            <span class="intel-label">${item.intelLabel}</span>
            <span class="intel-value">${item.intelValue}</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        if (idx === activeIndex && !spoiled) {
          openModal(item);
        } else {
          setActiveIndex(idx);
        }
      });

      track.appendChild(card);

      const dot = document.createElement("button");
      dot.className = "dot-btn";
      dot.setAttribute("aria-label", `Focus ${item.title}`);
      dot.addEventListener("click", () => setActiveIndex(idx));
      dotsContainer.appendChild(dot);
    });

    setActiveIndex(Math.min(activeIndex, Math.max(0, filteredItems.length - 1)), false);
  }

  function renderTimeline() {
    timelineList.innerHTML = "";
    const sorted = [...filteredItems].sort((a, b) => a.chronologyOrder - b.chronologyOrder);
    activeCounter.textContent = `${pad2(sorted.length)} ENTRIES`;

    sorted.forEach((item) => {
      const emblemSvg = getIconSvg(item.iconKey);
      const spoiled = isSpoiled(item);
      const row = document.createElement("div");
      row.className = "timeline-item";
      row.dataset.accent = item.accent;

      const thumbImg =
        item.image && !spoiled
          ? `<img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.style.display='none'" />`
          : "";

      row.innerHTML = `
        <div class="timeline-node" aria-hidden="true"></div>
        <article class="timeline-card" tabindex="0">
          <div class="timeline-thumb">
            <div class="card-fallback-art" aria-hidden="true">
              <div class="fallback-emblem">${emblemSvg}</div>
            </div>
            ${thumbImg}
          </div>
          <div class="timeline-info">
            <span class="timeline-date-tag">${item.timelineDate} // ${item.categoryLabel}</span>
            <h3 class="card-title">${spoiled ? "[REDACTED SPOILER]" : item.title}</h3>
            <p class="card-subtitle">${spoiled ? `Requires Season ${item.minSeason}+ Spoiler Guard` : item.subtitle}</p>
            <p class="card-summary">${spoiled ? "Adjust the Spoiler Guard selector above to view this entry." : item.summary}</p>
          </div>
        </article>
      `;

      const cardEl = row.querySelector(".timeline-card");
      cardEl.addEventListener("click", () => {
        if (!spoiled) openModal(item);
      });
      timelineList.appendChild(row);
    });
  }

  function centerActiveCard(animate = true) {
    const cards = Array.from(track.children);
    if (!cards.length) return;
    const activeCard = cards[activeIndex];
    const offset = viewport.clientWidth / 2 - (activeCard.offsetLeft + activeCard.offsetWidth / 2);

    if (!animate) {
      track.style.transition = "none";
      track.style.transform = `translateX(${offset}px)`;
      void track.offsetWidth;
      track.style.transition = "";
    } else {
      track.style.transform = `translateX(${offset}px)`;
    }
  }

  function setActiveIndex(nextIndex, animate = true) {
    const total = filteredItems.length;
    if (!total) return;

    activeIndex = ((nextIndex % total) + total) % total;

    Array.from(track.children).forEach((card, i) => {
      const isActive = i === activeIndex;
      card.classList.toggle("is-active", isActive);
      card.setAttribute("aria-current", isActive ? "true" : "false");
    });

    Array.from(dotsContainer.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === activeIndex);
    });

    activeCounter.textContent = `${pad2(activeIndex + 1)} / ${pad2(total)}`;
    centerActiveCard(animate);
    if (animate) playTone(420, 0.035, "sine", 0.025);
  }

  function stepCarousel(delta) {
    setActiveIndex(activeIndex + delta);
  }

  btnViewCarousel.addEventListener("click", () => {
    viewMode = "carousel";
    btnViewCarousel.classList.add("active");
    btnViewTimeline.classList.remove("active");
    renderCurrentView();
    playTone(540, 0.04);
  });

  btnViewTimeline.addEventListener("click", () => {
    viewMode = "timeline";
    btnViewTimeline.classList.add("active");
    btnViewCarousel.classList.remove("active");
    stopAutoplay();
    renderCurrentView();
    playTone(600, 0.04);
  });

  function startAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
      if (
        !stageHovered &&
        modalEl.classList.contains("hidden") &&
        showPickerModal.classList.contains("hidden") &&
        viewMode === "carousel"
      ) {
        stepCarousel(1);
      }
    }, 4500);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    btnAutoplay.setAttribute("aria-pressed", "false");
  }

  btnAutoplay.addEventListener("click", () => {
    const isPressed = btnAutoplay.getAttribute("aria-pressed") === "true";
    if (isPressed) {
      stopAutoplay();
    } else {
      if (viewMode !== "carousel") btnViewCarousel.click();
      btnAutoplay.setAttribute("aria-pressed", "true");
      startAutoplay();
    }
  });

  carouselStage.addEventListener("mouseenter", () => (stageHovered = true));
  carouselStage.addEventListener("mouseleave", () => (stageHovered = false));

  // --- Dossier Briefing Modal ---
  function openModal(item) {
    modalFallbackEmblem.innerHTML = getIconSvg(item.iconKey);
    if (item.image) {
      modalImg.src = item.image;
      modalImg.alt = `${item.title} promotional still`;
      modalImg.style.display = "block";
      modalImg.onerror = () => { modalImg.style.display = "none"; };
    } else {
      modalImg.style.display = "none";
    }

    modalCategory.textContent = item.categoryLabel;
    modalTimelineDate.textContent = item.timelineDate;
    modalTitle.textContent = item.title;
    modalSubtitle.textContent = item.subtitle;
    modalEra.textContent = item.era;
    modalStatus.textContent = item.status;
    modalBriefing.textContent = item.briefing || item.summary;
    modalIntelLabel.textContent = item.intelLabel;
    modalIntelValue.textContent = item.intelValue;

    modalAppearances.innerHTML = "";
    (item.appearances || []).forEach((ch) => {
      const span = document.createElement("span");
      span.className = "chapter-chip";
      span.textContent = ch;
      modalAppearances.appendChild(span);
    });

    modalConnections.innerHTML = "";
    (item.connections || []).forEach((connId) => {
      const target = activeShow.dossiers.find((d) => d.id === connId);
      if (!target || isSpoiled(target)) return;
      const btn = document.createElement("button");
      btn.className = "connection-chip";
      btn.textContent = `${target.title} →`;
      btn.addEventListener("click", () => {
        closeModal();
        jumpToDossier(connId);
      });
      modalConnections.appendChild(btn);
    });

    modalEl.classList.remove("hidden");
    playTone(720, 0.06, "triangle", 0.04);
  }

  function closeModal() {
    modalEl.classList.add("hidden");
  }

  function jumpToDossier(id) {
    let idx = filteredItems.findIndex((d) => d.id === id);
    if (idx === -1) {
      resetAllFilters();
      idx = filteredItems.findIndex((d) => d.id === id);
    }
    if (idx !== -1) {
      if (viewMode !== "carousel") {
        viewMode = "carousel";
        btnViewCarousel.classList.add("active");
        btnViewTimeline.classList.remove("active");
        renderCurrentView();
      }
      setActiveIndex(idx);
    }
  }

  modalClose.addEventListener("click", closeModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });

  btnPrev.addEventListener("click", () => stepCarousel(-1));
  btnNext.addEventListener("click", () => stepCarousel(1));

  window.addEventListener("keydown", (e) => {
    const isModalOpen = !modalEl.classList.contains("hidden");
    const isPickerOpen = !showPickerModal.classList.contains("hidden");

    if (e.key === "Escape") {
      if (isModalOpen) {
        e.preventDefault();
        closeModal();
        return;
      }
      if (isPickerOpen) {
        e.preventDefault();
        closeShowPicker();
        return;
      }
    }

    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

    if (e.key === "/") {
      e.preventDefault();
      searchInputEl.focus();
      return;
    }

    if (isModalOpen || isPickerOpen || viewMode !== "carousel" || filteredItems.length === 0) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepCarousel(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepCarousel(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(filteredItems.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filteredItems[activeIndex];
      if (!isSpoiled(item)) openModal(item);
    }
  });

  let wheelLock = false;
  viewport.addEventListener(
    "wheel",
    (e) => {
      const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 12) return;
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      stepCarousel(primaryDelta > 0 ? 1 : -1);
      setTimeout(() => { wheelLock = false; }, 220);
    },
    { passive: false }
  );

  let dragStartX = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.button === 0) dragStartX = e.clientX;
  });

  window.addEventListener("pointerup", (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 48) stepCarousel(dx < 0 ? 1 : -1);
  });

  window.addEventListener("resize", () => {
    if (viewMode === "carousel") centerActiveCard(false);
  });

  // --- Particle Canvas ---
  const canvas = document.getElementById("cosmos-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    const palette = (activeShow && activeShow.particleColors) || ["#facc15", "#dc2626", "#cbd5e1"];
    const count = Math.min(85, Math.floor((window.innerWidth * window.innerHeight) / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.9 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: Math.random() * 0.35 + 0.12,
      alpha: Math.random() * 0.45 + 0.15,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateCanvas);
  }

  resizeCanvas();
  animateCanvas();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });

  // --- Boot ---
  const params = new URLSearchParams(window.location.search);
  const initialShow =
    params.get("show") || localStorage.getItem("loreclock_active_show") || "yellowjackets";
  loadShow(initialShow);
})();
