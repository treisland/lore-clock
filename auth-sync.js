(() => {
  "use strict";

  const labels = { pocketid: "PocketID", discord: "Discord", google: "Google", github: "GitHub" };
  const button = document.getElementById("lore-account");
  const dialog = document.getElementById("lore-account-dialog");
  const status = dialog.querySelector("[role='status']");
  const actions = dialog.querySelector("[data-account-actions]");
  const base = window.LORE_CONFIG.apiBase;
  let pending = false;
  let studioAssets;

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
    }).catch(error => {
      style.remove();
      script.remove();
      studioAssets = null;
      throw error;
    });
    return studioAssets;
  }

  async function openStudio(role) {
    busy(true);
    try {
      await loadStudio();
      if (!dialog.open) return;
      dialog.close();
      window.LoreStudio.open(role);
    } catch {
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
    busy(true);
    if (dialog.open) status.textContent = "Checking your account…";
    try {
      let res = await request("/api/me/account");
      if (res.status === 404) res = await request("/api/auth/get-session");
      if (!res.ok) throw new Error("Account unavailable");
      const { user, role, providers: connected = [] } = await res.json() || {};
      button.textContent = user ? "Account" : "Sign in";
      if (user) {
        const name = user.displayName || user.name || user.email;
        const providers = connected.filter(provider => Object.hasOwn(labels, provider)).map(provider => labels[provider]);
        const details = [name ? "Signed in as " + name : "Signed in"];
        if (role) details.push("Role: " + role);
        if (providers.length) details.push("Connected providers: " + providers.join(", "));
        status.textContent = details.join(". ") + ".";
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
      status.textContent = "Sign-in is unavailable. You can continue browsing as a guest.";
      action("Try again", refresh);
    } finally {
      busy(false);
    }
  }

  window.LORE_READY.then(() => {
    document.getElementById("ch-open-about")?.before(button);
    button.hidden = false;
    refresh();
  });
  button.onclick = () => {
    dialog.showModal();
    if (pending) status.textContent = "Checking your account…";
    else refresh();
  };
})();
