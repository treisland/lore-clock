# AGENTS.md — Lore-Clock Authoring & Multi-Agent Architecture Rules

## 1. Architecture
- `lore-clock` is a static multi-show, film, and universe hub powered by `clock-engine` (loaded via `cdn.jsdelivr.net/gh/treisland/clock-engine@<commit>/` in `index.html`).
- Core UI logic, animations, modals, and styling live in `treisland/clock-engine`, **not** in this repository.
- Keep all show/film/universe data in `shows/<slug>.js`, shared people/cast bios in `shows/people.js`, directory metadata in `shows/registry.js`, themes in `themes.css`, and local images in `images/<slug>/`.

---

## 2. Multi-Agent Parallel Workflow (Scaling to Hundreds of Shows)
When multiple agents work in parallel to add shows/films:
1. **Isolate Show Assets**: Each worker agent owns **only** its assigned `shows/<slug>.js` and `images/<slug>/` directory.
2. **Use the Scaffolder**: Run `node scripts/new-show.mjs --slug <slug> --title "<TITLE>" --medium tv|film|universe --folders <folder1,folder2> --theme <theme-id>` (or copy `templates/show-template.js`) to generate `shows/<slug>.js`. The scaffolder registers the show in `shows/registry.js`, adds the theme, and rebuilds the archive index.
3. **Avoid Shared-File Collisions**: If multiple agents run concurrently on separate branches/PRs, keep shared-file edits (`shows/registry.js`, `shows/people.js`, `themes.css`) minimal and append-only. Have a single integrator merge shared registrations or run `new-show.mjs` after workers finish `shows/<slug>.js` + `images/<slug>/`, then rebuild the generated archive index.
4. **Mandatory Validation Gate**: Every agent **must** run `node scripts/validate-shows.mjs` and `node --check shows/<slug>.js` before finishing. Zero validation errors are required.

---

## 3. End-to-End Wiring Checklist (Per New Archive)
Every new show, film, or universe requires:
1. **`shows/<slug>.js`**: Defines `window.LORE_SHOWS["<slug>"] = { ... }` (or `window.LORE_SHOWS.<camelOrIdent>`).
2. **`images/<slug>/`**: Local cover image (`coverImage`) and dossier/episode/film images.
3. **`themes.css`**: Every theme ID in `themes: [{ id, label }]` must have a matching `html[data-theme="<id>"]` block.
4. **`shows/registry.js`**: Add an entry to `window.LORE_CATALOG` with `id`, `medium` (`"tv" | "film" | "universe"`), `title`, `subtitle`, `coverImage`, `folders` (must match `window.LORE_FOLDERS` IDs), `tags`, and `isExternal: false`.
5. **`shows/people.js`**: Ensure every `personId` referenced in the show's `credits` exists in `window.LORE_PEOPLE` (with local portrait in `images/people/`).
6. **Archive index**: Run `node scripts/build-archive-index.mjs` after changing archive or catalog data. The loader uses each registered local slug to find `shows/<slug>.js` when needed.
7. **`sw.js`**: The service worker caches public archive scripts on demand. Bump `CACHE_NAME` when releasing.

---

## 4. Content, Lore & Image Rules
1. **In-Universe Only (Zero Real-World Leaks)**:
   - Never include real-world actor names, cast lists, directors, writers, studios, awards, or behind-the-scenes trivia inside `dossiers`, `lens`, `seasons`, or `installments`.
   - Real-world cast and crew belong **exclusively** in the top-level `credits` object and `shows/people.js` (which powers the `CAST & CREW` modal and the `R` / corner 3D card flip).
   - `validate-shows.mjs` enforces real-world leak checks across all dossier copy.
2. **Spoiler Guard Accuracy (`minSeason`)**:
   - Set `minSeason` accurately (`1`–`4`, or through the highest listed season for longer TV series) on every dossier and every `lens` card so the Spoiler Guard redacts later-season/late-act reveals cleanly.
3. **Official Images First**:
   - Always search for and download **official promotional/publicity images, network stills, or official posters** first, storing them locally under `images/<slug>/` (never use fragile external hotlinks).
   - Only generate custom artwork if official promotional images do not exist.
4. **Image Framing (`imagePos`)**:
   - Set `imagePos: "center 12%"` for character portraits so faces/heads are never cropped.
   - Set `imagePos: "center center"` for locations, artifacts, ships, crests, and posters.

---

## 5. Show, Dossier, LENS & Credits Schema Reference
See `templates/show-template.js` for a complete copy-pasteable example. Key rules:

### Medium & Mode
- `medium`: `"tv"` (TV series), `"film"` (single movie), or `"universe"` (interconnected universe or multi-film anthology/series).
- `mode`: Omit for active countdowns (with `presets` + `defaultPreset`), or set `mode: "archive"` with `archiveStats` for completed/archive entries.
- Two-way linking (optional): Set `parentSeriesId` on a standalone film/show to link back to a `"universe"` hub, and `linkedItemId` on an installment to link out to its standalone archive.

### Data Integrity (`dossiers`)
- Every `id` must be unique within the show.
- Every `type` must match one of the show's `categories` `id`s (excluding `"all"`).
- Every `iconKey` must exist in the show's `icons` SVG map.
- Every `connections` entry must reference a valid dossier `id` within the **same** show.
- Valid `accent` values are `"emerald"`, `"crimson"`, and `"gold"`.
- Optional `branches`: Array of branch IDs matching `show.branches` for Conspiracy Board / Installment continuity filtering.

### LENS Deep-Dive Cards (`dossier.lens`)
- Optional array of 2–4 concise, high-signal in-universe fact cards per dossier:
  `{ label: "TAG", title: "SHORT HEADING", value: "1–2 sentence in-universe detail.", accent: "emerald" | "crimson" | "gold", minSeason: 1 }`

### Cast & Crew Flip (`credits` + `shows/people.js`)
- Structure: `credits: { creators: [], directors: [], writers: [], cast: [] }`.
- Each `cast` item should include `{ personId: "slug", character: "Character Name", dossierId: "matching-dossier-id" }`.
- Setting `dossierId` enables the **3D Card Flip** (`R` hotkey or portrait corner button) directly from the character's dossier card to the actor's bio & cross-show filmography.

---

## 6. Theme Rules (`themes.css`)
- Every theme ID listed in a show's `themes` array must have a matching `html[data-theme="<id>"]` block in `themes.css` defining all 7 required CSS custom properties:
  - `--bg-void`
  - `--accent-red`
  - `--accent-red-glow`
  - `--accent-primary`
  - `--accent-primary-glow`
  - `--accent-gold`
  - `--accent-gold-glow`

---

## 7. Validation Commands
```bash
# Rebuild the archive index
node scripts/build-archive-index.mjs

# Validate all shows, dossiers, LENS cards, images, themes, and leak checks
node scripts/validate-shows.mjs

# Syntax-check a single show file
node --check shows/<slug>.js
```
