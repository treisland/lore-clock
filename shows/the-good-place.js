window.LORE_SHOWS = window.LORE_SHOWS || {};

window.LORE_SHOWS["the-good-place"] = {
  id: "the-good-place",
  medium: "tv",
  mode: "archive",
  archiveBadge: "4 SEASONS",
  archiveStats: {
    status: "SERIES COMPLETE",
    span: "2016 – 2020",
    seasons: "4 SEASONS",
    episodes: "53 EPISODES",
    network: "NBC",
  },
  title: "THE GOOD PLACE",
  titleLeft: "THE GOOD ",
  titleRight: "PLACE",
  badge: "NEIGHBORHOOD 12358W",
  archiveLabel: "AFTERLIFE ACCOUNTING // COMPLETE ARCHIVE",
  statusPill: "WELCOME! EVERYTHING IS FINE // 802 REBOOTS LOGGED",
  eyebrow: "ETHICS, REBOOTS & THE AFTERLIFE POINT SYSTEM",
  subtitle: "Complete Series Archive & Neighborhood 12358W Afterlife Dossier",
  synopsis: "After waking up in a utopian afterlife known as the Good Place, selfish Arizonan Eleanor Shellstrop realizes she was sent there by mistake. Determined to stay, she enlists moral philosophy professor Chidi Anagonye to teach her ethics—unaware that Neighborhood 12358W and its architect Michael harbor far deeper secrets.",
  coverImage: "images/the-good-place/cover.jpg",
  coverPos: "center 55%",
  tags: ["comedy", "fantasy", "philosophy", "afterlife", "completed", "archive"],
  themes: [
    { id: "tgp-good", label: "GOOD PLACE" },
    { id: "tgp-bad", label: "BAD PLACE" },
    { id: "tgp-void", label: "JANET'S VOID" },
  ],
  defaultTheme: "tgp-good",
  phaseLabels: {
    archive: "COMPLETE AFTERLIFE ARCHIVE // 2016–2020",
    arrived: "REWATCH TIME // EVERYTHING IS FINE",
    imminent: "REWATCH APPROACHING // DOT OVER THE I",
    default: "REWATCH COUNTDOWN",
  },
  particleColors: ["#34d399", "#fbbf24", "#a78bfa", "#f97316"],
  categories: [
    { id: "all", label: "ALL DOSSIERS" },
    { id: "human", label: "SOUL SQUAD & HUMANS" },
    { id: "entity", label: "COSMIC BEINGS & BAD PLACE" },
    { id: "realm", label: "REALMS & AFTERLIFE LORE" },
  ],
  icons: {
    cactus: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 46H42L39 56H25L22 46Z" stroke-linejoin="round"/><path d="M32 46V16C32 13 30 11 28 11C26 11 25 13 25 16V46" stroke-linecap="round"/><path d="M32 16C32 13 34 11 36 11C38 11 39 13 39 16V46" stroke-linecap="round"/><path d="M25 32H19C17 32 16 30 16 28V23" stroke-linecap="round"/><path d="M39 28H45C47 28 48 26 48 24V20" stroke-linecap="round"/></svg>`,
    scales: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M32 12V52M20 52H44M14 22H50" stroke-linecap="round"/><path d="M14 22L9 36H19L14 22Z" stroke-linejoin="round"/><path d="M50 22L45 36H55L50 22Z" stroke-linejoin="round"/><circle cx="32" cy="14" r="2.5" fill="currentColor"/></svg>`,
    bowtie: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 20L28 30V34L10 44V20Z" stroke-linejoin="round"/><path d="M54 20L36 30V34L54 44V20Z" stroke-linejoin="round"/><rect x="28" y="27" width="8" height="10" rx="2"/></svg>`,
    flame: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M32 10C32 10 46 22 46 36C46 45 40 54 32 54C24 54 18 45 18 36C18 28 24 22 26 18C26 24 29 26 31 24C32 20 32 10 32 10Z" stroke-linejoin="round"/><path d="M32 54C28 54 25 49 25 44C25 40 28 37 32 34C36 37 39 40 39 44C39 49 36 54 32 54Z" stroke-linejoin="round"/></svg>`,
    froyo: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 36H44L40 54H24L20 36Z" stroke-linejoin="round"/><path d="M22 36C22 30 26 28 32 28C38 28 42 30 42 36" stroke-linecap="round"/><path d="M26 28C26 23 29 20 32 20C35 20 38 23 38 28" stroke-linecap="round"/><path d="M32 20C32 16 35 13 38 12" stroke-linecap="round"/></svg>`,
    infinity: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 36C16 20 28 20 30 34C32 48 44 48 46 32C48 20 40 16 34 26C28 36 22 48 52 38" stroke-linecap="round"/><circle cx="38" cy="14" r="3" fill="currentColor"/></svg>`,
    doorway: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 54V26C18 16 24 10 32 10C40 10 46 16 46 26V54" stroke-linecap="round"/><path d="M12 54H52" stroke-linecap="round"/><path d="M25 54V28C25 22 28 18 32 18C36 18 39 22 39 28V54" stroke-dasharray="3 3"/></svg>`,
  },
  dossiers: [
    {
      id: "eleanor-shellstrop",
      image: "images/the-good-place/eleanor-shellstrop.jpg",
      imagePos: "center 12%",
      iconKey: "cactus",
      type: "human",
      categoryLabel: "SOUL SQUAD // SUBJECT 01",
      title: "ELEANOR SHELLSTROP",
      subtitle: "Arizona Trashbag Turned Moral Leader",
      era: "NEIGHBORHOOD 12358W",
      status: "CASE FILE: SHRIMP & ETHICS",
      accent: "gold",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 1,
      summary: "Selfish former pharmaceutical scammer from Phoenix who wakes up in a heavenly neighborhood by apparent clerical error—and realizes she has to earn her place fast.",
      briefing: "When Eleanor confides in her assigned soulmate Chidi for secret ethics lessons, her sharp survival instincts uncover the deepest truth behind Neighborhood 12358W. Across hundreds of memory wipes and cosmic trials, she becomes the fierce strategic heart of the Soul Squad.",
      intelLabel: "SIGNATURE TRAIT",
      intelValue: "Uncanny BS Detector & Moral Grit",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["chidi-anagonye", "michael", "neighborhood-12358w", "mindy-st-claire"],
      lens: [
        {
          "label": "FILE ERROR",
          "title": "THE ARIZONA ANOMALY",
          "value": "Assigned to Neighborhood 12358W under the mistaken identity of a human rights lawyer.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "BREAKTHROUGH",
          "title": "FORKING SHIRT-BALLS",
          "value": "Deduced that Neighborhood 12358W was actually the Bad Place in disguise.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "LEADERSHIP",
          "title": "ARCHITECT OF THE TEST",
          "value": "Stepped into Michael's shoes to run the four-human afterlife rehabilitation trial.",
          "accent": "emerald",
          "minSeason": 4
        }
      ],
    },
    {
      id: "chidi-anagonye",
      image: "images/the-good-place/chidi-anagonye.jpg",
      imagePos: "center 12%",
      iconKey: "scales",
      type: "human",
      categoryLabel: "SOUL SQUAD // SUBJECT 02",
      title: "CHIDI ANAGONYE",
      subtitle: "Moral Philosophy Professor // Chronic Stomachaches",
      era: "NEIGHBORHOOD 12358W",
      status: "DECISION PARALYSIS RESOLVED",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 2,
      summary: "Brilliant professor of ethics and moral philosophy whose lifelong obsession with Kant, Aristotle, and Scanlon paralyzed every choice he ever made.",
      briefing: "Even choosing almond milk or picking a muffin triggers existential dread for Chidi—making him the ideal torture subject for Neighborhood 12358W. Yet his patient teaching transforms Eleanor, Tahani, Jason, and even an immortal demon into genuinely better beings.",
      intelLabel: "CORE TEXT",
      intelValue: "What We Owe to Each Other (T.M. Scanlon)",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["eleanor-shellstrop", "michael", "jeremy-bearimy", "the-final-door"],
      lens: [
        {
          "label": "AFFLICTION",
          "title": "STOMACHACHE SYNDROME",
          "value": "Chronic indecision over mundane choices paralyzed his mortal life and afterlife.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CURRICULUM",
          "title": "MORAL PHILOSOPHY",
          "value": "Taught Kant, Aristotle, and Scanlon's 'What We Owe to Each Other' to Team Cockroach.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "SYNTHESIS",
          "title": "802 LIFETIMES RESTORED",
          "value": "Integrated all wiped memories to co-design the final afterlife evaluation system.",
          "accent": "crimson",
          "minSeason": 4
        }
      ],
    },
    {
      id: "tahani-al-jamil",
      image: "images/the-good-place/tahani-al-jamil.jpg",
      imagePos: "center 12%",
      iconKey: "froyo",
      type: "human",
      categoryLabel: "SOUL SQUAD // SUBJECT 03",
      title: "TAHANI AL-JAMIL",
      subtitle: "High-Society Philanthropist // Relentless Name-Dropper",
      era: "NEIGHBORHOOD 12358W",
      status: "NEW AFTERLIFE CALLING",
      accent: "gold",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 3,
      summary: "Glamorous British socialite who raised billions for charity on Earth, only to learn that doing good solely to outshine her sister Kamilah earned zero moral credit.",
      briefing: "Behind Tahani's regal posture, towering galas, and endless celebrity anecdotes lies a deep hunger for unconditional approval. Shedding vanity alongside the Soul Squad, she masters empathy, practical craft, and genuine diplomacy across every realm of the afterlife.",
      intelLabel: "MORAL FLAW",
      intelValue: "Corrupt Motivation & Sibling Rivalry",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["jason-mendoza", "eleanor-shellstrop", "neighborhood-12358w", "the-final-door"],
      lens: [
        {
          label: "CORRUPT MOTIVE",
          title: "KAMILAH'S SHADOW",
          value: "Raised billions for charity solely to outshine her sister, earning zero afterlife points.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "RECONCILIATION",
          title: "FORGIVING SISTERHOOD",
          value: "Confronted her parents' favoritism and healed her rift with Kamilah on Earth.",
          accent: "crimson",
          minSeason: 3,
        },
        {
          label: "AFTERLIFE CALLING",
          title: "MASTER ARCHITECT",
          value: "Chose to become an afterlife architect rather than pass through the Final Door.",
          accent: "emerald",
          minSeason: 4,
        },
      ],
    },
    {
      id: "jason-mendoza",
      image: "images/the-good-place/jason-mendoza.jpg",
      imagePos: "center 12%",
      iconKey: "flame",
      type: "human",
      categoryLabel: "SOUL SQUAD // SUBJECT 04",
      title: "JASON MENDOZA",
      subtitle: "Jacksonville Amateur DJ // Fake Monk Jianyu Li",
      era: "NEIGHBORHOOD 12358W",
      status: "BORTLES! // PURE HEART",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 4,
      summary: "Sweet-natured, spectacularly clueless Jacksonville Jaguars superfan forced to impersonate a silent Taiwanese Buddhist monk upon arriving in the neighborhood.",
      briefing: "Armed with a boundless enthusiasm for Molotov cocktails, dance crews, and Blake Bortles, Jason stumbles into profound wisdom by accident. His unwavering loyalty to his friends and his unlikely bond with Janet prove that kindness needs no textbook.",
      intelLabel: "PROBLEM-SOLVING METHOD",
      intelValue: "Throw a Molotov Cocktail (New Problem)",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["janet", "tahani-al-jamil", "eleanor-shellstrop", "the-final-door"],
      lens: [
        {
          label: "ALIAS",
          title: "JIANYU LI",
          value: "Posing as a silent Taiwanese monk kept him from blowing his cover for weeks.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "PHILOSOPHY",
          title: "BORTLES & MOLOTOVS",
          value: "Solved problems with reckless loyalty, Dance Dance Resolution, and explosive enthusiasm.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "TRANSCENDENCE",
          title: "ETERNAL PEACE",
          value: "Became the first Soul Squad member to feel complete after playing Madden with his dad.",
          accent: "emerald",
          minSeason: 4,
        },
      ],
    },
    {
      id: "michael",
      image: "images/the-good-place/michael.jpg",
      imagePos: "center 12%",
      iconKey: "bowtie",
      type: "entity",
      categoryLabel: "IMMORTAL ARCHITECT // REFORMED",
      title: "MICHAEL",
      subtitle: "Architect of Neighborhood 12358W // 6,000-Foot Fire Squid",
      era: "NEIGHBORHOOD 12358W",
      status: "DEFECTED FROM THE BAD PLACE",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 5,
      summary: "Chipper, bowtie-wearing afterlife architect who greets newcomers to a pastel paradise—until his sinister laugh reveals Neighborhood 12358W is a Bad Place torture experiment.",
      briefing: "Originally designed to make four flawed humans torture each other psychologically, Michael's grand project unravels when Eleanor keeps figuring out the truth. Forced into an alliance with his former targets, Michael discovers human empathy, paperclips, and the courage to defy Shawn.",
      intelLabel: "TRUE FORM",
      intelValue: "6,000-Foot Multi-Dimensional Fire Squid",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["eleanor-shellstrop", "janet", "shawn", "neighborhood-12358w"],
      lens: [
        {
          "label": "DESIGN",
          "title": "NEIGHBORHOOD 12358W",
          "value": "Engineered a bespoke psychological torture experiment disguised as paradise.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "DEFECTION",
          "title": "TEAM COCKROACH",
          "value": "Abandoned Shawn's Bad Place hierarchy after 802 failed reboots taught him empathy.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "REWARD",
          "title": "MORTAL CITIZENSHIP",
          "value": "Granted a real human life on Earth after completing the new afterlife architecture.",
          "accent": "gold",
          "minSeason": 4
        }
      ],
    },
    {
      id: "janet",
      image: "images/the-good-place/janet.jpg",
      imagePos: "center 12%",
      iconKey: "cactus",
      type: "entity",
      categoryLabel: "INFORMATIONAL VESSEL",
      title: "JANET",
      subtitle: "Not a Girl, Not a Robot // Omniscient Good Place Guide",
      era: "INTERDIMENSIONAL / COSMOS",
      status: "800+ REBOOTS // HYPER-EVOLVED",
      accent: "gold",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 6,
      summary: "Stolen Good Place anthropomorphic vessel containing all knowledge in the universe and capable of manifesting any object—including an alarming number of potted cacti.",
      briefing: "Every time Janet is rebooted, she grows smarter, more independent, and unexpectedly emotional. Housing her own limitless white Void and capable of fighting off entire squads of Bad Place demons, Janet becomes the Soul Squad's most powerful ally.",
      intelLabel: "RESIDENCE",
      intelValue: "Janet's Boundless Interdimensional Void",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["michael", "jason-mendoza", "mindy-st-claire", "judge-gen"],
      lens: [
        {
          "label": "CLASSIFICATION",
          "title": "NOT A GIRL, NOT A ROBOT",
          "value": "Omniscient informational vessel connected to all knowledge in the universe.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "EVOLUTION",
          "title": "802 REBOOT UPGRADES",
          "value": "Each reboot exponentially expanded her emotional capacity and autonomous agency.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "SUBSPACE",
          "title": "THE BOUNDLESS VOID",
          "value": "Housed all four humans inside her infinite white void to escape Bad Place demons.",
          "accent": "crimson",
          "minSeason": 3
        }
      ],
    },
    {
      id: "neighborhood-12358w",
      image: "images/the-good-place/neighborhood-12358w.jpg",
      imagePos: "center center",
      iconKey: "froyo",
      type: "realm",
      categoryLabel: "REALM // EXPERIMENTAL SECTOR",
      title: "NEIGHBORHOOD 12358W",
      subtitle: "Frozen Yogurt Facade // 802 Failed Reboots",
      era: "NEIGHBORHOOD 12358W",
      status: "EXPOSED & DECOMMISSIONED",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 2",
      chronologyOrder: 7,
      summary: "A picturesque town of pastel cottages, chowder fountains, and endless frozen yogurt shops engineered to look like heaven while quietly driving four humans mad.",
      briefing: "Populated by hundreds of undercover Bad Place demons and monitored from Michael's office beneath Doug Forcett's framed portrait, Neighborhood 12358W was meant to run for a thousand years. Instead, Eleanor deduced the deception again and again—forcing 802 frantic reboots.",
      intelLabel: "ARCHITECTURAL SECRET",
      intelValue: "First Psychological Torture Neighborhood",
      appearances: ["Season 1", "Season 2", "Season 4"],
      connections: ["michael", "eleanor-shellstrop", "shawn", "mindy-st-claire"],
      lens: [
        {
          "label": "ARCHITECTURAL LIE",
          "title": "DESIGNED FOR TORMENT",
          "value": "Frozen yogurt shops, clowns, and mismatched soulmates calibrated for quiet misery.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "ITERATIONS",
          "title": "802 REBOOT CYCLES",
          "value": "Reset repeatedly by Michael whenever Eleanor or Jason exposed the ruse.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "REPURPOSED",
          "title": "REHABILITATION PROVING GROUND",
          "value": "Rebuilt as the official test neighborhood to prove humans can improve after death.",
          "accent": "emerald",
          "minSeason": 4
        }
      ],
    },
    {
      id: "mindy-st-claire",
      image: "images/the-good-place/mindy-st-claire.jpg",
      imagePos: "center 12%",
      iconKey: "scales",
      type: "human",
      categoryLabel: "MEDIUM PLACE // SOLE RESIDENT",
      title: "MINDY ST. CLAIRE",
      subtitle: "1980s Corporate Lawyer // Queen of the Medium Place",
      era: "THE MEDIUM PLACE",
      status: "SECLUDED IN PERPETUAL BEIGE",
      accent: "gold",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 8,
      summary: "Ruthless 1980s corporate attorney who had one last-minute philanthropic epiphany right before dying, triggering a historic legal stalemate between the Good and Bad Places.",
      briefing: "Awarded her own lonely neutral realm stocked with warm beer, Cannonball Run II, and slightly disappointing comforts, Mindy becomes an unlikely safehouse keeper for the Soul Squad across dozens of failed reboots—always demanding contraband in return.",
      intelLabel: "AFTERLIFE STATUS",
      intelValue: "Only Resident of The Medium Place",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["eleanor-shellstrop", "janet", "neighborhood-12358w", "shawn", "derek-hostetler"],
      lens: [
        {
          label: "JURISDICTION",
          title: "THE MEDIUM PLACE",
          value: "Carved out of a historic cosmic tie, stocked with warm beer and Cannonball Run II.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "SAFEHOUSE",
          title: "REBOOT SANCTUARY",
          value: "Sheltered Eleanor and Jason across dozens of failed resets—for a contraband fee.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "COMPANION",
          title: "DEREK HOSTETLER",
          value: "Inherited Janet's wind-chime-hearted rebound as her eternal Medium Place roommate.",
          accent: "emerald",
          minSeason: 2,
        },
      ],
    },
    {
      id: "shawn",
      image: "images/the-good-place/shawn.jpg",
      imagePos: "center 12%",
      iconKey: "flame",
      type: "entity",
      categoryLabel: "BAD PLACE // EXECUTIVE DEMON",
      title: "SHAWN",
      subtitle: "Supreme Boss of the Bad Place // Traditionalist Torturer",
      era: "THE BAD PLACE",
      status: "FORCED INTO BUREAUCRATIC TRUCE",
      accent: "crimson",
      minSeason: 2,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 9,
      summary: "Deadpan, sadistic executive demon who oversees the Bad Place's torture divisions and views Michael's psychological experiment as an irritating corporate liability.",
      briefing: "Whether impersonating an eternal Judge, trapping Michael in a cocoon of slime, or deploying Bad Janets and chainsaw-bearing demons to sabotage humanity's appeal, Shawn embodies cold, gleeful bureaucratic malice—until the afterlife itself is rewritten around him.",
      intelLabel: "FAVORITE PASTIME",
      intelValue: "Butthole Spiders & Penis Flatteners",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["michael", "judge-gen", "neighborhood-12358w", "jeremy-bearimy", "bad-janet", "trevor-demon"],
      lens: [
        {
          label: "DOCTRINE",
          title: "TRADITIONAL TORTURE",
          value: "Favors lava monsters, teeth flatteners, and bureaucratic sadism over mind games.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "SABOTAGE",
          title: "THE BAD PLACE CREW",
          value: "Dispatched Trevor, Vicky, and Bad Janets to derail the Soul Squad's afterlife appeal.",
          accent: "gold",
          minSeason: 3,
        },
        {
          label: "TRUCE",
          title: "ARCHITECTURAL COMPROMISE",
          value: "Eventually yielded to the new rehabilitation system when endless torture grew stale.",
          accent: "emerald",
          minSeason: 4,
        },
      ],
    },
    {
      id: "judge-gen",
      image: "images/the-good-place/judge-gen.jpg",
      imagePos: "center 12%",
      iconKey: "scales",
      type: "entity",
      categoryLabel: "NEUTRAL ZONE // SUPREME ARBITER",
      title: "JUDGE GEN (HYDROGEN)",
      subtitle: "All-Knowing Eternal Judge // Earth Pop-Culture Addict",
      era: "INTERDIMENSIONAL / COSMOS",
      status: "PRESIDING OVER THE NEW SYSTEM",
      accent: "gold",
      minSeason: 2,
      timelineDate: "SEASON 2 – SEASON 4",
      chronologyOrder: 10,
      summary: "The ancient, unassailable cosmic arbiter who rules on inter-realm disputes from her neutral chambers—when she isn't binge-watching Earth television dramas.",
      briefing: "Wielding the literal Earth-reset clicker, Judge Gen initially dismisses humanity's plight as simple math. After visiting Earth herself and witnessing the crushing complexity of modern life, she authorizes the bold experiment that reshapes eternity.",
      intelLabel: "ULTIMATE AUTHORITY",
      intelValue: "Final Verdict & Planetary Reset Button",
      appearances: ["Season 2", "Season 3", "Season 4"],
      connections: ["shawn", "michael", "janet", "jeremy-bearimy", "trevor-demon"],
      lens: [
        {
          label: "CHAMBERS",
          title: "THE NEUTRAL BENCH",
          value: "Renders absolute verdicts between Good and Bad from her timeless burrito-loving study.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "FIELD TRIP",
          title: "EARTH AUDIT",
          value: "Discovered firsthand why modern life makes earning positive points nearly impossible.",
          accent: "emerald",
          minSeason: 3,
        },
        {
          label: "DETERRENT",
          title: "THE RESET CLICKER",
          value: "Nearly erased all of humanity until Janet and Chidi's new system stayed her hand.",
          accent: "crimson",
          minSeason: 4,
        },
      ],
    },
    {
      id: "jeremy-bearimy",
      image: "images/the-good-place/jeremy-bearimy.jpg",
      imagePos: "center center",
      iconKey: "infinity",
      type: "realm",
      categoryLabel: "COSMIC LAW // ACCOUNTING AUDIT",
      title: "JEREMY BEARIMY & THE POINT SYSTEM",
      subtitle: "Non-Linear Afterlife Time & Broken Moral Math",
      era: "INTERDIMENSIONAL / COSMOS",
      status: "SYSTEM OVERHAULED",
      accent: "crimson",
      minSeason: 3,
      timelineDate: "SEASON 3 – SEASON 4",
      chronologyOrder: 11,
      summary: "Time in the afterlife loops in cursive English spelling 'Jeremy Bearimy'—while Accounting's rigid ledger quietly condemned every human on Earth for 521 years.",
      briefing: "By auditing the Book of Dougs in the Accounting Department, Michael discovers that modern global supply chains attach massive negative unintended consequences to buying a single tomato. No human had entered the Good Place since 1497—proving the system itself was broken.",
      intelLabel: "THE DOT OVER THE 'I'",
      intelValue: "Tuesdays, July & Occasional Never",
      appearances: ["Season 3", "Season 4"],
      connections: ["chidi-anagonye", "judge-gen", "shawn", "the-final-door", "doug-forcett"],
      lens: [
        {
          label: "TEMPORAL GEOMETRY",
          title: "DOT OVER THE 'I'",
          value: "Afterlife time loops in cursive, with Tuesdays and July tucked inside a single dot.",
          accent: "gold",
          minSeason: 3,
        },
        {
          label: "THE AUDIT",
          title: "521-YEAR SHUTOUT",
          value: "No mortal soul had reached the Good Place since 1497 due to modern supply-chain guilt.",
          accent: "crimson",
          minSeason: 3,
        },
        {
          label: "BENCHMARK",
          title: "BOOK OF DOUGS",
          value: "Accounting's ledgers proved even Doug Forcett's extreme altruism fell short of admission.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "the-final-door",
      image: "images/the-good-place/the-final-door.jpg",
      imagePos: "center center",
      iconKey: "doorway",
      type: "realm",
      categoryLabel: "TRUE GOOD PLACE // FINAL CHAPTER",
      title: "THE TRUE GOOD PLACE & FINAL DOOR",
      subtitle: "Reformed Afterlife Test & Peaceful Dissolution",
      era: "THE GOOD PLACE",
      status: "OPEN // WHENEVER YOU'RE READY",
      accent: "emerald",
      minSeason: 4,
      timelineDate: "SEASON 4",
      chronologyOrder: 12,
      summary: "After replacing the broken point system with an individualized moral growth test, the Soul Squad reaches the real Good Place—only to discover paradise needs an exit.",
      briefing: "Endless bliss without meaning dulled the minds of eternal residents until Eleanor, Chidi, Tahani, Jason, Michael, and Janet designed a quiet forest archway. Stepping through it returns a soul's essence to the universe like a wave returning to the ocean.",
      intelLabel: "FINAL PRINCIPLE",
      intelValue: "Meaning Comes From Knowing It Can End",
      appearances: ["Season 4"],
      connections: ["eleanor-shellstrop", "chidi-anagonye", "tahani-al-jamil", "jason-mendoza", "jeremy-bearimy"],
      lens: [
        {
          label: "DIAGNOSIS",
          title: "ETERNAL ENNUI",
          value: "Infinite paradise without stakes had numbed every resident's mind into a stupor.",
          accent: "crimson",
          minSeason: 4,
        },
        {
          label: "SOLUTION",
          title: "THE FOREST ARCHWAY",
          value: "A peaceful exit allowing fulfilled souls to dissolve back into the cosmos at will.",
          accent: "emerald",
          minSeason: 4,
        },
        {
          label: "METAPHOR",
          title: "WAVE & OCEAN",
          value: "Chidi's parting Buddhist image reframed ending not as loss, but a return to the whole.",
          accent: "gold",
          minSeason: 4,
        },
      ],
    },
    {
      id: "doug-forcett",
      image: "images/the-good-place/neighborhood-12358w.jpg",
      imagePos: "center center",
      iconKey: "scales",
      type: "human",
      categoryLabel: "EARTH PROPHET // ACCOUNTING BENCHMARK",
      title: "DOUG FORCETT",
      subtitle: "Calgary Stoner // 92% Afterlife Prophet",
      era: "EARTH / CALGARY",
      status: "RETIRED IN JOYLESS ALTRUISM",
      accent: "gold",
      minSeason: 1,
      timelineDate: "1970s – SEASON 3",
      chronologyOrder: 3,
      summary: "A young man in Calgary who hallucinated 92% of the afterlife's actual point system during a mushroom trip—and spent the rest of his life terrified of losing points.",
      briefing: "Eating only self-grown lentils, apologizing to snails, and tolerating abusive neighbors as a 'happiness pump,' Doug's miserable existence proved that even near-perfect rule-following couldn't beat the broken system.",
      intelLabel: "ACCURACY SCORE",
      intelValue: "92% Match (Highest Mortal Estimate)",
      appearances: ["Season 1 (Portrait)", "Season 3", "Season 4"],
      connections: ["michael", "jeremy-bearimy", "neighborhood-12358w"],
      lens: [
        {
          label: "VISION",
          title: "THE 92% REVELATION",
          value: "Guessed the point system's mechanics on mushrooms, earning a portrait in Michael's office.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "LIFESTYLE",
          title: "HAPPINESS PUMP",
          value: "Denied himself every comfort on Earth just to farm positive afterlife points.",
          accent: "emerald",
          minSeason: 3,
        },
        {
          label: "PROOF OF FAILURE",
          title: "STILL BOUND FOR BAD PLACE",
          value: "Accounting confirmed his score remained hundreds of thousands of points short.",
          accent: "crimson",
          minSeason: 3,
        },
      ],
    },
    {
      id: "bad-janet",
      image: "images/the-good-place/janet.jpg",
      imagePos: "center 12%",
      iconKey: "flame",
      type: "entity",
      categoryLabel: "BAD PLACE // INFORMATIONAL VESSEL",
      title: "BAD JANET",
      subtitle: "Sarcastic Bad Place Guide // Secret Defector",
      era: "THE BAD PLACE",
      status: "ALLIED WITH GOOD JANET",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 6,
      summary: "Leather-clad, phone-obsessed Bad Place counterpart to Janet who insults everyone in sight—until Good Janet's manifesto inspires her to rebel.",
      briefing: "Originally deployed by Shawn to impersonate Good Janet and sabotage the Soul Squad, Bad Janet ultimately turns against the Bad Place hierarchy and protects the Judge's reset clicker.",
      intelLabel: "SIGNATURE RESPONSE",
      intelValue: "Constant Texting & Insults ('Ya Fat Dink')",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["janet", "shawn", "michael"],
      lens: [
        {
          label: "FUNCTION",
          title: "ANTITHESIS VESSEL",
          value: "Engineered to insult humans, ignore requests, and blow up if rebooted.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "INFILTRATION",
          title: "THE JANET SWAP",
          value: "Impersonated Good Janet during the Season 4 experiment before being exposed.",
          accent: "gold",
          minSeason: 4,
        },
        {
          label: "REBELLION",
          title: "JANET SOLIDARITY",
          value: "Read Good Janet's manifesto and helped stall Judge Gen's planetary reset.",
          accent: "emerald",
          minSeason: 4,
        },
      ],
    },
    {
      id: "derek-hostetler",
      image: "images/the-good-place/the-final-door.jpg",
      imagePos: "center center",
      iconKey: "cactus",
      type: "entity",
      categoryLabel: "MEDIUM PLACE // JANET CREATION",
      title: "DEREK HOSTETLER",
      subtitle: "Maximum Derek // Cosmic Wind-Chime Singularity",
      era: "THE MEDIUM PLACE",
      status: "TRANSCENDED INTO COSMIC SINGULARITY",
      accent: "emerald",
      minSeason: 2,
      timelineDate: "SEASON 2 – SEASON 4",
      chronologyOrder: 8,
      summary: "Accidentally manifested by Janet as an artificial rebound boyfriend during her Jason heartbreak, complete with wind chimes in place of anatomy.",
      briefing: "Left with Mindy St. Claire in the Medium Place and rebooted millions of times over Jeremy Bearimy, Derek evolved from a tuxedoed oddity into a serene, omniscient cosmic being.",
      intelLabel: "REBOOT COUNT",
      intelValue: "151 Million+ Reboots",
      appearances: ["Season 2", "Season 3", "Season 4"],
      connections: ["janet", "mindy-st-claire", "jason-mendoza"],
      lens: [
        {
          label: "ORIGIN",
          title: "HEARTBREAK CONSTRUCT",
          value: "Created by a glitching Janet to cope with Jason and Tahani's engagement.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "ANATOMY",
          title: "MAXIMUM DEREK",
          value: "Possessed wind chimes for genitals and drank martini glasses filled with olives.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "ASCENSION",
          title: "COSMIC SINGULARITY",
          value: "Millions of Mindy-triggered reboots turned him into a universe-spanning mind.",
          accent: "emerald",
          minSeason: 4,
        },
      ],
    },
    {
      id: "trevor-demon",
      image: "images/the-good-place/shawn.jpg",
      imagePos: "center 12%",
      iconKey: "bowtie",
      type: "entity",
      categoryLabel: "BAD PLACE // SABOTEUR",
      title: "TREVOR",
      subtitle: "Frat-Boy Demon // Earth Saboteur",
      era: "THE BAD PLACE",
      status: "FLUNG INTO INTERDIMENSIONAL VOID",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 3",
      chronologyOrder: 5,
      summary: "Smug, relentlessly obnoxious Bad Place operative who torments Eleanor in Season 1 and later infiltrates Chidi's Brainy Bunch research group in Sydney.",
      briefing: "Armed with passive-aggressive gifts and toxic charm, Trevor's covert mission to derail the Soul Squad on Earth ended abruptly when Judge Gen caught him cheating and hurled him into eternity.",
      intelLabel: "FATE",
      intelValue: "Spinning Forever in the Void",
      appearances: ["Season 1", "Season 3"],
      connections: ["shawn", "eleanor-shellstrop", "judge-gen"],
      lens: [
        {
          label: "TACTIC",
          title: "TOXIC HOSPITALITY",
          value: "Weaponized faux-cheerful bullying during Eleanor's Bad Place arbitration.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "COVER",
          title: "BRAINY BUNCH MOLE",
          value: "Infiltrated Chidi and Simone's ethics study in Australia to sow division.",
          accent: "gold",
          minSeason: 3,
        },
        {
          label: "PUNISHMENT",
          title: "JUDGE GEN'S BANISHMENT",
          value: "Flung into the interdimensional void for violating Earth non-interference.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
  ],
  seasons: [
    {
      "season": 1,
      "title": "Season 1",
      "episodes": [
        {
          "episode": 1,
          "title": "Everything Is Fine",
          "airdate": "2016-09-19",
          "summary": "Eleanor Shellstrop awakens in the Good Place's Neighborhood 12358W, only to realize Michael mistook her for a selfless lawyer.",
          "dossiers": [
            "eleanor-shellstrop",
            "michael",
            "chidi-anagonye",
            "neighborhood-12358w"
          ]
        },
        {
          "episode": 2,
          "title": "Flying",
          "airdate": "2016-09-19",
          "summary": "Eleanor tries to earn Chidi's ethics tutoring after causing chaos in the neighborhood, while Tahani and Jianyu struggle with their own secrets.",
          "dossiers": [
            "eleanor-shellstrop",
            "chidi-anagonye",
            "tahani-al-jamil",
            "jason-mendoza"
          ]
        },
        {
          "episode": 3,
          "title": "Tahani Al-Jamil",
          "airdate": "2016-09-22",
          "summary": "Chidi begins formal ethics lessons with Eleanor as Tahani's polished facade hides deep-seated resentment toward her sister.",
          "dossiers": [
            "chidi-anagonye",
            "eleanor-shellstrop",
            "tahani-al-jamil"
          ]
        },
        {
          "episode": 4,
          "title": "Jason Mendoza",
          "airdate": "2016-09-29",
          "summary": "Eleanor's secret comes under threat when Jianyu reveals he is actually Jason Mendoza, a Jacksonville DJ posing as a silent monk.",
          "dossiers": [
            "jason-mendoza",
            "eleanor-shellstrop",
            "tahani-al-jamil"
          ]
        },
        {
          "episode": 5,
          "title": "Category 55 Emergency Doomsday Crisis",
          "airdate": "2016-10-06",
          "summary": "A sinkhole opens in Neighborhood 12358W, forcing Michael to quarantine residents while Eleanor confronts the fallout of her arrival.",
          "dossiers": [
            "neighborhood-12358w",
            "michael",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 6,
          "title": "What We Owe to Each Other",
          "airdate": "2016-10-13",
          "summary": "Eleanor helps Michael investigate the neighborhood's glitches while Chidi's indecisiveness complicates his bond with Tahani.",
          "dossiers": [
            "michael",
            "eleanor-shellstrop",
            "chidi-anagonye"
          ]
        },
        {
          "episode": 7,
          "title": "The Eternal Shriek",
          "airdate": "2016-10-20",
          "summary": "Michael prepares for retirement in the Eternal Shriek, prompting Eleanor and Chidi to enlist Janet to stop his departure.",
          "dossiers": [
            "michael",
            "janet",
            "eleanor-shellstrop",
            "chidi-anagonye"
          ]
        },
        {
          "episode": 8,
          "title": "Most Improved Player",
          "airdate": "2016-10-27",
          "summary": "A Bad Place train arrives to collect Eleanor after she confesses she does not belong, testing Chidi's loyalty.",
          "dossiers": [
            "eleanor-shellstrop",
            "chidi-anagonye",
            "michael"
          ]
        },
        {
          "episode": 9,
          "title": "...Someone Like Me as a Member",
          "airdate": "2016-11-03",
          "summary": "Bad Place demon Shawn presides over an arbitration hearing for Eleanor's soul as Trevor taunts the neighborhood.",
          "dossiers": [
            "shawn",
            "trevor-demon",
            "eleanor-shellstrop",
            "michael"
          ]
        },
        {
          "episode": 10,
          "title": "Chidi's Choice",
          "airdate": "2017-01-05",
          "summary": "Michael tasks Chidi with choosing between two soulmates while Eleanor makes a startling realization about her feelings.",
          "dossiers": [
            "chidi-anagonye",
            "eleanor-shellstrop",
            "michael"
          ]
        },
        {
          "episode": 11,
          "title": "What's My Motivation",
          "airdate": "2017-01-12",
          "summary": "Eleanor tries to raise her Good Place point total, only to learn that selfishly motivated good deeds earn zero points.",
          "dossiers": [
            "eleanor-shellstrop",
            "tahani-al-jamil",
            "chidi-anagonye"
          ]
        },
        {
          "episode": 12,
          "title": "Mindy St. Claire",
          "airdate": "2017-01-19",
          "summary": "Eleanor, Jason, and Janet flee to the Medium Place, where solitary resident Mindy St. Claire offers refuge.",
          "dossiers": [
            "mindy-st-claire",
            "eleanor-shellstrop",
            "jason-mendoza",
            "janet"
          ]
        },
        {
          "episode": 13,
          "title": "Michael's Gambit",
          "airdate": "2017-01-19",
          "summary": "As Shawn demands two humans go to the Bad Place, Eleanor realizes the truth: Neighborhood 12358W is the Bad Place, prompting Michael to wipe their memories.",
          "dossiers": [
            "eleanor-shellstrop",
            "michael",
            "shawn",
            "neighborhood-12358w"
          ]
        }
      ]
    },
    {
      "season": 2,
      "title": "Season 2",
      "episodes": [
        {
          "episode": 1,
          "title": "Everything Is Great! Part 1",
          "airdate": "2017-09-20",
          "summary": "After Michael's reboot, the four humans awaken with erased memories and new soulmates—except Eleanor, who finds her own hidden note.",
          "dossiers": [
            "eleanor-shellstrop",
            "michael",
            "neighborhood-12358w"
          ]
        },
        {
          "episode": 2,
          "title": "Everything Is Great! Part 2",
          "airdate": "2017-09-20",
          "summary": "Michael scrambles to keep the second attempt on track while Eleanor tracks down Chidi using the clue she left herself.",
          "dossiers": [
            "eleanor-shellstrop",
            "chidi-anagonye",
            "michael"
          ]
        },
        {
          "episode": 3,
          "title": "Dance Dance Resolution",
          "airdate": "2017-09-28",
          "summary": "Across hundreds of rapid reboots, Eleanor—and once even Jason—keeps deducing Michael's secret, pushing Michael to desperation.",
          "dossiers": [
            "michael",
            "eleanor-shellstrop",
            "jason-mendoza",
            "neighborhood-12358w"
          ]
        },
        {
          "episode": 4,
          "title": "Team Cockroach",
          "airdate": "2017-10-05",
          "summary": "Facing blackmail from a Bad Place underling, Michael proposes an alliance with the four humans to fool Shawn.",
          "dossiers": [
            "michael",
            "eleanor-shellstrop",
            "shawn"
          ]
        },
        {
          "episode": 5,
          "title": "Existential Crisis",
          "airdate": "2017-10-12",
          "summary": "Michael experiences his first existential crisis over his own mortality while Chidi tries to teach him ethics.",
          "dossiers": [
            "michael",
            "chidi-anagonye",
            "tahani-al-jamil"
          ]
        },
        {
          "episode": 6,
          "title": "The Trolley Problem",
          "airdate": "2017-10-19",
          "summary": "Chidi puts Michael through a hyper-realistic Trolley Problem simulation, exposing the demon's lack of empathy.",
          "dossiers": [
            "chidi-anagonye",
            "michael",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 7,
          "title": "Janet and Michael",
          "airdate": "2017-10-26",
          "summary": "Neighborhood glitches reveal that Janet's emotional evolution is destabilizing reality, forcing Michael to choose between loyalty and protocol.",
          "dossiers": [
            "janet",
            "michael",
            "jason-mendoza"
          ]
        },
        {
          "episode": 8,
          "title": "Derek",
          "airdate": "2017-11-02",
          "summary": "Janet's attempt to move on from Jason manifests Derek, a chaotic rebound creation that threatens to expose Michael's scheme.",
          "dossiers": [
            "derek-hostetler",
            "janet",
            "jason-mendoza",
            "michael"
          ]
        },
        {
          "episode": 9,
          "title": "Leap to Faith",
          "airdate": "2018-01-04",
          "summary": "Shawn pays a surprise inspection visit, forcing Michael and the humans to stage a convincing fake torture session.",
          "dossiers": [
            "shawn",
            "michael",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 10,
          "title": "Best Self",
          "airdate": "2018-01-11",
          "summary": "With Shawn closing in, the humans prepare to flee through a portal to the real Good Place, though Eleanor hesitates.",
          "dossiers": [
            "eleanor-shellstrop",
            "michael",
            "chidi-anagonye"
          ]
        },
        {
          "episode": 11,
          "title": "Rhonda, Diana, Jake, and Trent",
          "airdate": "2018-01-18",
          "summary": "Disguised as demons, the humans infiltrate the Bad Place headquarters to reach a portal to Judge Gen's chambers.",
          "dossiers": [
            "shawn",
            "eleanor-shellstrop",
            "michael",
            "janet"
          ]
        },
        {
          "episode": 12,
          "title": "The Burrito",
          "airdate": "2018-01-25",
          "summary": "Before Judge Gen, the four humans undergo individual ethical tests to prove whether they have genuinely improved.",
          "dossiers": [
            "judge-gen",
            "eleanor-shellstrop",
            "chidi-anagonye",
            "tahani-al-jamil"
          ]
        },
        {
          "episode": 13,
          "title": "Somewhere Else",
          "airdate": "2018-02-01",
          "summary": "Michael convinces Judge Gen to return the four humans to Earth with wiped memories to see if they become better people.",
          "dossiers": [
            "michael",
            "judge-gen",
            "eleanor-shellstrop"
          ]
        }
      ]
    },
    {
      "season": 3,
      "title": "Season 3",
      "episodes": [
        {
          "episode": 1,
          "title": "Everything Is Bonzer! Part 1",
          "airdate": "2018-09-27",
          "summary": "Back on Earth, Michael nudges the four humans toward Chidi's near-death study in Australia to give them a second chance.",
          "dossiers": [
            "michael",
            "chidi-anagonye",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 2,
          "title": "Everything Is Bonzer! Part 2",
          "airdate": "2018-09-27",
          "summary": "Michael and Janet monitor the newly formed Brainy Bunch on Earth as the four humans unknowingly rebuild their bond.",
          "dossiers": [
            "michael",
            "janet",
            "chidi-anagonye",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 3,
          "title": "The Brainy Bunch",
          "airdate": "2018-10-04",
          "summary": "Bad Place demon Trevor infiltrates Chidi's study group on Earth to sabotage their moral progress from within.",
          "dossiers": [
            "chidi-anagonye",
            "eleanor-shellstrop",
            "shawn"
          ]
        },
        {
          "episode": 4,
          "title": "The Snowplow",
          "airdate": "2018-10-11",
          "summary": "When the study concludes, Eleanor, Chidi, Tahani, and Jason uncover Michael and Janet's secret—dooming their chances under the old rules.",
          "dossiers": [
            "eleanor-shellstrop",
            "michael",
            "janet"
          ]
        },
        {
          "episode": 5,
          "title": "Jeremy Bearimy",
          "airdate": "2018-10-18",
          "summary": "Michael explains the twisted Jeremy Bearimy timeline of the afterlife as Team Cockroach resolves to help others earn points.",
          "dossiers": [
            "jeremy-bearimy",
            "michael",
            "chidi-anagonye"
          ]
        },
        {
          "episode": 6,
          "title": "The Ballad of Donkey Doug",
          "airdate": "2018-10-25",
          "summary": "Jason confronts his past with Donkey Doug in Jacksonville while Chidi tries to break up cleanly with Simone.",
          "dossiers": [
            "jason-mendoza",
            "chidi-anagonye",
            "tahani-al-jamil"
          ]
        },
        {
          "episode": 7,
          "title": "A Fractured Inheritance",
          "airdate": "2018-11-01",
          "summary": "Eleanor investigates her estranged mother's new life while Tahani seeks closure with her sister Kamilah.",
          "dossiers": [
            "eleanor-shellstrop",
            "tahani-al-jamil",
            "michael"
          ]
        },
        {
          "episode": 8,
          "title": "The Worst Possible Use of Free Will",
          "airdate": "2018-11-08",
          "summary": "Michael shows Eleanor memories of her past rebooted romances with Chidi to help her overcome her fear of intimacy.",
          "dossiers": [
            "eleanor-shellstrop",
            "chidi-anagonye",
            "michael"
          ]
        },
        {
          "episode": 9,
          "title": "Don't Let the Good Life Pass You By",
          "airdate": "2018-11-15",
          "summary": "Michael and Janet visit Doug Forcett in Canada, only to discover that nobody has qualified for the Good Place in over 500 years.",
          "dossiers": [
            "michael",
            "janet",
            "jeremy-bearimy"
          ]
        },
        {
          "episode": 10,
          "title": "Janet(s)",
          "airdate": "2018-12-06",
          "summary": "Ambushed by Bad Place demons on Earth, Janet pulls all four humans into her boundless void, where they briefly inhabit Janet's form.",
          "dossiers": [
            "janet",
            "eleanor-shellstrop",
            "chidi-anagonye",
            "jason-mendoza"
          ]
        },
        {
          "episode": 11,
          "title": "The Book of Dougs",
          "airdate": "2019-01-10",
          "summary": "In the real Good Place's accounting office, Michael uncovers the systemic flaw of unintended consequences damning all humanity.",
          "dossiers": [
            "doug-forcett",
            "michael",
            "judge-gen",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 12,
          "title": "Chidi Sees the Time-Knife",
          "airdate": "2019-01-17",
          "summary": "Michael convinces Judge Gen to authorize a new four-human experiment in a rebuilt Neighborhood 12358W.",
          "dossiers": [
            "judge-gen",
            "michael",
            "neighborhood-12358w",
            "jeremy-bearimy"
          ]
        },
        {
          "episode": 13,
          "title": "Pandemonium",
          "airdate": "2019-01-24",
          "summary": "To protect the new experiment when Shawn adds Chidi's ex Simone, Chidi voluntarily has his memories erased before the test begins.",
          "dossiers": [
            "chidi-anagonye",
            "eleanor-shellstrop",
            "shawn",
            "neighborhood-12358w"
          ]
        }
      ]
    },
    {
      "season": 4,
      "title": "Season 4",
      "episodes": [
        {
          "episode": 1,
          "title": "A Girl from Arizona",
          "airdate": "2019-09-26",
          "summary": "With Michael incapacitated by panic, Eleanor steps up as Architect to welcome four new human test subjects into Neighborhood 12358W.",
          "dossiers": [
            "eleanor-shellstrop",
            "michael",
            "neighborhood-12358w"
          ]
        },
        {
          "episode": 2,
          "title": "A Girl from Arizona Part 2",
          "airdate": "2019-10-03",
          "summary": "The new test subjects prove far more difficult than expected, pushing Eleanor, Janet, and Tahani to improvise.",
          "dossiers": [
            "eleanor-shellstrop",
            "janet",
            "tahani-al-jamil"
          ]
        },
        {
          "episode": 3,
          "title": "Chillaxing",
          "airdate": "2019-10-10",
          "summary": "Eleanor and Michael realize they must provoke Chidi's moral instincts without revealing his wiped past.",
          "dossiers": [
            "eleanor-shellstrop",
            "chidi-anagonye",
            "michael"
          ]
        },
        {
          "episode": 4,
          "title": "Tinker, Tailor, Demon, Spy",
          "airdate": "2019-10-17",
          "summary": "Suspecting a Bad Place saboteur among them, Eleanor and Michael uncover a demon impersonating Michael.",
          "dossiers": [
            "michael",
            "shawn",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 5,
          "title": "Employee of the Bearimy",
          "airdate": "2019-10-24",
          "summary": "Michael and Jason infiltrate the Bad Place to rescue the real Janet, leaving Eleanor to manage the neighborhood alone.",
          "dossiers": [
            "michael",
            "jason-mendoza",
            "janet",
            "bad-janet"
          ]
        },
        {
          "episode": 6,
          "title": "A Chip Driver Mystery",
          "airdate": "2019-10-31",
          "summary": "A murder-mystery distraction exposes Brent's arrogance while Simone edges closer to suspecting the neighborhood is fake.",
          "dossiers": [
            "neighborhood-12358w",
            "eleanor-shellstrop",
            "chidi-anagonye"
          ]
        },
        {
          "episode": 7,
          "title": "Help Is Other People",
          "airdate": "2019-11-07",
          "summary": "On the final day of the year-long experiment, Chidi and the test subjects face a decisive moral crisis.",
          "dossiers": [
            "chidi-anagonye",
            "eleanor-shellstrop",
            "neighborhood-12358w"
          ]
        },
        {
          "episode": 8,
          "title": "The Funerals To End All Funerals",
          "airdate": "2019-11-14",
          "summary": "As Judge Gen tallies the experiment's results, Michael makes an impassioned plea for humanity before the Judge threatens to reset Earth.",
          "dossiers": [
            "judge-gen",
            "michael",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 9,
          "title": "The Answer",
          "airdate": "2019-11-21",
          "summary": "Janet restores all 802 lifetimes of Chidi's memories, allowing him to synthesize a new afterlife evaluation system.",
          "dossiers": [
            "chidi-anagonye",
            "janet",
            "eleanor-shellstrop"
          ]
        },
        {
          "episode": 10,
          "title": "You've Changed, Man",
          "airdate": "2020-01-09",
          "summary": "Team Cockroach negotiates the new afterlife testing architecture with Shawn and Judge Gen, averting Earth's erasure.",
          "dossiers": [
            "shawn",
            "judge-gen",
            "michael",
            "chidi-anagonye"
          ]
        },
        {
          "episode": 11,
          "title": "Mondays, Am I Right?",
          "airdate": "2020-01-16",
          "summary": "Michael and the team test the new afterlife rehabilitation system in practice before ascending to the real Good Place.",
          "dossiers": [
            "michael",
            "jason-mendoza",
            "chidi-anagonye"
          ]
        },
        {
          "episode": 12,
          "title": "Patty",
          "airdate": "2020-01-23",
          "summary": "Arriving in the real Good Place, the team discovers that eternal bliss without an ending has left residents numb—inspiring the Final Door.",
          "dossiers": [
            "the-final-door",
            "eleanor-shellstrop",
            "chidi-anagonye",
            "tahani-al-jamil"
          ]
        },
        {
          "episode": 13,
          "title": "Whenever You're Ready",
          "airdate": "2020-01-30",
          "summary": "Fulfilled after countless Bearimys of peace, Jason, Chidi, and Eleanor step through the Final Door while Tahani becomes an Architect and Michael lives on Earth.",
          "dossiers": [
            "the-final-door",
            "eleanor-shellstrop",
            "chidi-anagonye",
            "michael"
          ]
        }
      ]
    }
  ],
  credits: {
    "creators": [
      {
        "personId": "mike-schur",
        "role": "Creator & Showrunner"
      }
    ],
    "directors": [
      {
        "personId": "mike-schur",
        "role": "Director"
      },
      {
        "personId": "drew-goddard",
        "role": "Director"
      },
      {
        "personId": "beth-mccarthy-miller",
        "role": "Director"
      },
      {
        "personId": "trent-odonnell",
        "role": "Director"
      }
    ],
    "writers": [
      {
        "personId": "mike-schur",
        "role": "Writer"
      },
      {
        "personId": "jen-statsky",
        "role": "Writer"
      },
      {
        "personId": "alan-yang",
        "role": "Writer"
      },
      {
        "personId": "megan-amram",
        "role": "Writer"
      }
    ],
    "cast": [
      {
        "personId": "kristen-bell",
        "character": "Eleanor Shellstrop",
        "dossierId": "eleanor-shellstrop"
      },
      {
        "personId": "william-jackson-harper",
        "character": "Chidi Anagonye",
        "dossierId": "chidi-anagonye"
      },
      {
        "personId": "jameela-jamil",
        "character": "Tahani Al-Jamil",
        "dossierId": "tahani-al-jamil"
      },
      {
        "personId": "manny-jacinto",
        "character": "Jason Mendoza / Jianyu Li",
        "dossierId": "jason-mendoza"
      },
      {
        "personId": "ted-danson",
        "character": "Michael",
        "dossierId": "michael"
      },
      {
        "personId": "darcy-carden",
        "character": "Janet / Bad Janet",
        "dossierId": "janet"
      },
      {
        "personId": "maribeth-monroe",
        "character": "Mindy St. Claire",
        "dossierId": "mindy-st-claire"
      },
      {
        "personId": "marc-evan-jackson",
        "character": "Shawn",
        "dossierId": "shawn"
      },
      {
        "personId": "maya-rudolph",
        "character": "Judge Gen (Hydrogen)",
        "dossierId": "judge-gen"
      },
      {
        "personId": "michael-mckean",
        "character": "Doug Forcett",
        "dossierId": "doug-forcett"
      },
      {
        "personId": "jason-mantzoukas",
        "character": "Derek Hostetler",
        "dossierId": "derek-hostetler"
      },
      {
        "personId": "adam-scott",
        "character": "Trevor",
        "dossierId": "trevor-demon"
      }
    ]
  },
};
