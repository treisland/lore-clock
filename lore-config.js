/* Deployment settings. Use an absolute HTTPS origin for a separate production API. */
window.LORE_CONFIG = {
  apiBase: location.hostname === "localhost" && location.port !== "3001" ? "http://localhost:3001" : "",
  archiveSource: "static",
};
