#!/usr/bin/env node
/**
 * Validates all shows/*.js and themes.css against AGENTS.md rules,
 * including dossier integrity, image existence, theme definitions,
 * LENS cards, seasons/episodes references, and real-world/actor leak checks.
 */

import fs from "node:fs";
import { archiveIndexIsCurrent } from "./build-archive-index.mjs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const VALID_ACCENTS = new Set(["emerald", "crimson", "gold"]);
const REQUIRED_THEME_VARS = [
  "--bg-void",
  "--accent-red",
  "--accent-red-glow",
  "--accent-primary",
  "--accent-primary-glow",
  "--accent-gold",
  "--accent-gold-glow",
];

// Common real-world / actor / production leak patterns (case-insensitive)
const LEAK_PATTERNS = [
  /\bplayed by\b/i,
  /\bportrayed by\b/i,
  /\bstarring\b/i,
  /\bactor\b/i,
  /\bactress\b/i,
  /\bcast member\b/i,
  /\bshowrunner\b/i,
  /\bdirected by\b/i,
  /\bwritten by\b/i,
  /\bscreenwriter\b/i,
  /\bcinematograph/i,
  /\bbehind[- ]the[- ]scenes\b/i,
  /\bfilming\b/i,
  /\bpost-production\b/i,
  /\bbox office\b/i,
  /\bemmy\b/i,
  /\bgolden globe\b/i,
  /\boscar\b/i,
  /\bacademy award\b/i,
  /\bmarvel studios\b/i,
  /\bkevin feige\b/i,
  /\bmelanie lynskey\b/i,
  /\bchristina ricci\b/i,
  /\bjuliette lewis\b/i,
  /\btawny cypress\b/i,
  /\bsophie nelisse\b/i,
  /\bjasmin savoy\b/i,
  /\bharold perrineau\b/i,
  /\bkatalina sandino\b/i,
  /\beion bailey\b/i,
  /\bkatja herbers\b/i,
  /\bmike colter\b/i,
  /\bmichael emerson\b/i,
  /\baasif mandvi\b/i,
  /\bkristen bell\b/i,
  /\bted danson\b/i,
  /\bwilliam jackson harper\b/i,
  /\bjameela jamil\b/i,
  /\bmanny jacinto\b/i,
  /\bd'arcy carden\b/i,
  /\brobert downey\b/i,
  /\bchris evans\b/i,
  /\banthony mackie\b/i,
  /\btom hiddleston\b/i,
  /\bbenedict cumberbatch\b/i,
  /\btom holland\b/i,
  /\bpedro pascal\b/i,
  /\bvanessa kirby\b/i,
];

function loadLoreData() {
  const sandbox = { window: { LORE_SHOWS: {}, LORE_CATALOG: [], LORE_PEOPLE: [], LORE_FOLDERS: [] } };
  vm.createContext(sandbox);

  const peoplePath = path.join(ROOT, "shows", "people.js");
  if (!fs.existsSync(peoplePath)) {
    throw new Error(`Missing people registry file: ${peoplePath}`);
  }
  vm.runInContext(fs.readFileSync(peoplePath, "utf8"), sandbox, { filename: "people.js" });

  const registryPath = path.join(ROOT, "shows", "registry.js");
  vm.runInContext(fs.readFileSync(registryPath, "utf8"), sandbox, { filename: "registry.js" });

  for (const entry of sandbox.window.LORE_CATALOG) {
    if (entry.isExternal) continue;
    const showPath = path.join(ROOT, "shows", `${entry.id}.js`);
    if (!fs.existsSync(showPath)) {
      throw new Error(`Missing show file for registry entry "${entry.id}": ${showPath}`);
    }
    vm.runInContext(fs.readFileSync(showPath, "utf8"), sandbox, { filename: `${entry.id}.js` });
  }

  return sandbox.window;
}

function parseThemesCss() {
  const css = fs.readFileSync(path.join(ROOT, "themes.css"), "utf8");
  const themes = new Map();
  const blockRegex = /html\[data-theme="([^"]+)"\]\s*\{([^}]*)\}/g;
  let match;
  while ((match = blockRegex.exec(css)) !== null) {
    themes.set(match[1], match[2]);
  }
  return themes;
}

function checkImageExists(relPath, context, errors) {
  if (!relPath || typeof relPath !== "string") {
    errors.push(`${context}: missing image path`);
    return;
  }
  if (/^https?:\/\//i.test(relPath)) {
    errors.push(`${context}: external image URL not allowed ("${relPath}")`);
    return;
  }
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`${context}: image not found on disk ("${relPath}")`);
  }
}

