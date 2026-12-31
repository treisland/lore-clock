(() => {
  "use strict";

  const labels = { pocketid: "PocketID", discord: "Discord", google: "Google", github: "GitHub" };
  const roles = { member: "Member", curator: "Curator", admin: "Admin" };
  const button = document.getElementById("lore-account");
  const shortcut = document.getElementById("lore-studio-shortcut");
  const manage = document.createElement("button");
  manage.type = "button";
  manage.className = "util-btn";
  manage.id = "lore-manage-catalog";
  manage.textContent = "Manage catalog";
  manage.hidden = true;
  const jobCount = shortcut.querySelector("[data-studio-count]");
  const runningDot = shortcut.querySelector("[data-studio-running]");
  const nameLabel = button.querySelector("[data-account-name]");
  const roleLabel = button.querySelector("[data-account-role]");
  const dialog = document.getElementById("lore-account-dialog");
  const title = dialog.querySelector("h2");
  const providerList = dialog.querySelector("[data-account-providers]");
  const providerValue = providerList.querySelector("dd");
  const status = dialog.querySelector("[role='status']");
  const actions = dialog.querySelector("[data-account-actions]");
  const base = window.LORE_CONFIG.apiBase;
  let pending = false;
  let studioAssets;
  let studioRole;
  let studioTimer;
  const contextButtons = [];

  function setStudioActivity(active = 0, review = 0) {
    const needsReview = Number.isInteger(review) && review > 0;
    const running = Number.isInteger(active) && active > 0;
    jobCount.textContent = needsReview ? String(review) : "";
    jobCount.hidden = !needsReview;
    runningDot.hidden = needsReview || !running;
    const label = ["AI Studio"];
    if (needsReview) label.push(review + (review === 1 ? " item needs review" : " items need review"));
    if (running) label.push(active + (active === 1 ? " job active" : " jobs active"));
    shortcut.setAttribute("aria-label", label.join(", "));
    shortcut.title = label.join(" · ");
  }

  function updateStudioRole(role) {
    clearInterval(studioTimer);
    studioRole = role;
    window.LoreStudio?.setRole?.(role);
    shortcut.hidden = manage.hidden = !role;
    window.LORE_HUB.setCatalogItemAction?.(role ? buildCatalogAction : undefined);
    contextButtons.forEach(refresh => refresh());
    setStudioActivity();
    if (!role) return;
    const check = async () => {
      if (document.hidden) return;
      try {
        const response = await request("/api/admin/jobs?count=1");
        if (!response.ok || studioRole !== role) return;
        const { active, review = 0 } = await response.json();
        setStudioActivity(active, review);
      } catch {
        setStudioActivity();
      }
    };
    check();
    studioTimer = setInterval(check, 20000);
  }

  function buildCatalogAction(item) {
    if (item.isExternal) return;
    const control = document.createElement("button");
    control.type = "button";
    control.className = "util-btn lore-tile-manage";
    control.textContent = "⋯";
    control.title = "Manage catalog item";
    control.setAttribute("aria-label", "Manage catalog item: " + item.title);
    control.onclick = async () => {
      if (!studioRole) return;
      try {
        await loadStudio();
        if (studioRole) window.LoreStudio.manageArchive(studioRole, item.id, item, control);
      } catch {
        status.textContent = "Could not open AI Studio. Try again.";
        dialog.showModal();
      }
    };
    return control;
  }

  function loadStudio() {
    if (studioAssets) return studioAssets;
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.crossOrigin = "use-credentials";
    style.href = base + "/admin/studio.css";
    const script = document.createElement("script");
    script.crossOrigin = "use-credentials";
    script.src = base + "/admin/studio.js";
    const loaded = element => new Promise((resolve, reject) => {
      element.onload = resolve;
      element.onerror = reject;
      document.head.append(element);
    });
    studioAssets = Promise.all([loaded(style), loaded(script)]).then(() => {
      if (typeof window.LoreStudio?.open !== "function") throw new Error("Studio unavailable");
      window.LoreStudio.setRole?.(studioRole);
    }).catch(error => {
      style.remove();
      script.remove();
      studioAssets = null;
      throw error;
    });
    return studioAssets;
  }

  function readerTarget() {
    const params = new URLSearchParams(location.search);
    return {
      slug: params.get("show"), cardId: params.get("card"),
      variantId: document.querySelector("#ch-m-variants .active")?.dataset.variant,
      label: document.getElementById("ch-m-title")?.textContent.trim(),
    };
  }

  async function editReader(target, trigger, full = false) {
    if (!studioRole || !target.slug || trigger.disabled) return;
    trigger.disabled = true;
    try {
      await loadStudio();
      if (!studioRole || !trigger.isConnected || (!target.personId &&
          (target.cardId !== readerTarget().cardId || target.slug !== readerTarget().slug))) return;
      if (window.LoreStudio.editReader) {
        const modal = document.getElementById("ch-modal");
        const flipped = modal?.classList.contains("is-flipped");
        const actorTab = modal?.querySelector(".modal-flip-actor-tab.active")?.textContent;
        const profile = document.querySelector("#ch-person-modal:not(.hidden) .person-name");
        const restore = () => {
          if (!studioRole || !target.personId) return;
          if (flipped && readerTarget().cardId === target.cardId && !modal.classList.contains("hidden")) {
            if (!modal.classList.contains("is-flipped")) modal.querySelector("#ch-m-flip-btn:not(.hidden)")?.click();
            if (actorTab) [...modal.querySelectorAll(".modal-flip-actor-tab")].find(el => el.textContent === actorTab)?.click();
          }
          if (!profile?.isConnected || !profile.closest("#ch-person-modal:not(.hidden)")) return;
          // Reopen the same identity through the renderer to refresh the shared profile.
          if (document.getElementById("ch-m-flip-follow")?.dataset.personId === target.personId) {
            document.getElementById("ch-m-flip-profile")?.click();
          } else {
            const credit = [...document.querySelectorAll(".credit-card")].find(el => el.dataset.personId === target.personId);
            const person = window.LORE_DIRECTORY?.people.find(row => row.id === target.personId);
            const card = [...document.querySelectorAll(".person-card")].find(el =>
              el.querySelector(".person-card-name")?.textContent === person?.name);
            (credit || card)?.click();
          }
        };
        await window.LoreStudio.editReader(studioRole, { ...target, restore }, trigger, full);
      } else if (target.personId || full) {
        await window.LoreStudio.manageArchive(studioRole, target.slug, null, trigger);
      } else {
        await window.LoreStudio.togglePublished(studioRole, target.slug, target.cardId, trigger);
      }
    } catch {
      status.textContent = "Could not load the editor. Try again.";
      dialog.showModal();
    } finally {
      trigger.disabled = false;
    }
  }

  function installCastActions() {
    const body = document.getElementById("ch-person-body");
    const back = document.getElementById("ch-modal-back");
    function add(parent, target, label) {
      if (!parent || !target || parent.querySelector(".lore-edit-credit")) return;
      const edit = document.createElement("button");
      edit.className = "util-btn lore-edit-credit";
      edit.type = "button";
      edit.textContent = "✎ " + label;
      edit.title = label + " · E / Shift+E for full editor";
      edit.setAttribute("aria-keyshortcuts", "E Shift+E");
      edit.onclick = event => editReader(target, edit, event.shiftKey);
      parent.append(edit);
    }
    function sync() {
      if (!studioRole) {
        document.querySelectorAll(".lore-manage-person").forEach(el => el.remove());
        document.querySelectorAll(".lore-edit-credit").forEach(el => el.remove());
        return;
      }
      const flip = document.getElementById("ch-m-flip-follow");
      if (flip?.dataset.personId) add(flip.parentElement, {
        ...readerTarget(), personId: flip.dataset.personId, flipped: true,
        label: back.querySelector(".modal-back-name")?.textContent.trim(),
      }, "Edit cast");
      const name = body?.querySelector(".person-name")?.textContent;
      if (!name) return;
      const directory = window.LORE_DIRECTORY;
      const matches = directory?.people.filter(person => body.dataset.personId ? person.id === body.dataset.personId : person.name === name) || [];
      if (matches.length !== 1) return;
      const personId = matches[0].id;
      const wrap = body.querySelector(".person-follow-wrap");
      if (wrap && !wrap.querySelector(".lore-manage-person")) {
        const manage = document.createElement("button");
        manage.type = "button";
        manage.className = "util-btn lore-manage-person";
        manage.textContent = "Manage person";
        manage.onclick = async () => {
          await loadStudio();
          if (studioRole && manage.isConnected) window.LoreStudio.manageArchive(studioRole, readerTarget().slug, null, manage, null, {personId});
        };
        wrap.append(manage);
      }
      const targets = [];
      for (const row of body.querySelectorAll(".person-credit-row")) {
        const jump = row.querySelector(".person-jump-dossier");
        const slug = row.querySelector(".person-jump-show")?.dataset.showId;
        const credits = directory.itemIndex[slug]?.credits?.cast?.filter(c =>
          c.personId === personId && (c.dossierId || "") === (jump?.dataset.dossierId || "") &&
          (c.variantId || "") === (jump?.dataset.variantId || ""));
        if (credits?.length !== 1) continue;
        const credit = credits[0];
        const role = [credit.character && "as " + credit.character, credit.role].filter(Boolean).join(" · ");
        if (role && row.querySelector(".person-credit-role").textContent !== role) continue;
        const target = { slug, personId, label: name, cardId: credit.dossierId, variantId: credit.variantId };
        targets.push(target);
        add(row.querySelector(".person-credit-actions"), target, "Edit credit");
      }
      add(body.querySelector(".person-follow-wrap"),
        targets.find(t => t.slug === readerTarget().slug) || targets[0], "Edit profile");
    }
    contextButtons.push(sync);
    const observer = new MutationObserver(sync);
    for (const node of [body, back]) if (node) observer.observe(node, { childList: true, subtree: true });
    sync();
  }

  function installDossierEdit() {
    const label = "Edit dossier";
    const anchor = document.getElementById("ch-m-share");
    if (!anchor) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "util-btn lore-studio-context";
    button.textContent = "✎";
    button.classList.add("lore-studio-pencil");
    button.setAttribute("aria-label", label);
    button.title = label + " · E / Shift+E for full editor";
    button.setAttribute("aria-keyshortcuts", "E Shift+E");
    button.setAttribute("aria-expanded", "false");
    document.addEventListener("lore:editor-toggle", event => {
      button.setAttribute("aria-expanded", String(event.detail.open));
    });
    const modal = document.getElementById("ch-modal");
    const title = document.getElementById("ch-m-title");
    const followCard = () => {
      if (!studioRole || !button.isConnected || button.getAttribute("aria-expanded") !== "true") return;
      const params = new URLSearchParams(location.search);
      const active = modal && !modal.classList.contains("hidden") && !modal.classList.contains("is-closing");
      window.LoreStudio?.followPublished?.(studioRole, active ? params.get("show") : null,
        active ? params.get("card") : null, button);
    };
    const navigation = new MutationObserver(followCard);
    if (modal) navigation.observe(modal, { attributes: true, attributeFilter: ["class"] });
    if (title) navigation.observe(title, { childList: true });
    window.addEventListener("popstate", () => queueMicrotask(followCard));
    document.addEventListener("keydown", event => {
      if (!studioRole || event.key.toLowerCase() !== "e" || event.repeat ||
          event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented ||
          event.target?.closest?.("input, textarea, select, [contenteditable]:not([contenteditable='false'])") ||
          document.querySelector("dialog[open]:not(.lc-quick)")) return;
      const profile = document.querySelector("#ch-person-modal:not(.hidden)");
      // E belongs to the board until a dossier or cast profile is open.
      if (!profile && !document.querySelector("#ch-modal:not(.hidden):not(.is-closing)")) return;
      const edit = profile ? profile.querySelector(".lore-edit-credit")
        : document.querySelector("#ch-modal.is-flipped:not(.hidden) .lore-edit-credit");
      const action = edit || button;
      if (action.disabled || !action.getClientRects().length ||
          (!edit && (!readerTarget().cardId || document.querySelector('#ch-person-modal:not(.hidden)')))) return;
      event.preventDefault();
      event.stopPropagation();
      action.dispatchEvent(new MouseEvent("click", { shiftKey: event.shiftKey }));
    }, true);
    const syncVisibility = () => {
      button.hidden = !studioRole || anchor.classList.contains("hidden") || anchor.hidden;
    };
    anchor.after(button);
    contextButtons.push(syncVisibility);
    syncVisibility();
    new MutationObserver(syncVisibility).observe(anchor, { attributes: true, attributeFilter: ["class", "hidden"] });
    button.onclick = event => editReader(readerTarget(), button, event.shiftKey);
  }

  async function openStudio(role, fromAccount = true) {
    busy(true);
    try {
      await loadStudio();
      if (fromAccount && !dialog.open) return;
      if (dialog.open) dialog.close();
      window.LoreStudio.open(role);
    } catch {
      if (!dialog.open) dialog.showModal();
      status.textContent = "Could not open AI Studio. Try again.";
    } finally {
      busy(false);
    }
  }

  function request(path, options = {}) {
    return fetch(base + path, {
      credentials: "include",
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
      ...options,
    });
  }

  function action(label, handler) {
    const control = document.createElement("button");
    control.type = "button";
    control.className = "util-btn";
    control.textContent = label;
    control.onclick = handler;
    actions.append(control);
  }

  function busy(value) {
    pending = value;
    actions.querySelectorAll("button").forEach(control => { control.disabled = value; });
  }

  async function startSignIn(provider) {
    if (pending) return;
    busy(true);
    status.textContent = "Opening " + labels[provider] + "…";
    try {
      const res = await request("/api/auth/sign-in/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, callbackURL: location.href, disableRedirect: true }),
      });
      if (!res.ok) throw new Error("Sign-in unavailable");
      const body = await res.json();
      const url = new URL(body.url);
      if (url.protocol !== "https:" && !(url.protocol === "http:" && url.hostname === "localhost")) {
        throw new Error("Invalid sign-in address");
      }
      if (dialog.open) location.assign(url);
      else busy(false);
    } catch {
      status.textContent = "Could not start sign-in. Try again.";
      busy(false);
    }
  }

  async function signOut() {
    if (pending) return;
    busy(true);
    try {
      await window.LORE_LIBRARY?.flush();
      const res = await request("/api/auth/sign-out", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      if (!res.ok) throw new Error("Sign-out unavailable");
      await refresh();
    } catch {
      status.textContent = "Could not sign out. Try again.";
      busy(false);
    }
  }

  async function refresh() {
    actions.replaceChildren();
    providerList.hidden = true;
    busy(true);
    if (dialog.open) status.textContent = "Checking your account…";
    try {
      let res = await request("/api/me/account");
      if (res.status === 404) res = await request("/api/auth/get-session");
      if (!res.ok) throw new Error("Account unavailable");
      const { user, role, providers: connected = [] } = await res.json() || {};
      window.LORE_LIBRARY?.useAccount(user?.id || null);
      const name = user?.displayName || user?.name || "Account";
      const roleName = user && Object.hasOwn(roles, role) ? roles[role] : "";
      updateStudioRole(user && (role === "curator" || role === "admin") ? role : null);
      nameLabel.textContent = user ? name : "Sign in";
      roleLabel.textContent = roleName;
      roleLabel.hidden = !roleName;
      button.title = user ? [name, roleName].filter(Boolean).join(" · ") : "";
      button.setAttribute("aria-label", user ? [name, roleName, "Account"].filter(Boolean).join(", ") : "Sign in");
      title.textContent = user ? "Account" : "Sign in";
      if (user) {
        const providers = connected.filter(provider => Object.hasOwn(labels, provider)).map(provider => labels[provider]);
        providerValue.textContent = providers.join(", ");
        providerList.hidden = providers.length === 0;
        status.textContent = window.LORE_LIBRARY?.getStatus() || "";
        if (role === "curator" || role === "admin") action("Open AI Studio", () => openStudio(role));
        action("Sign out", signOut);
      } else if (dialog.open) {
        const providerResponse = await request("/api/auth/providers");
        if (!providerResponse.ok) throw new Error("Sign-in providers unavailable");
        const { providers } = await providerResponse.json();
        status.textContent = providers.length ? "Choose a sign-in provider." : "No sign-in provider is configured.";
        for (const provider of providers) {
          if (Object.hasOwn(labels, provider)) action("Continue with " + labels[provider], () => startSignIn(provider));
        }
      }
    } catch {
      updateStudioRole(null);
      status.textContent = "Sign-in is unavailable. You can continue browsing as a guest.";
      action("Try again", refresh);
    } finally {
      busy(false);
    }
  }

  document.addEventListener("lore:library-status", event => {
    if (dialog.open && !pending) status.textContent = event.detail;
  });
  document.addEventListener("contextmenu", async event => {
    if (!studioRole) return;
    const target = event.target.closest?.(".dossier-card[data-dossier-id], .timeline-item[data-dossier-id], .board-node[data-id]:not(.is-spoiled)");
    const slug = new URLSearchParams(location.search).get("show");
    const cardId = target?.dataset.dossierId || target?.dataset.id;
    if (!slug || !cardId || target.hidden) return;
    event.preventDefault();
    try {
      await loadStudio();
      if (studioRole && target.isConnected && new URLSearchParams(location.search).get("show") === slug) {
        window.LoreStudio.openContextMenu(event.clientX, event.clientY, slug, cardId);
      }
    } catch {
      status.textContent = "Could not open the dossier editor. Try again.";
      dialog.showModal();
    }
  });
  window.LORE_READY.then(() => {
    installCastActions();
    installDossierEdit();
    const anchor = document.getElementById("ch-open-about") || document.getElementById("ch-open-picker");
    if (anchor) {
      const accountTools = document.createElement("div");
      accountTools.className = "lore-account-tools";
      accountTools.append(manage, shortcut);
      anchor.parentElement.append(button);
      anchor.before(accountTools);
    }
    if (window.LORE_CONFIG.accounts === false) return;
    button.hidden = false;
    refresh();
  });
  button.onclick = () => {
    dialog.showModal();
    if (pending) status.textContent = "Checking your account…";
    else refresh();
  };
  manage.onclick = async () => {
    if (!studioRole || pending) return;
    manage.disabled = true;
    try {
      await loadStudio();
      if (studioRole) await window.LoreStudio.manageArchive(studioRole, new URLSearchParams(location.search).get("show"), null, manage);
    } catch {
      status.textContent = "Could not open Manage catalog. Try again.";
      dialog.showModal();
    } finally {
      manage.disabled = false;
    }
  };
  shortcut.onclick = () => { if (studioRole && !pending) openStudio(studioRole, false); };
})();
