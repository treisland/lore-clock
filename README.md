# LORE-CLOCK // Multi-Show, Film & Universe Dossier Hub

An interactive, spoiler-safe countdown clock, conspiracy board, and dossier archive for mystery, sci-fi, horror, comedy, and lore-heavy TV series, films, and connected universes — powered by [`clock-engine`](https://github.com/treisland/clock-engine).

**Live Site:** https://treisland.github.io/lore-clock/  
**Full Feature Guide:** [FEATURES.md](FEATURES.md)

---

## Included Archives (16 Titles)

### TV Series (`tv`)
- **Yellowjackets** (`?show=yellowjackets`) — Season 4 countdown, 1996 vs. Present Day dual-timeline dossiers, 4 seasons / 39 episodes.
- **FROM** (`?show=from`) — Season 5 countdown, Township / Colony House / Forest dossiers, 4 seasons / 40 episodes.
- **Silo** (`?show=silo`) — Season 4 countdown, Silo 18 subterranean dossiers, 3 seasons / 30 episodes.
- **Severance** (`?show=severance`) — Season 3 countdown, Lumon Severed Floor dossiers, 2 seasons / 19 episodes.
- **The Last of Us** (`?show=the-last-of-us`) — Season 3 countdown, Outbreak Quarantine dossiers, 2 seasons / 16 episodes.
- **Foundation** (`?show=foundation`) — Season 4 countdown, Psychohistory Galactic dossiers, 3 seasons / 30 episodes.
- **For All Mankind** (`?show=for-all-mankind`) — Season 6 countdown, Alternate Space Race dossiers, 5 seasons / 50 episodes.
- **Evil** (`?show=evil`) — Complete 4-season archive (50 episodes), Papal Assessor Casebook.
- **The Good Place** (`?show=the-good-place`) — Complete 4-season archive (52 episodes), Neighborhood 12358W.
- **The Fall and Rise of Reggie Dinkins** (`?show=reggie-dinkins`) — Season 2 countdown, Dinkins Comeback Documentary dossiers, 2 seasons / 20 episodes.
- **Supernatural** (`?show=supernatural`) — Winchester Case Files archive, Seasons 1–3 only (60 episodes).

### Films (`film`)
- **Avengers: Doomsday** (`?show=avengers-doomsday`) — Live countdown & Post-Endgame tactical intelligence briefing (linked to `MCU`).
- **Halloween (1978)** (`?show=halloween-1978`) — Standalone 1978 Haddonfield archive (linked to `Halloween`).
- **Halloween III: Season of the Witch** (`?show=halloween-3-1982`) — Standalone Santa Mira / Silver Shamrock archive (linked to `Halloween`).

### Universes & Series (`universe`)
- **Marvel Cinematic Universe** (`?show=mcu`) — Connected Universe hub with 4 narrative threads, mixed-media Watch Guide (`FILM` & `TV SERIES`), and two-way linking to `Avengers: Doomsday`.
- **Halloween** (`?show=halloween`) — 13-film Franchise Archive across 5 continuity branches (Thorn, Anthology, H20, Reboot, Blumhouse) with official theatrical posters and two-way links.

---

## Highlights
- **Hub Home Storefront**: Filter by `ALL`, `TV SERIES`, `FILMS`, or `UNIVERSES & SERIES`; browse alphabetically sorted **Curated Genre Folders** (with collapsible `FOLDER SHELVES`); build **Custom User Watchlists** (`localStorage`); and track followed actors/creators in `FOLLOWING`.
- **Catalog overviews:** Preview a title’s cover and spoiler-free synopsis before choosing **Explore dossier**. Browse the current results in order with Previous/Next or the Left/Right arrow keys. If available, **Watch trailer** opens the existing Trailer Theater over the overview. Closing the theater stops playback and returns to the same overview. Direct archive and dossier links bypass the preview.
- **4 Exploration Modes**: **3D Carousel**, **Chronological Timeline**, **Conspiracy Board** (with `NETWORK`, `TIMELINE`, `COLUMNS`, and `RING` layouts + drag-to-rearrange persistence + continuity branch highlighting), and **Episodes / Watch Guide**.
- **In-Universe Lens & 3D Card Flip**: Dive deeper with `Enter` into **In-Universe Lens** (`COMPACT | LIST | GRID`, `600ms` smooth card glide + Lens reveal), or press `R` / click the portrait corner badge to flip character dossiers 180° (`600ms`) to reveal their real-world actor, bio, and follow toggle.
- **People, Credits & Search**: 193 indexed actors, directors, writers, and creators (`shows/people.js`), `CAST & CREW` modal, `⌘K` / `Ctrl+K` Command Palette (2-column grid), and in-app YouTube Trailer Theater.
- **Spoiler Guard & Offline PWA**: Season/era-based redaction (`Thru S1`–`S3` or `All`), shareable `?show=...&card=...` links, and service worker offline caching (`sw.js`).

---

## Run Locally & Validate

### Static Server
```bash
python3 -m http.server 8767
# Open http://localhost:8767
```

### Docker
```bash
docker compose up -d --build
# Open http://localhost:8080
```

### Validate All Show, People & Folder Data
```bash
node scripts/validate-shows.mjs
```

---

## Authoring & Multi-Agent Scaling
See [AGENTS.md](AGENTS.md) for the full authoring & multi-agent architecture guide, and [templates/show-template.js](templates/show-template.js) for the canonical schema template:

- **Scaffold a New Show, Film, or Universe:**
  ```bash
  node scripts/new-show.mjs --slug <slug> --title "<TITLE>" --medium tv|film|universe --folders sci-fi,mystery --theme <theme-id>
  ```
  This creates `shows/<slug>.js` and `images/<slug>/` and idempotently wires `index.html`, `sw.js`, `shows/registry.js`, and `themes.css` (supports `--wire-only` for integrator merges).
- **In-Universe Only:** Keep `dossiers`, `lens`, `seasons`, and `installments` strictly in-universe; real-world cast/crew belong exclusively in `credits` and `shows/people.js` (which powers the `R` / corner 3D card flip).
- **Official Images First:** Store official promotional/publicity images locally under `images/<slug>/` or `images/people/` (only generate art if official images don't exist).
- **Directory synopsis:** Use a short, spoiler-free premise for the catalog entry’s `subtitle`. The homepage displays up to two lines; keep the longer `synopsis` in the show file.
- **Themes & Validation:** Define matching `html[data-theme="<id>"]` blocks in `themes.css`, and run `node scripts/validate-shows.mjs` before finishing.
