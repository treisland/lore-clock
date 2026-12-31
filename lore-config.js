/* Deployment settings. Use an absolute HTTPS origin for a separate production API. */
(() => {
  const local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  let archiveSource = "static";
  try {
    if (local && localStorage.getItem("loreclock:catalog-source") === "api") archiveSource = "api";
  } catch {
    // The static catalog remains available when browser storage is disabled.
  }
  window.LORE_CONFIG = {
    apiBase: location.hostname === "localhost" && location.port !== "3001" ? "http://localhost:3001" : "",
    archiveSource,
    accounts: true, // Set to false where no account server is available.
  };
})();
