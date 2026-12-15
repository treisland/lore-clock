#!/usr/bin/env node
/**
 * TVMaze Sync Script for Lore-Clock
 *
 * Queries TVMaze for each TV series in shows/registry.js (using TVMAZE_API_KEY
 * if set in process.env, or public TVMaze endpoints with polite rate limiting).
 * Compares remote seasons, episodes, titles, and airdates against shows/<id>.js.
 *
 * Usage:
 *   node scripts/sync-tvmaze.mjs           # Dry-run structured sync report
 *   node scripts/sync-tvmaze.mjs --json    # Output raw JSON report
 *   node scripts/sync-tvmaze.mjs --premieres         # Read-only countdown report
 *   node scripts/sync-tvmaze.mjs --premieres --json  # Machine-readable countdown report
 *   node scripts/sync-tvmaze.mjs --write   # Legacy manual season metadata rewrite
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

// Verified show IDs keep the scheduled report independent of fuzzy matching.
const PREMIERE_SHOW_IDS = {
  yellowjackets: 36672,
  from: 54723,
  foundation: 35951,
  "for-all-mankind": 41414,
  invincible: 37196,
  "reggie-dinkins": 84605,
  severance: 44933,
  silo: 38052,
  "the-last-of-us": 46562,
};

const PREMIERE_TARGETS = {
  "reggie-dinkins": { s2finale: "S2E10" },
};

const args = new Set(process.argv.slice(2));
const WRITE_MODE = args.has("--write");
const JSON_MODE = args.has("--json");
const PREMIERE_MODE = args.has("--premieres");
const RATE_LIMIT_MS = 350;
const PREMIERE_REQUEST_SPACING_MS = 600;
const DATE_PREFIX = /^\d{4}-\d{2}-\d{2}/;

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

async function fetchPremiereEpisodes(tvmazeId) {
  const url = `https://api.tvmaze.com/shows/${tvmazeId}/episodes`;
  const getEpisodes = () => fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "Lore-Clock-Premiere-Report" },
    signal: AbortSignal.timeout(10_000),
  });
  let response = await getEpisodes();
  if (response.status === 429) {
    await response.body?.cancel();
    await sleep(5_000);
    response = await getEpisodes();
  }
  if (!response.ok) throw new Error(`TVMaze returned HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Expected a TVMaze episode list");
  return data;
}

function premiereTarget(id, presetKey, presetLabel) {
  const reference = PREMIERE_TARGETS[id]?.[presetKey] ?? presetKey;
  const match = /^s(\d+)(?:e(\d+))?$/i.exec(reference)
    ?? /\bs(\d+)e(\d+)\b/i.exec(presetLabel || "");
  return match ? { season: Number(match[1]), episode: Number(match[2] || 1) } : null;
}

function premiereComparison(id, presetKey, preset, episodes, today) {
  const target = premiereTarget(id, presetKey, preset.label);
  const localDate = DATE_PREFIX.exec(preset.iso)?.[0] ?? null;
  const remoteEpisode = target && episodes.find(ep => ep.season === target.season && ep.number === target.episode);
  const remoteDate = DATE_PREFIX.exec(remoteEpisode?.airdate)?.[0] ?? null;
  let status = "manual-review";
  if (target && localDate) {
    status = remoteDate ? (remoteDate === localDate ? "matches" : "date-drift") : "provider-date-unavailable";
  }
  return { preset: presetKey, target, localDate, remoteDate, status, localDatePassed: localDate !== null && localDate < today };
}

async function reportPremieres(catalog, shows) {
  const timestamp = new Date().toISOString();
  const today = timestamp.slice(0, 10);
  const rows = [];
  for (const entry of catalog) {
    if (entry.isExternal || entry.medium !== "tv") continue;
    const show = shows[entry.id];
    if (!show) throw new Error(`Local archive missing for ${entry.id}`);
    if (show.mode === "archive") continue;
    const presets = Object.entries(show.presets || {});
    if (!presets.length) continue;
    const tvmazeId = entry.tvmazeId ?? PREMIERE_SHOW_IDS[entry.id];
    if (!Number.isSafeInteger(tvmazeId) || tvmazeId <= 0) {
      rows.push({ id: entry.id, tvmazeId: null, status: "unmapped" });
      continue;
    }

    try {
      const episodes = await fetchPremiereEpisodes(tvmazeId);
      for (const [key, preset] of presets) {
        rows.push({ id: entry.id, tvmazeId, ...premiereComparison(entry.id, key, preset, episodes, today) });
      }
    } catch (error) {
      rows.push({ id: entry.id, tvmazeId, status: "provider-error", error: error.message });
    }
    await sleep(PREMIERE_REQUEST_SPACING_MS);
  }

  const source = "https://www.tvmaze.com/api";
  if (JSON_MODE) {
    console.log(JSON.stringify({ timestamp, source, shows: rows }, null, 2));
  } else {
    console.log(`## TV countdown date review\n\nChecked ${timestamp} against [TVMaze](${source}). Dates are compared by calendar day. Git provides the published countdowns.\n`);
    console.log("| Archive | Preset | Target | Git date | TVMaze date | Result |");
    console.log("| --- | --- | --- | --- | --- | --- |");
    for (const row of rows) {
      const archive = row.tvmazeId ? `[${row.id}](https://api.tvmaze.com/shows/${row.tvmazeId}/episodes)` : row.id;
      const target = row.target ? `S${row.target.season}E${row.target.episode}` : "—";
      const result = row.localDatePassed ? `${row.status} (Git date passed)` : row.status;
      console.log(`| ${archive} | ${row.preset || "—"} | ${target} | ${row.localDate || "—"} | ${row.remoteDate || "—"} | ${result} |`);
      if (row.error) console.error(`${row.id}: ${row.error}`);
    }
    console.log("\nReview drift and unavailable dates against official releases before editing a preset.");
  }
  if (rows.some(row => row.status === "provider-error")) process.exitCode = 1;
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
  if (PREMIERE_MODE && WRITE_MODE) throw new Error("--premieres is read-only and cannot be combined with --write");
  const { LORE_CATALOG, LORE_SHOWS } = loadRegistryAndShows();
  if (PREMIERE_MODE) return reportPremieres(LORE_CATALOG, LORE_SHOWS);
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

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
