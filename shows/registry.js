// Central registry of all shows/films in Lore-Clock, plus optional external standalone links.
window.LORE_CATALOG = [
  {
    id: "yellowjackets",
    medium: "tv",
    title: "YELLOWJACKETS",
    subtitle: "Final Season Countdown & Dual-Timeline Briefing",
    coverImage: "images/yellowjackets/shauna-shipman.jpg",
    tags: ["survival", "mystery", "horror", "90s", "wilderness"],
    isExternal: false,
  },
  {
    id: "from",
    medium: "tv",
    title: "FROM",
    subtitle: "Season 5 Countdown & Township Survival Dossier",
    coverImage: "images/from/boyd-stevens.jpg",
    tags: ["horror", "mystery", "sci-fi", "monsters", "township"],
    isExternal: false,
  },
  {
    id: "avengers-doomsday",
    medium: "film",
    title: "AVENGERS: DOOMSDAY",
    subtitle: "Standalone Multiverse Countdown & MCU Dossiers",
    coverImage: null,
    tags: ["marvel", "mcu", "film", "multiverse", "avengers"],
    isExternal: true,
    externalUrl: "https://treisland.github.io/avengers-doomsday-countdown/",
  },
];
