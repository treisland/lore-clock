(() => {
  "use strict";

  const library = window.LORE_SHOWS = Object.create(null);
  const config = window.LORE_CONFIG;
  const staticDirectory = {
    catalog: window.LORE_CATALOG,
    folders: window.LORE_FOLDERS,
    people: window.LORE_PEOPLE,
    itemIndex: window.LORE_ARCHIVE_INDEX,
  };
  const pending = new Map();
  const suppressionKey = "loreclock:unpublished:" + config.apiBase;
  let directory = {
    ...staticDirectory,
    catalog: [...staticDirectory.catalog],
    folders: [...staticDirectory.folders],
    people: [...staticDirectory.people],
    itemIndex: Object.assign(Object.create(null), staticDirectory.itemIndex),
  };

  async function publicJson(path) {
    const response = await fetch(config.apiBase + path, {
      credentials: "omit",
      cache: "no-cache",
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) throw new Error("Archive API unavailable");
    return response.json();
  }

  async function fetchDirectory() {
    const next = await publicJson("/api/v1/catalog");
    if (!Array.isArray(next.catalog) || !Array.isArray(next.folders) ||
        !Array.isArray(next.people) || !next.itemIndex || !/^[a-f0-9]{64}$/.test(next.release || "")) {
      throw new Error("Invalid archive directory");
    }
    const itemIndex = Object.create(null);
    for (const entry of next.catalog) {
      if (entry.isExternal) continue;
      const item = next.itemIndex[entry.id];
      if (item?.id !== entry.id || !/^[a-f0-9]{16}$/.test(item.version || "")) {
        throw new Error("Invalid archive directory");
      }
      itemIndex[entry.id] = item;
    }
    next.itemIndex = itemIndex;
    return next;
  }

  function rememberSuppressed(next) {
    try { localStorage.setItem(suppressionKey, JSON.stringify(next.unpublishedSlugs || [])); } catch {}
  }

  async function loadDirectory() {
    if (config.archiveSource === "api") {
      try {
        directory = await fetchDirectory();
        rememberSuppressed(directory);
      } catch {
        try {
          const hidden = new Set(JSON.parse(localStorage.getItem(suppressionKey) || "[]"));
          if (hidden.size) directory = {
            ...directory,
            catalog: directory.catalog.filter(entry => !hidden.has(entry.id)),
            itemIndex: Object.assign(Object.create(null), Object.fromEntries(
              Object.entries(staticDirectory.itemIndex).filter(([id]) => !hidden.has(id)))),
          };
        } catch {
          // An unavailable API or storage must leave the remaining static catalog usable.
        }
      }
    }
    return directory;
  }

  function loadStaticShow(id) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "shows/" + encodeURIComponent(id) + ".js?v=" + staticDirectory.itemIndex[id].version;
      script.onload = () => {
        script.remove();
        if (library[id]?.id === id) resolve(library[id]);
        else reject(new Error("Archive did not register"));
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("Archive could not be loaded"));
      };
      document.head.append(script);
    });
  }

  async function loadShow(id) {
    if (!directory.release) return loadStaticShow(id);
    try {
      const show = await publicJson("/api/v1/archive/" + encodeURIComponent(id) +
        "?release=" + encodeURIComponent(directory.release));
      if (show.id !== id || !Array.isArray(show.categories)) throw new Error("Invalid archive");
      library[id] = show;
      return show;
    } catch (error) {
      const fallback = staticDirectory.itemIndex[id];
      if (fallback && fallback.version === directory.itemIndex[id].version) return loadStaticShow(id);
      throw error;
    }
  }

  function fetchShow(id) {
    if (!Object.hasOwn(directory.itemIndex, id)) return Promise.reject(new Error("Unknown archive"));
    if (library[id]) return Promise.resolve(library[id]);
    if (pending.has(id)) return pending.get(id);

    const request = loadShow(id).finally(() => pending.delete(id));
    pending.set(id, request);
    return request;
  }

  async function refreshPublished(id, release, people) {
    if (!/^[a-f0-9]{64}$/.test(release) || typeof window.LORE_HUB?.refreshArchive !== "function") {
      throw new Error("This app cannot refresh the archive in place.");
    }
    const archive = await publicJson("/api/v1/archive/" + encodeURIComponent(id) + "?release=" + release);
    if (archive.id !== id || !Array.isArray(archive.categories)) throw new Error("Invalid archive");
    if (Array.isArray(people)) {
      const existing = new Map(directory.people.map(person => [String(person.id), person]));
      for (const profile of people) {
        const person = existing.get(String(profile.id));
        if (person) Object.assign(person, profile);
        else directory.people.push(profile);
      }
    }
    window.LORE_HUB.refreshArchive(archive, people);
  }

  async function syncPublishedCatalog(id) {
    // Keep the arrays and index that the running hub holds by reference.
    const next = await fetchDirectory();
    if (!Object.hasOwn(next.itemIndex, id)) throw new Error("The published archive is missing from this catalog.");
    const archive = await publicJson("/api/v1/archive/" + encodeURIComponent(id) + "?release=" + next.release);
    if (archive.id !== id || !Array.isArray(archive.categories)) throw new Error("Invalid archive");
    const hub = window.LORE_HUB;
    if (!hub?.refreshArchive) throw new Error("The catalog view is unavailable.");
    for (const slug of Object.keys(directory.itemIndex)) {
      if (next.itemIndex[slug]?.version !== directory.itemIndex[slug]?.version) delete library[slug];
      delete directory.itemIndex[slug];
    }
    Object.assign(directory.itemIndex, next.itemIndex);
    directory.catalog.splice(0, directory.catalog.length, ...next.catalog);
    directory.folders.splice(0, directory.folders.length, ...next.folders);
    // The hub indexes performers by object reference at startup.
    const existing = new Map(directory.people.map(person => [person.id, person]));
    const people = next.people.map(profile => {
      const person = existing.get(profile.id);
      if (!person) return profile;
      for (const key of Object.keys(person)) {
        if (!Object.hasOwn(profile, key)) delete person[key];
      }
      return Object.assign(person, profile);
    });
    directory.people.splice(0, directory.people.length, ...people);
    directory.release = next.release;
    rememberSuppressed(next);
    try { localStorage.setItem("loreclock:catalog-source", "api"); } catch {}
    hub.refreshArchive(archive, people);
    hub.refreshLibrary?.();
    return archive;
  }

  // Register before the hub's route listener. Back from the same URL closes only
  // the editor, leaving the carousel, cast face and board viewport untouched.
  let editorEntry;
  window.addEventListener("popstate", event => {
    const entry = editorEntry;
    if (!entry) return;
    editorEntry = null;
    if (entry.url === location.href) event.stopImmediatePropagation();
    entry.close?.();
  });
  function pushEditor(close) {
    if (editorEntry) return;
    const entry = { url: location.href, close };
    history.pushState({ ...history.state, loreEditor: true }, "", entry.url);
    editorEntry = entry;
    return () => {
      if (editorEntry !== entry) return;
      entry.close = null;
      if (location.href === entry.url) history.back();
      else editorEntry = null;
    };
  }
  window.LORE_ARCHIVE_SOURCE = { fetchShow, loadDirectory, refreshPublished, syncPublishedCatalog, pushEditor };
})();
