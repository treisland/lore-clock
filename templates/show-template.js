// Canonical Lore-Clock Show / Film / Universe Template
// Replace all <slug>, <TITLE>, and placeholder values.
// Run `node scripts/validate-shows.mjs` after authoring.

window.LORE_SHOWS = window.LORE_SHOWS || {};

window.LORE_SHOWS["<slug>"] = {
  id: "<slug>",
  medium: "tv", // "tv" | "film" | "universe"
  // mode: "archive", // Uncomment for completed/non-countdown archives
  // archiveStats: { status: "COMPLETE", span: "2020 – 2025", seasons: "4 SEASONS", episodes: "40 EPISODES", network: "NETWORK" },
  title: "<TITLE>",
  titleLeft: "<LEFT>",
  titleRight: "<RIGHT>",
  badge: "ARCHIVE",
  archiveLabel: "CLASSIFIED // <TITLE> ARCHIVE",
  statusPill: "ARCHIVE ACTIVE // SPOILER GUARD READY",
  eyebrow: "SECTOR // TIMELINE SPAN",
  subtitle: "Season Countdown & In-Universe Intelligence Briefing",
  synopsis: "A concise, spoiler-safe 2-3 sentence premise introducing the setting, central conflict, and stakes before diving into the dossiers.",
  meterLabel: "ROAD TO NEXT CHAPTER",
  coverImage: "images/<slug>/cover.jpg",
  coverPos: "center center", // "center 12%" for portraits, "center center" for posters/scenes
  tags: ["sci-fi", "mystery"],
  themes: [
    { id: "<theme-id>", label: "PRIMARY THEME" },
  ],
  defaultTheme: "<theme-id>",
  epochIso: "2026-01-01T00:00:00",
  presets: {
    next: { label: "NEXT PREMIERE // TBD", iso: "2027-01-01T00:00:00" },
  },
  defaultPreset: "next",
  phaseLabels: {
    arrived: "PREMIERE ACTIVE // BRIEFING UNLOCKED",
    imminent: "FINAL APPROACH // PREPARE BRIEFING",
    default: "IN-UNIVERSE BRIEFING ACTIVE",
  },
  particleColors: ["#10b981", "#f59e0b", "#ef4444", "#94a3b8"],
  categories: [
    { id: "all", label: "ALL DOSSIERS" },
    { id: "character", label: "CHARACTERS" },
    { id: "faction", label: "FACTIONS" },
    { id: "location", label: "LOCATIONS & RELICS" },
  ],
  icons: {
    badge: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="32,8 38,22 54,24 42,34 45,50 32,42 19,50 22,34 10,24 26,22" stroke-linejoin="round"/></svg>`,
    compass: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="32" r="22"/><polygon points="32,14 38,32 32,50 26,32" stroke-linejoin="round"/></svg>`,
    vault: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="12" y="12" width="40" height="40" rx="4"/><circle cx="32" cy="32" r="11"/></svg>`,
  },
  dossiers: [
    {
      id: "lead-character",
      image: "images/<slug>/lead-character.jpg",
      imagePos: "center 12%",
      iconKey: "badge",
      type: "character",
      categoryLabel: "OPERATIVE DOSSIER",
      title: "LEAD CHARACTER",
      subtitle: "Role // Affiliation",
      era: "SEASON 1 – PRESENT",
      status: "ACTIVE",
      accent: "emerald", // "emerald" | "crimson" | "gold"
      minSeason: 1, // 1..4, or through the highest listed season for longer TV series
      timelineDate: "YEAR / CHAPTER",
      chronologyOrder: 1,
      summary: "Concise 1–2 sentence strictly in-universe summary.",
      briefing: "Detailed in-universe briefing. Never mention real-world actors, writers, or production trivia.",
      intelLabel: "PRIMARY OBJECTIVE",
      intelValue: "In-universe objective or signature trait",
      appearances: ["Season 1"],
      connections: ["primary-location"], // Must match valid dossier IDs in this show
      lens: [
        {
          label: "ORIGIN",
          title: "KEY BACKGROUND",
          value: "Short high-signal in-universe fact for LENS mode.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "TURNING POINT",
          title: "LATE REVEAL",
          value: "Spoiler-guarded fact unlocked at minSeason 2+.",
          accent: "gold",
          minSeason: 2,
        },
      ],
    },
    {
      id: "primary-location",
      image: "images/<slug>/primary-location.jpg",
      imagePos: "center center",
      iconKey: "vault",
      type: "location",
      categoryLabel: "SECTOR DOSSIER",
      title: "PRIMARY LOCATION",
      subtitle: "Coordinates // Classification",
      era: "FOUNDING ERA",
      status: "MONITORED",
      accent: "gold",
      minSeason: 1,
      timelineDate: "SECTOR 01",
      chronologyOrder: 2,
      summary: "In-universe description of the core setting or artifact.",
      briefing: "Why this location matters to the central mystery or conflict.",
      intelLabel: "STRATEGIC VALUE",
      intelValue: "Key function or anomaly",
      appearances: ["Season 1"],
      connections: ["lead-character"],
      lens: [
        {
          label: "ARCHITECTURE",
          title: "CORE MECHANISM",
          value: "In-universe technical or lore detail.",
          accent: "gold",
          minSeason: 1,
        },
      ],
    },
  ],
  seasons: [
    {
      season: 1,
      title: "SEASON 1",
      year: "2026",
      minSeason: 1,
      summary: "Season 1 overview (strictly in-universe).",
      episodes: [
        {
          number: 1,
          title: "Pilot",
          airDate: "2026-01-01",
          minSeason: 1,
          summary: "In-universe episode synopsis.",
          dossiers: ["lead-character", "primary-location"],
        },
      ],
    },
  ],
  // Real-world attributions belong ONLY here and in shows/people.js:
  credits: {
    creators: [],
    directors: [],
    writers: [],
    cast: [
      // { personId: "actor-slug", character: "Lead Character", dossierId: "lead-character" },
    ],
  },
};
