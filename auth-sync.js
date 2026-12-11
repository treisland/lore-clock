(() => {
  "use strict";

  const labels = { pocketid: "PocketID", discord: "Discord", google: "Google", github: "GitHub" };
  const button = document.getElementById("lore-account");
  const dialog = document.getElementById("lore-account-dialog");
  const status = dialog.querySelector("[role='status']");
  const actions = dialog.querySelector("[data-account-actions]");
  const base = window.LORE_CONFIG.apiBase;
  let pending = false;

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
      const res = await request("/api/auth/get-session");
      if (!res.ok) throw new Error("Account unavailable");
      const { user } = await res.json() || {};
      button.textContent = user ? "Account" : "Sign in";
      if (user) {
        const name = user.displayName || user.name || user.email;
        status.textContent = name ? "Signed in as " + name : "Signed in";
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
