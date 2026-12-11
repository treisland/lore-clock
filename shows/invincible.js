// Prime Video premiere date: https://www.aboutamazon.com/news/entertainment/invincible-prime-video
// Promo poster: Prime Video artwork via Moviepilot; character stills from Skybound, TVmaze, Popverse, TechRadar, Slashfilm, and Critical Hits.
// Episode metadata: TVmaze (CC BY-SA 4.0). Briefings and episode summaries are original.
// The Atom Eve special is listed separately from the numbered episodes after the numbered Season 1 episodes.
window.LORE_SHOWS = window.LORE_SHOWS || {};

window.LORE_SHOWS.invincible = {
  "id": "invincible",
  "medium": "tv",
  "title": "INVINCIBLE",
  "titleLeft": "IN",
  "titleRight": "VINCIBLE",
  "badge": "GDA",
  "archiveLabel": "GLOBAL DEFENSE AGENCY // FIELD ARCHIVE",
  "statusPill": "PLANETARY DEFENSE // MONITORING",
  "eyebrow": "EARTH // GLOBAL DEFENSE AGENCY",
  "subtitle": "A new hero learns what it takes to defend Earth.",
  "synopsis": "Seventeen-year-old Mark Grayson develops powers and starts training with his father, Earth’s most famous superhero. As Mark finds his place among other young heroes, keeping up with school, family, and rescues proves harder than he expected.",
  "coverImage": "images/invincible/cover.jpg",
  "coverPos": "center center",
  "trailerId": "-bfAVpuko5o",
  "meterLabel": "ROAD TO SEASON 5",
  "epochIso": "2026-04-22T00:00:00Z",
  "presets": {
    "s5": {
      "label": "SEASON 5 PREMIERE // FEBRUARY 17, 2027",
      "iso": "2027-02-17T00:00:00-05:00"
    }
  },
  "defaultPreset": "s5",
  "phaseLabels": {
    "arrived": "SEASON 5 PREMIERE",
    "imminent": "STAND BY // PREMIERE APPROACHING",
    "default": "GLOBAL DEFENSE AGENCY // ON WATCH"
  },
  "themes": [
    {
      "id": "invincible-blue",
      "label": "GDA BLUE"
    }
  ],
  "defaultTheme": "invincible-blue",
  "particleColors": [
    "#3dc6fb",
    "#ffcf45",
    "#e85252"
  ],
  "categories": [
    {
      "id": "all",
      "label": "ALL DOSSIERS"
    },
    {
      "id": "character",
      "label": "PERSONNEL"
    },
    {
      "id": "faction",
      "label": "FACTIONS"
    },
    {
      "id": "event",
      "label": "INCIDENTS"
    }
  ],
  "icons": {
    "person": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"><circle cx=\"32\" cy=\"19\" r=\"9\"/><path d=\"M14 53c0-11 7-17 18-17s18 6 18 17z\"/></svg>",
    "agency": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"><path d=\"m32 7 19 9v15c0 11-6 19-19 26-13-7-19-15-19-26V16z\"/><path d=\"M22 32h20M32 22v20\"/></svg>",
    "event": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"><circle cx=\"32\" cy=\"32\" r=\"23\"/><path d=\"m32 13 4 13 14 6-14 5-4 14-5-14-13-5 13-6z\"/></svg>"
  },
  "dossiers": [
    {
      "id": "mark-grayson",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "MARK GRAYSON / INVINCIBLE",
      "subtitle": "High-school student and new superhero",
      "era": "GRAYSON FAMILY",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 1,
      "summary": "Mark is the son of Debbie Grayson and Earth’s celebrated Omni-Man.",
      "briefing": "His powers arrive while he is still in high school, leaving him to juggle lessons, friendships, and rescue work. He asks Art Rosenbaum for a costume that will give him an identity distinct from his father’s.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "omni-man",
        "debbie-grayson",
        "atom-eve"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "His powers arrive while he is still in high school, leaving him to juggle lessons, friendships, and rescue work.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He asks Art Rosenbaum for a costume that will give him an identity distinct from his father’s.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "After the fight with Nolan, Mark tries to win back the trust of people who see his father in him.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/invincible/mark-grayson.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "omni-man",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "NOLAN GRAYSON / OMNI-MAN",
      "subtitle": "Viltrumite superhero and Mark’s father",
      "era": "GRAYSON FAMILY",
      "status": "DOSSIER ON FILE",
      "accent": "crimson",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 2,
      "summary": "Nolan has spent years defending Earth and raising a family with Debbie.",
      "briefing": "He tells Mark that his strength, flight, and endurance come from the world where he was born. He trains Mark personally and expects the young hero to recover quickly from mistakes.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "mark-grayson",
        "debbie-grayson",
        "viltrumite-empire"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "He tells Mark that his strength, flight, and endurance come from the world where he was born.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He trains Mark personally and expects the young hero to recover quickly from mistakes.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "On Thraxa, he is forced to confront responsibilities that his former superiors would never recognize.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/invincible/omni-man.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "debbie-grayson",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "DEBBIE GRAYSON",
      "subtitle": "Real-estate agent and Mark’s mother",
      "era": "GRAYSON FAMILY",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 3,
      "summary": "Debbie has no powers and knows how much invisible work keeps the Grayson household together.",
      "briefing": "She expects Mark to be honest at home even when he has to keep secrets elsewhere. Unlike Nolan, she sees asking for help as a sign of judgment.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "mark-grayson",
        "omni-man",
        "oliver-grayson"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "She expects Mark to be honest at home even when he has to keep secrets elsewhere.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "Unlike Nolan, she sees asking for help as a sign of judgment.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "She takes in Oliver despite the painful circumstances that brought him to Earth.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/invincible/debbie-grayson.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "atom-eve",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "SAMANTHA EVE WILKINS / ATOM EVE",
      "subtitle": "Matter manipulator and Teen Team member",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 4,
      "summary": "Eve can reshape matter and is one of the first costumed heroes Mark gets to know as a peer.",
      "briefing": "Her powers let her build useful things as well as project shields and fight. She increasingly wants to use her abilities to solve problems that will never make the evening news.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "mark-grayson",
        "rex-splode",
        "teen-team"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "Her powers let her build useful things as well as project shields and fight.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "She increasingly wants to use her abilities to solve problems that will never make the evening news.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Eve and Mark try to build a business around their powers so that helping people can also pay the bills.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/invincible/atom-eve.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "cecil-stedman",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "CECIL STEDMAN",
      "subtitle": "Director of the Global Defense Agency",
      "era": "EARTH DEFENSE",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 5,
      "summary": "Cecil coordinates Earth’s response to threats most civilians never hear about.",
      "briefing": "His authority gives him access to rapid transportation and teams that work under strict secrecy. He keeps contingencies for powerful allies because promises do not make anyone invulnerable.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "donald-ferguson",
        "gda",
        "mark-grayson"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "His authority gives him access to rapid transportation and teams that work under strict secrecy.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He keeps contingencies for powerful allies because promises do not make anyone invulnerable.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "His use of former enemies and invasive safeguards brings his relationship with Mark to a breaking point.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/invincible/cecil-stedman.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "donald-ferguson",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "DONALD FERGUSON",
      "subtitle": "GDA field coordinator",
      "era": "EARTH DEFENSE",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 6,
      "summary": "Donald carries Cecil’s orders into the field and keeps operations moving when communications break down.",
      "briefing": "He handles evacuations and threat response while the costumed teams deal with immediate dangers. He operates with a degree of trust few other agents have earned from the director.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "cecil-stedman",
        "gda"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "He handles evacuations and threat response while the costumed teams deal with immediate dangers.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He operates with a degree of trust few other agents have earned from the director.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Evidence that the agency has rebuilt him prompts Donald to investigate the parts of his own history he cannot remember.",
          "accent": "emerald",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "rex-splode",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "REX SLOAN / REX SPLODE",
      "subtitle": "Explosive charge specialist",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "crimson",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 7,
      "summary": "Rex can charge objects with energy and uses small projectiles because he can carry plenty of them.",
      "briefing": "He is quick to challenge teammates and often the first to complain about a plan. His confidence makes him effective under pressure even when it strains the people he works with.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "teen-team",
        "atom-eve",
        "dupli-kate"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "He is quick to challenge teammates and often the first to complain about a plan.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "His confidence makes him effective under pressure even when it strains the people he works with.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "During the attacks by alternate Marks, he puts his team’s survival ahead of his own.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/invincible/rex-splode.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "robot",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "ROBOT",
      "subtitle": "Remote operator and tactical planner",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 8,
      "summary": "Robot coordinates the Teen Team through a mechanical body capable of operating where human teammates cannot.",
      "briefing": "Several machines can be deployed without the loss of one ending the mission. His calm tactical advice can obscure how much information he chooses to keep to himself.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "teen-team",
        "monster-girl",
        "rex-splode"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "Several machines can be deployed without the loss of one ending the mission.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "His calm tactical advice can obscure how much information he chooses to keep to himself.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "His friendship with Amanda exposes how little a technically sound solution can do for a problem involving trust.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/invincible/robot.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "monster-girl",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "AMANDA / MONSTER GIRL",
      "subtitle": "Shape-shifting Guardians recruit",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 9,
      "summary": "Amanda can take the form of a large creature with strength far beyond her human body.",
      "briefing": "Each transformation makes her human form younger, so choosing to fight carries a personal cost. Her ability to hold the line against larger opponents makes her a valuable teammate.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "robot",
        "guardians-of-the-globe"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "Each transformation makes her human form younger, so choosing to fight carries a personal cost.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "Her ability to hold the line against larger opponents makes her a valuable teammate.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "The Flaxan conflict separates her and Robot from the rest of the team.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/invincible/monster-girl.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "dupli-kate",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "KATE CHA / DUPLI-KATE",
      "subtitle": "Duplication specialist",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 10,
      "summary": "Kate produces independently acting copies of herself, letting her cover several points at once.",
      "briefing": "Each copy can carry out its own part of an operation while sharing Kate’s experience and objectives. Seeing her copies take risks can make allies underestimate what those losses cost her.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "rex-splode",
        "the-immortal",
        "guardians-of-the-globe"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "Each copy can carry out its own part of an operation while sharing Kate’s experience and objectives.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "Seeing her copies take risks can make allies underestimate what those losses cost her.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Her apparent death in the Lizard League attack makes the value of a reserve copy painfully clear.",
          "accent": "emerald",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "the-immortal",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "THE IMMORTAL",
      "subtitle": "Veteran defender with regenerative abilities",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 11,
      "summary": "The Immortal has defended Earth for generations and can return after injuries that would kill other people.",
      "briefing": "His time on the original Guardians leaves him with strong views about how their successors should operate. He flies and can match many threats that would overwhelm a street-level hero.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "dupli-kate",
        "guardians-of-the-globe",
        "omni-man"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "His time on the original Guardians leaves him with strong views about how their successors should operate.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He flies and can match many threats that would overwhelm a street-level hero.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Mark encounters a future version of him whose rule has outlasted his judgment.",
          "accent": "emerald",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "allen-the-alien",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "ALLEN THE ALIEN",
      "subtitle": "Off-world evaluator",
      "era": "COALITION",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 12,
      "summary": "Allen travels between worlds to assess whether their defenders can repel threats from space.",
      "briefing": "A mix-up in his assignments leads him to Earth and to a conversation with Mark that neither expected. His visits give Mark a perspective that is very different from Nolan’s lessons about the universe.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "mark-grayson",
        "coalition-of-planets",
        "viltrumite-empire"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "A mix-up in his assignments leads him to Earth and to a conversation with Mark that neither expected.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "His visits give Mark a perspective that is very different from Nolan’s lessons about the universe.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "After an attack leaves him badly injured, Allen comes back stronger and becomes more central to the Coalition’s work.",
          "accent": "emerald",
          "minSeason": 2
        }
      ],
      "image": "images/invincible/allen-the-alien.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "amber-bennett",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "AMBER BENNETT",
      "subtitle": "Mark’s classmate and community volunteer",
      "era": "GRAYSON FAMILY",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 13,
      "summary": "Amber cares about what people do for their community when nobody is watching.",
      "briefing": "Her volunteer work gives Mark a point of contact with a life outside the costumed teams. Repeated absences make it harder for Mark to keep his private and public responsibilities separate.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "mark-grayson",
        "william-clockwell"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "Her volunteer work gives Mark a point of contact with a life outside the costumed teams.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "Repeated absences make it harder for Mark to keep his private and public responsibilities separate.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "The danger following Mark reaches Amber directly, forcing them to reassess what their relationship asks of her.",
          "accent": "emerald",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "william-clockwell",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "WILLIAM CLOCKWELL",
      "subtitle": "Mark’s closest school friend",
      "era": "GRAYSON FAMILY",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 14,
      "summary": "William notices that his best friend is keeping something from him long before he understands what it is.",
      "briefing": "He helps Mark navigate ordinary social problems even when Mark would rather face a physical threat. A visit to a college campus puts William near a danger neither friend anticipated.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "mark-grayson",
        "amber-bennett"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "He helps Mark navigate ordinary social problems even when Mark would rather face a physical threat.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "A visit to a college campus puts William near a danger neither friend anticipated.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "He supports Rick as Rick struggles with the physical and emotional consequences of the abduction.",
          "accent": "emerald",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "art-rosenbaum",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "ART ROSENBAUM",
      "subtitle": "Costume designer and confidant",
      "era": "EARTH DEFENSE",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 15,
      "summary": "Art makes clothing capable of surviving wear that would destroy an ordinary uniform.",
      "briefing": "He has been outfitting Nolan for years and helps Mark decide what kind of look belongs to him. The shop offers a private place to talk away from the agencies that monitor other heroes.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "omni-man",
        "debbie-grayson",
        "mark-grayson"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "He has been outfitting Nolan for years and helps Mark decide what kind of look belongs to him.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "The shop offers a private place to talk away from the agencies that monitor other heroes.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAILS",
          "value": "His examination of Nolan’s damaged costume helps Debbie ask better questions about the attack on the Guardians.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "EQUIPMENT",
          "title": "A NEW SUIT",
          "value": "Art makes Mark a blue-and-black suit and an outfit for Oliver when the younger hero starts working in the field.",
          "accent": "emerald",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "angstrom-levy",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "ANGSTROM LEVY",
      "subtitle": "Traveler between alternate worlds",
      "era": "ADVERSARIES",
      "status": "DOSSIER ON FILE",
      "accent": "crimson",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 16,
      "summary": "Levy can open portals to other realities and seeks to share knowledge drawn from his counterparts.",
      "briefing": "The worlds he visits give him evidence that different versions of the same person can make very different choices. The failure of his experiment leaves memories from other lives that he cannot easily distinguish from his own.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 2",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "mark-grayson",
        "mauler-twins",
        "invincible-war"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "The worlds he visits give him evidence that different versions of the same person can make very different choices.",
          "accent": "crimson",
          "minSeason": 2
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "The failure of his experiment leaves memories from other lives that he cannot easily distinguish from his own.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "He recruits alternate Invincibles and brings them to Mark’s world to discredit him.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
      "image": "images/invincible/angstrom-levy.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "oliver-grayson",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "OLIVER GRAYSON",
      "subtitle": "Mark’s younger half-brother",
      "era": "GRAYSON FAMILY",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 17,
      "summary": "Oliver grows unusually quickly because of his Thraxan heritage, which makes a stable childhood difficult to arrange.",
      "briefing": "Debbie gives him a home and insists that he be treated as a child while he is still learning how the world works. Mark tries to explain why having the power to stop someone is different from having the right to kill them.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 2",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "mark-grayson",
        "debbie-grayson",
        "omni-man"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "Debbie gives him a home and insists that he be treated as a child while he is still learning how the world works.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "Mark tries to explain why having the power to stop someone is different from having the right to kill them.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "As Kid Omni-Man, Oliver puts those lessons to a public test during his first missions.",
          "accent": "emerald",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "shapesmith",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "SHAPESMITH",
      "subtitle": "Shapeshifting Guardians recruit",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 18,
      "summary": "A new hero can alter his appearance and fits into Earth’s social customs better on some days than others.",
      "briefing": "His ability to extend and reshape his body gives his teammates ways around obstacles they cannot force open. He arrives with a personal connection to the mission that returned from Mars.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 2",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "guardians-of-the-globe",
        "mark-grayson"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "His ability to extend and reshape his body gives his teammates ways around obstacles they cannot force open.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He arrives with a personal connection to the mission that returned from Mars.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAILS",
          "value": "He eventually has to explain why the actual astronaut he impersonated never made it home.",
          "accent": "emerald",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "bulletproof",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "ZANDALE RANDOLPH / BULLETPROOF",
      "subtitle": "Flying Guardians recruit",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 19,
      "summary": "Bulletproof joins the Guardians with flight, strength, and durability suited to heavy rescue work.",
      "briefing": "He strengthens a team still learning how to cope with changes in its roster. His straightforward approach stands out among teammates whose abilities require more preparation.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 2",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "guardians-of-the-globe",
        "invincible-war"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "He strengthens a team still learning how to cope with changes in its roster.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "His straightforward approach stands out among teammates whose abilities require more preparation.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "He helps respond when the attacks by alternate Marks stretch the defenses of multiple cities.",
          "accent": "emerald",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "damien-darkblood",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "DAMIEN DARKBLOOD",
      "subtitle": "Occult investigator",
      "era": "EARTH DEFENSE",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 20,
      "summary": "Darkblood investigates the attack on the Guardians without relying on the GDA’s preferred explanation.",
      "briefing": "His presence produces a distinctive chill, and ordinary barriers are less useful against him than against most investigators. He has enough independence to pursue evidence that powerful people would rather leave alone.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "cecil-stedman",
        "guardians-of-the-globe"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "His presence produces a distinctive chill, and ordinary barriers are less useful against him than against most investigators.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He has enough independence to pursue evidence that powerful people would rather leave alone.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Mark encounters him again when a crisis in the underworld forces a temporary partnership.",
          "accent": "emerald",
          "minSeason": 4
        }
      ]
    },
    {
      "id": "conquest",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "CONQUEST",
      "subtitle": "Veteran Viltrumite enforcer",
      "era": "ADVERSARIES",
      "status": "DOSSIER ON FILE",
      "accent": "crimson",
      "minSeason": 3,
      "timelineDate": "SEASON 3",
      "chronologyOrder": 21,
      "summary": "Conquest considers the empire’s orders an invitation to demonstrate what its soldiers are capable of.",
      "briefing": "His long service and battle experience make him a threat even to other Viltrumites. He arrives when Mark has already exhausted himself defending the planet.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 3",
      "appearances": [
        "Season 3"
      ],
      "connections": [
        "mark-grayson",
        "viltrumite-empire",
        "thragg"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "His long service and battle experience make him a threat even to other Viltrumites.",
          "accent": "crimson",
          "minSeason": 3
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He arrives when Mark has already exhausted himself defending the planet.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Their next encounter takes place far from Earth as the Coalition’s war moves into the open.",
          "accent": "emerald",
          "minSeason": 4
        }
      ]
    },
    {
      "id": "thragg",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "GRAND REGENT THRAGG",
      "subtitle": "Leader of the Viltrumite Empire",
      "era": "ADVERSARIES",
      "status": "DOSSIER ON FILE",
      "accent": "crimson",
      "minSeason": 4,
      "timelineDate": "SEASON 4",
      "chronologyOrder": 22,
      "summary": "Thragg commands the empire’s remaining warriors and treats preserving their people as a strategic necessity.",
      "briefing": "His personal strength gives him authority even over soldiers who pay little attention to rank. He is willing to reconsider how the empire should grow when a direct victory becomes costly.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 4",
      "appearances": [
        "Season 4"
      ],
      "connections": [
        "viltrumite-empire",
        "omni-man",
        "conquest"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "His personal strength gives him authority even over soldiers who pay little attention to rank.",
          "accent": "crimson",
          "minSeason": 4
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "He is willing to reconsider how the empire should grow when a direct victory becomes costly.",
          "accent": "gold",
          "minSeason": 4
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAILS",
          "value": "The fighting eventually brings him into direct contact with Nolan and Mark.",
          "accent": "emerald",
          "minSeason": 4
        }
      ]
    },
    {
      "id": "mauler-twins",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "THE MAULER TWINS",
      "subtitle": "Cloning specialists and repeat escapees",
      "era": "ADVERSARIES",
      "status": "DOSSIER ON FILE",
      "accent": "crimson",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 23,
      "summary": "The Maulers are gifted researchers who repeatedly use cloning to replace their losses.",
      "briefing": "They deliberately avoid an obvious way to identify the original, which keeps each version convinced he is the real one. Their equipment and expertise can be hired by someone who has little regard for side effects.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "robot",
        "angstrom-levy",
        "cecil-stedman"
      ],
      "lens": [
        {
          "label": "DOSSIER",
          "title": "FIELD BACKGROUND",
          "value": "They deliberately avoid an obvious way to identify the original, which keeps each version convinced he is the real one.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "PROFILE",
          "title": "OPERATING NOTE",
          "value": "Their equipment and expertise can be hired by someone who has little regard for side effects.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Levy needs the twins to build the apparatus that will link his experiences across worlds.",
          "accent": "emerald",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "teen-team",
      "iconKey": "agency",
      "type": "faction",
      "categoryLabel": "ORGANIZATION FILE",
      "title": "TEEN TEAM",
      "subtitle": "Organizational dossier",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 24,
      "summary": "The young crew that gives Mark his first look at how a costumed team operates.",
      "briefing": "Robot organizes communication and tactics for a roster that includes Eve, Rex, and Kate. Members use headquarters equipment to regroup between emergencies.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "atom-eve",
        "rex-splode",
        "robot",
        "dupli-kate"
      ],
      "lens": [
        {
          "label": "FIELD REPORT",
          "title": "ORIGINS",
          "value": "Robot organizes communication and tactics for a roster that includes Eve, Rex, and Kate.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "OPERATIONS",
          "title": "CAPABILITIES",
          "value": "Members use headquarters equipment to regroup between emergencies.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "ASSESSMENT",
          "title": "POINTS OF INTEREST",
          "value": "The team is already coordinating large fights when Mark meets them.",
          "accent": "crimson",
          "minSeason": 1
        }
      ]
    },
    {
      "id": "guardians-of-the-globe",
      "iconKey": "agency",
      "type": "faction",
      "categoryLabel": "ORGANIZATION FILE",
      "title": "GUARDIANS OF THE GLOBE",
      "subtitle": "Organizational dossier",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 25,
      "summary": "Earth’s best-known superhero team and the organization built to continue its work.",
      "briefing": "The original roster includes the Immortal and draws on power sets as different as speed, flight, and aquatic combat. After the attack on the old team, new recruits audition to fill its roles.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "the-immortal",
        "monster-girl",
        "dupli-kate",
        "cecil-stedman",
        "black-samson",
        "shrinking-rae"
      ],
      "lens": [
        {
          "label": "FIELD REPORT",
          "title": "ORIGINS",
          "value": "The original roster includes the Immortal and draws on power sets as different as speed, flight, and aquatic combat.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "OPERATIONS",
          "title": "CAPABILITIES",
          "value": "After the attack on the old team, new recruits audition to fill its roles.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "ASSESSMENT",
          "title": "POINTS OF INTEREST",
          "value": "The replacement team has to build working relationships under GDA oversight.",
          "accent": "crimson",
          "minSeason": 1
        }
      ]
    },
    {
      "id": "gda",
      "iconKey": "agency",
      "type": "faction",
      "categoryLabel": "ORGANIZATION FILE",
      "title": "GLOBAL DEFENSE AGENCY",
      "subtitle": "Organizational dossier",
      "era": "EARTH DEFENSE",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 26,
      "summary": "A clandestine agency that monitors extraordinary threats to Earth.",
      "briefing": "Its staff coordinates evacuations, analyzes incidents, and maintains facilities that civilian agencies cannot access. Some of its defenses are kept secret from the very heroes it works with.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "cecil-stedman",
        "donald-ferguson",
        "guardians-of-the-globe"
      ],
      "lens": [
        {
          "label": "FIELD REPORT",
          "title": "ORIGINS",
          "value": "Its staff coordinates evacuations, analyzes incidents, and maintains facilities that civilian agencies cannot access.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "OPERATIONS",
          "title": "CAPABILITIES",
          "value": "Some of its defenses are kept secret from the very heroes it works with.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "ASSESSMENT",
          "title": "POINTS OF INTEREST",
          "value": "Access to information is one of Cecil’s main tools for managing competing operations.",
          "accent": "crimson",
          "minSeason": 1
        }
      ],
      "image": "images/invincible/gda.jpg",
      "imagePos": "center center"
    },
    {
      "id": "coalition-of-planets",
      "iconKey": "agency",
      "type": "faction",
      "categoryLabel": "ORGANIZATION FILE",
      "title": "COALITION OF PLANETS",
      "subtitle": "Organizational dossier",
      "era": "COALITION",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 27,
      "summary": "An alliance trying to stop the spread of Viltrumite rule.",
      "briefing": "Member worlds share information about which planets are under pressure and what kinds of defense work. Allen’s experience in the field gives the alliance a direct link to Earth’s situation.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 2",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "allen-the-alien",
        "viltrumite-empire",
        "omni-man",
        "thaedus",
        "battle-beast"
      ],
      "lens": [
        {
          "label": "FIELD REPORT",
          "title": "ORIGINS",
          "value": "Member worlds share information about which planets are under pressure and what kinds of defense work.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "OPERATIONS",
          "title": "CAPABILITIES",
          "value": "Allen’s experience in the field gives the alliance a direct link to Earth’s situation.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "ASSESSMENT",
          "title": "POINTS OF INTEREST",
          "value": "Unable to match the empire in every fight, the Coalition looks for weaknesses it can use more broadly.",
          "accent": "crimson",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "viltrumite-empire",
      "iconKey": "agency",
      "type": "faction",
      "categoryLabel": "ORGANIZATION FILE",
      "title": "VILTRUMITE EMPIRE",
      "subtitle": "Organizational dossier",
      "era": "COALITION",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 28,
      "summary": "The expansionist power behind the orders Nolan received before settling on Earth.",
      "briefing": "Viltrumites take advantage of longevity and mobility to operate across years and worlds. A single operative can spend decades building influence before demanding obedience.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "omni-man",
        "coalition-of-planets",
        "thragg",
        "anissa"
      ],
      "lens": [
        {
          "label": "FIELD REPORT",
          "title": "ORIGINS",
          "value": "Viltrumites take advantage of longevity and mobility to operate across years and worlds.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "OPERATIONS",
          "title": "CAPABILITIES",
          "value": "A single operative can spend decades building influence before demanding obedience.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "ASSESSMENT",
          "title": "POINTS OF INTEREST",
          "value": "Resistance forces need intelligence and alliances to compensate for the imbalance in raw strength.",
          "accent": "crimson",
          "minSeason": 1
        }
      ]
    },
    {
      "id": "invincible-war",
      "iconKey": "event",
      "type": "event",
      "categoryLabel": "EVENT FILE",
      "title": "INVINCIBLE WAR",
      "subtitle": "Coordinated attack on Earth",
      "era": "ADVERSARIES",
      "status": "DOSSIER ON FILE",
      "accent": "crimson",
      "minSeason": 3,
      "timelineDate": "SEASON 3",
      "chronologyOrder": 29,
      "summary": "A coordinated assault on Earth involving hostile versions of Mark Grayson.",
      "briefing": "The attackers exploit the public’s instinct to trust or recognize Invincible’s costume. With many cities under attack, Earth’s defenders have to choose which incidents they can get to in time.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 3",
      "appearances": [
        "Season 3"
      ],
      "connections": [
        "angstrom-levy",
        "mark-grayson",
        "guardians-of-the-globe"
      ],
      "lens": [
        {
          "label": "FIELD REPORT",
          "title": "ORIGINS",
          "value": "The attackers exploit the public’s instinct to trust or recognize Invincible’s costume.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "OPERATIONS",
          "title": "CAPABILITIES",
          "value": "With many cities under attack, Earth’s defenders have to choose which incidents they can get to in time.",
          "accent": "emerald",
          "minSeason": 3
        },
        {
          "label": "ASSESSMENT",
          "title": "POINTS OF INTEREST",
          "value": "Angstrom Levy uses travel between realities to bring in attackers that the usual defenses did not anticipate.",
          "accent": "crimson",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "black-samson",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "BLACK SAMSON",
      "subtitle": "Veteran Guardian",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 30,
      "summary": "A veteran returns to guide the new Guardians after losing the abilities that once defined him.",
      "briefing": "During his time without powers, he relies on a suit to stand with his teammates. He brings experience of the original team to a roster mostly new to working with one another.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "guardians-of-the-globe",
        "robot"
      ],
      "lens": [
        {
          "label": "PROFILE",
          "title": "FIELD BACKGROUND",
          "value": "During his time without powers, he relies on a suit to stand with his teammates.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "OPERATIONS",
          "title": "FIELD NOTE",
          "value": "He brings experience of the original team to a roster mostly new to working with one another.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "CASE DETAILS",
          "value": "A severe injury helps reveal that the loss of his original powers was temporary.",
          "accent": "crimson",
          "minSeason": 1
        }
      ]
    },
    {
      "id": "shrinking-rae",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "SHRINKING RAE",
      "subtitle": "Size-changing rescue specialist",
      "era": "GUARDIANS",
      "status": "DOSSIER ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 31,
      "summary": "Rae joins the replacement Guardians and can reach places a full-sized teammate cannot.",
      "briefing": "Shrinking allows her to pass obstacles that heavier fighters have to destroy. She is vulnerable to being trapped when she works without teammates who can extract her.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "guardians-of-the-globe",
        "rex-splode"
      ],
      "lens": [
        {
          "label": "PROFILE",
          "title": "FIELD BACKGROUND",
          "value": "Shrinking allows her to pass obstacles that heavier fighters have to destroy.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "OPERATIONS",
          "title": "FIELD NOTE",
          "value": "She is vulnerable to being trapped when she works without teammates who can extract her.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "Surviving the Lizard League fight forces her to reconsider how much of her life she wants to give to the Guardians.",
          "accent": "crimson",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "battle-beast",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "BATTLE BEAST",
      "subtitle": "Off-world champion",
      "era": "ADVERSARIES",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 32,
      "summary": "A wandering warrior joins a fight on Earth in the hope of meeting someone strong enough to challenge him.",
      "briefing": "He judges opponents by what they can do under pressure. A local boss can enlist his help, but cannot make him stay for a fight that no longer interests him.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 1",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "mark-grayson",
        "allen-the-alien",
        "viltrumite-empire"
      ],
      "lens": [
        {
          "label": "PROFILE",
          "title": "FIELD BACKGROUND",
          "value": "He judges opponents by what they can do under pressure.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "OPERATIONS",
          "title": "FIELD NOTE",
          "value": "A local boss can enlist his help, but cannot make him stay for a fight that no longer interests him.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "The Coalition’s struggle gives him another opportunity to test himself against Viltrumite fighters.",
          "accent": "crimson",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "thaedus",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "THAEDUS",
      "subtitle": "Leader of the Coalition of Planets",
      "era": "COALITION",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 33,
      "summary": "Thaedus coordinates the worlds seeking to survive Viltrumite expansion.",
      "briefing": "He weighs what each member world can contribute to a fight it cannot win alone. His interest in Allen reflects the need for allies who can survive direct encounters with Viltrumite warriors.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 2",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "coalition-of-planets",
        "allen-the-alien",
        "thragg"
      ],
      "lens": [
        {
          "label": "PROFILE",
          "title": "FIELD BACKGROUND",
          "value": "He weighs what each member world can contribute to a fight it cannot win alone.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "OPERATIONS",
          "title": "FIELD NOTE",
          "value": "His interest in Allen reflects the need for allies who can survive direct encounters with Viltrumite warriors.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "The war brings his opposition to the empire into open conflict with Thragg.",
          "accent": "crimson",
          "minSeason": 4
        }
      ]
    },
    {
      "id": "anissa",
      "iconKey": "person",
      "type": "character",
      "categoryLabel": "PERSONNEL FILE",
      "title": "ANISSA",
      "subtitle": "Viltrumite emissary",
      "era": "ADVERSARIES",
      "status": "DOSSIER ON FILE",
      "accent": "gold",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 34,
      "summary": "Anissa visits Earth and asks why Mark is unwilling to accept protection on the empire’s terms.",
      "briefing": "She treats human politics as a barrier to solving problems that a Viltrumite can overcome by force. Mark has to hear her argument out while knowing she can easily overpower him.",
      "intelLabel": "FIRST ACTIVE",
      "intelValue": "Season 2",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "mark-grayson",
        "viltrumite-empire",
        "thragg"
      ],
      "lens": [
        {
          "label": "PROFILE",
          "title": "FIELD BACKGROUND",
          "value": "She treats human politics as a barrier to solving problems that a Viltrumite can overcome by force.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "OPERATIONS",
          "title": "FIELD NOTE",
          "value": "Mark has to hear her argument out while knowing she can easily overpower him.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "CASE UPDATE",
          "title": "LATER DEVELOPMENTS",
          "value": "She remains part of the imperial fighting force when the conflict with the Coalition moves beyond its early encounters.",
          "accent": "crimson",
          "minSeason": 4
        }
      ]
    }
  ],
  "seasons": [
    {
      "season": 1,
      overview: {"synopsis":"Mark Grayson starts superhero training under his father and finds that rescues rarely fit around school and family."},
      "title": "SEASON 1",
      "year": "2021",
      "episodes": [
        {
          "episode": 1,
          "title": "It's About Time",
          "airdate": "2021-03-26",
          "summary": "Mark waits for his powers to arrive and finally gets a chance to train with his father.",
          "dossiers": [
            "mark-grayson",
            "omni-man",
            "debbie-grayson"
          ]
        },
        {
          "episode": 2,
          "title": "Here Goes Nothing",
          "airdate": "2021-03-26",
          "summary": "Mark meets the Teen Team during an invasion and has to learn what fighting alongside other heroes requires.",
          "dossiers": [
            "mark-grayson",
            "teen-team",
            "atom-eve"
          ]
        },
        {
          "episode": 3,
          "title": "Who You Calling Ugly?",
          "airdate": "2021-03-26",
          "summary": "The GDA sets out to recruit a new team while Mark tries to spend time with Amber.",
          "dossiers": [
            "cecil-stedman",
            "guardians-of-the-globe",
            "amber-bennett"
          ]
        },
        {
          "episode": 4,
          "title": "Neil Armstrong, Eat Your Heart Out",
          "airdate": "2021-04-02",
          "summary": "Mark helps guard a crew on Mars while Debbie and Nolan take time away from the city.",
          "dossiers": [
            "mark-grayson",
            "debbie-grayson",
            "omni-man"
          ]
        },
        {
          "episode": 5,
          "title": "That Actually Hurt",
          "airdate": "2021-04-09",
          "summary": "Mark makes a promise to a local protector whose idea of justice puts him at odds with the Teen Team.",
          "dossiers": [
            "mark-grayson",
            "atom-eve",
            "teen-team",
            "battle-beast"
          ]
        },
        {
          "episode": 6,
          "title": "You Look Kinda Dead",
          "airdate": "2021-04-16",
          "summary": "A college visit leaves Mark and William facing a danger neither of them expected.",
          "dossiers": [
            "mark-grayson",
            "william-clockwell"
          ]
        },
        {
          "episode": 7,
          "title": "We Need to Talk",
          "airdate": "2021-04-23",
          "summary": "Debbie’s investigation brings her closer to the truth, and Cecil has to decide whether to act on what he knows.",
          "dossiers": [
            "debbie-grayson",
            "cecil-stedman",
            "omni-man"
          ]
        },
        {
          "episode": 8,
          "title": "Where I Really Come From",
          "airdate": "2021-04-30",
          "summary": "Nolan explains why he came to Earth and asks Mark to accept a future he cannot reconcile with the life he knows.",
          "dossiers": [
            "omni-man",
            "mark-grayson",
            "viltrumite-empire"
          ]
        },
        {
          "episode": 9,
          "title": "Invincible: Atom Eve (Special)",
          "airdate": "2023-07-22",
          "summary": "Before joining the Teen Team, Eve discovers abilities her family struggles to understand and looks for answers about where they came from.",
          "dossiers": [
            "atom-eve",
            "teen-team"
          ],
          "code": "SPECIAL"
        }
      ]
    },
    {
      "season": 2,
      overview: {"synopsis":"New responsibilities on Earth collide with a stranger’s project spanning alternate realities."},
      "title": "SEASON 2",
      "year": "2023–2024",
      "episodes": [
        {
          "episode": 1,
          "title": "A Lesson for Your Next Life",
          "airdate": "2023-11-03",
          "summary": "Mark returns to field work under Cecil’s supervision while Angstrom Levy seeks help with a project that spans realities.",
          "dossiers": [
            "mark-grayson",
            "cecil-stedman",
            "angstrom-levy"
          ]
        },
        {
          "episode": 2,
          "title": "In About Six Hours I Lose My Virginity to a Fish",
          "airdate": "2023-11-10",
          "summary": "Mark gets pulled into a dispute over an old promise Nolan made, and Debbie searches for people who understand what she has lost.",
          "dossiers": [
            "mark-grayson",
            "debbie-grayson",
            "omni-man"
          ]
        },
        {
          "episode": 3,
          "title": "This Missive, This Machination",
          "airdate": "2023-11-17",
          "summary": "Allen returns with news from Earth and draws the attention of people who would rather his report never reached the Coalition.",
          "dossiers": [
            "allen-the-alien",
            "coalition-of-planets",
            "thaedus"
          ]
        },
        {
          "episode": 4,
          "title": "It's Been a While",
          "airdate": "2023-11-24",
          "summary": "An off-world request reunites Mark with Nolan and puts an unfamiliar family in the path of the empire.",
          "dossiers": [
            "mark-grayson",
            "omni-man",
            "oliver-grayson"
          ]
        },
        {
          "episode": 5,
          "title": "This Must Come as a Shock",
          "airdate": "2024-03-14",
          "summary": "A threat from Mars forces the Guardians to divide their attention between a mission in space and an attack on Earth.",
          "dossiers": [
            "guardians-of-the-globe",
            "shapesmith",
            "dupli-kate",
            "shrinking-rae"
          ]
        },
        {
          "episode": 6,
          "title": "It's Not That Simple",
          "airdate": "2024-03-21",
          "summary": "The Guardians have to regroup after a disastrous fight while Donald looks for answers about his past.",
          "dossiers": [
            "guardians-of-the-globe",
            "donald-ferguson"
          ]
        },
        {
          "episode": 7,
          "title": "I'm Not Going Anywhere",
          "airdate": "2024-03-28",
          "summary": "Mark and Amber reckon with the danger that follows him, just as a threat to his home draws closer.",
          "dossiers": [
            "mark-grayson",
            "amber-bennett",
            "angstrom-levy",
            "anissa"
          ]
        },
        {
          "episode": 8,
          "title": "I Thought You Were Stronger",
          "airdate": "2024-04-04",
          "summary": "Levy uses his portals to draw Mark away from his family and into unfamiliar worlds.",
          "dossiers": [
            "angstrom-levy",
            "mark-grayson",
            "debbie-grayson"
          ]
        }
      ]
    },
    {
      "season": 3,
      overview: {"synopsis":"Intensified training and a new threat test how far Mark is willing to follow Cecil’s orders."},
      "title": "SEASON 3",
      "year": "2025",
      "episodes": [
        {
          "episode": 1,
          "title": "You're Not Laughing Now",
          "airdate": "2025-02-06",
          "summary": "Cecil pushes Mark to train harder as a new crisis tests Earth’s defenses.",
          "dossiers": [
            "cecil-stedman",
            "mark-grayson",
            "gda"
          ]
        },
        {
          "episode": 2,
          "title": "A Deal with the Devil",
          "airdate": "2025-02-06",
          "summary": "A dispute over Cecil’s methods deepens as Mark learns what the agency is prepared to do to control its allies.",
          "dossiers": [
            "cecil-stedman",
            "mark-grayson",
            "gda"
          ]
        },
        {
          "episode": 3,
          "title": "You Want a Real Costume, Right?",
          "airdate": "2025-02-06",
          "summary": "Mark changes his uniform as Oliver grows eager to help defend Earth himself.",
          "dossiers": [
            "mark-grayson",
            "atom-eve",
            "oliver-grayson"
          ]
        },
        {
          "episode": 4,
          "title": "You Were My Hero",
          "airdate": "2025-02-13",
          "summary": "Mark visits a future whose defender has made choices he cannot accept; Nolan faces a decision of his own off-world.",
          "dossiers": [
            "the-immortal",
            "mark-grayson",
            "omni-man"
          ]
        },
        {
          "episode": 5,
          "title": "This Was Supposed to Be Easy",
          "airdate": "2025-02-20",
          "summary": "Routine work turns personal for Mark, while the people around him try to find a direction outside their old teams.",
          "dossiers": [
            "mark-grayson",
            "atom-eve",
            "rex-splode"
          ]
        },
        {
          "episode": 6,
          "title": "All I Can Say Is I'm Sorry",
          "airdate": "2025-02-27",
          "summary": "Mark meets a father whose family suffered in a disaster tied to the Graysons.",
          "dossiers": [
            "mark-grayson",
            "omni-man"
          ]
        },
        {
          "episode": 7,
          "title": "What Have I Done?",
          "airdate": "2025-03-06",
          "summary": "Multiple cities come under attack by hostile Invincibles and the Guardians are stretched past their limits.",
          "dossiers": [
            "invincible-war",
            "angstrom-levy",
            "guardians-of-the-globe"
          ]
        },
        {
          "episode": 8,
          "title": "I Thought You'd Never Shut Up",
          "airdate": "2025-03-13",
          "summary": "A Viltrumite veteran reaches Earth before Mark has recovered enough to face him.",
          "dossiers": [
            "conquest",
            "mark-grayson",
            "viltrumite-empire"
          ]
        }
      ]
    },
    {
      "season": 4,
      overview: {"synopsis":"Mark considers how to use his strength while people he cares about deal with the fallout of recent attacks."},
      "title": "SEASON 4",
      "year": "2026",
      "episodes": [
        {
          "episode": 1,
          "title": "Making the World a Better Place",
          "airdate": "2026-03-18",
          "summary": "After the attacks, Mark tries to put his strength to better use while the people closest to him adjust to what happened.",
          "dossiers": [
            "mark-grayson",
            "atom-eve",
            "invincible-war"
          ]
        },
        {
          "episode": 2,
          "title": "I'll Give You the Grand Tour",
          "airdate": "2026-03-18",
          "summary": "The return of a familiar enemy calls old loyalties into question.",
          "dossiers": [
            "mark-grayson",
            "coalition-of-planets"
          ]
        },
        {
          "episode": 3,
          "title": "I Gotta Get Some Air",
          "airdate": "2026-03-18",
          "summary": "Mark wrestles with the consequences of his choices while Oliver takes on a new responsibility.",
          "dossiers": [
            "mark-grayson",
            "damien-darkblood"
          ]
        },
        {
          "episode": 4,
          "title": "Hurm",
          "airdate": "2026-03-25",
          "summary": "Mark encounters Darkblood again amid a struggle in the underworld.",
          "dossiers": [
            "mark-grayson",
            "damien-darkblood"
          ]
        },
        {
          "episode": 5,
          "title": "Give Us a Moment",
          "airdate": "2026-04-01",
          "summary": "As the war intensifies, Mark’s family searches for room to make decisions of its own.",
          "dossiers": [
            "mark-grayson",
            "debbie-grayson",
            "oliver-grayson"
          ]
        },
        {
          "episode": 6,
          "title": "You Look Horrible",
          "airdate": "2026-04-08",
          "summary": "The Coalition and the Viltrumites force each other into more direct confrontation.",
          "dossiers": [
            "coalition-of-planets",
            "viltrumite-empire",
            "conquest"
          ]
        },
        {
          "episode": 7,
          "title": "Don't Do Anything Rash",
          "airdate": "2026-04-15",
          "summary": "Mark and Nolan face the consequences of a war that has made even their alliances dangerous.",
          "dossiers": [
            "mark-grayson",
            "omni-man",
            "coalition-of-planets"
          ]
        },
        {
          "episode": 8,
          "title": "Don't Leave Me Hanging Here",
          "airdate": "2026-04-22",
          "summary": "Thragg’s next move brings the conflict home and leaves Mark with choices that strength alone cannot settle.",
          "dossiers": [
            "thragg",
            "mark-grayson",
            "viltrumite-empire"
          ]
        }
      ]
    }
  ],
  "credits": {
    "creators": [
      {
        "personId": "robert-kirkman",
        "role": "Creator"
      }
    ],
    "directors": [],
    "writers": [],
    "cast": [
      {
        "personId": "steven-yeun",
        "character": "Mark Grayson / Invincible",
        "dossierId": "mark-grayson"
      },
      {
        "personId": "jk-simmons",
        "character": "Nolan Grayson / Omni-Man",
        "dossierId": "omni-man"
      },
      {
        "personId": "sandra-oh",
        "character": "Debbie Grayson",
        "dossierId": "debbie-grayson"
      },
      {
        "personId": "gillian-jacobs",
        "character": "Samantha Eve Wilkins / Atom Eve",
        "dossierId": "atom-eve"
      },
      {
        "personId": "walton-goggins",
        "character": "Cecil Stedman",
        "dossierId": "cecil-stedman"
      },
      {
        "personId": "chris-diamantopoulos",
        "character": "Donald Ferguson",
        "dossierId": "donald-ferguson"
      },
      {
        "personId": "jason-mantzoukas",
        "character": "Rex Sloan / Rex Splode",
        "dossierId": "rex-splode"
      },
      {
        "personId": "zachary-quinto",
        "character": "Robot",
        "dossierId": "robot"
      },
      {
        "personId": "grey-delisle",
        "character": "Amanda / Monster Girl (human form)",
        "dossierId": "monster-girl"
      },
      {
        "personId": "kevin-michael-richardson",
        "character": "Monster Girl (transformed voice)",
        "dossierId": "monster-girl"
      },
      {
        "personId": "malese-jow",
        "character": "Kate Cha / Dupli-Kate",
        "dossierId": "dupli-kate"
      },
      {
        "personId": "ross-marquand",
        "character": "The Immortal",
        "dossierId": "the-immortal"
      },
      {
        "personId": "seth-rogen",
        "character": "Allen the Alien",
        "dossierId": "allen-the-alien"
      },
      {
        "personId": "zazie-beetz",
        "character": "Amber Bennett",
        "dossierId": "amber-bennett"
      },
      {
        "personId": "andrew-rannells",
        "character": "William Clockwell",
        "dossierId": "william-clockwell"
      },
      {
        "personId": "mark-hamill",
        "character": "Art Rosenbaum",
        "dossierId": "art-rosenbaum"
      },
      {
        "personId": "sterling-k-brown",
        "character": "Angstrom Levy",
        "dossierId": "angstrom-levy"
      },
      {
        "personId": "christian-convery",
        "character": "Oliver Grayson",
        "dossierId": "oliver-grayson"
      },
      {
        "personId": "ben-schwartz",
        "character": "Shapesmith",
        "dossierId": "shapesmith"
      },
      {
        "personId": "jay-pharoah",
        "character": "Zandale Randolph / Bulletproof",
        "dossierId": "bulletproof"
      },
      {
        "personId": "clancy-brown",
        "character": "Damien Darkblood",
        "dossierId": "damien-darkblood"
      },
      {
        "personId": "jeffrey-dean-morgan",
        "character": "Conquest",
        "dossierId": "conquest"
      },
      {
        "personId": "lee-pace",
        "character": "Grand Regent Thragg",
        "dossierId": "thragg"
      },
      {
        "personId": "kevin-michael-richardson",
        "character": "The Mauler Twins",
        "dossierId": "mauler-twins"
      },
      {
        "personId": "khary-payton",
        "character": "Black Samson",
        "dossierId": "black-samson"
      },
      {
        "personId": "grey-delisle",
        "character": "Shrinking Rae",
        "dossierId": "shrinking-rae"
      },
      {
        "personId": "michael-dorn",
        "character": "Battle Beast",
        "dossierId": "battle-beast"
      },
      {
        "personId": "peter-cullen",
        "character": "Thaedus",
        "dossierId": "thaedus"
      },
      {
        "personId": "shantel-vansanten",
        "character": "Anissa",
        "dossierId": "anissa"
      }
    ]
  }
};
