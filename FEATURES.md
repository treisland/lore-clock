# Lore-Clock — Feature List

A complete reference of capabilities across **Lore-Clock** and **Clock-Engine**.

---

## 1. Hub Home & Discovery
- **Medium Filters**: Filter the directory by `ALL`, `TV SERIES`, `FILMS`, or `UNIVERSES & SERIES`.
- **Curated Genre Folders**: Alphabetically sorted genre pills (`COMEDY & SATIRE`, `HORROR & SLASHERS`, `MULTIVERSE & HEROES`, `MYSTERY & SUPERNATURAL`, `SCI-FI & DYSTOPIA`) with live item counts, plus a `FOLDER SHELVES` view with `600ms` animated expand/collapse.
- **Custom User Watchlists**: Create, filter, and delete custom watchlists saved in `localStorage`; add or remove any title from its card (`+ WATCHLIST` / `★ IN LIST`) or header.
- **Sorting & Status Filters**: Sort `DEFAULT`, `A → Z`, or `Z → A`; filter by `ALL`, `COUNTDOWNS`, or `ARCHIVES`.
- **Following Strip**: Displays followed actors, directors, writers, and creators directly on Hub Home.
- **Floating Back to Top (`↑ TOP`)**: Appears automatically after scrolling down and smoothly returns to the top.

---

## 2. Exploration Views
- **Shared layouts** let you switch between Grid, List and Carousel in the catalog, search results, records, credits, seasons, episodes, installments and watch order. The catalog and browse picker share preferences. Other collections remember their own layout and a size for each view.
- **Sizing** uses the slider or minus and plus buttons. Double-click the slider to reset the current size. Ctrl + wheel over the catalog or records grid adjusts card width. Images load lazily as cards approach the viewport.
- **3D Focus Carousel**: Portrait cards show the artwork, summary, tags and Board and Pin buttons, with neighbors on each side. Locked records keep the card shape. The size slider sets card width. Drag, click, or step with `←` / `→` arrow keys (`Auto-Play` supported).
- **Chronological Timeline**: Orders dossiers by `chronologyOrder` and season/era.
- **Conspiracy Board**:
  - **4 Rearrangeable Layouts**: `NETWORK` (hub/radial), `TIMELINE` (chronological/branch lanes), `COLUMNS` (category swimlanes), and `RING` (orbital ellipse).
  - **Manual Drag & Persistence**: Drag any node (`> 5px`) to reposition it with live SVG string redrawing, persisted per show and layout in `localStorage` with `RESET LAYOUT`.
  - **Continuity Branch Highlighting**: Filter pills (`#ch-board-branch-bar`) highlight matching continuity threads and dim unrelated branches.
  - **Zoom, Pan & Focus**: Mouse-wheel/button zoom (`+`, `-`, `0`), fullscreen (`M`), and `F` focus zoom (`180%`).
- **Episodes / Watch Guide**:
  - **TV Series**: Season tabs with episode synopses, airdates, and clickable dossier chips.
  - **Film Series & Universes**: Continuity branch tabs with theatrical posters, `FILM` / `TV SERIES` / `SPECIAL` medium badges, click-to-open Film Info Modal (`← PREV` / `NEXT →`), and `OPEN ARCHIVE →` links.

---

## 3. Dossier Modals, Lens & 3D Card Flip
- **Info Card Modal (`#ch-modal`)**: Displays character/location/event briefing, connected dossiers (click to jump), `★ PIN`, `COPY SHARE LINK`, and `← PREV` / `NEXT →` stepping (including Side Drawer mode on the Conspiracy Board).
- **In-Universe Lens**:
  - Press `Enter` (or `L`, or click `◎ LENS`) while a dossier modal is open to smoothly reveal (`600ms`) supplementary intel cards while the dossier card glides (`600ms` FLIP) into position.
  - Closing Lens hides the Lens panel first (`600ms`), then glides the card smoothly back to center (`600ms`).
  - **3 Lens Layouts**: Switch between `COMPACT`, `LIST` (spacious single-row cards, default), and `GRID` (2-column desktop grid), persisted in `localStorage`.
  - Lens stays open when stepping `←` / `→` between dossiers.
- **3D Card Flip / Actor Reveal (`R` Hotkey)**:
  - Character dossiers linked to `credits.cast` display a corner flip icon (`↻`) on the portrait.
  - Clicking the icon or pressing `R` performs a `600ms` 3D Y-axis flip to reveal the real-world actor/performer, character billing, bio, `☆ FOLLOW` / `★ FOLLOWING` toggle, multi-actor tabs (e.g., *Yellowjackets* Teen/Adult cast), and a `FULL PROFILE & CREDITS →` link.

---

## 4. People, Credits & Media
- **People Registry (`shows/people.js`)**: Search 193 actors, directors, writers, and creators from Hub Home or `⌘K` / `Ctrl+K` to view bios, roles, and cross-show credits with direct show/dossier jump links.
- **`CAST & CREW` Modal**: View Creators, Directors, Writers, and Cast for any show or film.
- **In-App YouTube Trailer Theater**: Watch trailers in-modal with a direct YouTube fallback link.
- **`⌘K` / `Ctrl+K` Command Palette**: 2-column aligned quick-switcher indexing shows, films, universes, dossiers, trailers, and people.

---

## 5. Keyboard Shortcuts (`?`)
| Key | Action |
| --- | --- |
| `⌘K` / `Ctrl+K` | Open Command Palette |
| `←` / `→` | Previous / Next Card (Carousel, Modal, Film Modal, or Board) |
| `Home` / `End` | First / Last Card |
| `Enter` | Open Active Card → Press `Enter` again to toggle **Lens** |
| `L` | Toggle **Lens** (Dossier Open) |
| `R` | Flip Card / Reveal Actor (Dossier Open) |
| `F` | Board: Focus / Unfocus Card (`180%` zoom) |
| `+` / `-` / `0` | Board: Zoom In / Out / Fit All |
| `M` | Board: Toggle Full Screen |
| `/` | Focus Search Bar |
| `?` | Toggle Shortcuts Overlay |
| `Esc` | Close Modal / Directory |

---

## 6. Spoiler Guard, Deep Links & PWA
- **Spoiler Guard**: Filter/redact dossiers and Lens intel by season or continuity era (`Thru S1`–`S3` or `All Seasons`). The choice is remembered for each title. A shared link to a later-story dossier asks first-time visitors how far they have watched.
- **Countdowns**: Clocks move to the next upcoming date by themselves. Once every date has passed, the title shows its release date and moves to `ARCHIVES`.
- **Shareable URLs**: Deep-link any show/film (`?show=<id>`) or specific dossier (`?show=<id>&card=<dossier-id>`).
- **Offline PWA**: Service worker (`sw.js`) + `manifest.json` precache core assets for offline browsing.
