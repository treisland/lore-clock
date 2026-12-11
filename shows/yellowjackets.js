window.LORE_SHOWS = window.LORE_SHOWS || {};

window.LORE_SHOWS.yellowjackets = {
  id: "yellowjackets",
  medium: "tv",
  title: "YELLOWJACKETS",
  titleLeft: "YELLOW",
  titleRight: "JACKETS",
  badge: "WHS '96",
  archiveLabel: "WILDERNESS ARCHIVE",
  statusPill: "FLIGHT 2525 // IT WANTS BLOOD",
  eyebrow: "1996 CANADIAN ROCKIES & PRESENT DAY",
  subtitle: "Final Season Countdown & Dual-Timeline Survivor Briefing",
  synopsis: "In 1996, a championship New Jersey girls' soccer team survives a plane crash deep in the remote Canadian wilderness and descends into fractured clans over nineteen brutal months. Twenty-five years later, the adult survivors try to rebuild normal lives while blackmail, trauma, and the lingering pull of the Wilderness threaten to expose what they did to stay alive.",
  meterLabel: "FINAL SEASON PROGRESSION",
  coverImage: "images/yellowjackets/cover.jpg",
  coverPos: "center 15%",
  tags: ["survival", "mystery", "horror", "90s", "dual timeline", "wilderness"],
  themes: [
    { id: "varsity", label: "WHS VARSITY" },
    { id: "wilderness", label: "WILDERNESS" },
    { id: "compound", label: "SUNSHINE HONEY" },
  ],
  defaultTheme: "varsity",
  epochIso: "2026-11-20T00:00:00",
  presets: {
    next: { label: "NEXT EPISODE (S04E04) // DEC 11, 2026", iso: "2026-12-11T00:00:00" },
    finale: { label: "SERIES FINALE (S04E10) // JAN 22, 2027", iso: "2027-01-22T00:00:00" },
  },
  defaultPreset: "next",
  phaseLabels: {
    arrived: "NOW STREAMING // THE WILDERNESS CALLS",
    imminent: "IMMINENT DROP // BUZZ BUZZ",
    default: "THE HUNT CONTINUES",
  },
  particleColors: ["#facc15", "#dc2626", "#cbd5e1", "#10b981"],
  categories: [
    { id: "all", label: "ALL DOSSIERS" },
    { id: "survivor", label: "SURVIVORS" },
    { id: "event", label: "TIMELINE EVENTS" },
    { id: "mystery", label: "MYSTERIES & SYMBOLS" },
  ],
  icons: {
    symbol: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="32" cy="18" r="7"/><path d="M32 25V54M18 32H46M22 44L32 34L42 44" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 14L24 22M48 14L40 22" stroke-linecap="round"/></svg>`,
    antler: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 50C14 38 12 22 16 10M14 26L24 30M15 18L22 20" stroke-linecap="round"/><path d="M42 50C50 38 52 22 48 10M50 26L40 30M49 18L42 20" stroke-linecap="round"/><path d="M22 50H42" stroke-linecap="round"/></svg>`,
    queen: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="16" y="8" width="32" height="48" rx="4"/><path d="M32 22C28 18 22 20 22 26C22 32 32 39 32 39C32 39 42 32 42 26C42 20 36 18 32 22Z" fill="currentColor"/><path d="M22 14L24 16M42 50L40 48" stroke-linecap="round"/></svg>`,
    crash: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 48L24 28L34 38L44 18L54 48H10Z" stroke-linejoin="round"/><path d="M16 20L34 26L48 14" stroke-linecap="round"/></svg>`,
    cabin: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 30L32 14L52 30V52H12V30Z" stroke-linejoin="round"/><rect x="27" y="36" width="10" height="16"/><path d="M18 36H23V42H18Z"/></svg>`,
    journal: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="16" y="10" width="32" height="44" rx="3"/><path d="M22 10V54M28 22H42M28 30H42M28 38H38" stroke-linecap="round"/></svg>`,
    eye: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 32C18 18 46 18 54 32C46 46 18 46 10 32Z"/><circle cx="32" cy="32" r="7"/><path d="M26 26L38 38M38 26L26 38" stroke-linecap="round"/></svg>`,
    cassette: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="10" y="18" width="44" height="28" rx="3"/><circle cx="23" cy="32" r="5"/><circle cx="41" cy="32" r="5"/><path d="M23 37H41" stroke-linecap="round"/></svg>`,
    honey: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="32,10 48,20 48,40 32,50 16,40 16,20" stroke-linejoin="round"/><polygon points="32,20 40,25 40,35 32,40 24,35 24,25" fill="currentColor" opacity="0.5"/></svg>`,
    fire: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M32 10C38 20 48 26 48 38C48 47 41 54 32 54C23 54 16 47 16 38C16 30 22 24 26 18C26 24 30 26 32 10Z" stroke-linejoin="round"/></svg>`,
    misty: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="22" cy="32" r="9"/><circle cx="42" cy="32" r="9"/><path d="M31 32H33M10 30L13 32M54 30L51 32" stroke-linecap="round"/></svg>`,
  },
  dossiers: [
    {
      id: "shauna-shipman",
      image: "images/yellowjackets/shauna-shipman.jpg",
      imagePos: "center top",
      iconKey: "journal",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER",
      title: "SHAUNA SHIPMAN",
      subtitle: "Butcher of the Wilderness // Present-Day Housewife",
      era: "BOTH ERAS",
      status: "UNRAVELING",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "1996 – PRESENT // NEW JERSEY",
      chronologyOrder: 2,
      summary: "Quietly fierce in 1996 and fiercely volatile in the present day. Shauna kept meticulous wilderness journals locked in a safe—until blackmail and the Wilderness caught back up to her.",
      briefing: "Surviving pregnancy, unbearable loss, and becoming the group's butcher in 1996 left Shauna with deeply buried rage. Years later, she clings to suburban normalcy with Jeff and Callie while hiding the bloodiest truths of what happened in the woods.",
      intelLabel: "KEY ARTIFACT",
      intelValue: "Locked Wilderness Journals & Butcher's Knife",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["flight-2525-crash", "taissa-turner", "queen-of-hearts"],
      lens: [
        {
          "label": "PRIMARY ARCHIVE",
          "title": "WILDERNESS JOURNALS",
          "value": "Handwritten 1996 notebooks locked inside her suburban closet safe.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "1996 ROLE",
          "title": "CAMP BUTCHER",
          "value": "Tasked with dressing game and later ritual harvests during the harsh winters.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "PRESENT THREAT",
          "title": "BLOOD & BLACKMAIL",
          "value": "Adam Martin's murder and Jeff's extortion scheme drag the past back into Wiskayok.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "SOVEREIGNTY",
          "title": "CROWN OF BONE",
          "value": "Ascends to command the splintered survivors as rescue draws near.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      variants: [
        {
          id: "1996",
          label: "1996",
          eraMatch: "1996 WILDERNESS",
          minSeason: 1,
          image: "images/yellowjackets/shauna-shipman.jpg",
          imagePos: "center top",
          subtitle: "1996 // Butcher of the Wilderness",
          status: "STRANDED",
          summary: "Quietly fierce in 1996, Shauna kept meticulous wilderness journals while surviving pregnancy, unbearable loss, and becoming the group's butcher.",
          briefing: "In the 1996 Rockies, Shauna's quiet exterior masked fierce resilience—enduring Jackie's death, losing her baby, and serving as the team's butcher while recording every secret in her journals.",
          intelLabel: "1996 ROLE",
          intelValue: "Team Butcher & Journal Keeper",
        },
        {
          id: "present",
          label: "PRESENT",
          eraMatch: "PRESENT DAY",
          minSeason: 1,
          image: "images/yellowjackets/shauna-adult.jpg",
          imagePos: "center top",
          subtitle: "Present Day // Shauna Sadecki",
          status: "UNRAVELING",
          summary: "Twenty-five years later, Shauna clings to suburban normalcy in New Jersey—until blackmail, Adam Martin, and the Wilderness catch back up to her.",
          briefing: "Married to Jeff and raising Callie, adult Shauna hides locked wilderness journals in her closet safe. When blackmailers threaten to expose the past, her buried instincts resurface with lethal consequences.",
          intelLabel: "PRESENT THREAT",
          intelValue: "Locked Journals, Blackmail & Callie",
        },
      ],
    },
    {
      id: "flight-2525-crash",
      image: "images/yellowjackets/flight-2525-crash.jpg",
      iconKey: "crash",
      type: "event",
      categoryLabel: "TIMELINE EVENT // 1996",
      title: "FLIGHT 2525 CRASH",
      subtitle: "Canadian Rockies // 19 Months Stranded",
      era: "1996 WILDERNESS",
      status: "ORIGIN POINT",
      accent: "gold",
      minSeason: 1,
      timelineDate: "MAY 1996 // DAY ONE",
      chronologyOrder: 1,
      summary: "En route to the 1996 National Championship in Seattle, the WHS Yellowjackets' chartered plane rerouted over uncharted Canadian wilderness and went down—stranding the survivors for 19 brutal months.",
      briefing: "With the flight transponder smashed by Misty Quigley and rescue nowhere in sight, the surviving soccer players, Coach Ben, Travis, and Javi were forced to forage, hunt, and eventually cross unimaginable moral boundaries to survive winter.",
      intelLabel: "INCIDENT IMPACT",
      intelValue: "19 Months Isolated // Birth of the Wilderness Pact",
      appearances: ["Pilot (S01E01)"],
      connections: ["misty-quigley", "the-cabin", "wilderness-symbol", "jackie-taylor", "coach-ben-scott"],
      lens: [
        {
          label: "FLIGHT PATH",
          title: "REROUTED OVER ROCKIES",
          value: "Flight 2525 diverted north into uncharted Canadian peaks before losing altitude.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "SABOTAGE",
          title: "SILENCED BLACK BOX",
          value: "Misty Quigley destroyed the emergency transponder on day one, stranding the team.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "DURATION",
          title: "NINETEEN MONTHS",
          value: "Survivors endured two brutal winters before rescue finally reached the mountains.",
          accent: "emerald",
          minSeason: 1,
        },
      ],
    },
    {
      id: "taissa-turner",
      image: "images/yellowjackets/taissa-turner.jpg",
      imagePos: "center top",
      iconKey: "eye",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER",
      title: "TAISSA TURNER",
      subtitle: "State Senator // Sleepwalker of the Woods",
      era: "BOTH ERAS",
      status: "FRACTURED",
      accent: "gold",
      minSeason: 1,
      timelineDate: "1996 – PRESENT // DUAL SELF",
      chronologyOrder: 3,
      summary: "Driven, pragmatic, and haunted by 'Other Tai'—a dissociative nocturnal persona drawn to dirt, symbols, and The Man With No Eyes.",
      briefing: "In 1996, Taissa rejected Lottie's mysticism even as her sleepwalking led her straight to the Wilderness symbols in the trees. In the present day, her political rise collapsed as Other Tai seized control—leading her back to Van and the survivors.",
      intelLabel: "PSYCHOLOGICAL VECTOR",
      intelValue: "Dissociative Fugues & The Man With No Eyes",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["man-with-no-eyes", "van-palmer", "shauna-shipman"],
      lens: [
        {
          "label": "DISSOCIATION",
          "title": "OTHER TAI",
          "value": "Nocturnal alter ego who eats dirt, climbs trees, and locates marked trunks.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "BLOODLINE OMEN",
          "title": "THE MAN WITH NO EYES",
          "value": "Hollow-socketed apparition first witnessed at her grandmother's deathbed.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PRESENT COVER",
          "title": "STATE SENATOR",
          "value": "Campaign facade masking a hidden basement altar and Biscuit's sacrifice.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "DEVOTION",
          "title": "PACT WITH VAN",
          "value": "Reunites with Van Palmer to confront what the Wilderness still demands.",
          "accent": "gold",
          "minSeason": 2
        }
      ],
      variants: [
        {
          id: "1996",
          label: "1996",
          eraMatch: "1996 WILDERNESS",
          minSeason: 1,
          image: "images/yellowjackets/taissa-turner.jpg",
          imagePos: "center top",
          subtitle: "1996 // Pragmatic Team Captain",
          status: "SLEEPWALKING",
          summary: "Pragmatic and skeptical in 1996, Taissa rejected Lottie's mysticism even as her sleepwalking led her straight to the Wilderness symbols.",
          briefing: "In the woods, Taissa fought to keep the team grounded—leading an ill-fated expedition south—while Van discovered that 'Other Tai' wandered into the night eating dirt and finding marked trees.",
          intelLabel: "1996 VECTOR",
          intelValue: "Nocturnal Fugues & Symbol Tracking",
        },
        {
          id: "present",
          label: "PRESENT",
          eraMatch: "PRESENT DAY",
          minSeason: 1,
          image: "images/yellowjackets/taissa-adult.jpg",
          imagePos: "center top",
          subtitle: "Present Day // State Senator",
          status: "FRACTURED",
          summary: "Her hard-won political career collapsed as Other Tai seized control—destroying her marriage and pulling her back to Van and the survivors.",
          briefing: "Haunted by The Man With No Eyes and secret altar rituals in her own basement, adult Taissa abandoned her Senate seat to confront the Wilderness pact alongside Van.",
          intelLabel: "PRESENT VECTOR",
          intelValue: "Other Tai & The Man With No Eyes",
        },
      ],
    },
    {
      id: "wilderness-symbol",
      image: "images/yellowjackets/wilderness-symbol.jpg",
      imagePos: "center center",
      iconKey: "symbol",
      type: "mystery",
      categoryLabel: "MYSTERY & SYMBOL",
      title: "THE WILDERNESS SYMBOL",
      subtitle: "Carved into Trees, Cabin Floor & Postcards",
      era: "BOTH ERAS",
      status: "UNSOLVED",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "PRE-1996 – PRESENT",
      chronologyOrder: 1,
      summary: "A cryptic sigil etched into bark around the crash site and carved into the cabin floor—later resurfacing on threatening postcards sent to the adult survivors 25 years later.",
      briefing: "Whether a surveyor's mark, a warning from the cabin's dead owner, or an altar to the Wilderness itself, the symbol connects every major tragedy in both timelines—from Lottie's compound layout to Travis's death.",
      intelLabel: "OBSERVED LOCATIONS",
      intelValue: "Crash Trees, Cabin Attic, Postcards & Compound",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["flight-2525-crash", "the-cabin", "lottie-matthews", "travis-martinez"],
      lens: [
        {
          label: "ORIGIN",
          title: "PRE-CRASH CARVINGS",
          value: "Already etched into forest pines and the hunter's attic floorboards before Flight 2525 fell.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "NAVIGATION",
          title: "SLEEPWALKER BEACON",
          value: "Other Tai traced a ring of symbol-marked trees through the woods in her sleep.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "PRESENT ECHO",
          title: "BLACKMAIL POSTCARDS",
          value: "Resurfaced 25 years later on anonymous warnings and at Travis Martinez's barn.",
          accent: "crimson",
          minSeason: 1,
        },
      ],
    },
    {
      id: "misty-quigley",
      image: "images/yellowjackets/misty-quigley.jpg",
      imagePos: "center top",
      iconKey: "misty",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER",
      title: "MISTY QUIGLEY",
      subtitle: "Equipment Manager // Citizen Detective",
      era: "BOTH ERAS",
      status: "ACTIVE // DANGEROUSLY HELPFUL",
      accent: "gold",
      minSeason: 1,
      timelineDate: "1996 – PRESENT // MEDIC & FIXER",
      chronologyOrder: 2,
      summary: "Desperate to be needed, Misty destroyed the plane's black box in 1996 and became the group's indispensable medic. Today she channels her obsession into Citizen Detective work—and quiet poisonings.",
      briefing: "Though endlessly loyal to her surviving teammates—especially Natalie—Misty's need for control makes her unpredictable. From drugging the Doomcoming stew to kidnapping Jessica Roberts, she always has a backup plan.",
      intelLabel: "SPECIALTY",
      intelValue: "First Aid, Botany & Digital Forensics",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["flight-2525-crash", "natalie-scatorccio", "doomcoming"],
      lens: [
        {
          "label": "DAY ONE SABOTAGE",
          "title": "SMASHED BLACK BOX",
          "value": "Destroyed Flight 2525's emergency transmitter to remain needed by the team.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "APOTHECARY",
          "title": "BOTANICAL TOXINS",
          "value": "Expert in foraging wilderness mushrooms, datura, and lethal fentanyl syringes.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "NETWORK",
          "title": "CITIZEN DETECTIVE",
          "value": "Runs covert surveillance and forensic deep-dives alongside Walter Tattersall.",
          "accent": "gold",
          "minSeason": 2
        }
      ],
      variants: [
        {
          id: "1996",
          label: "1996",
          eraMatch: "1996 WILDERNESS",
          minSeason: 1,
          image: "images/yellowjackets/misty-quigley.jpg",
          imagePos: "center top",
          subtitle: "1996 // Equipment Manager & Medic",
          status: "INDISPENSABLE",
          summary: "Desperate to be needed, Misty smashed the plane's black box transponder on day one and became the group's essential wilderness medic.",
          briefing: "Thriving for the first time when her teammates depended on her first-aid skills, 1996 Misty learned how to forage—and quietly weaponize—the forest's herbs and mushrooms.",
          intelLabel: "1996 SECRET",
          intelValue: "Destroyed Flight 2525 Transponder",
        },
        {
          id: "present",
          label: "PRESENT",
          eraMatch: "PRESENT DAY",
          minSeason: 1,
          image: "images/yellowjackets/misty-adult.jpg",
          imagePos: "center top",
          subtitle: "Present Day // Citizen Detective",
          status: "ACTIVE // DANGEROUSLY HELPFUL",
          summary: "Nursing home caregiver by day and ruthless Citizen Detective by night—always armed with fentanyl, surveillance, and a backup plan.",
          briefing: "Fiercely loyal to Natalie and the survivors, adult Misty uses online sleuthing, covert tracking, and quiet poisonings to eliminate threats before they expose the team.",
          intelLabel: "PRESENT SPECIALTY",
          intelValue: "Citizen Detective & Covert Fixer",
        },
      ],
    },
    {
      id: "natalie-scatorccio",
      image: "images/yellowjackets/natalie-scatorccio.jpg",
      imagePos: "center top",
      iconKey: "antler",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER",
      title: "NATALIE SCATORCCIO",
      subtitle: "The Hunter // Reluctant Antler Queen",
      era: "BOTH ERAS",
      status: "CROWNED IN 1996",
      accent: "emerald",
      minSeason: 2,
      timelineDate: "1996 – PRESENT // HUNTRESS",
      chronologyOrder: 5,
      summary: "The team's sharpest shooter and moral compass in 1996, burdened with feeding everyone alongside Travis—and later crowned leader after surviving the first winter hunt.",
      briefing: "Unlike the others, Natalie never stopped searching for rescue or questioning the Wilderness. Her bond with Travis and guilt over Javi shaped every choice she made into adulthood.",
      intelLabel: "KEY ROLE",
      intelValue: "Primary Hunter & Designated Antler Queen",
      appearances: ["Season 1", "Season 2", "Season 3"],
      connections: ["misty-quigley", "queen-of-hearts", "antler-queen", "travis-martinez"],
      lens: [
        {
          label: "1996 ROLE",
          title: "PRIMARY HUNTER",
          value: "Mapped the frozen valley with Travis Martinez and kept the camp fed with the cabin rifle.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "ASCENSION",
          title: "RELUCTANT ANTLER QUEEN",
          value: "Crowned leader by Lottie after surviving the first winter Queen of Hearts hunt.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "PRESENT DRIVE",
          title: "TRAVIS'S LAST MESSAGE",
          value: "Refused to accept Travis's death as suicide, uncovering Lottie's compound.",
          accent: "crimson",
          minSeason: 1,
        },
      ],
      variants: [
        {
          id: "1996",
          label: "1996",
          eraMatch: "1996 WILDERNESS",
          minSeason: 2,
          image: "images/yellowjackets/natalie-scatorccio.jpg",
          imagePos: "center top",
          subtitle: "1996 // The Hunter & Antler Queen",
          status: "CROWNED IN 1996",
          summary: "The team's sharpest shooter and moral compass in 1996—later crowned leader after surviving the first winter hunt.",
          briefing: "Alongside Travis, Natalie mapped the wilderness and kept everyone fed. Though she resisted Lottie's mysticism, she was chosen to lead after surviving the frozen lake hunt.",
          intelLabel: "1996 ROLE",
          intelValue: "Primary Hunter & Antler Queen",
        },
        {
          id: "present",
          label: "PRESENT",
          eraMatch: "PRESENT DAY",
          minSeason: 1,
          image: "images/yellowjackets/natalie-adult.jpg",
          imagePos: "center top",
          subtitle: "Present Day // Relentless Truth-Seeker",
          status: "HAUNTED BY TRAVIS",
          summary: "Never able to outrun the woods, adult Natalie spent 25 years searching for what really happened to Travis—leading her straight to Lottie's compound.",
          briefing: "Sharp-tongued and fiercely protective of those she loved, adult Natalie refused to let the survivors bury Travis's death as a suicide.",
          intelLabel: "PRESENT DRIVE",
          intelValue: "Investigating Travis & Camp Green Pine",
        },
      ],
    },
    {
      id: "lottie-matthews",
      image: "images/yellowjackets/lottie-matthews.jpg",
      imagePos: "center top",
      iconKey: "honey",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER",
      title: "LOTTIE MATTHEWS",
      subtitle: "Oracle of the Woods // Camp Green Pine Founder",
      era: "BOTH ERAS",
      status: "INSTITUTIONALIZED / DEVOTED",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "1996 – PRESENT // SUNSHINE HONEY",
      chronologyOrder: 4,
      summary: "After her medication ran out in the Rockies, Lottie's visions became the spiritual foundation of the survivors' rituals—a devotion she later rebuilt as the Sunshine Honey wellness community.",
      briefing: "Whether channeling something real in the woods or suffering from untreated visions, Lottie's 'It wants blood' philosophy transformed survival into ritual—and reunited the adult survivors 25 years later.",
      intelLabel: "KEY FACILITY",
      intelValue: "Camp Green Pine (Sunshine Honey)",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["wilderness-symbol", "doomcoming", "queen-of-hearts"],
      lens: [
        {
          "label": "ORACLE",
          "title": "NO MEDICATION",
          "value": "Loxapine supply exhaustion in 1996 unlocked visions of blood and antlers.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "SANCTUARY",
          "title": "CAMP GREEN PINE",
          "value": "Founded the Sunshine Honey intentional community over buried wilderness guilt.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "DOCTRINE",
          "title": "IT WANTS BLOOD",
          "value": "Preached that the Wilderness rewards offerings and chooses who survives.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "SUCCESSION",
          "title": "PASSING THE MANTLE",
          "value": "Crowned Natalie as leader after surviving the brutal second-winter beating.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      variants: [
        {
          id: "1996",
          label: "1996",
          eraMatch: "1996 WILDERNESS",
          minSeason: 1,
          image: "images/yellowjackets/lottie-matthews.jpg",
          imagePos: "center top",
          subtitle: "1996 // Oracle of the Woods",
          status: "VISIONARY",
          summary: "After her medication ran out in the Rockies, Lottie's visions became the spiritual foundation of the survivors' rituals.",
          briefing: "From speaking French during the cabin seance to surviving winter frostbite, teen Lottie's 'It wants blood' philosophy transformed survival into devotion.",
          intelLabel: "1996 ROLE",
          intelValue: "Spiritual Conduit & Seance Oracle",
        },
        {
          id: "present",
          label: "PRESENT",
          eraMatch: "PRESENT DAY",
          minSeason: 2,
          image: "images/yellowjackets/lottie-adult.jpg",
          imagePos: "center top",
          subtitle: "Present Day // Camp Green Pine Founder",
          status: "DEVOTED / UNSTABLE",
          summary: "Rebuilt the Wilderness rituals as the Sunshine Honey wellness community—reuniting the adult survivors 25 years later.",
          briefing: "Believing the Wilderness was awakening again after Travis's death, adult Lottie welcomed Natalie, Shauna, Taissa, Van, and Misty back into a deadly Queen of Hearts draw.",
          intelLabel: "PRESENT FACILITY",
          intelValue: "Camp Green Pine (Sunshine Honey)",
        },
      ],
    },
    {
      id: "doomcoming",
      image: "images/yellowjackets/doomcoming.jpg",
      iconKey: "fire",
      type: "event",
      categoryLabel: "TIMELINE EVENT // 1996",
      title: "DOOMCOMING",
      subtitle: "Shroom-Spiked Feast & First Ritual",
      era: "1996 WILDERNESS",
      status: "TURNING POINT",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "AUTUMN 1996 // BEFORE THE SNOW",
      chronologyOrder: 3,
      summary: "What began as a makeshift homecoming dance before winter turned feral when Misty's mushroom stew took hold—culminating in Jackie's fatal exile into the first snow.",
      briefing: "Doomcoming shattered the last remnants of high-school civilization. By the next morning, Jackie Taylor froze to death outside the cabin, marking the irreversible descent into the winter cannibalism era.",
      intelLabel: "AFTERMATH",
      intelValue: "Loss of Jackie // Onset of Deep Winter",
      appearances: ["Season 1 (E09–E10)"],
      connections: ["misty-quigley", "lottie-matthews", "the-cabin", "jackie-taylor"],
      lens: [
        {
          label: "TOXICANT",
          title: "FORAGED MUSHROOM STEW",
          value: "Misty's spiked broth unleashed collective hallucination and feral pack behavior.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "FRACTURE",
          title: "JACKIE'S EXILE",
          value: "A bitter clash with Shauna drove the team captain outside into the first snowfall.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "OMEN",
          title: "THE BEAR'S HEART",
          value: "Lottie laid a slain bear's heart at the altar, sealing the group's turn to ritual.",
          accent: "emerald",
          minSeason: 1,
        },
      ],
    },
    {
      id: "the-cabin",
      image: "images/yellowjackets/the-cabin.jpg",
      imagePos: "center center",
      iconKey: "cabin",
      type: "mystery",
      categoryLabel: "MYSTERY & SYMBOL",
      title: "THE WILDERNESS CABIN",
      subtitle: "Dead Hunter's Shelter // Burned to Ash",
      era: "1996 WILDERNESS",
      status: "DESTROYED BY FIRE",
      accent: "crimson",
      minSeason: 2,
      timelineDate: "1996 – WINTER 1997 // ASHES",
      chronologyOrder: 6,
      summary: "The decaying log cabin that sheltered the team through their first winter—home to a skeletal hunter in the attic and mysterious whispers—before burning to the ground.",
      briefing: "With the cabin reduced to smoking embers in the dead of winter, the teen Yellowjackets were left exposed to the elements with only Ben's possible involvement and their makeshift shelters.",
      intelLabel: "MYSTERY THREAD",
      intelValue: "Who Locked the Doors & Started the Fire?",
      appearances: ["Season 1", "Season 2", "Season 3"],
      connections: ["wilderness-symbol", "doomcoming", "antler-queen", "coach-ben-scott"],
      lens: [
        {
          label: "RELIC",
          title: "THE ATTIC SKELETON",
          value: "Housed a long-dead French-speaking hunter, a rifle, and a single-engine plane.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "CARVING",
          title: "FLOORBOARD SIGIL",
          value: "The Wilderness Symbol was gouged directly beneath the attic's ritual circle.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "ARSENIC ASH",
          title: "WINTER CONFLAGRATION",
          value: "Burned to the ground with the doors jammed shut, forcing the camp into the snow.",
          accent: "crimson",
          minSeason: 2,
        },
      ],
    },
    {
      id: "queen-of-hearts",
      image: "images/yellowjackets/queen-of-hearts.jpg",
      iconKey: "queen",
      type: "event",
      categoryLabel: "MYSTERY & SYMBOL",
      title: "THE QUEEN OF HEARTS DRAW",
      subtitle: "The Card Ritual // No-Eyed Deck",
      era: "BOTH ERAS",
      status: "ACTIVE RITUAL",
      accent: "crimson",
      minSeason: 2,
      timelineDate: "WINTER 1997 & PRESENT DAY",
      chronologyOrder: 7,
      summary: "When starvation peaked, the survivors drew from a deck missing its queens—except one. Whoever pulled the Queen of Hearts became the hunted sacrifice.",
      briefing: "First triggered in 1997 and resurrected 25 years later at Lottie's compound, the Queen of Hearts ritual binds the survivors in a blood pact that still demands tribute.",
      intelLabel: "RITUAL RULE",
      intelValue: "Draw the Queen, Run for Your Life",
      appearances: ["Season 2", "Season 3", "Season 4"],
      connections: ["shauna-shipman", "natalie-scatorccio", "antler-queen", "travis-martinez"],
      lens: [
        {
          label: "DECK",
          title: "NO-EYED QUEENS",
          value: "Javi's scavenged playing cards lacked every queen except the fatal Queen of Hearts.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "PRECEDENT",
          title: "THE FROZEN LAKE",
          value: "Natalie drew first in 1997, but Javi fell through the ice to satisfy the hunt.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "RESURRECTION",
          title: "CAMP GREEN PINE DRAW",
          value: "Adult survivors revived the draw 25 years later, claiming Natalie's life in the dark.",
          accent: "emerald",
          minSeason: 2,
        },
      ],
    },
    {
      id: "antler-queen",
      image: "images/yellowjackets/antler-queen.jpg",
      iconKey: "antler",
      type: "mystery",
      categoryLabel: "MYSTERY & SYMBOL",
      title: "THE ANTLER QUEEN",
      subtitle: "Veiled Sovereign of the Pit Ritual",
      era: "1996 WILDERNESS",
      status: "MYSTERY DEEPENS",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "SECOND WINTER // THE PIT",
      chronologyOrder: 8,
      summary: "Seen in the series' opening flash-forward: a towering, veiled figure draped in antlers and woven hair presiding over a ceremonial feast in the snow.",
      briefing: "As the second winter approaches and the group splinters after the cabin fire, the identity of the Antler Queen—and how many hunts occurred before rescue—remains the dark heart of the 1996 timeline.",
      intelLabel: "KEY QUESTION",
      intelValue: "Who Wears the Veil Before Rescue Arrives?",
      appearances: ["Pilot (S01E01)", "Season 2", "Season 3", "Season 4"],
      connections: ["natalie-scatorccio", "queen-of-hearts", "the-cabin"],
      lens: [
        {
          "label": "RITUAL GARB",
          "title": "SHROUD & ANTLERS",
          "value": "Veiled ceremonial mantle woven with hair and crowned by stag antlers.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "LAW OF THE WOODS",
          "title": "THE QUEEN OF HEARTS",
          "value": "Whoever draws the marked card is hunted; the Wilderness decides who falls.",
          "accent": "crimson",
          "minSeason": 2
        },
        {
          "label": "CEREMONY",
          "title": "THE PIT FEAST",
          "value": "Presides over the silent winter council at the edge of the spiked pit.",
          "accent": "gold",
          "minSeason": 1
        }
      ],
    },
    {
      id: "van-palmer",
      image: "images/yellowjackets/van-palmer.jpg",
      imagePos: "center top",
      iconKey: "cassette",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER",
      title: "VANESSA 'VAN' PALMER",
      subtitle: "Storyteller // Video Store Keeper",
      era: "BOTH ERAS",
      status: "DEFYING THE ODDS",
      accent: "gold",
      minSeason: 2,
      timelineDate: "1996 – PRESENT // OHIO & NJ",
      chronologyOrder: 6,
      summary: "Scarred by wolves in 1996 yet miraculously surviving fire and snow, Van kept the team's spirits alive with 90s movie recaps before reuniting with Taissa in the present.",
      briefing: "Convinced the Wilderness spared her for a reason, Van's devotion to Taissa—and her quiet belief in the pact—makes her a pivotal bridge between skepticism and faith.",
      intelLabel: "KEY ARTIFACT",
      intelValue: "90s VHS Archives & Wolf-Scarred Luck",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["taissa-turner", "man-with-no-eyes"],
      lens: [
        {
          label: "SURVIVAL",
          title: "CHEATING DEATH",
          value: "Survived burning wreckage, a wolf mauling, and a near-cremation in 1996.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "MORALE",
          title: "90S VHS KEEPER",
          value: "Preserved sanity in the cabin through movie recaps and later ran a retro video shop.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "BELIEF",
          title: "DEBT TO THE WOODS",
          value: "Facing terminal illness, she suspects the Wilderness trades lives for survival.",
          accent: "emerald",
          minSeason: 2,
        },
      ],
      variants: [
        {
          id: "1996",
          label: "1996",
          eraMatch: "1996 WILDERNESS",
          minSeason: 1,
          image: "images/yellowjackets/van-palmer.jpg",
          imagePos: "center top",
          subtitle: "1996 // Keeper of Stories",
          status: "SCARRED SURVIVOR",
          summary: "Scarred by wolves yet miraculously surviving fire and snow, teen Van kept the team's spirits alive with 90s movie recaps.",
          briefing: "After cheating death twice in 1996, Van became one of Lottie's earliest believers while quietly helping Taissa navigate her sleepwalking fugues.",
          intelLabel: "1996 TRAIT",
          intelValue: "Wolf-Scarred & Uncanny Survival Luck",
        },
        {
          id: "present",
          label: "PRESENT",
          eraMatch: "PRESENT DAY",
          minSeason: 2,
          image: "images/yellowjackets/van-adult.jpg",
          imagePos: "center top",
          subtitle: "Present Day // Video Store Keeper",
          status: "DEFYING THE ODDS",
          summary: "Running a retro VHS shop in Ohio until Taissa arrived on her doorstep—pulling Van back into the Wilderness pact.",
          briefing: "Facing a terminal diagnosis in adulthood, Van's renewed bond with Taissa—and the sudden twist at Lottie's compound—reignited her belief that the Wilderness still trades in lives.",
          intelLabel: "PRESENT ARTIFACT",
          intelValue: "90s VHS Shop & Unfinished Pact",
        },
      ],
    },
    {
      id: "man-with-no-eyes",
      image: "images/yellowjackets/man-with-no-eyes.jpg",
      iconKey: "eye",
      type: "mystery",
      categoryLabel: "MYSTERY & SYMBOL",
      title: "THE MAN WITH NO EYES",
      subtitle: "Apparition Tied to Taissa's Bloodline",
      era: "BOTH ERAS",
      status: "HAUNTING",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "CHILDHOOD – PRESENT",
      chronologyOrder: 4,
      summary: "A hollow-socketed figure first witnessed by Taissa at her grandmother's deathbed—reappearing whenever Other Tai takes the wheel.",
      briefing: "Unlike the Wilderness Symbol, The Man With No Eyes predates the 1996 crash, hinting that whatever dark force stalks Taissa may have followed her into the Rockies rather than starting there.",
      intelLabel: "OCCURRENCE",
      intelValue: "Mirrors, Trees & Sleepwalking Episodes",
      appearances: ["Season 1", "Season 2", "Season 3"],
      connections: ["taissa-turner", "van-palmer"],
      lens: [
        {
          label: "ORIGIN",
          title: "GRANDMOTHER'S DEATHBED",
          value: "First appeared in a mirror during Taissa's childhood, long before Flight 2525.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "TRIGGER",
          title: "OTHER TAI EMERGENCE",
          value: "Manifests in reflections and tree lines whenever Taissa dissociates.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "SUBCONSCIOUS",
          title: "ICE CREAM COMMERCIAL",
          value: "Linked to a forgotten childhood broadcast that shaped Taissa's deepest terror.",
          accent: "gold",
          minSeason: 3,
        },
      ],
    },
    {
      id: "jackie-taylor",
      image: "images/yellowjackets/jackie-taylor.jpg",
      imagePos: "center 12%",
      iconKey: "queen",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER // FALLEN",
      title: "JACKIE TAYLOR",
      subtitle: "Wiskayok team captain",
      era: "1996 WILDERNESS",
      status: "WITH THE TEAM",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "1996 // BEFORE THE CRASH",
      chronologyOrder: 2,
      summary: "Jackie is the team's captain and Shauna's closest friend.",
      briefing: "In the wilderness, the expectations that made her a leader at school begin to clash with the demands of survival.",
      intelLabel: "KEY ARTIFACT",
      intelValue: "Heart necklace and uniform No. 9",
      appearances: ["Season 1", "Season 2", "Season 3"],
      connections: ["shauna-shipman", "doomcoming", "flight-2525-crash"],
      lens: [
        {
          label: "ROLE",
          title: "WISKAYOK CAPTAIN",
          value: "Led the Yellowjackets to nationals before losing all authority in the woods.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "RELIC",
          title: "THE HEART NECKLACE",
          value: "Passed from Jackie to Shauna and later placed on those chosen for the hunt.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "TURNING POINT",
          title: "THE MEAT SHED",
          value: "Her frozen body became the survivors' first taboo threshold into winter cannibalism.",
          accent: "emerald",
          minSeason: 2,
        },
      ],
    },
    {
      id: "coach-ben-scott",
      image: "images/yellowjackets/coach-ben-scott.jpg",
      imagePos: "center 12%",
      iconKey: "cabin",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER // DISSENTER",
      title: "COACH BEN SCOTT",
      subtitle: "Assistant Coach // Lone Holdout",
      era: "1996 WILDERNESS",
      status: "CAPTIVE / ON TRIAL",
      accent: "gold",
      minSeason: 1,
      timelineDate: "1996 – 1997 // SUBTERRANEAN CAVE",
      chronologyOrder: 5,
      summary: "The only adult to survive the Flight 2525 crash after Misty amputated his crushed leg, Ben refused to join the cannibalistic rituals and vanished into hidden caves.",
      briefing: "Horrified by the teens' descent after Jackie's pyre and Javi's death, Coach Ben sought refuge in the subterranean root-hollow where Javi had survived—only to become the prime suspect when the cabin burned.",
      intelLabel: "SANCTUARY",
      intelValue: "Subterranean Root Cave & Crutches",
      appearances: ["Season 1", "Season 2", "Season 3"],
      connections: ["flight-2525-crash", "the-cabin", "misty-quigley"],
      lens: [
        {
          label: "INJURY",
          title: "DAY ONE AMPUTATION",
          value: "Lost his lower leg in the crash, leaving him dependent on Misty's care and crutches.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "REFUSAL",
          title: "REJECTED THE FEAST",
          value: "Stood as the sole survivor who refused to partake in the winter cannibalism.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "RECKONING",
          title: "THE WILDERNESS TRIAL",
          value: "Captured from the caves and tried by the teens for the cabin fire.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "travis-martinez",
      image: "images/yellowjackets/travis-martinez.jpg",
      imagePos: "center 12%",
      iconKey: "antler",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER // FALLEN",
      title: "TRAVIS MARTINEZ",
      subtitle: "Coach Martinez’s son",
      era: "BOTH ERAS",
      status: "ON RECORD",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "1996 // THE CRASH",
      chronologyOrder: 4,
      summary: "Travis is traveling with his father and younger brother when the team's plane goes down.",
      briefing: "In the wilderness, he and Natalie take on hunting as a way to help feed the group.",
      intelLabel: "FINAL MESSAGE",
      intelValue: "Hunting with Natalie",
      appearances: ["Season 1", "Season 2", "Season 3"],
      connections: ["natalie-scatorccio", "lottie-matthews", "queen-of-hearts", "wilderness-symbol"],
      lens: [
        {
          label: "1996 BOND",
          title: "THE CABIN RIFLE",
          value: "Partnered with Natalie to track deer and keep the starving camp alive.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "GUILT",
          title: "LOSS OF JAVI",
          value: "Witnessed his younger brother freeze in the lake during the first Queen of Hearts hunt.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "PRESENT MYSTERY",
          title: "WAX CANDLES & CRANE",
          value: "Died suspended beneath the Wilderness Symbol while trying to contact the other side.",
          accent: "gold",
          minSeason: 1,
        },
      ],
    },
    {
      id: "callie-sadecki",
      image: "images/yellowjackets/yellowjackets-title.jpg",
      imagePos: "center center",
      iconKey: "journal",
      type: "survivor",
      categoryLabel: "SURVIVOR DOSSIER // NEXT GENERATION",
      title: "CALLIE SADECKI",
      subtitle: "Shauna's Daughter // Inheritor of Secrets",
      era: "PRESENT DAY",
      status: "DRAWN INTO THE PACT",
      accent: "crimson",
      minSeason: 2,
      timelineDate: "PRESENT DAY // WISKAYOK",
      chronologyOrder: 9,
      summary: "Sharp, rebellious, and unafraid of her mother's dark past, Callie pieces together Shauna's hidden life—from Adam Martin's murder to Lottie's fascination with her bloodline.",
      briefing: "While Shauna tried to shield her from the Rockies, Callie's curiosity led her straight into the survivors' orbit—earning Lottie's reverence and discovering the truth behind the Wilderness pact.",
      intelLabel: "INHERITANCE",
      intelValue: "Jackie's Heart Necklace & Shauna's Journals",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["shauna-shipman", "lottie-matthews", "queen-of-hearts"],
      lens: [
        {
          label: "INVESTIGATION",
          title: "BURNING THE EVIDENCE",
          value: "Uncovered Shauna's affair and helped cover up Adam Martin's murder.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "RECOGNITION",
          title: "LOTTIE'S FASCINATION",
          value: "Drawn into Lottie's circle as the Wilderness's power seemed to echo in her.",
          accent: "emerald",
          minSeason: 3,
        },
        {
          label: "RECKONING",
          title: "UNSEALED TAPES",
          value: "Intercepts physical evidence from 1996 that threatens the survivors' lifelong silence.",
          accent: "gold",
          minSeason: 3,
        },
      ],
    },
  ],
  seasons: [
    {
      "season": 1,
      overview: {"synopsis":"A plane crash strands a soccer team in the wilderness. Decades later, the survivors face renewed scrutiny.","trailer":"https://www.paramountplus.com/shows/video/EjIxrNnh7LO5n_LKIDZvU9hzP521IJ8O/"},
      "title": "Season 1",
      "episodes": [
        {
          "episode": 1,
          "title": "Pilot",
          "airdate": "2021-11-14",
          "summary": "In 1996, the Wiskayok Yellowjackets board Flight 2525 for nationals before crashing in the Canadian Rockies. Twenty-five years later, the adult survivors guard their secrets while a veiled Antler Queen presides over a winter ritual.",
          "dossiers": [
            "flight-2525-crash",
            "shauna-shipman",
            "antler-queen",
            "misty-quigley"
          ]
        },
        {
          "episode": 2,
          "title": "F Sharp",
          "airdate": "2021-11-21",
          "summary": "Among the smoldering wreckage, Misty secretly smashes the plane's emergency transponder to stay indispensable. In the present, Shauna's suburban routine fractures as blackmail threats surface.",
          "dossiers": [
            "flight-2525-crash",
            "misty-quigley",
            "shauna-shipman"
          ]
        },
        {
          "episode": 3,
          "title": "The Dollhouse",
          "airdate": "2021-11-28",
          "summary": "Seeking water and shelter, the teens discover an abandoned cabin haunted by dead remains and carved symbols. In New Jersey, Taissa faces a smear campaign while Shauna's affair deepens.",
          "dossiers": [
            "the-cabin",
            "wilderness-symbol",
            "taissa-turner",
            "shauna-shipman"
          ]
        },
        {
          "episode": 4,
          "title": "Bear Down",
          "airdate": "2021-12-05",
          "summary": "Natalie and Travis hunt with the cabin rifle to feed the starving camp. In the present, Taissa courts wealthy donors while Natalie confronts ghosts from her past.",
          "dossiers": [
            "the-cabin",
            "natalie-scatorccio",
            "taissa-turner"
          ]
        },
        {
          "episode": 5,
          "title": "Blood Hive",
          "airdate": "2021-12-12",
          "summary": "A makeshift seance in the cabin turns terrifying when Lottie channels a French-speaking presence. On Halloween night, the adult survivors trace the origins of the blackmail postcards.",
          "dossiers": [
            "lottie-matthews",
            "the-cabin",
            "wilderness-symbol",
            "shauna-shipman"
          ]
        },
        {
          "episode": 6,
          "title": "Saints",
          "airdate": "2021-12-19",
          "summary": "Shauna attempts a desperate secret in the woods as Lottie's visions intensify after her baptism. In the present, Misty traps an inquisitive investigator in her basement.",
          "dossiers": [
            "shauna-shipman",
            "lottie-matthews",
            "misty-quigley"
          ]
        },
        {
          "episode": 7,
          "title": "No Compass",
          "airdate": "2021-12-26",
          "summary": "Taissa leads a perilous expedition south for help until wolves ambush the camp at night, mauling Van. Adult survivors stake out the blackmail drop.",
          "dossiers": [
            "taissa-turner",
            "van-palmer",
            "man-with-no-eyes"
          ]
        },
        {
          "episode": 8,
          "title": "Flight of the Bumblebee",
          "airdate": "2022-01-02",
          "summary": "After surviving the wolf attack, Van embraces Lottie's growing spiritual influence while Laura Lee takes flight in the cabin plane with fatal consequences. Shauna uncovers Adam Martin's studio.",
          "dossiers": [
            "van-palmer",
            "lottie-matthews",
            "the-cabin",
            "shauna-shipman"
          ]
        },
        {
          "episode": 9,
          "title": "Doomcoming",
          "airdate": "2022-01-09",
          "summary": "On the brink of winter, the teens celebrate Doomcoming with fermented berries and Misty's spiked mushroom stew, unleashing a primal hunt. Shauna spirals into paranoia in the present.",
          "dossiers": [
            "doomcoming",
            "misty-quigley",
            "lottie-matthews",
            "shauna-shipman"
          ]
        },
        {
          "episode": 10,
          "title": "Sic Transit Gloria Mundi",
          "airdate": "2022-01-16",
          "summary": "Jackie freezes to death outside the cabin after the Doomcoming rift, while Lottie lays a bear's heart at the altar. At the 25-year reunion, the survivors cover up Adam's murder as Natalie is abducted.",
          "dossiers": [
            "doomcoming",
            "jackie-taylor",
            "lottie-matthews",
            "natalie-scatorccio"
          ]
        }
      ]
    },
    {
      "season": 2,
      overview: {"synopsis":"Winter closes in as the team struggles to survive. In the present, old secrets strain the lives the survivors have built.","trailer":"https://www.paramountplus.com/shows/video/67i9pdjP5Xo0skRjcZ_9PPqAwrmst8Lf/"},
      "title": "Season 2",
      "episodes": [
        {
          "episode": 1,
          "title": "Friends, Romans, Countrymen",
          "airdate": "2023-03-24",
          "summary": "Two months into brutal winter, Shauna converses with Jackie's frozen corpse in the meat shed while Lottie's followers grow bolder. Adult Natalie awakens at Lottie's Sunshine Honey compound.",
          "dossiers": [
            "shauna-shipman",
            "jackie-taylor",
            "lottie-matthews",
            "natalie-scatorccio"
          ]
        },
        {
          "episode": 2,
          "title": "Edible Complex",
          "airdate": "2023-03-31",
          "summary": "Starvation drives the teens to cross an irreversible line after Jackie's pyre burns. In the present, Taissa's sleepwalking fugues worsen as Callie edges closer to the truth.",
          "dossiers": [
            "shauna-shipman",
            "taissa-turner",
            "man-with-no-eyes"
          ]
        },
        {
          "episode": 3,
          "title": "Digestif",
          "airdate": "2023-04-07",
          "summary": "Reeling from their feast, the teens face a gruesome omen of dead birds falling onto the cabin roof. Natalie investigates Lottie's compound while Taissa flees toward an old flame.",
          "dossiers": [
            "the-cabin",
            "lottie-matthews",
            "natalie-scatorccio",
            "taissa-turner"
          ]
        },
        {
          "episode": 4,
          "title": "Old Wounds",
          "airdate": "2023-04-14",
          "summary": "Taissa hitchhikes to Ohio and reunites with Van Palmer, while Misty teams up with fellow Citizen Detective Walter Tattersall to track down Natalie.",
          "dossiers": [
            "taissa-turner",
            "van-palmer",
            "misty-quigley",
            "natalie-scatorccio"
          ]
        },
        {
          "episode": 5,
          "title": "Two Truths and a Lie",
          "airdate": "2023-04-21",
          "summary": "Shauna goes into labor during a raging blizzard as the cabin descends into panic. In the present, Misty and Walter reach Camp Green Pine while Natalie confronts Lottie's memories.",
          "dossiers": [
            "shauna-shipman",
            "the-cabin",
            "misty-quigley",
            "lottie-matthews"
          ]
        },
        {
          "episode": 6,
          "title": "Qui",
          "airdate": "2023-05-05",
          "summary": "Trapped indoors by snow, Shauna endures a harrowing stillbirth and hallucinates a devastating loss. The adult survivors gather at Lottie's wellness compound for the first time in decades.",
          "dossiers": [
            "shauna-shipman",
            "lottie-matthews",
            "van-palmer",
            "taissa-turner"
          ]
        },
        {
          "episode": 7,
          "title": "Burial",
          "airdate": "2023-05-12",
          "summary": "Shauna unleashes her grief on Lottie in the cabin, leaving Lottie battered and bedridden. At the compound, the adult survivors confront their buried trauma through confession.",
          "dossiers": [
            "shauna-shipman",
            "lottie-matthews",
            "misty-quigley",
            "natalie-scatorccio"
          ]
        },
        {
          "episode": 8,
          "title": "It Chooses",
          "airdate": "2023-05-19",
          "summary": "With Lottie near death, the teens institute the Queen of Hearts card draw to choose a sacrifice, leading to Javi's drowning in the frozen lake. The adults prepare to draw cards again.",
          "dossiers": [
            "queen-of-hearts",
            "lottie-matthews",
            "natalie-scatorccio"
          ]
        },
        {
          "episode": 9,
          "title": "Storytelling",
          "airdate": "2023-05-26",
          "summary": "Lottie crowns Natalie as the new leader of the 1996 survivors just before the cabin burns to the ground. In the present, a lethal ritual at Camp Green Pine claims Natalie's life.",
          "dossiers": [
            "natalie-scatorccio",
            "the-cabin",
            "queen-of-hearts",
            "misty-quigley"
          ]
        }
      ]
    },
    {
      "season": 3,
      overview: {"synopsis":"The team faces new choices in the wilderness while the survivors contend with the past in the present.","trailer":"https://www.youtube.com/watch?v=x8FUUxj6yOA"},
      "title": "Season 3",
      "episodes": [
        {
          "episode": 1,
          "title": "It Girl",
          "airdate": "2025-02-14",
          "summary": "Spring thaws the Rockies as the teens rebuild a makeshift village under Natalie's leadership, though Shauna's resentment simmers. In the present, the survivors mourn Natalie's death.",
          "dossiers": [
            "natalie-scatorccio",
            "shauna-shipman",
            "misty-quigley",
            "van-palmer"
          ]
        },
        {
          "episode": 2,
          "title": "Dislocation",
          "airdate": "2025-02-14",
          "summary": "The teens search for a missing comrade amid strange subterranean caves and hallucinogenic gas. Shauna's hostility fractures her household as Misty spiral-searches for answers.",
          "dossiers": [
            "shauna-shipman",
            "misty-quigley",
            "lottie-matthews"
          ]
        },
        {
          "episode": 3,
          "title": "Them's the Brakes",
          "airdate": "2025-02-21",
          "summary": "A returning captive sparks fierce division over justice in the wilderness camp. Lottie's sudden connection with Callie opens doors to Shauna's hidden past.",
          "dossiers": [
            "shauna-shipman",
            "lottie-matthews",
            "callie-sadecki",
            "coach-ben-scott"
          ]
        },
        {
          "episode": 4,
          "title": "12 Angry Girls and 1 Drunk Travis",
          "airdate": "2025-02-28",
          "summary": "The teens stage a tense wilderness trial built on suspicion and fear. In the present, Shauna confronts escalating paranoia while Taissa and Van test fate.",
          "dossiers": [
            "shauna-shipman",
            "coach-ben-scott",
            "travis-martinez",
            "natalie-scatorccio"
          ]
        },
        {
          "episode": 5,
          "title": "Did Tai Do That?",
          "airdate": "2025-03-07",
          "summary": "Mercy and cruelty collide as the teens face an agonizing execution in camp. In the present, Misty investigates a suspicious death while Shauna seeks an unlikely ally.",
          "dossiers": [
            "misty-quigley",
            "shauna-shipman",
            "lottie-matthews"
          ]
        },
        {
          "episode": 6,
          "title": "Thanksgiving (Canada)",
          "airdate": "2025-03-14",
          "summary": "Factions harden in the woods as survival instincts turn inward. Misty uncovers an incriminating clue while Shauna's family uncovers deeper layers of her deception.",
          "dossiers": [
            "misty-quigley",
            "shauna-shipman",
            "taissa-turner"
          ]
        },
        {
          "episode": 7,
          "title": "Croak",
          "airdate": "2025-03-21",
          "summary": "Unexpected outsiders stumble upon the teens' wilderness settlement, shattering their isolation. Misty closes in on a fresh suspect as Taissa's dark half resurfaces.",
          "dossiers": [
            "taissa-turner",
            "man-with-no-eyes",
            "misty-quigley",
            "shauna-shipman"
          ]
        },
        {
          "episode": 8,
          "title": "A Normal, Boring Life",
          "airdate": "2025-03-28",
          "summary": "A chance at rescue divides the teens between returning home and protecting what they did. In the present, the reappearance of an old teammate sends Shauna spiraling.",
          "dossiers": [
            "shauna-shipman",
            "natalie-scatorccio",
            "van-palmer"
          ]
        },
        {
          "episode": 9,
          "title": "How the Story Ends",
          "airdate": "2025-04-04",
          "summary": "Spring rituals culminate in violent reckoning as loyalties snap in the Rockies. Shauna confronts a dangerous loose end while Misty uncovers buried evidence.",
          "dossiers": [
            "shauna-shipman",
            "misty-quigley",
            "queen-of-hearts"
          ]
        },
        {
          "episode": 10,
          "title": "Full Circle",
          "airdate": "2025-04-11",
          "summary": "Bloody alliances seal the fate of the 1996 camp as Shauna claims command and Natalie reaches for a high-altitude radio signal. In the present, sacrifice leaves the survivors forever altered.",
          "dossiers": [
            "shauna-shipman",
            "natalie-scatorccio",
            "antler-queen",
            "queen-of-hearts"
          ]
        }
      ]
    },
    {
      "season": 4,
      overview: {"synopsis":"Two timelines converge as the team and the adult survivors face the consequences of their choices.","trailer":"https://www.youtube.com/watch?v=zDFHivyECDU"},
      "title": "Season 4",
      "episodes": [
        {
          "episode": 1,
          "title": "Hivemind",
          "airdate": "2026-11-20",
          "summary": "Everyone who survived returns from the Rockies, yet not everyone comes back whole. Both timelines collide as the survivors face an unforgiving reckoning over what happened in the woods.",
          "dossiers": [
            "shauna-shipman",
            "taissa-turner",
            "misty-quigley",
            "natalie-scatorccio"
          ]
        },
        {
          "episode": 2,
          "title": "Human Interest",
          "airdate": "2026-11-27",
          "summary": "Natalie's return from the mountain ridge offers no easy salvation, especially for Shauna. Shifting leadership and mounting scrutiny close in on the survivors.",
          "dossiers": [
            "natalie-scatorccio",
            "shauna-shipman",
            "taissa-turner"
          ]
        },
        {
          "episode": 3,
          "title": "She's Made of Iron, Sir",
          "airdate": "2026-12-04",
          "summary": "A solemn memorial for the fallen of Flight 2525 masks simmering guilt. Taissa uncovers physical media tied to the past as Callie questions her mother's legacy.",
          "dossiers": [
            "flight-2525-crash",
            "taissa-turner",
            "shauna-shipman"
          ]
        },
        {
          "episode": 4,
          "title": "Burnout",
          "airdate": "2026-12-11",
          "summary": "Tensions boil over in Wiskayok as Misty navigates a charged gathering and Natalie struggles to outrun the ghosts of the Wilderness.",
          "dossiers": [
            "misty-quigley",
            "natalie-scatorccio",
            "shauna-shipman"
          ]
        },
        {
          "episode": 5,
          "title": "Feed on the Weak",
          "airdate": "2026-12-18",
          "summary": "Returning to the halls of Wiskayok High forces the survivors to confront the trauma they carried home. Misty seeks new allies while old fractures widen.",
          "dossiers": [
            "misty-quigley",
            "shauna-shipman",
            "taissa-turner"
          ]
        },
        {
          "episode": 6,
          "title": "Other Ty",
          "airdate": "2026-12-25",
          "summary": "Taissa's political ambitions collide with Other Tai's resurgence as Van's memory lingers. Neighborhood scrutiny forces Shauna to adapt under pressure.",
          "dossiers": [
            "taissa-turner",
            "van-palmer",
            "man-with-no-eyes",
            "shauna-shipman"
          ]
        },
        {
          "episode": 7,
          "title": "Oops! All Berries",
          "airdate": "2027-01-01",
          "summary": "A fresh start puts buried confessions back on the table. Shauna and Taissa reckon with old oaths while Misty faces a pivotal revelation.",
          "dossiers": [
            "shauna-shipman",
            "taissa-turner",
            "misty-quigley"
          ]
        },
        {
          "episode": 8,
          "title": "TBA",
          "airdate": "2027-01-08",
          "summary": "Classified final-season transmission; wilderness and present-day intelligence remains sealed until broadcast.",
          "dossiers": [
            "shauna-shipman",
            "antler-queen"
          ]
        },
        {
          "episode": 9,
          "title": "TBA",
          "airdate": "2027-01-15",
          "summary": "Classified final-season transmission; wilderness and present-day intelligence remains sealed until broadcast.",
          "dossiers": [
            "taissa-turner",
            "queen-of-hearts"
          ]
        },
        {
          "episode": 10,
          "title": "TBA",
          "airdate": "2027-01-22",
          "summary": "Classified final-season transmission; final reckoning of the Flight 2525 survivors remains sealed until broadcast.",
          "dossiers": [
            "shauna-shipman",
            "flight-2525-crash",
            "antler-queen"
          ]
        }
      ]
    }
  ],
  credits: {
    "creators": [
      {
        "personId": "ashley-lyle",
        "role": "Creator & Co-Showrunner"
      },
      {
        "personId": "bart-nickerson",
        "role": "Creator & Co-Showrunner"
      }
    ],
    "directors": [
      {
        "personId": "karyn-kusama",
        "role": "Director"
      },
      {
        "personId": "bart-nickerson",
        "role": "Director"
      },
      {
        "personId": "jamie-travis",
        "role": "Director"
      },
      {
        "personId": "eva-sorhaug",
        "role": "Director"
      }
    ],
    "writers": [
      {
        "personId": "ashley-lyle",
        "role": "Writer"
      },
      {
        "personId": "bart-nickerson",
        "role": "Writer"
      },
      {
        "personId": "jonathan-lisco",
        "role": "Writer"
      },
      {
        "personId": "ameni-rozsa",
        "role": "Writer"
      }
    ],
    "cast": [
      {
        "personId": "melanie-lynskey",
        "character": "Adult Shauna Shipman",
        "dossierId": "shauna-shipman",
        "variantId": "present"
      },
      {
        "personId": "sophie-nelisse",
        "character": "Teen Shauna Shipman",
        "dossierId": "shauna-shipman",
        "variantId": "1996"
      },
      {
        "personId": "tawny-cypress",
        "character": "Adult Taissa Turner",
        "dossierId": "taissa-turner",
        "variantId": "present"
      },
      {
        "personId": "jasmin-savoy-brown",
        "character": "Teen Taissa Turner",
        "dossierId": "taissa-turner",
        "variantId": "1996"
      },
      {
        "personId": "christina-ricci",
        "character": "Adult Misty Quigley",
        "dossierId": "misty-quigley",
        "variantId": "present"
      },
      {
        "personId": "sammi-hanratty",
        "character": "Teen Misty Quigley",
        "dossierId": "misty-quigley",
        "variantId": "1996"
      },
      {
        "personId": "juliette-lewis",
        "character": "Adult Natalie Scatorccio",
        "dossierId": "natalie-scatorccio",
        "variantId": "present"
      },
      {
        "personId": "sophie-thatcher",
        "character": "Teen Natalie Scatorccio",
        "dossierId": "natalie-scatorccio",
        "variantId": "1996"
      },
      {
        "personId": "simone-kessell",
        "character": "Adult Lottie Matthews",
        "dossierId": "lottie-matthews",
        "variantId": "present"
      },
      {
        "personId": "courtney-eaton",
        "character": "Teen Lottie Matthews",
        "dossierId": "lottie-matthews",
        "variantId": "1996"
      },
      {
        "personId": "lauren-ambrose",
        "character": "Adult Vanessa 'Van' Palmer",
        "dossierId": "van-palmer",
        "variantId": "present"
      },
      {
        "personId": "liv-hewson",
        "character": "Teen Vanessa 'Van' Palmer",
        "dossierId": "van-palmer",
        "variantId": "1996"
      },
      {
        "personId": "ella-purnell",
        "character": "Jackie Taylor",
        "dossierId": "jackie-taylor"
      },
      {
        "personId": "steven-krueger",
        "character": "Coach Ben Scott",
        "dossierId": "coach-ben-scott"
      },
      {
        "personId": "kevin-alves",
        "character": "Teen Travis Martinez",
        "dossierId": "travis-martinez"
      },
      {
        "personId": "andres-soto",
        "character": "Adult Travis Martinez",
        "dossierId": "travis-martinez"
      },
      {
        "personId": "sarah-desjardins",
        "character": "Callie Sadecki",
        "dossierId": "callie-sadecki"
      },
      {
        "personId": "warren-kole",
        "character": "Adult Jeff Sadecki"
      }
    ]
  },
};
