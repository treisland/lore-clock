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
  let directory = staticDirectory;

  async function publicJson(path) {
    const response = await fetch(config.apiBase + path, {
      credentials: "omit",
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) throw new Error("Archive API unavailable");
    return response.json();
  }

  async function loadDirectory() {
    if (config.archiveSource === "api") {
      try {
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
        directory = next;
        try { localStorage.setItem(suppressionKey, JSON.stringify(next.unpublishedSlugs || [])); } catch {}
      } catch {
        try {
          const hidden = new Set(JSON.parse(localStorage.getItem(suppressionKey) || "[]"));
          if (hidden.size) directory = {
            ...staticDirectory,
            catalog: staticDirectory.catalog.filter(entry => !hidden.has(entry.id)),
            itemIndex: Object.fromEntries(Object.entries(staticDirectory.itemIndex).filter(([id]) => !hidden.has(id))),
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
    window.LORE_HUB.refreshArchive(archive, people);
  }

  window.LORE_ARCHIVE_SOURCE = { fetchShow, loadDirectory, refreshPublished };
})();
