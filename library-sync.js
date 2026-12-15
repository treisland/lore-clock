(() => {
  "use strict";

  const prefix = "loreclock";
  const importOwner = prefix + ":guest-library-import";
  const empty = () => ({ sets: {}, lists: [] });
  const records = new Map();
  let accountId = null;
  let timer;
  let inFlight;
  let status = "";

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  function scope(key) {
    if (key === prefix + "_watchlist") return "watchlist";
    if (key === "lore-clock:following") return "following";
    if (key === prefix + ":watchlists") return "lists";
    const match = /^loreclock_(wo_watched|watched|pins)_([a-z0-9_-]{1,100})$/i.exec(key);
    return match ? ({ wo_watched: "installments", watched: "episodes", pins: "pins" })[match[1]] + ":" + match[2] : null;
  }

  function guestLibrary() {
    const library = empty();
    try {
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        const name = scope(key);
        if (!name) continue;
        const value = read(key, []);
        if (!Array.isArray(value)) continue;
        if (name === "lists") library.lists = value.filter(list => list?.id && list?.name).map(list => ({
          id: String(list.id), name: String(list.name), items: Array.isArray(list.items) ? list.items.map(String) : [],
        }));
        else library.sets[name] = value.map(String);
      }
    } catch {}
    return library;
  }

  const storageKey = id => prefix + ":library:" + id;
  function record(id) {
    return read(storageKey(id), records.get(id));
  }

  function save(id, value) {
    records.set(id, value);
    write(storageKey(id), value);
  }

  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function mergeItems(before, local, remote) {
    const prior = new Set(before || []);
    const now = new Set(local || []);
    const merged = new Set(remote || []);
    for (const item of prior) if (!now.has(item)) merged.delete(item);
    for (const item of now) if (!prior.has(item)) merged.add(item);
    return [...merged];
  }

  function merge(before, local, remote) {
    const sets = {};
    for (const name of [...new Set([...Object.keys(before.sets), ...Object.keys(local.sets), ...Object.keys(remote.sets)])].sort()) {
      const items = mergeItems(before.sets[name], local.sets[name], remote.sets[name]).sort();
      if (items.length) sets[name] = items;
    }
    const baseLists = new Map(before.lists.map(list => [list.id, list]));
    const localLists = new Map(local.lists.map(list => [list.id, list]));
    const lists = new Map(remote.lists.map(list => [list.id, list]));
    for (const [id] of baseLists) if (!localLists.has(id)) lists.delete(id);
    for (const [id, list] of localLists) {
      const prior = baseLists.get(id);
      if (same(prior, list)) continue;
      const shared = lists.get(id);
      if (prior && !shared) continue; // A deletion wins over a concurrent edit.
      lists.set(id, {
        id, name: !prior || prior.name !== list.name ? list.name : shared.name,
        items: mergeItems(prior?.items, list.items, shared?.items),
      });
    }
    return { sets, lists: [...lists.values()] };
  }

  function normalized(state) {
    return merge(state, state, state);
  }

  function changed() {
    window.LORE_HUB?.refreshLibrary?.();
  }

  function setStatus(message) {
    status = message;
    document.dispatchEvent(new CustomEvent("lore:library-status", { detail: message }));
  }

  async function call(body) {
    const response = await fetch(window.LORE_CONFIG.apiBase + "/api/me/library", {
      credentials: "include", cache: "no-store", signal: AbortSignal.timeout(10000),
      ...(body ? { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}),
    });
    if (!response.ok && response.status !== 409) throw new Error("Library unavailable");
    return { ...await response.json(), conflict: response.status === 409 };
  }

  async function exchange(id) {
    let remote = await call();
    for (let attempt = 0; attempt < 3; attempt++) {
      if (accountId !== id || remote.accountId !== id) return;
      const local = record(id);
      const next = merge(local.baseline, local.state, remote.state);
      const applied = same(next, normalized(remote.state))
        ? remote : await call({ accountId: id, revision: remote.revision, state: next });
      if (accountId !== id || applied.accountId !== id) return;
      if (applied.conflict) {
        remote = applied;
        continue;
      }
      const latest = record(id).state;
      const state = merge(local.state, latest, applied.state);
      save(id, { baseline: applied.state, state });
      if (!same(latest, state)) changed();
      if (!same(state, normalized(applied.state))) schedule(50);
      setStatus("Library synced");
      return;
    }
    throw new Error("Library changed during sync");
  }

  function flush() {
    const id = accountId;
    if (!id) return Promise.resolve();
    if (inFlight?.id === id) {
      schedule(500);
      return inFlight.promise;
    }
    const work = () => accountId === id ? exchange(id) : undefined;
    const promise = (navigator.locks?.request ? navigator.locks.request(storageKey(id), work) : work()).catch(() => {
      if (accountId === id) setStatus("Library sync unavailable. Changes are saved on this device.");
    }).finally(() => {
      if (inFlight?.promise === promise) inFlight = null;
    });
    inFlight = { id, promise };
    return promise;
  }

  function schedule(delay = 350) {
    clearTimeout(timer);
    if (accountId) timer = setTimeout(flush, delay);
  }

  function useAccount(id) {
    if (accountId === id) return;
    accountId = id || null;
    if (accountId && !record(accountId)) {
      const owner = read(importOwner, null);
      const state = owner ? empty() : guestLibrary();
      if (!owner) write(importOwner, accountId);
      save(accountId, { baseline: empty(), state });
    }
    changed();
    if (accountId) {
      setStatus("Syncing library…");
      void flush();
    } else {
      clearTimeout(timer);
      setStatus("");
    }
  }

  window.addEventListener("storage", event => {
    if (accountId && event.key === storageKey(accountId)) changed();
  });
  window.addEventListener("online", () => schedule(0));
  window.addEventListener("focus", () => schedule(0));
  setInterval(() => { if (!document.hidden) schedule(0); }, 20000);

  window.LORE_LIBRARY = {
    useAccount, flush, getStatus: () => status,
    storage: {
      getItem(key) {
        const name = scope(key);
        if (!accountId || !name) return localStorage.getItem(key);
        const state = record(accountId).state;
        return JSON.stringify(name === "lists" ? state.lists : state.sets[name] || []);
      },
      setItem(key, value) {
        const name = scope(key);
        if (!accountId || !name) return localStorage.setItem(key, value);
        const local = record(accountId);
        if (name === "lists") local.state.lists = JSON.parse(value);
        else local.state.sets[name] = JSON.parse(value);
        save(accountId, local);
        schedule();
      },
    },
  };
})();
