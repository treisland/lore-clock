// Additional character portraits are MGM+ series imagery cataloged by TVmaze (show 54723).
window.LORE_SHOWS = window.LORE_SHOWS || {};

window.LORE_SHOWS.from = {
  id: "from",
  medium: "tv",
  title: "FROM",
  titleLeft: "FR",
  titleRight: "OM",
  badge: "TOWNSHIP",
  archiveLabel: "NO EXIT // SURVIVAL ARCHIVE",
  statusPill: "NIGHTFALL CURFEW // HANG THE TALISMANS",
  eyebrow: "UNMAPPED TOWNSHIP // FARWAY TREES & THE FOREST",
  subtitle: "Final Season Countdown & Township Mystery Briefing",
  synopsis: "Travelers from across the country find themselves inexplicably trapped in a nightmarish, unmapped township where every road loops back into town. By day, Sheriff Boyd Stevens and the residents fight to maintain order; by night, they bar every window behind ancient stone talismans to survive the smiling creatures emerging from the surrounding forest.",
  meterLabel: "ROAD TO SEASON 5",
  coverImage: "images/from/boyd-stevens.jpg",
  tags: ["horror", "mystery", "sci-fi", "monsters", "township", "puzzle box"],
  themes: [
    { id: "from-day", label: "TOWNSHIP DAY" },
    { id: "from-night", label: "NIGHTFALL" },
    { id: "from-musicbox", label: "MUSIC BOX" },
  ],
  defaultTheme: "from-day",
  epochIso: "2026-06-28T00:00:00",
  presets: {
    s5: { label: "EST. SEASON 5 PREMIERE // SPRING 2027", iso: "2027-04-18T00:00:00" },
  },
  defaultPreset: "s5",
  phaseLabels: {
    arrived: "SEASON 5 HAS BEGUN // THE TREES ARE MOVING",
    imminent: "DUSK APPROACHING // LOCK ALL WINDOWS",
    default: "STAY INDOORS AFTER DARK",
  },
  particleColors: ["#f59e0b", "#ef4444", "#38bdf8", "#a855f7"],
  categories: [
    { id: "all", label: "ALL DOSSIERS" },
    { id: "townsperson", label: "TOWNSPEOPLE" },
    { id: "event", label: "TIMELINE EVENTS" },
    { id: "mystery", label: "MYSTERIES & CREATURES" },
  ],
  icons: {
    talisman: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 10H42L50 26L46 52H18L14 26L22 10Z" stroke-linejoin="round"/><circle cx="32" cy="28" r="5"/><path d="M20 28H27M37 28H44M32 16V23M32 33V44" stroke-linecap="round"/></svg>`,
    tree: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M32 54V24M32 36L20 22M32 32L44 18M24 54H40" stroke-linecap="round"/><circle cx="32" cy="20" r="12" stroke-dasharray="4 3"/></svg>`,
    bottle: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M28 10H36V18L42 26V52H22V26L28 18V10Z" stroke-linejoin="round"/><path d="M27 36H37" stroke-linecap="round"/></svg>`,
    musicbox: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="14" y="24" width="36" height="26" rx="3"/><path d="M14 24L22 12H42L50 24" stroke-linejoin="round"/><circle cx="32" cy="37" r="5"/></svg>`,
    creature: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="28" r="16"/><circle cx="26" cy="24" r="2.5" fill="currentColor"/><circle cx="38" cy="24" r="2.5" fill="currentColor"/><path d="M22 33C26 39 38 39 42 33" stroke-linecap="round"/></svg>`,
    lighthouse: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M26 52L28 24H36L38 52H26Z"/><rect x="27" y="14" width="10" height="10"/><path d="M12 18L24 18M40 18L52 18M16 12L24 16M48 12L40 16" stroke-linecap="round"/></svg>`,
    road: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 52L26 14H38L50 52" stroke-linejoin="round"/><path d="M32 20V26M32 32V38M32 44V50" stroke-linecap="round"/><path d="M10 38H54" stroke-width="3" stroke-linecap="round"/></svg>`,
    symbol: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="32" cy="32" r="20"/><path d="M18 32H46M32 18V46M22 22L42 42" stroke-linecap="round"/></svg>`,
  },
  dossiers: [
    {
      id: "boyd-stevens",
      image: "images/from/boyd-stevens.jpg",
      imagePos: "center 12%",
      iconKey: "talisman",
      type: "townsperson",
      categoryLabel: "TOWNSPERSON DOSSIER",
      title: "BOYD STEVENS",
      subtitle: "Sheriff of Township // Keeper of the Talismans",
      era: "TOWNSHIP",
      status: "HOLDING THE LINE",
      accent: "gold",
      minSeason: 1,
      timelineDate: "ARRIVAL – PRESENT",
      chronologyOrder: 2,
      summary: "Former military logistics officer who brought order to a terrified town after discovering the rune-carved Talismans in the woods.",
      briefing: "Before Boyd found the Talismans, residents hid in underground holes every night. Armed with his silver-plated bell and unyielding resolve, Boyd keeps Township functioning—even as the Forest tests his sanity with worms, visions, and impossible choices.",
      intelLabel: "KEY DISCOVERY",
      intelValue: "12 Stone Talismans & Nocturnal Curfew",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["the-talismans", "donna-raines", "music-box-curse"],
      lens: [
        {
          "label": "DISCOVERY",
          "title": "THE STONE TALISMANS",
          "value": "Found the rune-carved stones inside a forest alcove, giving the town night-time sanctuary.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "LAW & ORDER",
          "title": "THE BOX",
          "value": "Enforces Township survival rules, though his resolve fractures after Abby's death.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "CONTAGION",
          "title": "MY BLOOD IS YOUR BLOOD",
          "value": "Inherited Martin's worms in the dungeon and transferred them to slay a creature.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "LEADERSHIP",
          "title": "CHALLENGE OF WINTER",
          "value": "Battles dwindling rations and creeping despair as the town's seasons turn cold.",
          "accent": "gold",
          "minSeason": 3
        }
      ],
    },
    {
      id: "choosing-day",
      image: "images/from/choosing-day.jpg",
      iconKey: "road",
      type: "event",
      categoryLabel: "TIMELINE EVENT",
      title: "THE FALLEN TREE & CHOOSING DAY",
      subtitle: "Point of No Return // Two Factions",
      era: "TOWNSHIP",
      status: "RECURRING ARRIVAL",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "DAY ONE // EVERY NEWCOMER",
      chronologyOrder: 1,
      summary: "Every victim's journey begins the same way: a massive fallen tree blocking a lonely road, crows overhead, and a highway that loops endlessly back into Township.",
      briefing: "On their first morning, newcomers undergo Choosing Day—deciding whether to live under Sheriff Boyd's structured rules in Township or Donna's communal freedom at Colony House.",
      intelLabel: "FIRST LAW",
      intelValue: "If You See the Tree, It's Already Too Late",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["boyd-stevens", "donna-raines", "the-talismans", "fatima-hassan"],
      lens: [
        {
          label: "THRESHOLD",
          title: "THE FALLEN TREE",
          value: "Every newcomer encounters a massive felled trunk and circling crows before looping into town.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "RITUAL",
          title: "STONE & FLOWER",
          value: "New arrivals choose between Sheriff Boyd's Township homes or Donna's Colony House.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "SURVIVAL",
          title: "NIGHTFALL CURFEW",
          value: "First-day orientation ends at dusk when every door and window must be sealed.",
          accent: "emerald",
          minSeason: 1,
        },
      ],
    },
    {
      id: "tabitha-matthews",
      image: "images/from/tabitha-matthews.jpg",
      imagePos: "center 12%",
      iconKey: "lighthouse",
      type: "townsperson",
      categoryLabel: "TOWNSPERSON DOSSIER",
      title: "TABITHA MATTHEWS",
      subtitle: "Tunnel Explorer // Escapee Who Returned",
      era: "OUTSIDE / REAL WORLD",
      status: "AWAKENED TO THE PAST",
      accent: "gold",
      minSeason: 2,
      timelineDate: "TUNNELS – CAMDEN, MAINE",
      chronologyOrder: 6,
      summary: "After digging beneath her collapsed house into the creatures' underground lair, Tabitha reached the Lighthouse tower—and woke up in a hospital in Maine.",
      briefing: "In the outside world, Tabitha tracked down Victor's father Henry and discovered the original Bottle Tree in Camden—before being pulled right back into Township with deeper knowledge of the Angkhooey children.",
      intelLabel: "KEY BREAKTHROUGH",
      intelValue: "Escaped via Lighthouse; Connected to Miranda",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["the-bottle-tree", "victor-kavanaugh", "the-boy-in-white"],
      lens: [
        {
          "label": "EXCAVATION",
          "title": "THE BASEMENT TUNNELS",
          "value": "Dug beneath the Matthews house and uncovered the subterranean lair of the creatures.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "VISIONS",
          "title": "ANGKHOOEY CHILDREN",
          "value": "Haunted by pale, imprisoned children pleading for rescue inside the stone tower.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "BREACH",
          "title": "CAMDEN, MAINE",
          "value": "Ejected from the lighthouse into the outside world—before being pulled right back in.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "REVELATION",
          "title": "SOUL MEMORY",
          "value": "Uncovers a shared past life in the Township alongside Jade Herrera.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
    },
    {
      id: "jade-herrera",
      image: "images/from/jade-herrera.jpg",
      imagePos: "center 12%",
      iconKey: "symbol",
      type: "townsperson",
      categoryLabel: "TOWNSPERSON DOSSIER",
      title: "JADE HERRERA",
      subtitle: "Tech founder and newcomer",
      era: "COLONY HOUSE",
      status: "INVESTIGATING",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "ARRIVAL",
      chronologyOrder: 3,
      summary: "Jade arrives in town after a crash and initially mistakes his surroundings for an elaborate game.",
      briefing: "As he realizes the danger is real, Jade tries to make sense of a recurring symbol that no one can explain.",
      intelLabel: "KEY BREAKTHROUGH",
      intelValue: "Recurring three-rooted symbol",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["the-bottle-tree", "tabitha-matthews", "victor-kavanaugh"],
      lens: [
        {
          "label": "OBSESSION",
          "title": "THE THREE-ROOT SYMBOL",
          "value": "Decodes the repeating rune seen in Christopher's journal and the tunnel ceiling.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "INVESTIGATION",
          "title": "RADIO TOWER & BOTTLES",
          "value": "Engineered the Colony House radio array and cracked the Bottle Tree's musical cipher.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "REVELATION",
          "title": "CHRISTOPHER'S ECHO",
          "value": "Realizes his visions trace back to an earlier incarnation who tried to save the children.",
          "accent": "crimson",
          "minSeason": 3
        }
      ],
    },
    {
      id: "victor-kavanaugh",
      image: "images/from/victor-kavanaugh.jpg",
      imagePos: "center 12%",
      iconKey: "tree",
      type: "townsperson",
      categoryLabel: "TOWNSPERSON DOSSIER",
      title: "VICTOR KAVANAUGH",
      subtitle: "Longest Survivor // Keeper of the Peach Truck",
      era: "COLONY HOUSE",
      status: "RECOVERING MEMORIES",
      accent: "gold",
      minSeason: 1,
      timelineDate: "1978 – PRESENT",
      chronologyOrder: 1,
      summary: "Trapped in Township since childhood after a town-wide massacre, Victor measures time by how many inches the trees have moved—and hides decades of drawings in a buried suitcase.",
      briefing: "Guided early on by The Boy in White, Victor knows more about the Farway Trees, the underground tunnels, and the town's cycles than anyone alive—even if trauma locked away his sharpest memories.",
      intelLabel: "KEY ARTIFACT",
      intelValue: "Peach Truck Maps & Childhood Drawings",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["farway-trees", "the-boy-in-white", "tabitha-matthews"],
      lens: [
        {
          "label": "LONGEVITY",
          "title": "FIRST SURVIVOR",
          "value": "Endured decades alone in the Township after the original massacre in his childhood.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "ARCHIVE",
          "title": "CRAYON DRAWINGS",
          "value": "Maps shifting trees, Farway portals, and buried memories across hundreds of sketches.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "CONFIDANT",
          "title": "THE BOY IN WHITE",
          "value": "Guided through survival by the elusive child apparition when no one else survived.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "TRAUMA",
          "title": "JASPER THE DOLL",
          "value": "Recovers repressed memories of Miranda and Christopher from the night the town fell.",
          "accent": "crimson",
          "minSeason": 3
        }
      ],
    },
    {
      id: "donna-raines",
      image: "images/from/donna-raines.jpg",
      imagePos: "center 12%",
      iconKey: "talisman",
      type: "townsperson",
      categoryLabel: "TOWNSPERSON DOSSIER",
      title: "DONNA RAINES",
      subtitle: "Matriarch of Colony House",
      era: "COLONY HOUSE",
      status: "ACTIVE // DEFENDING HOME",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "COLONY HOUSE // HILLTOP",
      chronologyOrder: 2,
      summary: "No-nonsense leader of the hilltop Colony House commune, balancing collective survival, greenhouse crops, and the constant threat of breach.",
      briefing: "After surviving the devastating Colony House massacre, Donna remains Boyd's fiercest counterweight and closest confidant as winter and famine close in on Township.",
      intelLabel: "KEY ROLE",
      intelValue: "Colony House Defense & Food Supply",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["boyd-stevens", "choosing-day", "nocturnal-creatures", "fatima-hassan"],
      lens: [
        {
          label: "SANCTUARY",
          title: "COLONY HOUSE MATRIARCH",
          value: "Governs the hilltop commune with fierce pragmatism and shared rations.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "BREACH",
          title: "THE ANNIVERSARY MASSACRE",
          value: "Survived a catastrophic creature infiltration that forced survivors into Township.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "ENDURANCE",
          title: "WINTER HARVEST",
          value: "Rallies the community through rotting crops and dwindling hope as seasons shift.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "the-talismans",
      image: "images/from/the-talismans.jpg",
      imagePos: "center center",
      iconKey: "talisman",
      type: "mystery",
      categoryLabel: "MYSTERY & ARTIFACT",
      title: "THE TWELVE TALISMANS",
      subtitle: "Rune-Carved Protective Stones",
      era: "THE FOREST",
      status: "ESSENTIAL WARD",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "DISCOVERED BY BOYD",
      chronologyOrder: 2,
      summary: "Twelve small stones etched with a stick-figure sun-and-moon rune. Hung inside any enclosed structure with shut windows and doors, they prevent the creatures from entering.",
      briefing: "Even a single open window—or a creature invited inside—breaks the Talisman's ward instantly. Who carved them and why they work inside the stone hut remains one of the Forest's oldest mysteries.",
      intelLabel: "WARD RULE",
      intelValue: "Must Hang Indoors; Doors & Windows Sealed",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["boyd-stevens", "nocturnal-creatures"],
      lens: [
        {
          "label": "INSCRIPTION",
          "title": "TREE & SUN RUNES",
          "value": "Twelve carved river stones etched with twin figures beneath a sun and moon.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROTOCOL",
          "title": "SEALED THRESHOLDS",
          "value": "Must hang inside an enclosed structure with all doors and windows shut to repel creatures.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "VULNERABILITY",
          "title": "INVITATION & TRICKERY",
          "value": "Protection fails instantly if a resident opens a window or invites a creature inside.",
          "accent": "crimson",
          "minSeason": 1
        }
      ],
    },
    {
      id: "nocturnal-creatures",
      image: "images/from/nocturnal-creatures.jpg",
      iconKey: "creature",
      type: "mystery",
      categoryLabel: "MYSTERY & CREATURE",
      title: "NOCTURNAL CREATURES",
      subtitle: "The Smiling Predators of the Tunnels",
      era: "THE FOREST",
      status: "LETHAL AFTER DUSK",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "EVERY NIGHTFALL",
      chronologyOrder: 3,
      summary: "Dressed in mid-century attire with frozen smiles, these creatures stalk Township every night—whispering to lure victims into opening a door before tearing them apart.",
      briefing: "They sleep beneath the town in cavernous tunnels during daylight and are immune to bullets. Worse still, they appear capable of rebirth and psychological torture, sparing Boyd only to break his spirit.",
      intelLabel: "KNOWN WEAKNESS",
      intelValue: "Talismans Bar Entry; Daylight Underground",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["the-talismans", "donna-raines", "music-box-curse", "fatima-hassan"],
      lens: [
        {
          label: "MIMICRY",
          title: "FAMILIAR SMILES",
          value: "Wear mid-century clothing and mimic trusted voices to trick residents into opening doors.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "HIBERNATION",
          title: "SUBTERRANEAN LAIR",
          value: "Sleep beneath the town in winding root tunnels during daylight hours.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "IMMORTALITY",
          title: "SMILEY'S REBIRTH",
          value: "Even when slain by blood-worms, the fallen creature was reborn through Fatima's womb.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "farway-trees",
      image: "images/from/farway-trees.jpg",
      imagePos: "center center",
      iconKey: "tree",
      type: "mystery",
      categoryLabel: "MYSTERY & ANOMALY",
      title: "FARWAY TREES",
      subtitle: "Unpredictable Dimensional Portals",
      era: "THE FOREST",
      status: "VOLATILE",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "DEEP FOREST",
      chronologyOrder: 4,
      summary: "Hollowed-out trees scattered across the woods that transport anything—or anyone—dropped inside to another location.",
      briefing: "While Victor uses rocks to test where a tree leads, the destination is never guaranteed: one trip might drop you in a cellar, the Lighthouse, or inside solid concrete.",
      intelLabel: "SURVIVAL WARNING",
      intelValue: "Destination Varies; Fatal Risk Without Guidance",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["victor-kavanaugh", "the-bottle-tree", "tabitha-matthews"],
      lens: [
        {
          label: "MECHANIC",
          title: "HOLLOW PORTALS",
          value: "Stepping inside folds space, ejecting travelers into distant cellars, ruins, or towers.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "HAZARD",
          title: "CONCRETE ENTOMBMENT",
          value: "Dale's reckless transit through a tree fused him fatally into the motel pool wall.",
          accent: "crimson",
          minSeason: 3,
        },
        {
          label: "DRIFT",
          title: "MOVING FOREST",
          value: "Victor tracks the trees' slow migration across the valley as the town's cycle shifts.",
          accent: "gold",
          minSeason: 1,
        },
      ],
    },
    {
      id: "the-boy-in-white",
      image: "images/from/the-boy-in-white.jpg",
      iconKey: "lighthouse",
      type: "mystery",
      categoryLabel: "MYSTERY & ENTITY",
      title: "THE BOY IN WHITE",
      subtitle: "Spectral Guide in All-White Attire",
      era: "THE FOREST",
      status: "DAYLIGHT APPARITION",
      accent: "gold",
      minSeason: 1,
      timelineDate: "1978 – PRESENT",
      chronologyOrder: 4,
      summary: "A mysterious boy in clean white clothes appears to select residents, sometimes offering guidance without explaining where he came from.",
      briefing: "His appearance in daylight distinguishes him from the nocturnal creatures. The people who encounter him have to decide whether to follow his signals.",
      intelLabel: "KEY INTERACTIONS",
      intelValue: "Victor, Ethan & Sara",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["victor-kavanaugh", "tabitha-matthews", "farway-trees", "sara-myers"],
      relationships: [
        { dossierId: "victor-kavanaugh", label: "Daylight sightings", minSeason: 1 },
        { dossierId: "tabitha-matthews", label: "Lighthouse encounter", minSeason: 2 },
        { dossierId: "sara-myers", label: "Guidance in the woods", minSeason: 1 },
      ],
      lens: [
        {
          label: "GUIDANCE",
          title: "DAYLIGHT APPARITION",
          value: "Appeared to young Victor after the 1978 massacre and later guided Boyd and Sara.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "INTERVENTION",
          title: "THE LIGHTHOUSE PUSH",
          value: "Ejected Tabitha from the stone tower into Maine to awaken her memories.",
          accent: "emerald",
          minSeason: 2,
        },
        {
          label: "ANOMALY",
          title: "SIGNS OF AGING",
          value: "Victor notices the Boy in White growing older as the Township's cycle nears a breaking point.",
          accent: "crimson",
          minSeason: 3,
        },
      ],
    },
    {
      id: "music-box-curse",
      image: "images/from/music-box-curse.jpg",
      iconKey: "musicbox",
      type: "event",
      categoryLabel: "TIMELINE EVENT // S02",
      title: "THE MUSIC BOX CURSE",
      subtitle: "Cicadas & The Dungeon Ruins",
      era: "THE FOREST",
      status: "SHATTERED BY BOYD",
      accent: "crimson",
      minSeason: 2,
      timelineDate: "SEASON 2 CRISIS",
      chronologyOrder: 5,
      summary: "Triggered after Boyd killed Smiley with Martin's blood-worms, an invisible cicada plague and ghostly music box trapped three residents in comas—until Boyd destroyed the box in the ruins.",
      briefing: "Even after the music box was smashed, its three victims—Julie, Marielle, and Randall—retained lingering sensitivity to the town's hidden ruins and temporal echoes.",
      intelLabel: "AFTERMATH",
      intelValue: "Three Survivors Marked by the Ruins",
      appearances: ["Season 2 (E05–E10)", "Season 3"],
      connections: ["boyd-stevens", "nocturnal-creatures"],
      lens: [
        {
          label: "ORIGIN",
          title: "MARTIN'S DUNGEON",
          value: "A chained prisoner passed blood-worms to Boyd, unleashing the dormant cicada curse.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "VESSELS",
          title: "THE THREE CHOSEN",
          value: "Julie, Marielle, and Randall were bound in waking nightmares inside the stone ruins.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "RESIDUE",
          title: "TIME-SLIPPING ECHOES",
          value: "Even after Boyd smashed the box, Julie gained the ability to slip into past events.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "the-bottle-tree",
      image: "images/from/the-bottle-tree.jpg",
      imagePos: "center center",
      iconKey: "bottle",
      type: "mystery",
      categoryLabel: "MYSTERY & ARTIFACT",
      title: "THE BOTTLE TREE",
      subtitle: "Hanging Glass Numbers & Musical Cipher",
      era: "THE FOREST",
      status: "CIPHER UNLOCKED",
      accent: "emerald",
      minSeason: 3,
      timelineDate: "SEASON 1 – SEASON 3",
      chronologyOrder: 7,
      summary: "A gnarled Farway Tree draped in hanging bottles, each containing a slip of paper with a four-digit number—mirrored by Miranda's replica tree in Camden, Maine.",
      briefing: "Unlike ordinary Farway Trees, this tree leads straight to the Lighthouse tower—and its numbered slips form a melody tied to saving the captive children.",
      intelLabel: "KEY DISCOVERY",
      intelValue: "Numbers Translate to a Musical Song",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["jade-herrera", "tabitha-matthews", "farway-trees", "angkhooey-children"],
      lens: [
        {
          label: "BEACON",
          title: "MIRANDA'S REPLICA",
          value: "Mirrored by an identical bottle tree built in Camden, Maine before Miranda vanished.",
          accent: "gold",
          minSeason: 3,
        },
        {
          label: "CIPHER",
          title: "TWELVE-TONE MELODY",
          value: "Jade decoded the four-digit slips as musical notes played on his violin.",
          accent: "emerald",
          minSeason: 3,
        },
        {
          label: "CONSEQUENCE",
          title: "AWAKENING THE PAST",
          value: "Playing the song unlocked Tabitha and Jade's original memories—and summoned the Man in Yellow.",
          accent: "crimson",
          minSeason: 3,
        },
      ],
    },
    {
      id: "fatima-hassan",
      image: "images/from/fatima-hassan.jpg",
      imagePos: "center 12%",
      iconKey: "talisman",
      type: "townsperson",
      categoryLabel: "TOWNSPERSON DOSSIER",
      title: "FATIMA HASSAN",
      subtitle: "Colony House resident",
      era: "COLONY HOUSE",
      status: "RESIDENT",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "TOWNSHIP RESIDENCY",
      chronologyOrder: 4,
      summary: "Fatima helps newcomers find their footing at Colony House.",
      briefing: "Her relationship with Ellis and commitment to the household give her a reason to preserve a sense of community.",
      intelLabel: "ANOMALY",
      intelValue: "Welcomes new arrivals",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["donna-raines", "nocturnal-creatures", "boyd-stevens"],
      lens: [
        {
          label: "SANCTUARY",
          title: "COLONY HOUSE HEART",
          value: "Celebrated her one-year survival anniversary before the massacre shattered her optimism.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "CORRUPTION",
          title: "ROTTING CRAVINGS",
          value: "Developed an unnatural hunger for spoiled crops and blood during her hidden pregnancy.",
          accent: "crimson",
          minSeason: 3,
        },
        {
          label: "REBIRTH",
          title: "THE ROOT CELLAR",
          value: "Delivered a monstrous pod that regenerated the slain creature Smiley beneath Township.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "sara-myers",
      image: "images/from/sara-myers.jpg",
      imagePos: "center 12%",
      iconKey: "symbol",
      type: "townsperson",
      categoryLabel: "TOWNSPERSON DOSSIER",
      title: "SARA MYERS",
      subtitle: "Receiver of Voices // Forest Guide",
      era: "TOWNSHIP",
      status: "EXILED / REDEEMED",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 3,
      summary: "Manipulated by whispers promising a way home, Sara committed unforgivable acts in Season 1 before becoming Boyd's indispensable guide into the deep forest.",
      briefing: "Though shunned by most of Township for her brother Nathan's accidental death and her attempts on Ethan, Sara's telepathic link to the Forest's entities makes her uniquely capable of extracting truths no one else can reach.",
      intelLabel: "AFFLICTION",
      intelValue: "Auditory Commands & Skin Carvings",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["boyd-stevens", "the-boy-in-white", "fatima-hassan"],
      lens: [
        {
          label: "WHISPERS",
          title: "THE VOICES' BARGAIN",
          value: "Deceived by entities promising rescue if she eliminated specific newcomers.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "EXPEDITION",
          title: "DEEP WOODS TREK",
          value: "Accompanied Boyd beyond the treeline, surviving the spider forest and Farway Tree.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "INTERROGATION",
          title: "DIRTY HANDS",
          value: "Willing to cross moral lines to force Elgin into revealing Fatima's hiding place.",
          accent: "gold",
          minSeason: 3,
        },
      ],
    },
    {
      id: "angkhooey-children",
      image: "images/from/nocturnal-creatures.jpg",
      imagePos: "center center",
      iconKey: "lighthouse",
      type: "mystery",
      categoryLabel: "MYSTERY & ORIGIN",
      title: "THE ANGKHOOEY CHILDREN",
      subtitle: "Seven Sacrificed Souls // Root of the Curse",
      era: "THE FOREST",
      status: "AWAITING RESCUE",
      accent: "gold",
      minSeason: 2,
      timelineDate: "ORIGIN ERA // THE TUNNELS",
      chronologyOrder: 1,
      summary: "Seven pale, drowned-looking children chanting 'Angkhooey'—meaning 'Remember'—whose sacrifice by the original townsfolk birthed the cursed Township and its immortal monsters.",
      briefing: "Poured their final hope into the roots forming the Bottle Tree's symbol, the children are bound to Tabitha and Jade's earliest incarnations, who failed to save them centuries ago.",
      intelLabel: "TRANSLATION",
      intelValue: "'Angkhooey' = Remember",
      appearances: ["Season 2", "Season 3", "Season 4"],
      connections: ["tabitha-matthews", "jade-herrera", "the-bottle-tree", "nocturnal-creatures"],
      lens: [
        {
          label: "SACRIFICE",
          title: "PRICE OF IMMORTALITY",
          value: "Original inhabitants murdered their own children on stone slabs to live forever as creatures.",
          accent: "crimson",
          minSeason: 3,
        },
        {
          label: "ROOTS",
          title: "THE THREE-ROOT SYMBOL",
          value: "Their last hope grew upward into the gnarled tree roots etched into Jade's visions.",
          accent: "emerald",
          minSeason: 3,
        },
        {
          label: "LINEAGE",
          title: "THE ORIGINAL PARENTS",
          value: "Tabitha and Jade's first incarnations loved one of the children and keep returning to free them.",
          accent: "gold",
          minSeason: 3,
        },
      ],
    },
    {
      id: "man-in-yellow",
      image: "images/from/the-boy-in-white.jpg",
      imagePos: "center 12%",
      iconKey: "creature",
      type: "mystery",
      categoryLabel: "MYSTERY & ENTITY",
      title: "THE MAN IN YELLOW",
      subtitle: "Daylight Sovereign // Architect of Dread",
      era: "THE FOREST",
      status: "MANIFESTED IN DAYLIGHT",
      accent: "crimson",
      minSeason: 3,
      timelineDate: "SEASON 1 RADIO – SEASON 3 FINALE",
      chronologyOrder: 8,
      summary: "A calm, suit-clad figure in yellow who walks freely in broad daylight—the same unseen voice that warned Jim over the radio before slaying him in person.",
      briefing: "Appearing the moment Jade's violin unlocked the Bottle Tree's song, the Man in Yellow represents a higher tier of horror in Township: an entity unbound by nightfall or talismans, punishing those who dig too deep.",
      intelLabel: "FIRST WARNING",
      intelValue: "'Your Wife Shouldn't Be Digging That Hole'",
      appearances: ["Season 1 (Voice)", "Season 3", "Season 4"],
      connections: ["tabitha-matthews", "jade-herrera", "the-bottle-tree"],
      lens: [
        {
          label: "BROADCAST",
          title: "THE RADIO VOICE",
          value: "Answered Jim's Season 1 tower transmission by name, proving total surveillance.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "IMMUNITY",
          title: "DAYLIGHT EXECUTION",
          value: "Walks untouched in afternoon sun, bypassing the nocturnal rules of the tunnel creatures.",
          accent: "crimson",
          minSeason: 3,
        },
        {
          label: "TRIGGER",
          title: "KNOWLEDGE HAS A COST",
          value: "Struck immediately after Jade and Tabitha decoded 'Angkhooey' and recovered their past.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      "id": "jim-matthews",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "JIM MATTHEWS",
      "subtitle": "Engineer and Matthews family father",
      "era": "TOWNSHIP",
      "status": "RESIDENT RECORD",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1 // TOWNSHIP",
      "chronologyOrder": 1,
      "summary": "Jim is driving his family’s RV when a fallen tree forces them onto the road that leads into town.",
      "briefing": "After the crash, he stays with Ethan while Boyd and Kristi work to keep the boy alive until daylight. Jim looks for patterns in the roads and asks questions that more experienced residents have stopped asking.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Engineer and Matthews family father",
      "appearances": [
        "Long Day's Journey Into Night",
        "Oh, the Places We'll Go"
      ],
      "connections": [
        "tabitha-matthews",
        "julie-matthews",
        "ethan-matthews",
        "choosing-day"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "After the crash, he stays with Ethan while Boyd and Kristi work to keep the boy alive until daylight.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "Jim looks for patterns in the roads and asks questions that more experienced residents have stopped asking.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAIL",
          "value": "When neighbors build a radio tower, Jim helps sustain the effort to reach someone beyond the town.",
          "accent": "emerald",
          "minSeason": 1
        }
      ],
      "image": "images/from/jim-matthews.jpg"
    },
    {
      "id": "julie-matthews",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "JULIE MATTHEWS",
      "subtitle": "Matthews family daughter",
      "era": "COLONY HOUSE",
      "status": "RESIDENT RECORD",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1 // COLONY HOUSE",
      "chronologyOrder": 1,
      "summary": "Julie arrives with her parents and Ethan and has to decide where she belongs in a town that offers few choices.",
      "briefing": "At Choosing Day she picks Colony House, a decision her parents did not expect. She finds a source of reassurance in Fatima and Ellis outside the tensions in her own family.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Matthews family daughter",
      "appearances": [
        "Choosing Day",
        "Book 74"
      ],
      "connections": [
        "jim-matthews",
        "tabitha-matthews",
        "ethan-matthews",
        "fatima-hassan",
        "choosing-day"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "At Choosing Day she picks Colony House, a decision her parents did not expect.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "She finds a source of reassurance in Fatima and Ellis outside the tensions in her own family.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "She tests what her visits to other moments can and cannot change, putting herself at risk in the process.",
          "accent": "emerald",
          "minSeason": 4
        }
      ],
      "image": "images/from/julie-matthews.jpg"
    },
    {
      "id": "ethan-matthews",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "ETHAN MATTHEWS",
      "subtitle": "Youngest surviving Matthews child",
      "era": "TOWNSHIP",
      "status": "RESIDENT RECORD",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1 // TOWNSHIP",
      "chronologyOrder": 1,
      "summary": "Ethan is badly hurt in the RV crash and must spend his first night in town waiting for help.",
      "briefing": "He makes sense of unsettling events through the stories he knows, especially the Cromenockle’s quest. Unlike most adults, he listens to Victor without assuming that what he remembers is impossible.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Youngest surviving Matthews child",
      "appearances": [
        "The Way Things Are Now",
        "A Rock and a Farway"
      ],
      "connections": [
        "jim-matthews",
        "tabitha-matthews",
        "julie-matthews",
        "victor-kavanaugh",
        "the-boy-in-white"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "He makes sense of unsettling events through the stories he knows, especially the Cromenockle’s quest.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "Unlike most adults, he listens to Victor without assuming that what he remembers is impossible.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "He joins Victor in looking for answers as the adults in his family weigh their own risks.",
          "accent": "emerald",
          "minSeason": 4
        }
      ],
      "image": "images/from/ethan-matthews.jpg"
    },
    {
      "id": "kenny-liu",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "KENNY LIU",
      "subtitle": "Deputy and Liu family son",
      "era": "SHERIFF’S STATION",
      "status": "RESIDENT RECORD",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1 // SHERIFF’S STATION",
      "chronologyOrder": 2,
      "summary": "Kenny works under Boyd, balancing the town’s need for rules with his responsibility to his parents.",
      "briefing": "He knows how quickly a single open door or window can put a household in danger. Boyd relies on him to help keep people calm when the sheriff has to go out into the woods.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Deputy and Liu family son",
      "appearances": [
        "The Way Things Are Now"
      ],
      "connections": [
        "boyd-stevens",
        "tian-chen-liu",
        "kristi-miller",
        "sara-myers"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "He knows how quickly a single open door or window can put a household in danger.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "Boyd relies on him to help keep people calm when the sheriff has to go out into the woods.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "His mother’s death leaves him struggling with how much more the town can ask of him.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/from/kenny-liu.jpg"
    },
    {
      "id": "kristi-miller",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "KRISTI MILLER",
      "subtitle": "Medic and clinic lead",
      "era": "CLINIC",
      "status": "RESIDENT RECORD",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1 // CLINIC",
      "chronologyOrder": 1,
      "summary": "Kristi provides the closest thing the township has to emergency medical care.",
      "briefing": "She treats Ethan in the wrecked RV with limited equipment and no way to call an ambulance. The clinic has to make do with supplies that cannot be reliably replaced.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Medic and clinic lead",
      "appearances": [
        "The Way Things Are Now"
      ],
      "connections": [
        "ethan-matthews",
        "kenny-liu",
        "boyd-stevens",
        "marielle-sinclair"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "She treats Ethan in the wrecked RV with limited equipment and no way to call an ambulance.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "The clinic has to make do with supplies that cannot be reliably replaced.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "The arrival of Marielle, her fiancée from outside the town, brings part of Kristi’s former life into the clinic.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/from/kristi-miller.jpg"
    },
    {
      "id": "ellis-stevens",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "ELLIS STEVENS",
      "subtitle": "Colony House resident and Boyd’s son",
      "era": "COLONY HOUSE",
      "status": "RESIDENT RECORD",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1 // COLONY HOUSE",
      "chronologyOrder": 2,
      "summary": "Ellis lives at Colony House, where he paints and builds a life with Fatima apart from his father.",
      "briefing": "The distance between them is personal as well as practical. Boyd has obligations that often take him elsewhere. Together Ellis and Fatima help newer residents find their bearings in the shared house.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Colony House resident and Boyd’s son",
      "appearances": [
        "Choosing Day"
      ],
      "connections": [
        "boyd-stevens",
        "fatima-hassan",
        "donna-raines",
        "julie-matthews"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "The distance between them is personal as well as practical. Boyd has obligations that often take him elsewhere.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "Together Ellis and Fatima help newer residents find their bearings in the shared house.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "When Ellis needs a transfusion, Boyd has to confront what he is carrying before he can give blood.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/from/ellis-stevens.jpg"
    },
    {
      "id": "father-khatri",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "FATHER KHATRI",
      "subtitle": "Priest and confidant",
      "era": "CHURCH",
      "status": "RESIDENT RECORD",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1 // CHURCH",
      "chronologyOrder": 2,
      "summary": "Khatri gives residents somewhere to talk about choices they are afraid to admit elsewhere.",
      "briefing": "He takes the settlement’s customs seriously without assuming its history is fully understood. He listens to Boyd when the sheriff has to decide how much responsibility one person can bear.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Priest and confidant",
      "appearances": [
        "Choosing Day",
        "All Good Things..."
      ],
      "connections": [
        "boyd-stevens",
        "sara-myers",
        "choosing-day"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "He takes the settlement’s customs seriously without assuming its history is fully understood.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "He listens to Boyd when the sheriff has to decide how much responsibility one person can bear.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAIL",
          "value": "He hides Sara and questions her about the voices before letting the town decide what should happen to her.",
          "accent": "emerald",
          "minSeason": 1
        }
      ],
      "image": "images/from/father-khatri.jpg"
    },
    {
      "id": "tian-chen-liu",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "TIAN-CHEN LIU",
      "subtitle": "Diner caretaker and Kenny’s mother",
      "era": "DINER",
      "status": "RESIDENT RECORD",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1 // DINER",
      "chronologyOrder": 2,
      "summary": "Tian-Chen keeps the diner running so residents have a regular place to eat and see one another.",
      "briefing": "With Kenny working as deputy, she also tries to keep her family together under constant pressure. The meals she makes help the town hold on to routines that would otherwise be easy to abandon.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Diner caretaker and Kenny’s mother",
      "appearances": [
        "The Way Things Are Now"
      ],
      "connections": [
        "kenny-liu",
        "boyd-stevens",
        "sara-myers"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "With Kenny working as deputy, she also tries to keep her family together under constant pressure.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "The meals she makes help the town hold on to routines that would otherwise be easy to abandon.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "She helps Boyd secure the livestock when the creatures release the animals after dark.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/from/tian-chen-liu.jpg"
    },
    {
      "id": "elgin-williams",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "ELGIN WILLIAMS",
      "subtitle": "Bus passenger troubled by visions",
      "era": "COLONY HOUSE",
      "status": "RESIDENT RECORD",
      "accent": "gold",
      "minSeason": 2,
      "timelineDate": "SEASON 2 // COLONY HOUSE",
      "chronologyOrder": 5,
      "summary": "Elgin wakes on the bus with a sense that he has seen the town before and tries to warn the other passengers.",
      "briefing": "He knows what he remembers from dreams cannot be counted on like an ordinary memory. People who might dismiss him still have to contend with the fact that his warnings are sometimes specific.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Bus passenger troubled by visions",
      "appearances": [
        "Strangers in a Strange Land"
      ],
      "connections": [
        "fatima-hassan",
        "sara-myers",
        "bakta",
        "music-box-curse"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "He knows what he remembers from dreams cannot be counted on like an ordinary memory.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "People who might dismiss him still have to contend with the fact that his warnings are sometimes specific.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "He follows a figure in a kimono who gives him instructions involving Fatima, without knowing whose interests he is serving.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/from/elgin-williams.jpg"
    },
    {
      "id": "marielle-sinclair",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "MARIELLE SINCLAIR",
      "subtitle": "Nurse and Kristi’s fiancée",
      "era": "CLINIC",
      "status": "RESIDENT RECORD",
      "accent": "emerald",
      "minSeason": 2,
      "timelineDate": "SEASON 2 // CLINIC",
      "chronologyOrder": 5,
      "summary": "Marielle arrives on the bus and discovers that Kristi, whom she believed missing, is alive in town.",
      "briefing": "She has medical training and understands both the possibilities and the shortages Kristi faces at the clinic. Finding each other does not automatically repair the months of uncertainty that separated them.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Nurse and Kristi’s fiancée",
      "appearances": [
        "The Kindness of Strangers",
        "Ball of Magic Fire"
      ],
      "connections": [
        "kristi-miller",
        "kenny-liu",
        "music-box-curse"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "She has medical training and understands both the possibilities and the shortages Kristi faces at the clinic.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "Finding each other does not automatically repair the months of uncertainty that separated them.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAIL",
          "value": "She is one of the residents drawn into the music-box threat, leaving Kristi with a patient she cannot treat by ordinary means.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/from/marielle-sinclair.jpg"
    },
    {
      "id": "randall-kirkland",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "RANDALL KIRKLAND",
      "subtitle": "Bus passenger and reluctant ally",
      "era": "BUS",
      "status": "RESIDENT RECORD",
      "accent": "crimson",
      "minSeason": 2,
      "timelineDate": "SEASON 2 // BUS",
      "chronologyOrder": 5,
      "summary": "Randall resists rules handed to him without explanation and quickly clashes with people already in charge.",
      "briefing": "A stay at Colony House gives way to living in the bus, which lets him keep his distance from the others. He wants proof of what people tell him, a habit that can make him miss the danger in testing it.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Bus passenger and reluctant ally",
      "appearances": [
        "Strangers in a Strange Land",
        "Forest for the Trees"
      ],
      "connections": [
        "donna-raines",
        "boyd-stevens",
        "julie-matthews",
        "music-box-curse",
        "dani-acosta"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "A stay at Colony House gives way to living in the bus, which lets him keep his distance from the others.",
          "accent": "crimson",
          "minSeason": 2
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "He wants proof of what people tell him, a habit that can make him miss the danger in testing it.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "An ambulance rescue forces him to rely on people he has previously doubted, with consequences he has to live with afterward.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/from/randall-kirkland.jpg"
    },
    {
      "id": "henry-kavanaugh",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "HENRY KAVANAUGH",
      "subtitle": "Victor’s father",
      "era": "CAMDEN, MAINE",
      "status": "RESIDENT RECORD",
      "accent": "gold",
      "minSeason": 3,
      "timelineDate": "SEASON 3 // CAMDEN, MAINE",
      "chronologyOrder": 7,
      "summary": "Henry has spent years in Camden with no convincing account of what happened to his family.",
      "briefing": "When Tabitha finds him, she can describe things about Victor that a stranger should have no way of knowing. Miranda’s paintings show that the township occupied her thoughts long before Henry had a name for it.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Victor’s father",
      "appearances": [
        "When We Go",
        "There and Back Again"
      ],
      "connections": [
        "victor-kavanaugh",
        "tabitha-matthews",
        "the-bottle-tree"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "When Tabitha finds him, she can describe things about Victor that a stranger should have no way of knowing.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "Miranda’s paintings show that the township occupied her thoughts long before Henry had a name for it.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAIL",
          "value": "Reaching the town gives him a chance to speak with Victor, who has lived most of his life without him.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/from/henry-kavanaugh.jpg"
    },
    {
      "id": "dani-acosta",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "DANI ACOSTA",
      "subtitle": "Police officer stranded in the township",
      "era": "TOWNSHIP",
      "status": "RESIDENT RECORD",
      "accent": "crimson",
      "minSeason": 3,
      "timelineDate": "SEASON 3 // TOWNSHIP",
      "chronologyOrder": 7,
      "summary": "Acosta reaches town with an ambulance crew and has to react before anyone can explain the rules.",
      "briefing": "Her training prepares her to act decisively, but it gives her no useful explanation for the creatures. The residents judge her by the harm done that night, while she tries to understand what she could have done differently.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Police officer stranded in the township",
      "appearances": [
        "There and Back Again"
      ],
      "connections": [
        "boyd-stevens",
        "tabitha-matthews",
        "randall-kirkland",
        "henry-kavanaugh"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "Her training prepares her to act decisively, but it gives her no useful explanation for the creatures.",
          "accent": "crimson",
          "minSeason": 3
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "The residents judge her by the harm done that night, while she tries to understand what she could have done differently.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Boyd tries to help her through a crisis that shows how little control either of them has over the place.",
          "accent": "emerald",
          "minSeason": 4
        }
      ],
      "image": "images/from/dani-acosta.jpg"
    },
    {
      "id": "bakta",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "BAKTA",
      "subtitle": "Bus driver and township resident",
      "era": "DINER",
      "status": "RESIDENT RECORD",
      "accent": "emerald",
      "minSeason": 2,
      "timelineDate": "SEASON 2 // DINER",
      "chronologyOrder": 5,
      "summary": "Bakta is driving the bus when its route brings a group of strangers into the settlement.",
      "briefing": "She starts out responsible for her passengers even after it becomes clear she cannot drive them to safety. Work at the diner gives her a practical role once the bus is no longer a way out.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "Bus driver and township resident",
      "appearances": [
        "Strangers in a Strange Land",
        "Ball of Magic Fire"
      ],
      "connections": [
        "elgin-williams",
        "tian-chen-liu",
        "randall-kirkland",
        "music-box-curse"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "She starts out responsible for her passengers even after it becomes clear she cannot drive them to safety.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "Work at the diner gives her a practical role once the bus is no longer a way out.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAIL",
          "value": "A rhyme she knows helps the residents recognize the pattern of the music-box threat.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/from/bakta.jpg"
    },
    {
      "id": "sophia",
      "imagePos": "center 12%",
      "iconKey": "symbol",
      "type": "townsperson",
      "categoryLabel": "RESIDENT DOSSIER",
      "title": "SOPHIA",
      "subtitle": "New arrival",
      "era": "TOWNSHIP",
      "status": "RESIDENT RECORD",
      "accent": "gold",
      "minSeason": 4,
      "timelineDate": "SEASON 4 // TOWNSHIP",
      "chronologyOrder": 9,
      "summary": "Sophia arrives in a town whose residents already disagree about what a newcomer can be trusted to know.",
      "briefing": "Her arrival forces people to explain the rules again at a time when their own confidence in those rules is shaken. Small conversations and private behavior become as important to the residents as what anyone can see in the open.",
      "intelLabel": "KNOWN ROLE",
      "intelValue": "New arrival",
      "appearances": [
        "The Arrival"
      ],
      "connections": [
        "boyd-stevens",
        "donna-raines",
        "dani-acosta"
      ],
      "lens": [
        {
          "label": "FIELD NOTE",
          "title": "FIRST REPORT",
          "value": "Her arrival forces people to explain the rules again at a time when their own confidence in those rules is shaken.",
          "accent": "gold",
          "minSeason": 4
        },
        {
          "label": "PROFILE",
          "title": "LIFE IN THE TOWNSHIP",
          "value": "Small conversations and private behavior become as important to the residents as what anyone can see in the open.",
          "accent": "gold",
          "minSeason": 4
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAIL",
          "value": "What she tells the people who take her in gives them new reasons to question how much they understand about her arrival.",
          "accent": "emerald",
          "minSeason": 4
        }
      ],
      "image": "images/from/sophia.jpg"
    },
  ],
  seasons: [
    {
      "season": 1,
      overview: {"synopsis":"The Matthews family is stranded in a town that offers shelter before dark but no apparent way out."},
      "title": "Season 1",
      "episodes": [
        {
          "episode": 1,
          "title": "Long Day's Journey Into Night",
          "airdate": "2022-02-20",
          "summary": "The Matthews family RV is detoured by a fallen tree into a cursed town with no exit. As night falls, Boyd Stevens races to shelter the newcomers before smiling nocturnal creatures emerge.",
          "dossiers": [
            "boyd-stevens",
            "nocturnal-creatures",
            "the-talismans",
            "jim-matthews"
          ]
        },
        {
          "episode": 2,
          "title": "The Way Things Are Now",
          "airdate": "2022-02-20",
          "summary": "At Colony House, Tabitha and Julie confront the strict rules of survival after dark. In the wrecked RV, Boyd and Kristi treat Ethan's wound while the creatures test their talisman seal.",
          "dossiers": [
            "donna-raines",
            "the-talismans",
            "nocturnal-creatures",
            "tabitha-matthews",
            "ethan-matthews",
            "kenny-liu",
            "kristi-miller",
            "tian-chen-liu"
          ]
        },
        {
          "episode": 3,
          "title": "Choosing Day",
          "airdate": "2022-02-20",
          "summary": "The Matthews family faces Choosing Day to decide between Township and Colony House. Jade refuses to believe the town is real, while Boyd enforces a grim punishment.",
          "dossiers": [
            "choosing-day",
            "boyd-stevens",
            "jade-herrera",
            "donna-raines",
            "julie-matthews",
            "ellis-stevens",
            "father-khatri"
          ]
        },
        {
          "episode": 4,
          "title": "A Rock and a Farway",
          "airdate": "2022-02-27",
          "summary": "Ethan follows Victor into the woods and learns about the mysterious Farway Trees. Father Khatri urges Boyd to lead, while Jade begins seeing impossible visions.",
          "dossiers": [
            "victor-kavanaugh",
            "farway-trees",
            "boyd-stevens",
            "jade-herrera",
            "ethan-matthews"
          ]
        },
        {
          "episode": 5,
          "title": "Silhouettes",
          "airdate": "2022-03-06",
          "summary": "Jim and Tabitha investigate the town's impossible geometry for a way home. Jade obsesses over a recurring symbol as Boyd seeks answers beyond the treeline.",
          "dossiers": [
            "jade-herrera",
            "tabitha-matthews",
            "boyd-stevens"
          ]
        },
        {
          "episode": 6,
          "title": "Book 74",
          "airdate": "2022-03-13",
          "summary": "Boyd prepares an expedition into the deep forest, sparking tension with Kenny. Jade recruits Jim for an electrical experiment while Tabitha discovers something unsettling beneath her basement.",
          "dossiers": [
            "boyd-stevens",
            "jade-herrera",
            "tabitha-matthews",
            "julie-matthews"
          ]
        },
        {
          "episode": 7,
          "title": "All Good Things...",
          "airdate": "2022-03-20",
          "summary": "Colony House celebrates the one-year anniversary of Fatima's arrival—until a creature tricks a resident into opening a window, turning the sanctuary into a slaughterhouse.",
          "dossiers": [
            "donna-raines",
            "fatima-hassan",
            "nocturnal-creatures",
            "the-talismans",
            "father-khatri"
          ]
        },
        {
          "episode": 8,
          "title": "Broken Windows, Open Doors",
          "airdate": "2022-03-27",
          "summary": "Reeling from the Colony House breach, Jim rallies survivors to construct a radio tower on the roof. Boyd resolves to venture into the forest with Sara to find where the creatures sleep.",
          "dossiers": [
            "boyd-stevens",
            "sara-myers",
            "donna-raines",
            "nocturnal-creatures"
          ]
        },
        {
          "episode": 9,
          "title": "Into the Woods",
          "airdate": "2022-04-03",
          "summary": "Boyd and Sara push deeper into the forest than anyone has gone, encountering spider-webbed ruins and an unseen force dragging their tent. Back in town, the radio tower nears completion.",
          "dossiers": [
            "boyd-stevens",
            "sara-myers",
            "the-boy-in-white",
            "farway-trees"
          ]
        },
        {
          "episode": 10,
          "title": "Oh, the Places We'll Go",
          "airdate": "2022-04-10",
          "summary": "Jim's radio tower reaches an ominous voice that knows Tabitha is digging. Beneath the Matthews house, Tabitha falls into the creatures' subterranean tunnels and meets Victor.",
          "dossiers": [
            "tabitha-matthews",
            "victor-kavanaugh",
            "nocturnal-creatures",
            "boyd-stevens",
            "jim-matthews"
          ]
        }
      ]
    },
    {
      "season": 2,
      overview: {"synopsis":"A busload of newcomers puts pressure on the settlement as a search for answers leads below ground."},
      "title": "Season 2",
      "episodes": [
        {
          "episode": 1,
          "title": "Strangers in a Strange Land",
          "airdate": "2023-04-23",
          "summary": "A full coach bus of unwitting travelers arrives in town just as dusk falls, straining Donna and Kenny's control. Underground, Victor guides Tabitha through the creatures' sleeping labyrinth.",
          "dossiers": [
            "donna-raines",
            "victor-kavanaugh",
            "tabitha-matthews",
            "nocturnal-creatures",
            "kenny-liu",
            "elgin-williams",
            "randall-kirkland",
            "bakta"
          ]
        },
        {
          "episode": 2,
          "title": "The Kindness of Strangers",
          "airdate": "2023-04-30",
          "summary": "Trapped in the diner overnight, residents and bus newcomers endure the creatures' siege until dawn. Meanwhile, Boyd is trapped in a stone chimney and pulled up by a chained prisoner named Martin.",
          "dossiers": [
            "boyd-stevens",
            "music-box-curse",
            "donna-raines",
            "nocturnal-creatures",
            "kristi-miller",
            "marielle-sinclair"
          ]
        },
        {
          "episode": 3,
          "title": "Tether",
          "airdate": "2023-05-07",
          "summary": "Boyd escapes the vanished ruins carrying strange worms beneath his skin. In the woods, Kenny and Ellis make a horrifying discovery near the bar.",
          "dossiers": [
            "boyd-stevens",
            "music-box-curse",
            "victor-kavanaugh"
          ]
        },
        {
          "episode": 4,
          "title": "This Way Gone",
          "airdate": "2023-05-14",
          "summary": "As Boyd's blood condition worsens, Sara's quiet return to town ignites outrage. Jim shares a disturbing suspicion that the town is an engineered experiment.",
          "dossiers": [
            "boyd-stevens",
            "donna-raines",
            "jade-herrera"
          ]
        },
        {
          "episode": 5,
          "title": "Lullaby",
          "airdate": "2023-05-21",
          "summary": "Victor and Jade strike an uneasy bargain to uncover the origin of the three-root symbol. Residents confront Sara over the deaths she caused.",
          "dossiers": [
            "victor-kavanaugh",
            "jade-herrera",
            "boyd-stevens"
          ]
        },
        {
          "episode": 6,
          "title": "Pas de Deux",
          "airdate": "2023-05-28",
          "summary": "Fears of a food shortage spark panic at Colony House. At the clinic, Boyd transfers his blood-borne curse into the creature Smiley—killing it for the first time.",
          "dossiers": [
            "boyd-stevens",
            "nocturnal-creatures",
            "donna-raines",
            "ellis-stevens"
          ]
        },
        {
          "episode": 7,
          "title": "Belly of the Beast",
          "airdate": "2023-06-04",
          "summary": "Boyd and Kristi perform an autopsy on the slain creature to learn what fuels them. Meanwhile, a phantom music box melody begins haunting survivors in their waking dreams.",
          "dossiers": [
            "boyd-stevens",
            "nocturnal-creatures",
            "music-box-curse"
          ]
        },
        {
          "episode": 8,
          "title": "Forest for the Trees",
          "airdate": "2023-06-11",
          "summary": "The music box curse strikes in sleep, threatening to claim three chosen victims if Boyd cannot break the cycle. Jade traces the symbol into the dark tunnels.",
          "dossiers": [
            "music-box-curse",
            "boyd-stevens",
            "jade-herrera",
            "randall-kirkland"
          ]
        },
        {
          "episode": 9,
          "title": "Ball of Magic Fire",
          "airdate": "2023-06-18",
          "summary": "Terrified residents refuse to sleep as the cicada-borne music box terrorizes the town. Boyd races to decipher how to destroy the entity before it claims Julie, Marielle, and Randall.",
          "dossiers": [
            "music-box-curse",
            "boyd-stevens",
            "donna-raines",
            "marielle-sinclair",
            "bakta"
          ]
        },
        {
          "episode": 10,
          "title": "Once Upon a Time...",
          "airdate": "2023-06-25",
          "summary": "Boyd shatters the music box inside the ruined dungeon, freeing the town from the cicada curse. At the lighthouse, the Boy in White pushes Tabitha from the tower—and she wakes up in a Maine hospital.",
          "dossiers": [
            "music-box-curse",
            "boyd-stevens",
            "tabitha-matthews",
            "the-boy-in-white"
          ]
        }
      ]
    },
    {
      "season": 3,
      overview: {"synopsis":"Winter brings shortages as Boyd tries to hold the settlement together and the creatures change tactics."},
      "title": "Season 3",
      "episodes": [
        {
          "episode": 1,
          "title": "Shatter",
          "airdate": "2024-09-22",
          "summary": "Winter descends on the Township for the first time in memory, spoiling crops and testing Boyd's leadership. The creatures turn psychological, using livestock to lure Boyd into a cruel trap.",
          "dossiers": [
            "boyd-stevens",
            "donna-raines",
            "nocturnal-creatures",
            "tian-chen-liu"
          ]
        },
        {
          "episode": 2,
          "title": "When We Go",
          "airdate": "2024-09-29",
          "summary": "The town mourns a devastating loss as Fatima's pregnancy takes an alarming turn. In Camden, Maine, Tabitha meets Victor's father Henry and discovers Miranda's paintings.",
          "dossiers": [
            "boyd-stevens",
            "tabitha-matthews",
            "victor-kavanaugh",
            "the-bottle-tree",
            "kenny-liu",
            "henry-kavanaugh"
          ]
        },
        {
          "episode": 3,
          "title": "Mouse Trap",
          "airdate": "2024-10-06",
          "summary": "Kenny leads a foraging party to an abandoned lakeside settlement with strange totems. In Maine, Tabitha sees a replica of the Bottle Tree just before an ambulance crash pulls her back.",
          "dossiers": [
            "tabitha-matthews",
            "the-bottle-tree",
            "boyd-stevens"
          ]
        },
        {
          "episode": 4,
          "title": "There and Back Again",
          "airdate": "2024-10-13",
          "summary": "An ambulance carrying Tabitha and Henry arrives in the Township at dusk, forcing Boyd into an agonizing choice on the road. Victor confronts buried memories of his past.",
          "dossiers": [
            "tabitha-matthews",
            "boyd-stevens",
            "victor-kavanaugh",
            "nocturnal-creatures",
            "randall-kirkland",
            "henry-kavanaugh",
            "dani-acosta"
          ]
        },
        {
          "episode": 5,
          "title": "The Light of Day",
          "airdate": "2024-10-20",
          "summary": "Victor faces painful relics from the original town massacre. Residents question Boyd's judgment after the ambulance ambush, while Tabitha shares what she saw in the outside world.",
          "dossiers": [
            "victor-kavanaugh",
            "boyd-stevens",
            "tabitha-matthews"
          ]
        },
        {
          "episode": 6,
          "title": "Scar Tissue",
          "airdate": "2024-10-27",
          "summary": "Fatima's cravings grow darker as she and Ellis hide the truth of her condition. Tensions fracture the Matthews home while Jade studies the numbered notes inside the Bottle Tree.",
          "dossiers": [
            "the-bottle-tree",
            "jade-herrera",
            "boyd-stevens"
          ]
        },
        {
          "episode": 7,
          "title": "These Fragile Lives",
          "airdate": "2024-11-03",
          "summary": "Jade follows clues from the Bottle Tree into the woods, while Julie and Randall investigate the stone ruins. Suspicion mounts around Fatima after a sudden tragedy at Colony House.",
          "dossiers": [
            "the-bottle-tree",
            "jade-herrera",
            "donna-raines"
          ]
        },
        {
          "episode": 8,
          "title": "Thresholds",
          "airdate": "2024-11-10",
          "summary": "Accusations fly in the aftermath of Tillie's death as Victor recovers memories of Jasper the doll. Julie slips through time inside the ruins and witnesses Boyd's past.",
          "dossiers": [
            "victor-kavanaugh",
            "donna-raines",
            "boyd-stevens"
          ]
        },
        {
          "episode": 9,
          "title": "Revelations, Chapter One",
          "airdate": "2024-11-17",
          "summary": "The entire town searches desperately when Fatima vanishes into the woods. Victor reveals the grim truth behind the Angkhooey children.",
          "dossiers": [
            "boyd-stevens",
            "fatima-hassan",
            "victor-kavanaugh",
            "angkhooey-children",
            "elgin-williams"
          ]
        },
        {
          "episode": 10,
          "title": "Revelations, Chapter Two",
          "airdate": "2024-11-24",
          "summary": "Jade plays the Bottle Tree's hidden melody on his violin, unlocking his and Tabitha's shared past lives—as Smiley is reborn beneath the cellar and a yellow-suited stranger slays Jim.",
          "dossiers": [
            "the-bottle-tree",
            "angkhooey-children",
            "man-in-yellow",
            "fatima-hassan"
          ]
        }
      ]
    },
    {
      "season": 4,
      overview: {"synopsis":"An unexpected arrival puts new pressure on the people searching for a way out."},
      "title": "Season 4",
      "episodes": [
        {
          "episode": 1,
          "title": "The Arrival",
          "airdate": "2026-04-19",
          "summary": "A sudden newcomer throws the Township into chaos as Jade and Tabitha reel from their Bottle Tree revelation. Boyd confronts the terrifying reality of Smiley's rebirth.",
          "dossiers": [
            "boyd-stevens",
            "jade-herrera",
            "tabitha-matthews",
            "nocturnal-creatures",
            "sophia"
          ]
        },
        {
          "episode": 2,
          "title": "Fray",
          "airdate": "2026-04-26",
          "summary": "A gruesome discovery rocks the town while Jade and Tabitha struggle with the weight of their shared memory. Boyd tries to hold the community together against rising panic.",
          "dossiers": [
            "jade-herrera",
            "tabitha-matthews",
            "boyd-stevens"
          ]
        },
        {
          "episode": 3,
          "title": "Merrily We Go",
          "airdate": "2026-05-03",
          "summary": "Boyd intervenes to keep Acosta from spiraling as Julie probes her time-slipping abilities. Tabitha takes a desperate gamble while Victor and Ethan search for answers.",
          "dossiers": [
            "boyd-stevens",
            "tabitha-matthews",
            "victor-kavanaugh",
            "julie-matthews",
            "ethan-matthews",
            "dani-acosta"
          ]
        },
        {
          "episode": 4,
          "title": "Of Myths and Monsters",
          "airdate": "2026-05-10",
          "summary": "An ominous discovery puts Boyd's circle on high alert. Julie tries to harness her temporal slips as the voices in Sara's head return.",
          "dossiers": [
            "boyd-stevens",
            "farway-trees",
            "the-boy-in-white"
          ]
        },
        {
          "episode": 5,
          "title": "What a Long Strange Trip It's Been",
          "airdate": "2026-05-17",
          "summary": "Boyd and Jade embark on a mind-bending search for answers in the forest, while a supply run to the lakeside settlement takes a chilling turn.",
          "dossiers": [
            "boyd-stevens",
            "jade-herrera",
            "nocturnal-creatures"
          ]
        },
        {
          "episode": 6,
          "title": "The Heart Is a Lonely Hunter",
          "airdate": "2026-05-31",
          "summary": "Boyd and Jade clash over whether to trust the fragments inside Jade's mind. Disturbing news from the settlement reaches the Township.",
          "dossiers": [
            "boyd-stevens",
            "jade-herrera",
            "donna-raines"
          ]
        },
        {
          "episode": 7,
          "title": "Best Laid Plans",
          "airdate": "2026-06-07",
          "summary": "As Tabitha and Jade's tangled history comes into focus, another resident unravels. Boyd prepares to test a dangerous theory against the town's rules.",
          "dossiers": [
            "tabitha-matthews",
            "jade-herrera",
            "boyd-stevens"
          ]
        },
        {
          "episode": 8,
          "title": "Heavy Is the Head",
          "airdate": "2026-06-14",
          "summary": "A high-stakes escape plan takes shape as Boyd weighs how much he is willing to risk to lead everyone home. Victor helps Tabitha and Ethan brace for fallout.",
          "dossiers": [
            "boyd-stevens",
            "victor-kavanaugh",
            "tabitha-matthews"
          ]
        },
        {
          "episode": 9,
          "title": "The Calm Before",
          "airdate": "2026-06-21",
          "summary": "The Township stands at an unprecedented crossroads as Boyd sets a daring, dangerous plan in motion.",
          "dossiers": [
            "boyd-stevens",
            "donna-raines",
            "the-talismans"
          ]
        },
        {
          "episode": 10,
          "title": "If a Tree Falls in the Forest...",
          "airdate": "2026-06-28",
          "summary": "Boyd's quest to lead the survivors home reaches a terrifying breaking point, forever altering the fate of the Township.",
          "dossiers": [
            "boyd-stevens",
            "tabitha-matthews",
            "the-bottle-tree",
            "nocturnal-creatures"
          ]
        }
      ]
    }
  ],
  credits: {
    "creators": [
      {
        "personId": "john-griffin",
        "role": "Creator & Writer"
      }
    ],
    "directors": [
      {
        "personId": "jack-bender",
        "role": "Director & Executive Producer"
      },
      {
        "personId": "jeff-renfroe",
        "role": "Director"
      }
    ],
    "writers": [
      {
        "personId": "john-griffin",
        "role": "Writer"
      },
      {
        "personId": "jeff-pinkner",
        "role": "Writer & Showrunner"
      }
    ],
    "cast": [
      {
        "personId": "harold-perrineau",
        "character": "Boyd Stevens",
        "dossierId": "boyd-stevens"
      },
      {
        "personId": "catalina-sandino-moreno",
        "character": "Tabitha Matthews",
        "dossierId": "tabitha-matthews"
      },
      {
        "personId": "eion-bailey",
        "character": "Jim Matthews",
        "dossierId": "jim-matthews"
      },
      {
        "personId": "david-alpay",
        "character": "Jade Herrera",
        "dossierId": "jade-herrera"
      },
      {
        "personId": "scott-mccord",
        "character": "Victor Kavanaugh",
        "dossierId": "victor-kavanaugh"
      },
      {
        "personId": "elizabeth-saunders",
        "character": "Donna Raines",
        "dossierId": "donna-raines"
      },
      {
        "personId": "pegah-ghafoori",
        "character": "Fatima Hassan",
        "dossierId": "fatima-hassan"
      },
      {
        "personId": "avery-konrad",
        "character": "Sara Myers",
        "dossierId": "sara-myers"
      },
      {
        "personId": "ricky-he",
        "character": "Kenny Liu",
        "dossierId": "kenny-liu"
      },
      {
        "personId": "chloe-van-landschoot",
        "character": "Kristi Miller",
        "dossierId": "kristi-miller"
      },
      {
        "personId": "corteon-moore",
        "character": "Ellis Stevens",
        "dossierId": "ellis-stevens"
      },
      {
        "personId": "shaun-majumder",
        "character": "Father Khatri",
        "dossierId": "father-khatri"
      },
      {
        "personId": "hannah-cheramy",
        "character": "Julie Matthews",
        "dossierId": "julie-matthews"
      },
      {
        "personId": "simon-webster",
        "character": "Ethan Matthews",
        "dossierId": "ethan-matthews"
      },
      {
        "personId": "elizabeth-moy",
        "character": "Tian-Chen Liu",
        "dossierId": "tian-chen-liu"
      },
      {
        "personId": "nathan-d-simmons",
        "character": "Elgin Williams",
        "dossierId": "elgin-williams"
      },
      {
        "personId": "kaelen-ohm",
        "character": "Marielle Sinclair",
        "dossierId": "marielle-sinclair"
      },
      {
        "personId": "aj-simmons",
        "character": "Randall Kirkland",
        "dossierId": "randall-kirkland"
      },
      {
        "personId": "robert-joy",
        "character": "Henry Kavanaugh",
        "dossierId": "henry-kavanaugh"
      },
      {
        "personId": "samantha-brown",
        "character": "Dani Acosta",
        "dossierId": "dani-acosta"
      },
      {
        "personId": "angela-moore",
        "character": "Bakta",
        "dossierId": "bakta"
      },
      {
        "personId": "julia-doyle",
        "character": "Sophia",
        "dossierId": "sophia"
      }
    ]
  },
};
