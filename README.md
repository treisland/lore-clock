# LORE-CLOCK // Multi-Show & Film Countdown Dossiers

An interactive, spoiler-safe countdown clock and dual-timeline dossier hub for mystery & lore-heavy TV series and films, powered by [`clock-engine`](https://github.com/treisland/clock-engine).

**Live Site:** https://treisland.github.io/lore-clock/

## Included Archives
- **Yellowjackets** (`?show=yellowjackets`) — Season 4 countdown, WHS Varsity / Wilderness / Sunshine Honey themes, 1996 vs. Present Day dossiers, and Spoiler Guard.
- **FROM** (`?show=from`) — Season 5 countdown, Township Day / Nightfall / Music Box themes, Township / Colony House / Forest dossiers, and Spoiler Guard.
- **Avengers: Doomsday** (linked standalone film archive)

## Features
- **Show & Film Directory**: Quick-switch pills, live **Next Up** countdown digest strip, and searchable directory modal (`ALL`, `TV SERIES`, `FILMS`) with deep-linkable `?show=<id>&card=<id>` URLs.
- **Compact HUD Mode**: Toggle `COMPACT HUD` to condense the countdown into a single strip and keep dossier cards above the fold.
- **3D Focus-Zoom Carousel & Chronological Timeline**: Keyboard (`ArrowLeft`/`ArrowRight`, `Enter`, `/`, `?`, `Escape`) and mouse/touch-drag navigation.
- **Spoiler Guard & Pinned Dossiers**: Filter out later-season spoilers (`Thru S1`–`Thru S3`, `All Seasons`) and star/pin favorite dossiers (`★ PINNED`).

---

## Run Locally

### Option 1: Docker / Docker Compose
```bash
docker compose up -d --build
# Open http://localhost:8080
```
Or build and run with `docker` directly:
```bash
docker build -t lore-clock .
docker run -d -p 8080:80 --name lore-clock lore-clock
```

### Option 2: Any Static File Server
```bash
python -m http.server 8767
# Open http://localhost:8767
```

---

## Adding or Updating Cards

Each show's cards live in its own file under `shows/` (for example, `shows/yellowjackets.js` or `shows/from.js`) inside the `dossiers` array.

### Card Template
```js
{
  id: "unique-kebab-id",
  image: "images/<show>/unique-kebab-id.jpg",
  imagePos: "center 12%", // "center 12%" for portraits, "center center" for scenes
  iconKey: "symbol",      // Must match a key in the show's `icons` object
  type: "mystery",        // Must match a category `id` in the show's `categories`
  categoryLabel: "MYSTERY & ARTIFACT",
  title: "CARD TITLE",
  subtitle: "Short tagline // Sub-location",
  era: "THE FOREST",      // Used for the Zone / Era dropdown filter
  status: "UNSOLVED",
  accent: "emerald",      // "emerald" | "crimson" | "gold"
  minSeason: 1,           // 1, 2, 3, or 4 (controls Spoiler Guard redaction)
  timelineDate: "SEASON 1 – PRESENT",
  chronologyOrder: 4,     // Integer controlling order in TIMELINE view
  summary: "1–2 sentence overview shown on the carousel card.",
  briefing: "Longer in-universe lore paragraph shown in the modal.",
  intelLabel: "KEY ARTIFACT",
  intelValue: "Short highlight shown at the bottom of the card",
  appearances: ["Season 1", "Season 2"],
  connections: ["other-card-id"], // Clickable jump chips in the modal
}
```

### Field Guidelines
- **Spoiler-Free Lore**: Keep all text strictly in-universe—avoid real-world actor names, casting news, or unreleased leaks.
- **`imagePos`**: Use `"center 12%"` for character portraits so faces aren't cropped, and `"center center"` for landscapes or artifacts.
- **`connections`**: Every ID in `connections` must match a real `id` in the same show's `dossiers` array.

---

## Adding a New Show or Film
1. **Create `shows/<slug>.js`**: Copy `shows/from.js` as a starting point, register `window.LORE_SHOWS.<slug>`, and define its `themes`, `presets`, `categories`, `icons`, and `dossiers`.
2. **Add Images**: Place local promotional `.jpg`/`.webp` assets in `images/<slug>/`.
3. **Register in `shows/registry.js`**: Add an entry to `window.LORE_CATALOG` so it appears in the quick-switch bar and Show/Film Directory.
4. **Load in `index.html`**: Add `<script src="shows/<slug>.js"></script>` before `engine.js`.
5. **Add Themes in `themes.css`**: Define `html[data-theme="<theme-id>"]` CSS variables (`--bg-void`, `--accent-red`, `--accent-primary`, `--accent-gold` and their `-glow` counterparts).
