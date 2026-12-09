# AGENTS.md — Lore-Clock Authoring & Architecture Rules

## Architecture
- `lore-clock` is a static multi-show/film hub powered by `clock-engine` (loaded via `cdn.jsdelivr.net/gh/treisland/clock-engine@v1.3.0/` in `index.html`).
- Core UI logic and styling live in `clock-engine`, **not** in this repository. Keep show-specific data in `shows/*.js`, themes in `themes.css`, and images in `images/<show>/`.

## Content & Lore Rules
1. **In-Universe Only**: Never include real-world actor names, cast lists, or production/behind-the-scenes trivia in `dossiers`. Keep all copy strictly in-universe.
2. **Spoiler Guard Accuracy**: Always set `minSeason` (`1`–`4`) accurately so the Spoiler Guard redacts later-season reveals cleanly.
3. **Image Framing**:
   - Store all card images locally under `images/<show>/` (avoid fragile external hotlinks).
   - Set `imagePos: "center 12%"` for character portraits and `"center center"` for locations/artifacts.
4. **Data Integrity**:
   - Every `id` must be unique within a show.
   - Every `type` must match one of the show's `categories` `id`s.
   - Every `iconKey` must exist in the show's `icons` map.
   - Every `connections` entry must reference a valid `id` within the same show.
   - Valid `accent` values are `"emerald"`, `"crimson"`, and `"gold"`.

## Theme Rules (`themes.css`)
- Every theme ID listed in a show's `themes` array must have a matching `html[data-theme="<id>"]` block in `themes.css` defining `--bg-void`, `--accent-red`, `--accent-red-glow`, `--accent-primary`, `--accent-primary-glow`, `--accent-gold`, and `--accent-gold-glow`.