function checkLeaks(text, context, errors) {
  if (!text || typeof text !== "string") return;
  for (const rx of LEAK_PATTERNS) {
    if (rx.test(text)) {
      errors.push(`${context}: potential real-world/actor leak matching ${rx}`);
    }
  }
}

function validateIntel(entry, context, errors) {
  const pair = [entry.intelLabel, entry.intelValue];
  if (pair.every(value => value === undefined)) return;
  if (!pair.every(value => typeof value === "string" && value.trim() &&
      !/^(undefined|null|n\/?a|tbd|unknown|—)$/i.test(value.trim()))) {
    errors.push(context + " Card Intel requires both a label and a value without placeholders");
  }
}

function validate() {
  const errors = [];
  const warnings = [];
  if (!archiveIndexIsCurrent()) {
    errors.push("Archive index is stale. Run node scripts/build-archive-index.mjs.");
  }
  const { LORE_CATALOG, LORE_SHOWS, LORE_PEOPLE, LORE_FOLDERS } = loadLoreData();
  const themeBlocks = parseThemesCss();

  // 0a. Folders registry validation
  const folderIds = new Set();
  if (!Array.isArray(LORE_FOLDERS) || LORE_FOLDERS.length === 0) {
    errors.push(`[folders] window.LORE_FOLDERS must be a non-empty array`);
  } else {
    for (const f of LORE_FOLDERS) {
      if (!f || typeof f !== "object") {
        errors.push(`[folders] Entry must be an object`);
        continue;
      }
      if (!f.id || typeof f.id !== "string") {
        errors.push(`[folders] Entry missing valid id`);
        continue;
      }
      if (folderIds.has(f.id)) {
        errors.push(`[folders] Duplicate folder id "${f.id}"`);
      }
      folderIds.add(f.id);
      if (!f.label || typeof f.label !== "string") {
        errors.push(`[folders:${f.id}] Missing valid label`);
      }
    }
    console.log(`✓ folders              | entries: ${String(folderIds.size).padStart(3)}`);
  }

  // 0b. People registry validation
  const personIds = new Set();
  if (!Array.isArray(LORE_PEOPLE) || LORE_PEOPLE.length === 0) {
    errors.push(`[people] window.LORE_PEOPLE must be a non-empty array`);
  } else {
    for (const p of LORE_PEOPLE) {
      if (!p.id || typeof p.id !== "string") {
        errors.push(`[people] Entry missing valid id`);
        continue;
      }
      if (personIds.has(p.id)) {
        errors.push(`[people] Duplicate person id "${p.id}"`);
      }
      personIds.add(p.id);
      if (!p.name || typeof p.name !== "string") {
        errors.push(`[people:${p.id}] Missing name`);
      }
      if (!p.bio || typeof p.bio !== "string") {
        errors.push(`[people:${p.id}] Missing bio`);
      }
      if (!Array.isArray(p.roles) || p.roles.length === 0) {
        errors.push(`[people:${p.id}] Missing or empty roles array`);
      }
      if (p.bioSource !== undefined && (typeof p.bioSource !== "string" || !/^https:\/\//i.test(p.bioSource))) {
        errors.push(`[people:${p.id}] Bio source must be an HTTPS link`);
      }
      for (const card of p.creditsLens || []) {
        const context = `[people:${p.id}] Credits Lens`;
        const target = LORE_SHOWS[card.showId];
        const dossier = target?.dossiers?.find(entry => entry.id === card.dossierId);
        const season = target?.seasons?.find(entry => entry.season === card.season);
        const invalidLink = !target || (card.dossierId && !dossier) ||
          (card.variantId && !dossier?.variants?.some(variant => variant.id === card.variantId)) ||
          (card.season && !season) || (card.episode && !season?.episodes?.some((episode, index) =>
            (episode.episode || episode.number || index + 1) === card.episode));
        if (invalidLink || !card.title?.trim() || !card.summary?.trim() || !/^https:\/\//i.test(card.source || "")) {
          errors.push(`${context} Invalid source or destination for "${card.title}"`);
        }
      }
      if (p.image) {
        if (!p.image.startsWith("images/people/")) {
          errors.push(`[people:${p.id}] Portrait must be stored under images/people/ ("${p.image}")`);
        } else {
          checkImageExists(p.image, `[people:${p.id}] image`, errors);
          const fullImg = path.join(ROOT, p.image);
          if (fs.existsSync(fullImg) && fs.statSync(fullImg).size === 0) {
            errors.push(`[people:${p.id}] Portrait file is empty ("${p.image}")`);
          }
        }
      }
    }
    console.log(`✓ people               | entries: ${String(personIds.size).padStart(3)}`);
  }

  for (const catEntry of LORE_CATALOG) {
    for (const note of catEntry.overviewLens || []) {
      const context = `[${catEntry.id}] Catalog Lens`;
      if (!note.title?.trim() || !note.summary?.trim()) errors.push(context + " requires a title and summary");
      if (note.minSeason !== undefined && (!Number.isInteger(note.minSeason) || note.minSeason < 1)) {
        errors.push(context + " has an invalid minSeason");
      }
      if (!note.item) continue;
      const target = LORE_SHOWS[note.item];
      if (!target?.id) errors.push(`${context} has an unknown archive link "${note.item}"`);
      else if (note.card && !target.dossiers?.some(d => d.id === note.card)) errors.push(`${context} has an unknown dossier link "${note.card}"`);
      else if (note.season && !target.seasons?.some(s => s.season === note.season)) errors.push(`${context} has an unknown season link "${note.season}"`);
      else if (note.branch && !target.installments?.some(b => (b.branchId || b.branch || b.id) === note.branch)) {
        errors.push(`${context} has an unknown continuity link "${note.branch}"`);
      }
    }
    if (!Array.isArray(catEntry.folders) || catEntry.folders.length === 0) {
      errors.push(`[${catEntry.id}] Registry entry missing or empty folders array`);
    } else {
      for (const fid of catEntry.folders) {
        if (typeof fid !== "string" || !folderIds.has(fid)) {
          errors.push(`[${catEntry.id}] Invalid folder reference "${fid}" (not in window.LORE_FOLDERS)`);
        }
      }
    }

    if (catEntry.isExternal) continue;
    const showId = catEntry.id;
    const show = LORE_SHOWS[showId];
    if (!show) {
      errors.push(`[${showId}] Not registered on window.LORE_SHOWS["${showId}"]`);
      continue;
    }

    // 1. Cover image & synopsis
    checkImageExists(show.coverImage, `[${showId}] coverImage`, errors);
    checkImageExists(catEntry.coverImage, `[${showId}] registry.coverImage`, errors);
    if (!show.synopsis || typeof show.synopsis !== "string" || !show.synopsis.trim()) {
      errors.push(`[${showId}] Missing synopsis`);
    } else {
      checkLeaks(show.synopsis, `[${showId}] synopsis`, errors);
    }

    // 2. Themes
    for (const theme of show.themes || []) {
      const block = themeBlocks.get(theme.id);
      if (!block) {
        errors.push(`[${showId}] Theme "${theme.id}" missing in themes.css`);
      } else {
        for (const cssVar of REQUIRED_THEME_VARS) {
          if (!block.includes(cssVar)) {
            errors.push(`[${showId}] Theme "${theme.id}" missing ${cssVar} in themes.css`);
          }
        }
      }
    }

    // 3. Categories & Icons
    const categoryIds = new Set((show.categories || []).map((c) => c.id).filter((id) => id !== "all"));
    const iconKeys = new Set(Object.keys(show.icons || {}));

    // 4. Dossiers
    const dossiers = show.dossiers || [];
    const maxSpoilerSeason = show.medium === "tv"
      ? Math.max(4, ...(show.seasons || []).map((season) => season.season || season.number || 1))
      : 4;
    const dossierIds = new Set();
    for (const d of dossiers) {
      if (!d.id) {
        errors.push(`[${showId}] Dossier missing id`);
        continue;
      }
      if (dossierIds.has(d.id)) {
        errors.push(`[${showId}] Duplicate dossier id "${d.id}"`);
      }
      dossierIds.add(d.id);
    }

    for (const [label, ids] of Object.entries(show.dossierFilterGroups || {})) {
      if (!label.trim() || !Array.isArray(ids) || !ids.length || ids.some(id => !dossierIds.has(id))) {
        errors.push(`[${showId}] Invalid dossier filter group "${label}"`);
      }
    }

    let lensDossierCount = 0;

    for (const d of dossiers) {
      const ctx = `[${showId}:${d.id}]`;

      if (!categoryIds.has(d.type)) {
        errors.push(`${ctx} Invalid type "${d.type}" (valid: ${[...categoryIds].join(", ")})`);
      }
      if (!iconKeys.has(d.iconKey)) {
        errors.push(`${ctx} Invalid iconKey "${d.iconKey}"`);
      }
      if (!VALID_ACCENTS.has(d.accent)) {
        errors.push(`${ctx} Invalid accent "${d.accent}"`);
      }
      if (!Number.isInteger(d.minSeason) || d.minSeason < 1 || d.minSeason > maxSpoilerSeason) {
        errors.push(`${ctx} Invalid minSeason "${d.minSeason}" (must be 1..${maxSpoilerSeason})`);
      }

      validateIntel(d, ctx, errors);
      for (const relation of d.relationships || []) {
        if (!d.connections?.includes(relation.dossierId) || typeof relation.label !== "string" || !relation.label.trim() ||
            !Number.isInteger(relation.minSeason) || relation.minSeason < 1 || relation.minSeason > maxSpoilerSeason) {
          errors.push(`${ctx} Invalid board relationship to "${relation.dossierId}"`);
        }
      }
      for (const variant of d.variants || []) {
        validateIntel({ ...d, ...variant }, `${ctx} variant(${variant.id})`, errors);
      }
      if (d.image !== undefined) {
        checkImageExists(d.image, `${ctx} image`, errors);
      }

      for (const v of d.variants || []) {
        if (v.image) checkImageExists(v.image, `${ctx} variant(${v.id}).image`, errors);
        checkLeaks(v.summary, `${ctx} variant(${v.id}).summary`, errors);
        checkLeaks(v.briefing, `${ctx} variant(${v.id}).briefing`, errors);
      }

      for (const conn of d.connections || []) {
        if (!dossierIds.has(conn)) {
          errors.push(`${ctx} Invalid connection "${conn}"`);
        }
      }

      checkLeaks(d.title, `${ctx} title`, errors);
      checkLeaks(d.subtitle, `${ctx} subtitle`, errors);
      checkLeaks(d.summary, `${ctx} summary`, errors);
      checkLeaks(d.briefing, `${ctx} briefing`, errors);
      checkLeaks(d.intelValue, `${ctx} intelValue`, errors);

      // LENS validation
      if (d.lens !== undefined) {
        if (!Array.isArray(d.lens) || d.lens.length < 2 || d.lens.length > 4) {
          errors.push(`${ctx} lens must be an array of 2-4 cards (found ${Array.isArray(d.lens) ? d.lens.length : typeof d.lens})`);
        } else {
          lensDossierCount++;
          d.lens.forEach((card, idx) => {
            const lCtx = `${ctx} lens[${idx}]`;
            if (!card.label || !card.title || !card.value) {
              errors.push(`${lCtx} missing label, title, or value`);
            }
            if (!VALID_ACCENTS.has(card.accent)) {
              errors.push(`${lCtx} invalid accent "${card.accent}"`);
            }
            if (!Number.isInteger(card.minSeason) || card.minSeason < 1 || card.minSeason > maxSpoilerSeason) {
              errors.push(`${lCtx} invalid minSeason "${card.minSeason}"`);
            }
            checkLeaks(card.label, `${lCtx}.label`, errors);
            checkLeaks(card.title, `${lCtx}.title`, errors);
            checkLeaks(card.value, `${lCtx}.value`, errors);
          });
        }
      }
    }

    if (lensDossierCount < 4) {
      errors.push(`[${showId}] Expected at least 4 dossiers with lens arrays, found ${lensDossierCount}`);
    }

    // 5. Parent series & medium validation
    if (!["tv", "film", "universe"].includes(show.medium)) {
      errors.push(`[${showId}] Invalid medium "${show.medium}" (expected "tv", "film", or "universe")`);
    }
    if (catEntry.medium && show.medium && catEntry.medium !== show.medium) {
      errors.push(`[${showId}] Registry medium "${catEntry.medium}" does not match show.medium "${show.medium}"`);
    }
    const parentIds = [];
    if (typeof show.parentSeriesId === "string" && show.parentSeriesId) {
      parentIds.push(show.parentSeriesId);
    }
    if (Array.isArray(show.parentSeriesIds)) {
      for (const pid of show.parentSeriesIds) {
        if (typeof pid !== "string" || !pid) {
          errors.push(`[${showId}] Invalid entry in parentSeriesIds`);
        } else {
          parentIds.push(pid);
        }
      }
    }
    for (const pid of parentIds) {
      const parentShow = LORE_SHOWS[pid];
      if (!parentShow) {
        errors.push(`[${showId}] Unknown parentSeriesId "${pid}"`);
      } else if (parentShow.medium !== "universe") {
        errors.push(`[${showId}] parentSeriesId "${pid}" must have medium "universe" (found "${parentShow.medium}")`);
      }
    }

    // 6. Seasons & Episodes validation (for TV shows) or Installments (for Film/Universe series)
    let totalFilms = 0;
    if (show.medium === "tv") {
      if (!Array.isArray(show.seasons) || show.seasons.length === 0) {
        errors.push(`[${showId}] TV show missing seasons array`);
      } else {
        const seenSeasons = new Set();
        for (const sObj of show.seasons) {
          const sCtx = `[${showId}:S${sObj.season}]`;
          if (!Number.isInteger(sObj.season) || sObj.season < 1) {
            errors.push(`${sCtx} Invalid season number`);
          }
          if (seenSeasons.has(sObj.season)) {
            errors.push(`${sCtx} Duplicate season number`);
          }
          seenSeasons.add(sObj.season);

          if (sObj.overview) {
            const { synopsis, coverImage, trailer, minSeason, coverMinSeason, trailerMinSeason } = sObj.overview;
            if (typeof synopsis !== "string" || !synopsis.trim()) errors.push(`${sCtx} Season overview requires a synopsis`);
            if (coverImage) checkImageExists(coverImage, `${sCtx} season overview cover`, errors);
            if (trailer && !/^https:\/\//i.test(trailer)) errors.push(`${sCtx} Season trailer requires an HTTPS link`);
            for (const level of [minSeason, coverMinSeason, trailerMinSeason]) {
              if (level !== undefined && (!Number.isInteger(level) || level < 1 || level > maxSpoilerSeason)) {
                errors.push(`${sCtx} Invalid season overview spoiler level "${level}"`);
              }
            }
          }

          if (!Array.isArray(sObj.episodes) || sObj.episodes.length === 0) {
            errors.push(`${sCtx} Missing or empty episodes array`);
            continue;
          }

          const seenEps = new Set();
          for (const ep of sObj.episodes) {
            const eCtx = `${sCtx}E${String(ep.episode).padStart(2, "0")}`;
            if (!Number.isInteger(ep.episode) || ep.episode < 1) {
              errors.push(`${eCtx} Invalid episode number`);
            }
            if (seenEps.has(ep.episode)) {
              errors.push(`${eCtx} Duplicate episode number`);
            }
            seenEps.add(ep.episode);

            if (!ep.title || typeof ep.title !== "string") {
              errors.push(`${eCtx} Missing episode title`);
            }
            if (!ep.airdate || !/^\d{4}-\d{2}-\d{2}$/.test(ep.airdate)) {
              errors.push(`${eCtx} Invalid or missing airdate "${ep.airdate}"`);
            }
            if (!ep.summary || typeof ep.summary !== "string") {
              errors.push(`${eCtx} Missing episode summary`);
            } else {
              checkLeaks(ep.summary, `${eCtx} summary`, errors);
            }
            if (!Array.isArray(ep.dossiers) || ep.dossiers.length === 0) {
              errors.push(`${eCtx} Missing or empty dossiers reference array`);
            } else {
              for (const did of ep.dossiers) {
                if (!dossierIds.has(did)) {
                  errors.push(`${eCtx} Invalid dossier reference "${did}"`);
                }
              }
            }
          }
        }
      }
    } else if (show.medium === "universe" && (!Array.isArray(show.installments) || show.installments.length === 0)) {
      errors.push(`[${showId}] Universe show missing or empty installments array`);
    } else if ((show.medium === "film" || show.medium === "universe") && Array.isArray(show.installments)) {
      if (show.installments.length === 0) {
        errors.push(`[${showId}] ${show.medium} series has empty installments array`);
      } else {
        const branchIds = new Set((show.branches || []).map((b) => b.id));
        const seenFilms = new Set();
        for (const group of show.installments) {
          const bCtx = `[${showId}:${group.branch || "unknown"}]`;
          if (branchIds.size > 0 && !branchIds.has(group.branch)) {
            errors.push(`${bCtx} Unknown branch "${group.branch}"`);
          }
          if (!group.title || typeof group.title !== "string") {
            errors.push(`${bCtx} Missing branch title`);
          }
          if (!Array.isArray(group.films) || group.films.length === 0) {
            errors.push(`${bCtx} Missing or empty films array`);
            continue;
          }
          for (const film of group.films) {
            const fCtx = `${bCtx}#${film.number}`;
            if (!Number.isInteger(film.number) || film.number < 1) {
              errors.push(`${fCtx} Invalid film number`);
            }
            if (seenFilms.has(film.number)) {
              errors.push(`${fCtx} Duplicate film number`);
            }
            seenFilms.add(film.number);
            totalFilms++;

            if (!film.title || typeof film.title !== "string") {
              errors.push(`${fCtx} Missing film title`);
            }
            if (!Number.isInteger(film.year) || film.year < 1900) {
              errors.push(`${fCtx} Invalid or missing film year "${film.year}"`);
            }
            if (!film.runtime || typeof film.runtime !== "string") {
              errors.push(`${fCtx} Missing film runtime`);
            }
            if (film.linkedItemId !== undefined) {
              if (typeof film.linkedItemId !== "string" || !LORE_SHOWS[film.linkedItemId]) {
                errors.push(`${fCtx} Invalid linkedItemId "${film.linkedItemId}"`);
              }
            }
            if (!film.summary || typeof film.summary !== "string") {
              errors.push(`${fCtx} Missing film summary`);
            } else {
              checkLeaks(film.summary, `${fCtx} summary`, errors);
            }
            if (!Array.isArray(film.dossiers) || film.dossiers.length === 0) {
              errors.push(`${fCtx} Missing or empty dossiers reference array`);
            } else {
              for (const did of film.dossiers) {
                if (!dossierIds.has(did)) {
                  errors.push(`${fCtx} Invalid dossier reference "${did}"`);
                }
              }
            }
          }
        }
      }
    }

    // 6. Credits validation
    if (!show.credits || typeof show.credits !== "object") {
      errors.push(`[${showId}] Missing credits object`);
    } else {
      for (const group of ["creators", "directors", "writers", "crew", "cast"]) {
        const list = show.credits[group];
        if (group === "crew" && list === undefined) continue;
        if (!Array.isArray(list)) {
          errors.push(`[${showId}] credits.${group} must be an array`);
          continue;
        }
        list.forEach((entry, idx) => {
          const cCtx = `[${showId}] credits.${group}[${idx}]`;
          if (!entry.personId || !personIds.has(entry.personId)) {
            errors.push(`${cCtx} Unknown personId "${entry.personId}"`);
          }
          if (entry.dossierId !== undefined && !dossierIds.has(entry.dossierId)) {
            errors.push(`${cCtx} Unknown dossierId "${entry.dossierId}"`);
          }
          if (entry.episode !== undefined || entry.season !== undefined) {
            const season = show.seasons?.find(candidate => candidate.season === entry.season);
            if (!season || (entry.episode !== undefined &&
                !season.episodes?.some((episode, index) => (episode.episode || episode.number || index + 1) === entry.episode))) {
              errors.push(`${cCtx} Unknown season or episode credit`);
            }
          }
          if (group === "cast" && entry.variantId !== undefined) {
            const dossier = dossiers.find((d) => d.id === entry.dossierId);
            if (!dossier?.variants?.some((variant) => variant.id === entry.variantId)) {
              errors.push(`${cCtx} Unknown variantId "${entry.variantId}" for dossier "${entry.dossierId}"`);
            }
          }
        });
      }
    }

    const totalEps = (show.seasons || []).reduce((acc, s) => acc + (s.episodes ? s.episodes.length : 0), 0);
    const totalCredits = show.credits
      ? ["creators", "directors", "writers", "cast"].reduce((acc, g) => acc + (Array.isArray(show.credits[g]) ? show.credits[g].length : 0), 0)
      : 0;
    const timelineMetric = Array.isArray(show.installments)
      ? `branches: ${String(show.installments.length).padStart(2)} | films: ${String(totalFilms).padStart(5)}`
      : `seasons: ${String((show.seasons || []).length).padStart(2)} | episodes: ${String(totalEps).padStart(3)}`;
    console.log(
      `✓ ${showId.padEnd(20)} | dossiers: ${String(dossiers.length).padStart(2)} | lens: ${String(lensDossierCount).padStart(2)} | ${timelineMetric} | credits: ${String(totalCredits).padStart(2)}`
    );
  }

  if (warnings.length > 0) {
    console.warn("\nWarnings:");
    for (const w of warnings) console.warn("  !", w);
  }

  if (errors.length > 0) {
    console.error(`\nValidation FAILED with ${errors.length} error(s):`);
    for (const e of errors) console.error("  ✗", e);
    process.exit(1);
  }

  console.log("\nAll shows passed validation 100%!");
}

validate();
