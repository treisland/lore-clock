window.LORE_SHOWS = window.LORE_SHOWS || {};

window.LORE_SHOWS["avengers-doomsday"] = {
  id: "avengers-doomsday",
  medium: "film",
  parentSeriesId: "mcu",
  title: "AVENGERS: DOOMSDAY",
  titleLeft: "AVENGERS ",
  titleRight: "DOOMSDAY",
  badge: "MARVEL",
  archiveLabel: "MULTIVERSE ARCHIVE",
  statusPill: "TIMELINE: SACRED-616 // INCURSION ALERT",
  eyebrow: "EARTH-616 & MULTIVERSAL CONVERGENCE",
  subtitle: "In-Universe Tactical Countdown & Post-Endgame Intelligence Briefing",
  synopsis: "As multiversal incursions accelerate across Earth-616 and neighboring realities, Earth's fractured heroes, the Fantastic Four, and X-Men allies face a catastrophic convergence engineered by Victor Von Doom. With timelines collapsing under TVA watch, scattered factions must unite before reality itself is rewritten.",
  meterLabel: "MULTIVERSAL INCURSION PROXIMITY",
  coverImage: "images/avengers-doomsday/doctor-doom.webp",
  trailerUrl: "https://www.youtube.com/watch?v=irVNGjRFZGk",
  tags: ["marvel", "mcu", "film", "multiverse", "avengers", "incursion"],
  themes: [
    { id: "doom-doomsday", label: "DOOMSDAY" },
    { id: "doom-tva", label: "TVA AMBER" },
    { id: "doom-stark", label: "STARK HUD" },
  ],
  defaultTheme: "doom-doomsday",
  epochIso: "2023-10-01T00:00:00",
  presets: {
    us: { label: "US RELEASE // DEC 18, 2026", iso: "2026-12-18T00:00:00" },
    intl: { label: "EARLY INT'L // DEC 16, 2026", iso: "2026-12-16T00:00:00" },
  },
  defaultPreset: "us",
  phaseLabels: {
    arrived: "INCURSION ACTIVE // DOOMSDAY HAS ARRIVED",
    imminent: "CRITICAL PROXIMITY // FINAL APPROACH",
    default: "T-MINUS APPROACHING",
  },
  particleColors: ["#00e676", "#ed1d24", "#f5c451", "#8ea2c6"],
  categories: [
    { id: "all", label: "ALL DOSSIERS" },
    { id: "character", label: "MCU CHARACTERS" },
    { id: "event", label: "POST-ENDGAME EVENTS" },
  ],
  icons: {
    doom: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M32 6L52 16V34C52 46 43 55 32 58C21 55 12 46 12 34V16L32 6Z"/><path d="M20 26L28 29L22 33Z" fill="currentColor"/><path d="M44 26L36 29L42 33Z" fill="currentColor"/><path d="M23 41H41M25 45H39M28 49H36" stroke-linecap="round"/><path d="M32 6V18" stroke-linecap="round"/></svg>`,
    timeline: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 32H54" stroke-linecap="round"/><path d="M22 32C28 20 38 14 52 12" stroke-linecap="round"/><path d="M26 32C34 42 42 48 54 50" stroke-linecap="round"/><path d="M18 32C24 26 28 18 36 10" stroke-linecap="round" stroke-dasharray="3 3"/><circle cx="22" cy="32" r="4" fill="currentColor"/></svg>`,
    shield: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="15"/><circle cx="32" cy="32" r="8"/><polygon points="32,25 34,30 39,30 35,33 36.5,38 32,35 27.5,38 29,33 25,30 30,30" fill="currentColor"/></svg>`,
    blip: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="32" r="20" stroke-dasharray="5 3"/><path d="M32 16V32L42 38" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 20L10 14M50 20L54 14M32 8V12" stroke-linecap="round"/></svg>`,
    loki: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 48C14 34 14 16 20 8C22 18 26 24 32 24C38 24 42 18 44 8C50 16 50 34 42 48" stroke-linecap="round"/><path d="M32 24V54" stroke-linecap="round"/><path d="M32 38L22 30M32 38L42 30" stroke-linecap="round"/></svg>`,
    scarlet: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M16 44L22 20L32 30L42 20L48 44" stroke-linejoin="round"/><path d="M26 16L32 8L38 16" stroke-linejoin="round"/><circle cx="32" cy="40" r="6"/></svg>`,
    eye: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="32" r="20"/><path d="M14 32C22 20 42 20 50 32C42 44 22 44 14 32Z"/><circle cx="32" cy="32" r="5" fill="currentColor"/></svg>`,
    web: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="32" r="22"/><path d="M32 10V54M10 32H54M16 16L48 48M48 16L16 48"/><circle cx="32" cy="32" r="9"/></svg>`,
    four: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="32" cy="32" r="22"/><path d="M36 46V18L20 36H42" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    tiamut: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 48H54" stroke-linecap="round"/><path d="M18 48L26 22L32 14L38 22L46 48" stroke-linejoin="round"/><circle cx="32" cy="28" r="3" fill="currentColor"/></svg>`,
    mjolnir: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="18" y="12" width="28" height="16" rx="2"/><path d="M32 28V52" stroke-width="3" stroke-linecap="round"/><path d="M24 20H40" stroke-linecap="round"/></svg>`,
    hourglass: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 12H44L32 32L44 52H20L32 32L20 12Z" stroke-linejoin="round"/><path d="M16 12H48M16 52H48" stroke-linecap="round"/></svg>`,
    spider: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><ellipse cx="32" cy="32" rx="8" ry="12" fill="currentColor"/><path d="M24 26L12 16M24 32H10M24 38L12 48" stroke-linecap="round"/><path d="M40 26L52 16M40 32H54M40 38L52 48" stroke-linecap="round"/></svg>`,
    asterisk: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M32 10V54M13 21L51 43M51 21L13 43" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="32" r="22" stroke-dasharray="4 4"/></svg>`,
    panther: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 16L24 24H40L46 16L48 36L32 52L16 36L18 16Z" stroke-linejoin="round"/><path d="M23 33L28 36M41 33L36 36" stroke-linecap="round"/></svg>`,
    star: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="32,8 37,24 54,24 40,34 45,52 32,41 19,52 24,34 10,24 27,24" stroke-linejoin="round"/></svg>`,
  },
  dossiers: [
    {
      id: "doctor-doom",
      image: "images/avengers-doomsday/doctor-doom.webp",
      imagePos: "center 12%",
      iconKey: "doom",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "DOCTOR DOOM",
      subtitle: "Armored ruler in the comics",
      era: "DOOMSDAY PREVIEW",
      status: "ANNOUNCED CHARACTER",
      accent: "emerald",
      minSeason: 3,
      timelineDate: "PREVIEW // FILM STORY PENDING",
      chronologyOrder: 16,
      summary: "The armored figure is identified as Doctor Doom in the film’s official promotion.",
      briefing: "The dossier’s background on Latveria, armor, and sorcery describes the character’s comics history. His plans in the film are outside this preview.",
      intelLabel: "THREAT VECTOR",
      intelValue: "Comics context and official preview",
      appearances: ["The Fantastic Four: First Steps", "Avengers: Doomsday"],
      connections: ["fantastic-four", "loki-god-of-stories", "doctor-strange"],
      lens: [
        {
          "label": "SOVEREIGNTY",
          "title": "LATVERIAN CITADEL",
          "value": "In the comics, Doom rules Latveria and uses robotic doubles called Doombots.",
          "accent": "emerald",
          "minSeason": 3
        },
        {
          "label": "ARSENAL",
          "title": "SORCERY & ARMOR",
          "value": "In the comics, Doom combines armored technology with sorcery.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "DOCTRINE",
          "title": "ARCHITECT OF ORDER",
          "value": "Doom’s belief that he should rule the people he claims to protect is a recurring part of his comics history.",
          "accent": "crimson",
          "minSeason": 3
        }
      ],
    },
    {
      id: "sacred-timeline-shatter",
      image: "images/avengers-doomsday/sacred_timeline_shatter_1796778531543.jpg",
      imagePos: "center center",
      iconKey: "timeline",
      type: "event",
      categoryLabel: "POST-ENDGAME EVENT // PHASE IV",
      title: "SHATTERING OF THE SACRED TIMELINE",
      subtitle: "Citadel at the End of Time",
      era: "TVA / END OF TIME",
      status: "TIMELINE FRACTURED",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "PHASE IV // CITADEL BREACH",
      chronologyOrder: 3,
      summary:
        "When Sylvie struck down He Who Remains, the Temporal Loom lost its singular control. Countless parallel branches erupted simultaneously, reopening the multiverse to warring variants and existential incursions.",
      briefing:
        "For eons, the Time Variance Authority pruned every branch that threatened the Sacred Timeline. Once Sylvie executed He Who Remains, the protective isolation of Earth-616 ended instantly—exposing every reality to cross-dimensional collisions and forcing the TVA to abandon pruning in favor of monitoring.",
      intelLabel: "MULTIVERSAL IMPACT",
      intelValue: "Infinite Branching Realities Unleashed",
      appearances: ["Loki: Season 1", "Loki: Season 2"],
      connections: ["loki-god-of-stories", "tva-anchor-crisis", "doctor-doom"],
      lens: [
        {
          label: "BREACH POINT",
          title: "END OF HE WHO REMAINS",
          value: "Sylvie's strike at the Citadel ended singular timeline governance.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "CASCADE",
          title: "TEMPORAL LOOM OVERLOAD",
          value: "Infinite branches erupted simultaneously beyond the Loom's capacity.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "TVA SHIFT",
          title: "PRUNING ABANDONED",
          value: "The Authority pivoted from erasing branches to monitoring Kang and Doom threats.",
          accent: "gold",
          minSeason: 2,
        },
      ],
    },
    {
      id: "captain-america-sam",
      image: "images/avengers-doomsday/captain-america-sam.webp",
      imagePos: "center 12%",
      iconKey: "shield",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "CAPTAIN AMERICA",
      subtitle: "Sam Wilson // Shield & EXO-7 Wings",
      era: "EARTH-616",
      status: "ACTIVE // REBUILDING",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "2026 // AVENGERS REBUILD",
      chronologyOrder: 13,
      summary:
        "Chosen successor to Steve Rogers, Sam Wilson took up the vibranium shield after confronting the Global Repatriation Council. Now tasked with assembling a new Avengers line-up amid rising global and adamantium tensions.",
      briefing:
        "Outfitted with Wakandan vibranium wings and combat telemetry, Sam Wilson proved his resolve during the Celestial Island standoff and the Red Hulk crisis. Now he faces his greatest test: uniting fractured heroes—including a rival New Avengers squad—before multiversal war reaches Earth-616.",
      intelLabel: "KEY DIRECTIVE",
      intelValue: "Reconstitute Earth's Mightiest Heroes",
      appearances: ["The Falcon and the Winter Soldier", "Captain America: Brave New World"],
      connections: ["the-blip-aftermath", "tiamut-adamantium", "new-avengers-formation"],
      lens: [
        {
          "label": "LOADOUT",
          "title": "VIBRANIUM SHIELD & WINGS",
          "value": "Pairs Wakandan flight-wing tech with Steve Rogers' star-spangled shield.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "MANDATE",
          "title": "REBUILDING EARTH-616",
          "value": "Tasked with assembling a new Avengers roster amid geopolitical fractures.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "FLASHPOINT",
          "title": "TIAMUT & ADAMANTIUM",
          "value": "Navigated global brinkmanship over Celestial Island before multiversal threats struck.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
    },
    {
      id: "the-blip-aftermath",
      image: "images/avengers-doomsday/the_blip_aftermath_1796778541469.jpg",
      imagePos: "center center",
      iconKey: "blip",
      type: "event",
      categoryLabel: "POST-ENDGAME EVENT // PHASE IV",
      title: "THE BLIP & GLOBAL RESURGENCE",
      subtitle: "Post-2023 Societal Upheaval",
      era: "EARTH-616",
      status: "RESOLVED // SCARS REMAIN",
      accent: "gold",
      minSeason: 1,
      timelineDate: "2023 // POST-BLIP ERA",
      chronologyOrder: 1,
      summary:
        "Half of all living beings returned five years after Thanos's snap, overwhelming borders, governments, and resources. The chaos birthed the Flag Smashers, eroded trust in institutions, and fractured the original Avengers.",
      briefing:
        "While Hulk's snap restored trillions across the cosmos, the sudden displacement of housing, nations, and leadership left a deep geopolitical scar. With Tony Stark fallen, Steve Rogers retired, and Natasha Romanoff gone, Earth-616 lost its central defense network.",
      intelLabel: "MULTIVERSAL IMPACT",
      intelValue: "Power Vacuum & Rise of Secret Factions",
      appearances: ["Avengers: Endgame", "Spider-Man: Far From Home", "The Falcon and the Winter Soldier"],
      connections: ["captain-america-sam", "westview-scarlet-witch", "tiamut-adamantium"],
      lens: [
        {
          label: "DISPLACEMENT",
          title: "FIVE-YEAR GAP",
          value: "Trillions returned simultaneously into a world reshaped by half a decade of absence.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "VACUUM",
          title: "NO AVENGERS COMMAND",
          value: "With Stark fallen and Rogers retired, Earth-616 lost its unified defense structure.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "AFTERMATH",
          title: "FACTIONALISM",
          value: "Birthed the Flag Smashers, GRC crackdowns, and covert programs like O.X.E.",
          accent: "emerald",
          minSeason: 2,
        },
      ],
    },
    {
      id: "loki-god-of-stories",
      image: "images/avengers-doomsday/sacred_timeline_shatter_1796778531543.jpg",
      imagePos: "center center",
      imagePos: "center 12%",
      iconKey: "loki",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "LOKI",
      subtitle: "God of Stories // Keeper of the Multiverse",
      era: "TVA / END OF TIME",
      status: "ASCENDED",
      accent: "emerald",
      minSeason: 2,
      timelineDate: "END OF TIME // YGGDRASIL",
      chronologyOrder: 4,
      summary:
        "After mastering time-slipping across centuries, Loki destroyed the failing Temporal Loom and seized the dying timeline strands himself—weaving them into a living Yggdrasil at the End of Time.",
      briefing:
        "No longer seeking a mortal throne, Loki sacrificed his own freedom to personally infuse dead and dying timelines with temporal life. Seated at the heart of Yggdrasil, he sustains infinite branches while the reformed TVA watches for existential threats.",
      intelLabel: "CURRENT POSTURE",
      intelValue: "Sustaining All Branches; TVA Watching Doom",
      appearances: ["Loki: Season 1", "Loki: Season 2"],
      connections: ["sacred-timeline-shatter", "tva-anchor-crisis", "thor-odinson"],
      lens: [
        {
          "label": "ASCENSION",
          "title": "END OF TIME THRONE",
          "value": "Replaced the Temporal Loom by weaving infinite timeline branches by hand.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "POWER",
          "title": "LIVING TEMPORAL LOOM",
          "value": "Sustains every reality's free will through his own Asgardian-magic conduit.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "VULNERABILITY",
          "title": "INCURSION CASCADE",
          "value": "Collisions between dying universes strain his grip on the Yggdrasil branches.",
          "accent": "crimson",
          "minSeason": 3
        }
      ],
    },
    {
      id: "westview-scarlet-witch",
      image: "images/avengers-doomsday/westview_scarlet_witch_1796778536247.jpg",
      imagePos: "center center",
      iconKey: "scarlet",
      type: "event",
      categoryLabel: "POST-ENDGAME EVENT // PHASE IV",
      title: "WESTVIEW ANOMALY & DARKHOLD FALL",
      subtitle: "Hex Creation & Mount Wundagore",
      era: "EARTH-616 / 838",
      status: "SCARLET WITCH PRESUMED FALLEN",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "2023–2024 // CHAOS HEX",
      chronologyOrder: 2,
      summary:
        "Grief-stricken after Endgame, Wanda Maximoff unconsciously ensnared Westview in Chaos Magic. Corrupted by the Darkhold, she later dreamwalked across Earth-838, slaughtering its Illuminati before collapsing Wundagore.",
      briefing:
        "Westview awakened Wanda's full Scarlet Witch prophecy and brought Monica Rambeau her cosmic light powers. Though Wanda ultimately destroyed every copy of the Darkhold across the multiverse to stop herself, her actions left Earth-838 destabilized and exposed how fragile dimensional barriers truly are.",
      intelLabel: "MULTIVERSAL IMPACT",
      intelValue: "Darkhold Destroyed Across All Realities",
      appearances: ["WandaVision", "Doctor Strange in the Multiverse of Madness"],
      connections: ["doctor-strange", "the-blip-aftermath", "captain-marvel-breach"],
      lens: [
        {
          label: "ANOMALY",
          title: "THE WESTVIEW HEX",
          value: "Chaos Magic rewrote a New Jersey town into an idealized sitcom reality.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "CORRUPTION",
          title: "MOUNT WUNDAGORE",
          value: "The Darkhold's dreamwalking ritual shattered Earth-838's Illuminati.",
          accent: "emerald",
          minSeason: 2,
        },
        {
          label: "AFTERMATH",
          title: "NO MORE DARKHOLD",
          value: "Wanda collapsed Wundagore to purge every copy of the cursed tome across realities.",
          accent: "gold",
          minSeason: 2,
        },
      ],
    },
    {
      id: "doctor-strange",
      image: "images/avengers-doomsday/doctor-strange.webp",
      imagePos: "center 12%",
      iconKey: "eye",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "DOCTOR STRANGE",
      subtitle: "Stephen Strange // Master of Mystic Arts",
      era: "EARTH-616 / DARK DIMENSION",
      status: "OFF-WORLD // INCURSION DUTY",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "EARTH-616 / DARK DIMENSION",
      chronologyOrder: 6,
      summary:
        "Having survived the Sinister Strange incursion and gained a third eye from the Darkhold, Strange departed Earth with Clea to repair a catastrophic tear between universes before reality collapses.",
      briefing:
        "Armed with hard-won knowledge of how dreamwalking triggers fatal incursions, Strange remains one of the few Earth-616 defenders who understands the true stakes of multiversal collapse. His expertise in mystic shields and dimensional geometry will be critical against Doctor Doom.",
      intelLabel: "KEY DIRECTIVE",
      intelValue: "Containing Multiversal Incursions",
      appearances: ["Spider-Man: No Way Home", "Doctor Strange in the Multiverse of Madness"],
      connections: ["spiderman-memory-wipe", "westview-scarlet-witch", "doctor-doom"],
      lens: [
        {
          "label": "JURISDICTION",
          "title": "SANCTUM SANCTORUM",
          "value": "Guards Earth-616 from dimensional breaches while Clea pulls him toward the Dark Dimension.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "WARNING",
          "title": "THIRD EYE AFFLICTION",
          "value": "Darkhold corruption left a permanent mystic scar and firsthand knowledge of incursions.",
          "accent": "crimson",
          "minSeason": 2
        },
        {
          "label": "CONFLICT",
          "title": "SPELL OF FORGETTING",
          "value": "Erased Peter Parker's identity across reality to seal a multiversal rift.",
          "accent": "emerald",
          "minSeason": 1
        }
      ],
    },
    {
      id: "spiderman-memory-wipe",
      image: "images/avengers-doomsday/spiderman_memory_wipe_1796778553803.jpg",
      imagePos: "center center",
      iconKey: "web",
      type: "event",
      categoryLabel: "POST-ENDGAME EVENT // PHASE IV",
      title: "THE MULTIVERSE MEMORY WIPE",
      subtitle: "Statue of Liberty Rift",
      era: "EARTH-616",
      status: "CONTAINED AT GREAT COST",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "2024 // LIBERTY RIFT",
      chronologyOrder: 5,
      summary:
        "A botched Runes of Kof-Kol spell pulled villains and Spider-Men from adjacent universes into New York. To seal the cracking sky, Doctor Strange erased all knowledge of Peter Parker's identity from Earth-616.",
      briefing:
        "Though the three Spider-Men cured their visitors and prevented a total dimensional breach at Liberty Island, the event proved Earth-616's reality could be torn open by a single spell—and left Peter Parker completely alone without Stark resources or allies.",
      intelLabel: "MULTIVERSAL IMPACT",
      intelValue: "First Major Breach of Earth-616 Borders",
      appearances: ["Spider-Man: No Way Home"],
      connections: ["spiderman-peter", "doctor-strange"],
      lens: [
        {
          label: "CATALYST",
          title: "RUNES OF KOF-KOL",
          value: "Mid-cast spell alterations cracked the barrier between Earth-616 and adjacent realities.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "CONVERGENCE",
          title: "THREE SPIDER-MEN",
          value: "Variants united atop Liberty Island to cure displaced foes rather than condemn them.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "SACRIFICE",
          title: "TOTAL ERASURE",
          value: "Every record and memory of Peter Parker vanished to stabilize the sky.",
          accent: "emerald",
          minSeason: 1,
        },
      ],
    },
    {
      id: "fantastic-four",
      image: "images/avengers-doomsday/fantastic-four.webp",
      imagePos: "center 12%",
      iconKey: "four",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "THE FANTASTIC FOUR",
      subtitle: "Reed Richards, Sue Storm, Johnny Storm, Ben Grimm",
      era: "EARTH-828",
      status: "INTERDIMENSIONAL",
      accent: "gold",
      minSeason: 3,
      timelineDate: "EARTH-828 // FIRST STEPS",
      chronologyOrder: 15,
      summary:
        "Pioneering cosmic explorers and Earth-828's foremost defenders. Equipped with unmatched intellect, cosmic-ray abilities, and experimental bridge technology that places them directly in Doctor Doom's path.",
      briefing:
        "Led by Reed Richards and Sue Storm, the Fantastic Four defended their retro-futuristic world against the planet-devouring Galactus. Their mastery of dimensional travel and deep history with Victor Von Doom make them pivotal allies for Earth-616.",
      intelLabel: "KEY DIRECTIVE",
      intelValue: "Dimensional Survival & Galactus Aftermath",
      appearances: ["The Fantastic Four: First Steps", "Thunderbolts*"],
      connections: ["doctor-doom", "new-avengers-formation"],
      lens: [
        {
          "label": "ORIGIN",
          "title": "FIRST STEPS REALITY",
          "value": "Earth's premier scientific explorers displaced from a retro-futuristic sister universe.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "CAPABILITY",
          "title": "BAXTER FOUNDATION TECH",
          "value": "Pioneered cross-dimensional bridge telemetry and cosmic-ray containment.",
          "accent": "emerald",
          "minSeason": 3
        },
        {
          "label": "RIVALRY",
          "title": "VECTOR TO DOOM",
          "value": "Carry critical intelligence on Victor Von Doom's ambitions before his arrival on 616.",
          "accent": "crimson",
          "minSeason": 3
        }
      ],
    },
    {
      id: "tiamut-adamantium",
      image: "images/avengers-doomsday/tiamut-adamantium.webp",
      imagePos: "center center",
      iconKey: "tiamut",
      type: "event",
      categoryLabel: "POST-ENDGAME EVENT // PHASE IV-V",
      title: "TIAMUT EMERGENCE & ADAMANTIUM",
      subtitle: "Indian Ocean Celestial Mass",
      era: "EARTH-616",
      status: "GEOPOLITICAL FLASHPOINT",
      accent: "gold",
      minSeason: 2,
      timelineDate: "2024–2026 // CELESTIAL ISLAND",
      chronologyOrder: 8,
      summary:
        "The Eternals halted the Emergence by turning the Celestial Tiamut to marble mid-birth. World powers soon discovered the island held adamantium—sparking an international arms race and diplomatic crisis.",
      briefing:
        "The towering Celestial corpse reshaped global politics. When the Leader manipulated nations over adamantium mining rights and transformed President Ross into Red Hulk, Sam Wilson stepped in to broker peace and salvage the treaty.",
      intelLabel: "MULTIVERSAL IMPACT",
      intelValue: "Adamantium Arms Race & Red Hulk Incident",
      appearances: ["Eternals", "Captain America: Brave New World"],
      connections: ["captain-america-sam", "shuri-black-panther"],
      lens: [
        {
          label: "RESOURCE",
          title: "ADAMANTIUM VEINS",
          value: "Celestial marble in the Indian Ocean yielded a metal rivaling Wakandan vibranium.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "CRISIS",
          title: "THE RED HULK INCIDENT",
          value: "Samuel Sterns' gamma-driven plot pushed President Ross into a public rampage.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "RESOLUTION",
          title: "CELESTIAL TREATY",
          value: "Sam Wilson brokered an international sharing accord before global war erupted.",
          accent: "emerald",
          minSeason: 2,
        },
      ],
    },
    {
      id: "thor-odinson",
      image: "images/avengers-doomsday/captain-marvel-breach.webp",
      imagePos: "center 15%",
      imagePos: "center 12%",
      iconKey: "mjolnir",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "THOR ODINSON",
      subtitle: "God of Thunder // Protector with Love",
      era: "EARTH-616 / COSMOS",
      status: "ACTIVE // COSMIC PATROL",
      accent: "gold",
      minSeason: 1,
      timelineDate: "COSMOS // NEW ASGARD",
      chronologyOrder: 9,
      summary:
        "Having overcome grief and defeated Gorr the God Butcher, Thor regained his purpose raising Gorr's resurrected daughter, Love. Wielding Stormbreaker, he remains one of the few original Avengers still standing.",
      briefing:
        "With New Asgard thriving on Earth and Stormbreaker's Bifrost granting instant interstellar transit, Thor commands unmatched Asgardian might—and retains a deep bond with his brother Loki across the cosmos.",
      intelLabel: "KEY DIRECTIVE",
      intelValue: "Cosmic Defense & Legacy Protection",
      appearances: ["Thor: Love and Thunder"],
      connections: ["loki-god-of-stories", "captain-marvel-breach"],
      lens: [
        {
          label: "ARSENAL",
          title: "STORMBREAKER & BIFROST",
          value: "Channels Asgardian thunder and instantaneous cosmic transit across realms.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "REDEMPTION",
          title: "ETERNITY'S WISH",
          value: "Defeated Gorr the God Butcher and became guardian to his resurrected daughter, Love.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "BOND",
          title: "BROTHER TO YGGDRASIL",
          value: "Unaware that his variant brother Loki now holds the living multiverse together.",
          accent: "crimson",
          minSeason: 2,
        },
      ],
    },
    {
      id: "tva-anchor-crisis",
      image: "images/avengers-doomsday/tva-anchor-crisis.jpg",
      imagePos: "center center",
      imagePos: "center center",
      iconKey: "hourglass",
      type: "event",
      categoryLabel: "POST-ENDGAME EVENT // PHASE V",
      title: "THE VOID & ANCHOR BEING CRISIS",
      subtitle: "Time Ripper Incident",
      era: "EARTH-10005 / THE VOID",
      status: "STABILIZED BY TVA",
      accent: "emerald",
      minSeason: 2,
      timelineDate: "PHASE V // TIME RIPPER",
      chronologyOrder: 11,
      summary:
        "Rogue TVA agent Paradox tried to accelerate Earth-10005's decay after its Anchor Being died. Deadpool and a variant Wolverine thwarted the Time Ripper, proving timelines can be stabilized—but remain fragile.",
      briefing:
        "The crisis uncovered a fundamental law of the Multiverse: every universe relies on an Anchor Being whose loss triggers slow temporal collapse. It also showed how The Void at the End of Time harbors discarded variants capable of reshaping reality.",
      intelLabel: "MULTIVERSAL IMPACT",
      intelValue: "Anchor Beings Identified as Reality Keystones",
      appearances: ["Deadpool & Wolverine"],
      connections: ["sacred-timeline-shatter", "loki-god-of-stories"],
      lens: [
        {
          label: "COSMIC LAW",
          title: "ANCHOR BEINGS",
          value: "Each reality's structural integrity is tethered to a singular keystone individual.",
          accent: "emerald",
          minSeason: 2,
        },
        {
          label: "THREAT",
          title: "THE TIME RIPPER",
          value: "Paradox's rogue device threatened to prematurely shred Earth-10005's timeline.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "SANCTUARY",
          title: "THE VOID AT END OF TIME",
          value: "Pruned variants and forgotten heroes converge beneath Alioth's shadow.",
          accent: "gold",
          minSeason: 2,
        },
      ],
    },
    {
      id: "spiderman-peter",
      image: "images/avengers-doomsday/spiderman-peter.jpg",
      imagePos: "center 18%",
      imagePos: "center 12%",
      iconKey: "spider",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "SPIDER-MAN",
      subtitle: "Peter Parker // Friendly Neighborhood Vigilante",
      era: "EARTH-616",
      status: "ACTIVE // UNTRACKED",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "EARTH-616 // SOLO VIGILANTE",
      chronologyOrder: 10,
      summary:
        "With Stark tech gone and no one alive remembering his true name, Peter Parker returned to his roots in a hand-stitched suit—patrolling New York alone while carrying the burden of multiversal loss.",
      briefing:
        "Despite being erased from every database and personal memory, Spider-Man remains one of New York's sharpest, most resilient heroes—already battle-tested against cross-dimensional foes and Thanos's armies.",
      intelLabel: "CURRENT POSTURE",
      intelValue: "Off-Grid Street Defender",
      appearances: ["Spider-Man: No Way Home"],
      connections: ["spiderman-memory-wipe", "doctor-strange"],
      lens: [
        {
          label: "IDENTITY",
          title: "ERASED FROM 616",
          value: "No database, ally, or friend retains any memory of Peter Parker's civilian life.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "GEAR",
          title: "BACK TO BASICS",
          value: "Operates in a hand-sewn suit without Stark Industries satellites or nanotech.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "EXPERIENCE",
          title: "CROSS-REALITY VETERAN",
          value: "Fought alongside variant Spider-Men to seal the Statue of Liberty rift.",
          accent: "emerald",
          minSeason: 1,
        },
      ],
    },
    {
      id: "new-avengers-formation",
      image: "images/avengers-doomsday/new-avengers-formation.webp",
      imagePos: "center center",
      iconKey: "asterisk",
      type: "event",
      categoryLabel: "POST-ENDGAME EVENT // PHASE V",
      title: "THE SENTRY & NEW AVENGERS",
      subtitle: "The Void Over Manhattan",
      era: "EARTH-616",
      status: "RECENTLY CONCLUDED",
      accent: "crimson",
      minSeason: 3,
      timelineDate: "2026 // MANHATTAN VOID",
      chronologyOrder: 14,
      summary:
        "A covert O.X.E. super-soldier experiment unleashed The Void upon New York. An unlikely squad—Yelena Belova, Bucky Barnes, Red Guardian, Ghost, and U.S. Agent—entered the darkness to save Bob and emerged as a new Avengers unit.",
      briefing:
        "Originally sent to eliminate one another, the operatives forged an unbreakable bond inside Sentry's shadow dimension. Operating out of the former Avengers Tower, they now claim the New Avengers mantle while detecting an incoming dimensional ship from Earth-828.",
      intelLabel: "MULTIVERSAL IMPACT",
      intelValue: "Dual Avengers Claims & Sentry Containment",
      appearances: ["Thunderbolts*"],
      connections: ["captain-america-sam", "fantastic-four"],
      lens: [
        {
          label: "ANOMALY",
          title: "PROJECT SENTRY",
          value: "O.X.E.'s covert golden-serum trial birthed both Earth's strongest hero and The Void.",
          accent: "crimson",
          minSeason: 3,
        },
        {
          label: "HEADQUARTERS",
          title: "WATCHTOWER COMMAND",
          value: "Repurposed the former Avengers Tower as a rival New Avengers operations hub.",
          accent: "gold",
          minSeason: 3,
        },
        {
          label: "FIRST CONTACT",
          title: "EARTH-828 SIGNAL",
          value: "Detected an interdimensional vessel bearing the Fantastic Four emblem entering 616.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "shuri-black-panther",
      image: "images/avengers-doomsday/tiamut-adamantium.webp",
      imagePos: "center center",
      imagePos: "center 12%",
      iconKey: "panther",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "BLACK PANTHER",
      subtitle: "Shuri // Protector of Wakanda",
      era: "EARTH-616",
      status: "ACTIVE // SOVEREIGN",
      accent: "gold",
      minSeason: 1,
      timelineDate: "EARTH-616 // WAKANDA",
      chronologyOrder: 7,
      summary:
        "Synthesizing a new Heart-Shaped Herb after Namor's assault, Shuri assumed the mantle of Black Panther. She balances Wakanda's technological supremacy with a secret alliance with Talokan.",
      briefing:
        "Combining genius-level engineering with kinetic vibranium armor, Shuri guards the world's largest vibranium reserves and commands Talokan's naval support—making Wakanda a decisive bastion if Earth-616 faces invasion.",
      intelLabel: "KEY DIRECTIVE",
      intelValue: "Vibranium Defense & Global Deterrence",
      appearances: ["Black Panther: Wakanda Forever"],
      connections: ["tiamut-adamantium", "captain-america-sam"],
      lens: [
        {
          label: "MANTLE",
          title: "SYNTHETIC HERB",
          value: "Recreated the Heart-Shaped Herb through Wakandan bio-engineering to claim the Panther.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "ALLIANCE",
          title: "WAKANDA & TALOKAN",
          value: "Forged a covert mutual-defense pact with Namor's hidden underwater kingdom.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "DETERRENCE",
          title: "VIBRANIUM MONOPOLY",
          value: "Monitors global adamantium extraction to prevent rival powers from destabilizing Earth.",
          accent: "crimson",
          minSeason: 2,
        },
      ],
    },
    {
      id: "captain-marvel-breach",
      image: "images/avengers-doomsday/captain-marvel-breach.webp",
      imagePos: "center 12%",
      iconKey: "star",
      type: "character",
      categoryLabel: "CHARACTER DOSSIER",
      title: "CAPTAIN MARVEL",
      subtitle: "Carol Danvers // Cosmic Vanguard",
      era: "EARTH-616 / PARALLEL TEAR",
      status: "ACTIVE // BREACH WATCH",
      accent: "gold",
      minSeason: 2,
      timelineDate: "EARTH-616 / PARALLEL TEAR",
      chronologyOrder: 12,
      summary:
        "After reigniting Hala's dying sun and losing Monica Rambeau through a space-time tear caused by the Quantum Bands, Carol Danvers now monitors cosmic anomalies linking Earth-616 to parallel realities.",
      briefing:
        "With Monica stranded in an alternate reality alongside Beast and Binary, Captain Marvel's search for a safe way to bridge the Quantum Band rift puts her directly on the frontlines of the approaching multiversal convergence.",
      intelLabel: "KEY DIRECTIVE",
      intelValue: "Recovering Monica & Tracking Space-Time Tears",
      appearances: ["The Marvels"],
      connections: ["westview-scarlet-witch", "thor-odinson"],
      lens: [
        {
          label: "ARTIFACT",
          title: "QUANTUM BANDS",
          value: "Paired Kree-era bangles capable of tearing open jump points between universes.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "LOST ALLY",
          title: "PARALLEL STRANDING",
          value: "Monica Rambeau sealed a breach from the other side, landing in a mutant reality.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "VANGUARD",
          title: "SOLAR RESTORATION",
          value: "Reignited Hala's sun while standing watch over deep-space dimensional rifts.",
          accent: "emerald",
          minSeason: 2,
        },
      ],
    },
  ],
  watchOrder: [
    {
      id: "wo-endgame",
      minSeason: 2,
      order: 1,
      medium: "film",
      phase: "PHASE III",
      title: "Avengers: Endgame",
      year: 2019,
      runtimeOrEps: "181 min",
      priority: "essential",
      whyWatch: "Establishes the five-year Blip, the Time Heist that first drew TVA scrutiny, and the loss of Earth-616's original Avengers command.",
      connectsTo: "Leaves Steve Rogers' shield with Sam Wilson, fractures global governance, and inadvertently creates the 2012 Loki variant.",
      dossiers: ["the-blip-aftermath", "captain-america-sam", "loki-god-of-stories"],
    },
    {
      id: "wo-wandavision",
      minSeason: 2,
      order: 2,
      medium: "tv",
      phase: "PHASE IV",
      title: "WandaVision",
      year: 2021,
      runtimeOrEps: "9 eps",
      priority: "essential",
      whyWatch: "Chronicles the Westview Chaos Magic anomaly, Wanda Maximoff's ascension as the Scarlet Witch, and Monica Rambeau's photon awakening.",
      connectsTo: "Places the Darkhold in Wanda's hands and grants Monica the light-energy powers she later uses to seal a multiversal tear.",
      dossiers: ["westview-scarlet-witch", "captain-marvel-breach", "the-blip-aftermath"],
    },
    {
      id: "wo-loki",
      minSeason: 2,
      order: 3,
      medium: "tv",
      phase: "PHASE IV–V",
      title: "Loki (Seasons 1–2)",
      year: 2021,
      runtimeOrEps: "12 eps",
      priority: "essential",
      whyWatch: "Reveals the Time Variance Authority, the shattering of the Sacred Timeline, and Loki's sacrifice to weave infinite branches into Yggdrasil.",
      connectsTo: "Explains the structural mechanics of the living Multiverse and why the TVA now monitors existential threats like Doctor Doom.",
      dossiers: ["sacred-timeline-shatter", "loki-god-of-stories", "tva-anchor-crisis"],
    },
    {
      id: "wo-no-way-home",
      minSeason: 2,
      order: 4,
      medium: "film",
      phase: "PHASE IV",
      title: "Spider-Man: No Way Home",
      year: 2021,
      runtimeOrEps: "148 min",
      priority: "essential",
      whyWatch: "Demonstrates how a single broken Runes of Kof-Kol spell can fracture Earth-616's dimensional borders and pull variants across realities.",
      connectsTo: "Erases Peter Parker from every memory and database on Earth-616 while proving Doctor Strange's willingness to make agonizing calls.",
      dossiers: ["spiderman-memory-wipe", "spiderman-peter", "doctor-strange"],
    },
    {
      id: "wo-multiverse-of-madness",
      minSeason: 2,
      order: 5,
      medium: "film",
      phase: "PHASE IV",
      title: "Doctor Strange in the Multiverse of Madness",
      year: 2022,
      runtimeOrEps: "126 min",
      priority: "essential",
      whyWatch: "Defines incursions—fatal collisions between universes—through Earth-838's Illuminati, dreamwalking, and the destruction of the Darkhold.",
      connectsTo: "Sends Doctor Strange into the Dark Dimension with Clea to repair an active incursion tear before reality collapses.",
      dossiers: ["doctor-strange", "westview-scarlet-witch", "doctor-doom"],
    },
    {
      id: "wo-love-and-thunder",
      minSeason: 2,
      order: 6,
      medium: "film",
      phase: "PHASE IV",
      title: "Thor: Love and Thunder",
      year: 2022,
      runtimeOrEps: "119 min",
      priority: "recommended",
      whyWatch: "Updates the status of one of Earth-616's last surviving founding Avengers as he confronts Eternity and becomes guardian to Love.",
      connectsTo: "Positions Thor on active cosmic patrol with Stormbreaker's Bifrost, poised to answer a multiversal distress call.",
      dossiers: ["thor-odinson", "loki-god-of-stories"],
    },
    {
      id: "wo-wakanda-forever",
      minSeason: 2,
      order: 7,
      medium: "film",
      phase: "PHASE IV",
      title: "Black Panther: Wakanda Forever",
      year: 2022,
      runtimeOrEps: "161 min",
      priority: "recommended",
      whyWatch: "Follows Shuri's synthesis of a new Heart-Shaped Herb, her ascension as Black Panther, and Wakanda's secret pact with Talokan.",
      connectsTo: "Establishes Wakanda and Talokan as Earth-616's strongest sovereign defense bloc amid rising global resource conflicts.",
      dossiers: ["shuri-black-panther", "tiamut-adamantium"],
    },
    {
      id: "wo-the-marvels",
      minSeason: 2,
      order: 8,
      medium: "film",
      phase: "PHASE V",
      title: "The Marvels",
      year: 2023,
      runtimeOrEps: "105 min",
      priority: "recommended",
      whyWatch: "Introduces the Quantum Bands' space-time tearing power and strands Monica Rambeau in a parallel universe inhabited by mutants.",
      connectsTo: "Places Captain Marvel on active breach watch and directly bridges Earth-616 to an alternate X-Men reality.",
      dossiers: ["captain-marvel-breach", "westview-scarlet-witch", "thor-odinson"],
    },
    {
      id: "wo-deadpool-wolverine",
      minSeason: 2,
      order: 9,
      medium: "film",
      phase: "PHASE V",
      title: "Deadpool & Wolverine",
      year: 2024,
      runtimeOrEps: "128 min",
      priority: "deep-lore",
      whyWatch: "Uncovers the Anchor Being rule of timeline survival and exposes The Void at the End of Time as a staging ground for pruned variants.",
      connectsTo: "Shows how rogue TVA factions and dying universes can be weaponized—or stabilized—ahead of an incursion cascade.",
      dossiers: ["tva-anchor-crisis", "sacred-timeline-shatter", "loki-god-of-stories"],
    },
    {
      id: "wo-brave-new-world",
      minSeason: 2,
      order: 10,
      medium: "film",
      phase: "PHASE V",
      title: "Captain America: Brave New World",
      year: 2025,
      runtimeOrEps: "118 min",
      priority: "essential",
      whyWatch: "Tracks the Celestial Island adamantium arms race, the Red Hulk crisis, and Sam Wilson's mandate to rebuild the Avengers.",
      connectsTo: "Leaves Sam Wilson actively recruiting Earth-616's next Avengers roster just as rival factions lay claim to the name.",
      dossiers: ["captain-america-sam", "tiamut-adamantium", "shuri-black-panther"],
    },
    {
      id: "wo-thunderbolts",
      minSeason: 2,
      order: 11,
      medium: "film",
      phase: "PHASE V",
      title: "Thunderbolts*",
      year: 2025,
      runtimeOrEps: "126 min",
      priority: "essential",
      whyWatch: "Chronicles the Project Sentry catastrophe over Manhattan and the unlikely formation of a New Avengers unit inside Watchtower.",
      connectsTo: "Ends with the New Avengers detecting an interdimensional ship from Earth-828 entering Earth-616 airspace.",
      dossiers: ["new-avengers-formation", "captain-america-sam", "fantastic-four"],
    },
    {
      id: "wo-fantastic-four",
      minSeason: 2,
      order: 12,
      medium: "film",
      phase: "PHASE VI",
      title: "The Fantastic Four: First Steps",
      year: 2025,
      runtimeOrEps: "130 min",
      priority: "essential",
      whyWatch: "Introduces Earth-828's premier scientific explorers, their battle against Galactus, and their dimensional bridge technology.",
      connectsTo: "Launches the Fantastic Four across dimensional boundaries toward Earth-616—carrying urgent warning of Victor Von Doom.",
      dossiers: ["fantastic-four", "doctor-doom", "new-avengers-formation"],
    },
  ],
  credits: {
    "creators": [],
    "directors": [
      {
        "personId": "anthony-russo",
        "role": "Director"
      },
      {
        "personId": "joe-russo",
        "role": "Director"
      }
    ],
    "writers": [
      {
        "personId": "stephen-mcfeely",
        "role": "Screenwriter"
      },
      {
        "personId": "michael-waldron",
        "role": "Screenwriter"
      }
    ],
    "cast": [
      {
        "personId": "robert-downey-jr",
        "character": "Victor Von Doom / Doctor Doom",
        "dossierId": "doctor-doom"
      },
      {
        "personId": "chris-evans",
        "character": "Steve Rogers"
      },
      {
        "personId": "chris-hemsworth",
        "character": "Thor Odinson",
        "dossierId": "thor-odinson"
      },
      {
        "personId": "pedro-pascal",
        "character": "Reed Richards / Mister Fantastic",
        "dossierId": "fantastic-four"
      },
      {
        "personId": "paul-rudd",
        "role": "Announced cast"
      },
      {
        "personId": "anthony-mackie",
        "character": "Sam Wilson / Captain America",
        "dossierId": "captain-america-sam"
      },
      {
        "personId": "florence-pugh",
        "character": "Yelena Belova"
      },
      {
        "personId": "vanessa-kirby",
        "character": "Sue Storm / Invisible Woman",
        "dossierId": "fantastic-four"
      },
      {
        "personId": "ebon-moss-bachrach",
        "character": "Ben Grimm / The Thing",
        "dossierId": "fantastic-four"
      },
      {
        "personId": "wyatt-russell",
        "role": "Announced cast"
      },
      {
        "personId": "channing-tatum",
        "role": "Announced cast"
      },
      {
        "personId": "simu-liu",
        "role": "Announced cast"
      },
      {
        "personId": "ian-mckellen",
        "role": "Announced cast"
      },
      {
        "personId": "hayley-atwell",
        "role": "Announced cast"
      },
      {
        "personId": "tom-hiddleston",
        "character": "Loki",
        "dossierId": "loki-god-of-stories"
      },
      {
        "personId": "james-marsden",
        "role": "Announced cast"
      },
      {
        "personId": "patrick-stewart",
        "role": "Announced cast"
      },
      {
        "personId": "joseph-quinn",
        "character": "Johnny Storm / Human Torch",
        "dossierId": "fantastic-four"
      },
      {
        "personId": "sebastian-stan",
        "character": "Bucky Barnes / Winter Soldier"
      },
      {
        "personId": "david-harbour",
        "role": "Announced cast"
      },
      {
        "personId": "letitia-wright",
        "character": "Shuri / Black Panther",
        "dossierId": "shuri-black-panther"
      },
      {
        "personId": "lewis-pullman",
        "role": "Announced cast"
      },
      {
        "personId": "kelsey-grammer",
        "role": "Announced cast"
      },
      {
        "personId": "kathryn-newton",
        "role": "Announced cast"
      },
      {
        "personId": "danny-ramirez",
        "role": "Announced cast"
      },
      {
        "personId": "winston-duke",
        "role": "Announced cast"
      },
      {
        "personId": "alan-cumming",
        "role": "Announced cast"
      },
      {
        "personId": "hannah-john-kamen",
        "role": "Announced cast"
      },
      {
        "personId": "rebecca-romijn",
        "role": "Announced cast"
      },
      {
        "personId": "mabel-cadena",
        "role": "Announced cast"
      },
      {
        "personId": "tenoch-huerta-mejia",
        "role": "Announced cast"
      }
    ]
  },
};
