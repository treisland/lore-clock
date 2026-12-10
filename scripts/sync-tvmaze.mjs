#!/usr/bin/env node
/**
 * Scheduled TVMaze Sync Script for Lore-Clock
 *
 * Queries TVMaze for each TV series in shows/registry.js (using TVMAZE_API_KEY
 * if set in process.env, or public TVMaze endpoints with polite rate limiting).
 * Compares remote seasons, episodes, titles, and airdates against shows/<id>.js.
 *
 * Usage:
 *   node scripts/sync-tvmaze.mjs           # Dry-run structured sync report
 *   node scripts/sync-tvmaze.mjs --json    # Output raw JSON report
 *   node scripts/sync-tvmaze.mjs --write   # Safely update seasons metadata in shows/<id>.js
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const TVMAZE_QUERY_OVERRIDES = {
  yellowjackets: "Yellowjackets",
  from: "FROM",
  evil: "Evil",
  "the-good-place": "The Good Place",
};

const args = new Set(process.argv.slice(2));
const WRITE_MODE = args.has("--write");
const JSON_MODE = args.has("--json");
const RATE_LIMIT_MS = 350;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function loadRegistryAndShows() {
  const sandbox = { window: { LORE_SHOWS: {}, LORE_CATALOG: [] } };
  vm.createContext(sandbox);
  vm.runInContext(
    fs.readFileSync(path.join(ROOT, "shows", "registry.js"), "utf8"),
    sandbox,
    { filename: "registry.js" }
  );
  for (const entry of sandbox.window.LORE_CATALOG) {
    if (entry.isExternal) continue;
    const p = path.join(ROOT, "shows", `${entry.id}.js`);
    if (fs.existsSync(p)) {
      vm.runInContext(fs.readFileSync(p, "utf8"), sandbox, { filename: `${entry.id}.js` });
    }
  }
  return sandbox.window;
}

async function fetchShowEpisodes(query) {
  const url = `https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(query)}&embed=episodes`;
  const headers = { Accept: "application/json" };
  if (process.env.TVMAZE_API_KEY) {
    headers["Authorization"] = `Bearer ${process.env.TVMAZE_API_KEY}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`TVMaze HTTP ${res.status} for query "${query}"`);
  }
  return res.json();
}

function indexLocalEpisodes(show) {
  const map = new Map();
  for (const s of show.seasons || []) {
    for (const ep of s.episodes || []) {
      map.set(`S${s.season}E${ep.episode}`, ep);
    }
  }
  return map;
}

function sanitizeSummary(raw) {
  const cleaned = (raw || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  return cleaned || "Classified transmission; briefing pending.";
}

function applyWrite(showId, showObj, remoteEpisodes) {
  const filePath = path.join(ROOT, "shows", `${showId}.js`);
  let src = fs.readFileSync(filePath, "utf8");

  const localMap = indexLocalEpisodes(showObj);
  const defaultDossier = showObj.dossiers?.[0]?.id ? [showObj.dossiers[0].id] : [];

  const bySeason = new Map();
  for (const rEp of remoteEpisodes) {
    if (!bySeason.has(rEp.season)) bySeason.set(rEp.season, []);
    const key = `S${rEp.season}E${rEp.number}`;
    const existing = localMap.get(key);
    bySeason.get(rEp.season).push({
      episode: rEp.number,
      title: rEp.name,
      airdate: rEp.airdate || "TBA",
      summary: existing?.summary || sanitizeSummary(rEp.summary),
      dossiers: existing?.dossiers?.length ? existing.dossiers : defaultDossier,
    });
  }

  const seasons = [...bySeason.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([season, episodes]) => ({
      season,
      title: `Season ${season}`,
      episodes,
    }));

  const seasonsJson = JSON.stringify(seasons, null, 2)
    .split("\n")
    .map((line, idx) => (idx === 0 ? line : "  " + line))
    .join("\n");

  if (/\n\s*seasons:\s*\[[\s\S]*?\],\s*\n\};\s*$/.test(src)) {
    src = src.replace(/\n\s*seasons:\s*\[[\s\S]*?\],\s*\n\};\s*$/, `\n  seasons: ${seasonsJson},\n};\n`);
  } else {
    src = src.replace(/\n\};\s*$/, `\n  seasons: ${seasonsJson},\n};\n`);
  }

  fs.writeFileSync(filePath, src, "utf8");
}

async function main() {
  const { LORE_CATALOG, LORE_SHOWS } = loadRegistryAndShows();
  const tvShows = LORE_CATALOG.filter((c) => !c.isExternal && c.medium === "tv");

  const report = {
    timestamp: new Date().toISOString(),
    mode: WRITE_MODE ? "write" : "dry-run",
    authMode: process.env.TVMAZE_API_KEY ? "api-key" : "public",
    shows: [],
  };

  for (let i = 0; i < tvShows.length; i++) {
    const entry = tvShows[i];
    const showId = entry.id;
    const showObj = LORE_SHOWS[showId];
    const query = TVMAZE_QUERY_OVERRIDES[showId] || entry.title;

    if (i > 0) await sleep(RATE_LIMIT_MS);

    try {
      const remote = await fetchShowEpisodes(query);
      const remoteEpisodes = remote._embedded?.episodes || [];
      const localMap = indexLocalEpisodes(showObj);

      const newEpisodes = [];
      const updatedEpisodes = [];

      for (const rEp of remoteEpisodes) {
        const key = `S${rEp.season}E${rEp.number}`;
        const local = localMap.get(key);
        if (!local) {
          newEpisodes.push({ key, title: rEp.name, airdate: rEp.airdate });
        } else {
          const diffs = {};
          if (local.title !== rEp.name) diffs.title = { local: local.title, remote: rEp.name };
          if ((local.airdate || "") !== (rEp.airdate || "")) {
            diffs.airdate = { local: local.airdate, remote: rEp.airdate };
          }
          if (Object.keys(diffs).length > 0) {
            updatedEpisodes.push({ key, diffs });
          }
        }
      }

      if (WRITE_MODE && (newEpisodes.length > 0 || updatedEpisodes.length > 0)) {
        applyWrite(showId, showObj, remoteEpisodes);
      }

      report.shows.push({
        id: showId,
        tvmazeId: remote.id,
        status: remote.status,
        localEpisodes: localMap.size,
        remoteEpisodes: remoteEpisodes.length,
        newEpisodes,
        updatedEpisodes,
        inSync: newEpisodes.length === 0 && updatedEpisodes.length === 0,
      });
    } catch (err) {
      report.shows.push({
        id: showId,
        error: err.message,
        inSync: false,
      });
    }
  }

  if (JSON_MODE) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(`TVMaze Sync Report (${report.mode}, auth=${report.authMode}) @ ${report.timestamp}`);
  console.log("─".repeat(72));
  for (const s of report.shows) {
    if (s.error) {
      console.log(`✗ ${s.id.padEnd(18)} | ERROR: ${s.error}`);
      continue;
    }
    const statusTag = s.inSync ? "IN SYNC" : `${s.newEpisodes.length} new, ${s.updatedEpisodes.length} updated`;
    console.log(
      `${s.inSync ? "✓" : "↻"} ${s.id.padEnd(18)} | TVMaze #${String(s.tvmazeId).padEnd(5)} (${s.status}) | local: ${s.localEpisodes} / remote: ${s.remoteEpisodes} | ${statusTag}`
    );
    for (const n of s.newEpisodes) {
      console.log(`    + ${n.key}: "${n.title}" (${n.airdate})`);
    }
    for (const u of s.updatedEpisodes) {
      console.log(`    ~ ${u.key}: ${JSON.stringify(u.diffs)}`);
    }
  }
}

main();
