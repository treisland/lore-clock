# LORE-CLOCK // Multi-Show, Film & Universe Dossier Hub

An interactive, spoiler-safe countdown clock, conspiracy board, and dossier archive for mystery, sci-fi, horror, comedy, and lore-heavy TV series, films, and connected universes — powered by [Loregonize Engine](https://github.com/treisland/clock-engine).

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
- **Exploration modes** include **Grid**, **List**, **3D Carousel**, **Chronological Timeline**, **Conspiracy Board** (with `NETWORK`, `TIMELINE`, `COLUMNS`, and `RING` layouts + drag-to-rearrange persistence + continuity branch highlighting), and **Episodes / Watch Guide**.
- **In-Universe Lens & 3D Card Flip**: Dive deeper with `Enter` into **In-Universe Lens** (`COMPACT | LIST | GRID`, `600ms` smooth card glide + Lens reveal), or press `R` / click the portrait corner badge to flip character dossiers 180° (`600ms`) to reveal their real-world actor, bio, and follow toggle.
- **People, Credits & Search**: Indexed actors, directors, writers, and creators (`shows/people.js`), `CAST & CREW` modal, `⌘K` / `Ctrl+K` Command Palette (2-column grid), and in-app YouTube Trailer Theater.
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

### Rebuild the Archive Index and Validate
```bash
node scripts/build-archive-index.mjs
node scripts/validate-shows.mjs
```

### Test on-demand archive loading

1. Open the local storefront in a fresh browser profile. In the Network panel, verify the catalog is usable before any individual archive script loads. Open Fringe and verify its archive script loads on demand. Check the title overview and Episodes view.
2. Open `?show=fringe&card=olivia-dunham` in a fresh tab. Confirm the dossier opens directly and that lowering the Spoiler Guard still redacts later-season content.
3. Open the MCU Watch Guide, follow its Iron Man archive link, then use browser Back. Verify both archive navigation and the original URL.
4. With the service worker active, load an archive online before trying to reopen it offline. Try a different archive that has never been loaded to exercise the unavailable-archive state.

### Test sign-in and PostgreSQL-backed archives

Set `apiBase` in `lore-config.js` to the trusted backend origin, or leave it empty for a same-origin API proxy. When the app runs on `localhost`, it defaults to `http://localhost:3001`. Configure the frontend origin on the server and register the server's OAuth callback with your provider. A same-origin proxy is recommended for production session cookies.

Set `accounts` to `false` where no account server runs. The **Sign in** button is then hidden and no account requests are sent.

1. Leave `archiveSource` set to `static` to test sign-in separately from the catalog. Open **Sign in**, choose a configured provider, and confirm **Account** appears after the callback. Sign out, reload, and confirm the guest catalog is still usable.
2. Import a validated catalog into a staging database and set `archiveSource` to `api`. Verify the browser requests `/api/v1/catalog` at startup and `/api/v1/archive/<slug>?release=<release>` when opening a title. Repeat the Fringe and MCU checks above and compare the same routes in static mode.
3. Stop the API and reload. Verify the versioned static catalog remains available. If an individual API archive fails after the catalog has loaded, the app can use its static counterpart when the archive versions match.

Account requests use session cookies. Public archive reads omit them. Sign-in is independent of watchlist, pin, and progress sync.

The header shows the account name and role, and the account dialog lists connected sign-in providers. With
a curator or admin account, open **Account → Open AI Studio** to review recent
archive jobs. Admins can enqueue new archives. Run the backend worker separately
with `npm run worker` in the server checkout to process jobs. Studio drafts can
be reviewed in the drawer. Public archive releases still use the snapshot
publisher.

On a published archive, use **Manage archive** to find dossiers and manage
visibility. Open a dossier and select **Research & edit** for a before/after
proposal. Admins publish selected fields after review. Catalog edits appear in
API mode; the static files remain the source for the standalone catalog.

### Check TV premiere dates

Run `node scripts/sync-tvmaze.mjs --premieres` to compare configured TV countdowns with TVMaze. The daily GitHub Actions report flags differences and missing source dates for review. Verify changes against official release information before editing the countdown in Git.

---

## Authoring & Multi-Agent Scaling
See [AGENTS.md](AGENTS.md) for the full authoring & multi-agent architecture guide, and [templates/show-template.js](templates/show-template.js) for the canonical schema template:

- **Scaffold a New Show, Film, or Universe:**
  ```bash
  node scripts/new-show.mjs --slug <slug> --title "<TITLE>" --medium tv|film|universe --folders sci-fi,mystery --theme <theme-id>
  ```
  This creates `shows/<slug>.js` and `images/<slug>/`, adds the catalog entry and theme, and regenerates the archive index. Use `--wire-only` to register an existing archive. Rebuild the index after editing archive or catalog data.
- **Season overviews and credits:** Keep synopsis and artwork metadata in the season’s `overview` and sourced career bios and `creditsLens` in `shows/people.js`.
- **In-Universe Only:** Keep `dossiers`, `lens`, `seasons`, and `installments` strictly in-universe; real-world cast/crew belong exclusively in `credits` and `shows/people.js` (which powers the `R` / corner 3D card flip).
- **Official Images First:** Store official promotional/publicity images locally under `images/<slug>/` or `images/people/` (only generate art if official images don't exist).
- **Directory synopsis:** Use a short, spoiler-free premise for the catalog entry’s `subtitle`. The homepage displays up to two lines; keep the longer `synopsis` in the show file.
- **Themes & Validation:** Define matching `html[data-theme="<id>"]` blocks in `themes.css`, and run `node scripts/validate-shows.mjs` before finishing.

## Catalog and board controls

- Open **Catalog Lens** from the title overview for viewing notes and links, or press **L**. On TV titles, **Seasons** opens the same panel. **Esc** closes the panel before closing the overview. All internal catalog titles include Catalog Lens notes.
- In TV catalog overviews, use the Carousel, Grid, or List picker to open a season synopsis, a trailer where available, or the corresponding Episodes view. Episodes supports marking the eligible remainder of a season watched, marking selected episodes watched or unwatched, and Undo.
- Use **Open Watch Order Board** in the Watch Guide or **Watch Order** on the dossier board. Drag the background to pan, scroll to zoom at the pointer, and drag cards directly to rearrange them. **Reset Layout** appears after a move. Use Left/Right or Home/End to navigate, **F** to focus or fit again, and Enter or double-click to open the details drawer. With the drawer open, click a card to switch details.
- Hover, focus, or select a card to highlight its viewing path. The continuity legend highlights paths by color. The checkbox records one title, including out-of-order viewing. The double check records or clears progress through that title in its continuity. The board and guide share progress and support Undo.
- **Connections only** narrows the dossier board to the selected dossier and its neighbors. Expand visible neighbors or restore the full board.
- Flip a character dossier with **R** or open a profile in **Cast & Crew**. On profiles with authored content, open **Credits Lens** for sourced role and episode links. The Yellowjackets pilot updates the performer and bio when you switch Shauna's era.
