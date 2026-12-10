/* Lore-Clock Account, OAuth Sign-In, Cloud Sync & Studio Loader */
(function () {
  "use strict";

  const isLocalHost = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const apiBase = window.LORE_API_BASE ?? (isLocalHost && location.port !== "3001" ? "http://localhost:3001" : "");
  const PREFIX = "loreclock";

  function injectStyles() {
    if (document.getElementById("lc-auth-styles")) return;
    const style = document.createElement("style");
    style.id = "lc-auth-styles";
    style.textContent = `
      .lc-auth-pill {
        position: fixed;
        top: 14px;
        right: 16px;
        z-index: 9500;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(7, 9, 15, 0.88);
        color: #e2e8f0;
        font-family: "JetBrains Mono", monospace;
        font-size: 11px;
        letter-spacing: 0.06em;
        cursor: pointer;
        backdrop-filter: blur(10px);
        transition: border-color 0.2s, transform 0.15s;
      }
      .lc-auth-pill:hover {
        border-color: var(--accent-primary, #10b981);
        transform: translateY(-1px);
      }
      .lc-auth-badge {
        padding: 2px 6px;
        border-radius: 4px;
        background: rgba(16, 185, 129, 0.18);
        color: var(--accent-primary, #10b981);
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
      }
      .lc-auth-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9800;
        background: rgba(4, 6, 12, 0.78);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .lc-auth-modal {
        width: min(400px, 100%);
        background: var(--bg-void, #07090f);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 14px;
        padding: 22px;
        color: #e2e8f0;
        font-family: "Inter", system-ui, sans-serif;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.7);
      }
      .lc-auth-modal h3 {
        margin: 0 0 6px;
        font-family: "Bebas Neue", sans-serif;
        font-size: 24px;
        letter-spacing: 0.06em;
      }
      .lc-auth-modal p {
        margin: 0 0 16px;
        font-size: 13px;
        color: #94a3b8;
        line-height: 1.5;
      }
      .lc-auth-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
        padding: 10px 14px;
        margin-bottom: 10px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.04);
        color: #f8fafc;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      .lc-auth-btn:hover {
        border-color: var(--accent-primary, #10b981);
        background: rgba(16, 185, 129, 0.12);
      }
      .lc-auth-btn.danger:hover {
        border-color: var(--accent-red, #ef4444);
        background: rgba(239, 68, 68, 0.14);
      }
    `;
    document.head.appendChild(style);
  }

  async function socialSignIn(provider, modalEl) {
    try {
      const isOidc = provider === "pocketid";
      const endpoint = isOidc ? "/api/auth/sign-in/oauth2" : "/api/auth/sign-in/social";
      const payload = isOidc
        ? { providerId: provider, callbackURL: window.location.href }
        : { provider, callbackURL: window.location.href };
      const res = await fetch(`${apiBase}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const rawText = await res.text();
      let data = {};
      try { data = JSON.parse(rawText); } catch {}
      if (data && data.url) {
        window.location.href = data.url;
        return;
      }
      const errEl = modalEl && modalEl.querySelector("#lc-auth-err");
      if (errEl) {
        errEl.textContent = `HTTP ${res.status}: ${data.message || data.error || data.code || rawText || "OAuth sign-in failed"}`;
        errEl.style.display = "block";
      }
    } catch (err) {
      const errEl = modalEl && modalEl.querySelector("#lc-auth-err");
      if (errEl) {
        errEl.textContent = `Cannot reach ${apiBase || "API"} (${err.message})`;
        errEl.style.display = "block";
      }
    }
  }

  async function signOut() {
    try {
      await fetch(`${apiBase}/api/auth/sign-out`, {
        method: "POST",
        credentials: "include",
      });
    } catch {}
    window.location.reload();
  }

  function collectLocalState() {
    const showStates = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith(`${PREFIX}_pins_`)) {
        const slug = k.slice(`${PREFIX}_pins_`.length);
        showStates[slug] = showStates[slug] || {};
        try { showStates[slug].pinnedIds = JSON.parse(localStorage.getItem(k) || "[]"); } catch {}
      }
    }
    let watchlists = [];
    try {
      const rawWl = JSON.parse(localStorage.getItem(`${PREFIX}_watchlists`) || "[]");
      if (Array.isArray(rawWl)) {
        watchlists = rawWl.map((w) => ({ name: w.name || "Watchlist", showSlugs: w.items || [] }));
      }
    } catch {}
    let following = [];
    try {
      following = JSON.parse(localStorage.getItem(`${PREFIX}_following`) || "[]");
    } catch {}
    return { watchlists, following, showStates };
  }

  async function syncLocalOnce(userId) {
    const flagKey = `${PREFIX}_synced_uid_${userId}`;
    if (localStorage.getItem(flagKey)) return;
    try {
      const payload = collectLocalState();
      const res = await fetch(`${apiBase}/api/me/sync-local`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      if (res.ok) localStorage.setItem(flagKey, String(Date.now()));
    } catch {}
  }

  function openAccountModal(session) {
    const backdrop = document.createElement("div");
    backdrop.className = "lc-auth-backdrop";
    const modal = document.createElement("div");
    modal.className = "lc-auth-modal";

    if (!session || !session.user) {
      modal.innerHTML = `
        <h3>SIGN IN // LORE-CLOCK</h3>
        <p>Sync your watchlists, pinned dossiers, Spoiler Guard, and Conspiracy Board layouts across devices.</p>
        <div id="lc-auth-err" style="display:none;margin-bottom:12px;padding:8px 10px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);color:#fca5a5;font-size:12px;"></div>
        <button class="lc-auth-btn" data-provider="pocketid">Continue with PocketID</button>
        <button class="lc-auth-btn" data-provider="discord">Continue with Discord</button>
        <button class="lc-auth-btn" data-provider="google">Continue with Google</button>
        <button class="lc-auth-btn" data-provider="github">Continue with GitHub</button>
        <button class="lc-auth-btn" data-close="1" style="opacity:0.7;">Cancel</button>
      `;
      modal.querySelectorAll("[data-provider]").forEach((btn) => {
        btn.onclick = () => socialSignIn(btn.getAttribute("data-provider"), modal);
      });
    } else {
      modal.innerHTML = `
        <h3>${session.user.displayName || "ARCHIVIST"}</h3>
        <p>Signed in as <strong>${session.user.email || session.user.discordId || "member"}</strong> · Role: <strong>${session.role.toUpperCase()}</strong></p>
        <button class="lc-auth-btn" id="lc-force-sync">↻ Sync Local State Now</button>
        <button class="lc-auth-btn danger" id="lc-sign-out">Sign Out</button>
        <button class="lc-auth-btn" data-close="1" style="opacity:0.7;">Close</button>
      `;
      modal.querySelector("#lc-force-sync").onclick = async () => {
        localStorage.removeItem(`${PREFIX}_synced_uid_${session.user.id}`);
        await syncLocalOnce(session.user.id);
        backdrop.remove();
      };
      modal.querySelector("#lc-sign-out").onclick = signOut;
    }

    modal.querySelector("[data-close]").onclick = () => backdrop.remove();
    backdrop.onclick = (e) => { if (e.target === backdrop) backdrop.remove(); };
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);
  }

  async function boot() {
    injectStyles();
    let session = { user: null, role: "guest" };
    try {
      const res = await fetch(`${apiBase}/api/me`, { credentials: "include" });
      if (res.ok) session = await res.json();
    } catch {}

    window.LORE_SESSION = session;

    const pill = document.createElement("button");
    pill.className = "lc-auth-pill";
    if (session && session.user) {
      pill.innerHTML = `<span>${session.user.displayName}</span><span class="lc-auth-badge">${session.role}</span>`;
      syncLocalOnce(session.user.id);
    } else {
      pill.textContent = "SIGN IN // SYNC";
    }
    pill.onclick = () => openAccountModal(session);
    document.body.appendChild(pill);

    if (session && (session.role === "curator" || session.role === "admin")) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `${apiBase}/admin/studio.css`;
      document.head.appendChild(link);
      const script = document.createElement("script");
      script.src = `${apiBase}/admin/studio.js`;
      script.defer = true;
      document.body.appendChild(script);
    }
  }

  window.LoreAuth = { openAccountModal, socialSignIn, signOut };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
