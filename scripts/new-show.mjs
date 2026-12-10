#!/usr/bin/env node
/**
 * Scaffolds a new Lore-Clock show/film/universe and idempotently wires it into
 * index.html, sw.js, shows/registry.js, and themes.css.
 *
 * Usage:
 *   node scripts/new-show.mjs --slug dark --title "DARK" --medium tv --folders sci-fi,mystery --theme dark-sic
 *   node scripts/new-show.mjs --slug dark --wire-only   # wire an existing shows/dark.js
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) {
      args[key] = true;
    } else {
      args[key] = next;
      i += 1;
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const slug = String(args.slug || "").trim().toLowerCase();

if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("Error: --slug <lowercase-kebab-case> is required (e.g. --slug dark).");
  process.exit(1);
}

const title = String(args.title || slug.replace(/-/g, " ").toUpperCase()).trim();
const medium = ["tv", "film", "universe"].includes(args.medium) ? args.medium : "tv";
const folders = String(args.folders || "sci-fi")
  .split(",")
  .map((f) => f.trim())
  .filter(Boolean);
const themeId = String(args.theme || `${slug}-primary`).trim();
const wireOnly = Boolean(args["wire-only"]);

// 1. Ensure images/<slug>/ exists
const imgDir = path.join(ROOT, "images", slug);
fs.mkdirSync(imgDir, { recursive: true });

// 2. Create shows/<slug>.js from template unless --wire-only or already exists
const showFile = path.join(ROOT, "shows", `${slug}.js`);
if (!wireOnly && !fs.existsSync(showFile)) {
  const tplPath = path.join(ROOT, "templates", "show-template.js");
  let content = fs.readFileSync(tplPath, "utf8");
  const words = title.split(/\s+/);
  const splitIdx = Math.max(1, Math.ceil(words.length / 2));
  const titleLeft = words.length > 1 ? words.slice(0, splitIdx).join(" ") + " " : title.slice(0, Math.ceil(title.length / 2));
  const titleRight = words.length > 1 ? words.slice(splitIdx).join(" ") : title.slice(Math.ceil(title.length / 2));

  content = content
    .replaceAll("<slug>", slug)
    .replaceAll("<TITLE>", title)
    .replaceAll("<LEFT>", titleLeft)
    .replaceAll("<RIGHT>", titleRight)
    .replaceAll("<theme-id>", themeId)
    .replace('medium: "tv"', `medium: "${medium}"`);

  fs.writeFileSync(showFile, content, "utf8");
  console.log(`Created shows/${slug}.js`);
} else {
  console.log(`Skipped shows/${slug}.js (${fs.existsSync(showFile) ? "already exists" : "--wire-only"})`);
}

// 3. Wire into index.html before shows/registry.js
const indexPath = path.join(ROOT, "index.html");
let indexHtml = fs.readFileSync(indexPath, "utf8");
const scriptTag = `  <script src="shows/${slug}.js"></script>`;
if (!indexHtml.includes(`shows/${slug}.js`)) {
  const anchor = `  <script src="shows/registry.js"></script>`;
  if (!indexHtml.includes(anchor)) {
    throw new Error("Could not find shows/registry.js anchor in index.html");
  }
  indexHtml = indexHtml.replace(anchor, `${scriptTag}\n${anchor}`);
  fs.writeFileSync(indexPath, indexHtml, "utf8");
  console.log(`Wired shows/${slug}.js into index.html`);
}

// 4. Wire into sw.js ASSETS
const swPath = path.join(ROOT, "sw.js");
let swJs = fs.readFileSync(swPath, "utf8");
const swAsset = `  "./shows/${slug}.js",`;
if (!swJs.includes(`./shows/${slug}.js`)) {
  const swAnchor = `  "./shows/registry.js",`;
  if (!swJs.includes(swAnchor)) {
    throw new Error("Could not find ./shows/registry.js anchor in sw.js");
  }
  swJs = swJs.replace(swAnchor, `${swAsset}\n${swAnchor}`);
  fs.writeFileSync(swPath, swJs, "utf8");
  console.log(`Wired ./shows/${slug}.js into sw.js`);
}

// 5. Wire starter entry into shows/registry.js
const regPath = path.join(ROOT, "shows", "registry.js");
let regJs = fs.readFileSync(regPath, "utf8");
if (!regJs.includes(`id: "${slug}"`) && !regJs.includes(`id: '${slug}'`)) {
  const entry = `  {
    id: "${slug}",
    medium: "${medium}",
    title: "${title}",
    subtitle: "In-Universe Intelligence Briefing",
    coverImage: "images/${slug}/cover.jpg",
    coverPos: "center center",
    folders: ${JSON.stringify(folders)},
    tags: ${JSON.stringify([...new Set([medium, ...folders, slug])])},
    isExternal: false,
  },
];`;
  const lastBracket = regJs.lastIndexOf("];");
  if (lastBracket === -1) {
    throw new Error("Could not find closing ]; in shows/registry.js");
  }
  regJs = regJs.slice(0, lastBracket) + entry + regJs.slice(lastBracket + 2);
  fs.writeFileSync(regPath, regJs, "utf8");
  console.log(`Registered "${slug}" in shows/registry.js`);
}

// 6. Wire starter theme block into themes.css
const themesPath = path.join(ROOT, "themes.css");
let themesCss = fs.readFileSync(themesPath, "utf8");
if (!themesCss.includes(`data-theme="${themeId}"`)) {
  const themeBlock = `\nhtml[data-theme="${themeId}"] {\n  --bg-void: #070b12;\n  --accent-red: #ef4444;\n  --accent-red-glow: rgba(239, 68, 68, 0.55);\n  --accent-primary: #10b981;\n  --accent-primary-glow: rgba(16, 185, 129, 0.45);\n  --accent-gold: #f59e0b;\n  --accent-gold-glow: rgba(245, 158, 11, 0.42);\n}\n`;
  themesCss = themesCss.trimEnd() + "\n" + themeBlock;
  fs.writeFileSync(themesPath, themesCss, "utf8");
  console.log(`Added theme "${themeId}" to themes.css`);
}

console.log(`\nDone! Next steps:\n  1. Add official local images under images/${slug}/\n  2. Author dossiers, LENS cards, seasons/installments, and credits in shows/${slug}.js\n  3. Run: node scripts/validate-shows.mjs`);
