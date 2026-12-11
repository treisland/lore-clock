// Winchester field archive. Source and image credits: images/supernatural/SOURCES.md.
window.LORE_SHOWS = window.LORE_SHOWS || {};

window.LORE_SHOWS.supernatural = {
  "id": "supernatural",
  "medium": "tv",
  "mode": "archive",
  "archiveStats": {
    "status": "CASEBOOK",
    "span": "2005–2008",
    "seasons": "SEASONS 1–3",
    "episodes": "60 EPISODES",
    "network": "THE WB / THE CW"
  },
  "title": "SUPERNATURAL",
  "titleLeft": "SUPER",
  "titleRight": "NATURAL",
  "badge": "WINCHESTER CASE FILES",
  "archiveLabel": "WINCHESTER FIELD JOURNAL // SEASONS 1–3",
  "statusPill": "CASEBOOK OPEN // THREE SEASONS",
  "eyebrow": "AMERICAN BACKROADS // 2005–2008",
  "subtitle": "Seasons 1–3 Archive & Winchester Case Files",
  "synopsis": "When their father vanishes, Sam and Dean Winchester pick up his trail across the American backroads. Local legends become active cases, and the brothers have to decide which clues to trust and what they owe the family that trained them to hunt.",
  "coverImage": "images/supernatural/cover.jpg",
  "coverPos": "center 12%",
  "tags": [
    "mystery",
    "horror",
    "hunters",
    "road trip",
    "archive"
  ],
  "themes": [
    {
      "id": "supernatural-roadhouse",
      "label": "ROADHOUSE"
    }
  ],
  "defaultTheme": "supernatural-roadhouse",
  "phaseLabels": {
    "archive": "WINCHESTER CASE FILES // 2005–2007"
  },
  "particleColors": [
    "#d49853",
    "#839e86",
    "#c65b49",
    "#a1a4a8"
  ],
  "categories": [
    {
      "id": "all",
      "label": "ALL DOSSIERS"
    },
    {
      "id": "hunter",
      "label": "HUNTERS & ALLIES"
    },
    {
      "id": "case",
      "label": "CASE FILES"
    },
    {
      "id": "location",
      "label": "LOCATIONS"
    },
    {
      "id": "relic",
      "label": "FIELD EQUIPMENT"
    }
  ],
  "icons": {
    "badge": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"><polygon points=\"32,8 38,22 54,24 42,34 45,50 32,42 19,50 22,34 10,24 26,22\" stroke-linejoin=\"round\"/></svg>",
    "compass": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"><circle cx=\"32\" cy=\"32\" r=\"22\"/><polygon points=\"32,14 38,32 32,50 26,32\" stroke-linejoin=\"round\"/></svg>",
    "vault": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"><rect x=\"12\" y=\"12\" width=\"40\" height=\"40\" rx=\"4\"/><circle cx=\"32\" cy=\"32\" r=\"11\"/></svg>",
    "case": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"><path d=\"M11 18h42v33H11zM22 18v-6h20v6M11 30h42M27 30v7h10v-7\" stroke-linejoin=\"round\"/></svg>"
  },
  "dossiers": [
    {
      "id": "sam-winchester",
      "iconKey": "badge",
      "type": "hunter",
      "categoryLabel": "HUNTERS & ALLIES",
      "title": "SAM WINCHESTER",
      "subtitle": "Hunter // Reluctant Return",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 1,
      "summary": "A missing father pulls Sam away from law school and back into the family trade.",
      "briefing": "Sam treats each encounter as a case to examine before deciding what is hunting whom.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "A life beyond the road",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "dean-winchester",
        "john-winchester"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "A return to hunting",
          "value": "The search for John gives Sam a reason to reopen a life he thought he had left.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "FIELD NOTES",
          "title": "Casework first",
          "value": "Witness accounts and local records give Sam a way to test the family's working theories.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE INDEX",
          "title": "Stanford lead",
          "value": "Sam has a life and plans at Stanford before Dean arrives with news of their father.",
          "accent": "gold",
          "minSeason": 1
        }
      ],
      "image": "images/supernatural/s1e06.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "dean-winchester",
      "iconKey": "badge",
      "type": "hunter",
      "categoryLabel": "HUNTERS & ALLIES",
      "title": "DEAN WINCHESTER",
      "subtitle": "Hunter // Road Veteran",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 2,
      "summary": "Dean follows a trail of cryptic leads after John disappears on a hunt.",
      "briefing": "He relies on practical experience and knows when a local legend is worth taking seriously.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Find John",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "sam-winchester",
        "john-winchester",
        "impala"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "Life on the road",
          "value": "The Impala carries Dean from one short-lived base to the next.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "FIELD NOTES",
          "title": "Family trade",
          "value": "Dean learned to hunt beside his father and brings Sam back into the search.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "CASE INDEX",
          "title": "The pilot case",
          "value": "Dean brings a recording from John and asks Sam to give the search a weekend.",
          "accent": "emerald",
          "minSeason": 1
        }
      ],
      "image": "images/supernatural/s1e05.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "john-winchester",
      "iconKey": "badge",
      "type": "hunter",
      "categoryLabel": "HUNTERS & ALLIES",
      "title": "JOHN WINCHESTER",
      "subtitle": "Hunter // Missing Person",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 3,
      "summary": "John disappears while investigating a case, leaving his sons to reconstruct his trail.",
      "briefing": "His notes preserve fragments of years of investigations, but rarely explain the full reason for his next move.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Follow the trail",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "sam-winchester",
        "dean-winchester",
        "hunters-journal"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "A family case",
          "value": "The fire in Lawrence started John's search for an explanation.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "FIELD NOTES",
          "title": "Fragmented clues",
          "value": "The sons often get a destination or an instruction without knowing what John expects to find.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE INDEX",
          "title": "A missing hunter",
          "value": "The brothers know John was following a case, but initially have to reconstruct his route from old traces.",
          "accent": "gold",
          "minSeason": 1
        }
      ],
      "image": "images/supernatural/s1e21.jpg",
      "imagePos": "center 12%"
    },
    {
      "id": "impala",
      "iconKey": "vault",
      "type": "relic",
      "categoryLabel": "FIELD EQUIPMENT",
      "title": "THE IMPALA",
      "subtitle": "Field Transport // Mobile Base",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 4,
      "summary": "A black Chevrolet Impala is the brothers' transport, supply locker and one reliable piece of home.",
      "briefing": "Its trunk carries the gear that lets the brothers switch from interviewing witnesses to investigating a site.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Keep moving",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "dean-winchester",
        "hunters-journal"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "A familiar anchor",
          "value": "For Dean, the car is a constant in a life of rented rooms and temporary addresses.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "FIELD NOTES",
          "title": "Case-to-case transport",
          "value": "The brothers' itineraries follow leads, not a fixed route.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "CASE INDEX",
          "title": "Room for supplies",
          "value": "Keeping case gear together lets the brothers arrive ready even when a lead changes unexpectedly.",
          "accent": "emerald",
          "minSeason": 1
        }
      ],
      "image": "images/supernatural/s1e17.jpg",
      "imagePos": "center center"
    },
    {
      "id": "hunters-journal",
      "iconKey": "vault",
      "type": "relic",
      "categoryLabel": "FIELD EQUIPMENT",
      "title": "JOHN’S JOURNAL",
      "subtitle": "Field Records // Working Reference",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "gold",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 5,
      "summary": "John's journal links local stories to earlier investigations and recorded sightings.",
      "briefing": "The brothers use it as a starting point, but check written clues against the witnesses they meet.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Compare the evidence",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "john-winchester",
        "impala",
        "woman-in-white"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "Inherited notes",
          "value": "Old entries can connect a new incident to a family investigation.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "FIELD NOTES",
          "title": "An incomplete record",
          "value": "A journal entry is a lead rather than proof that two cases share the same cause.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "CASE INDEX",
          "title": "A map between cases",
          "value": "Notes, reports and clues point beyond the location where the journal was found.",
          "accent": "gold",
          "minSeason": 1
        }
      ]
    },
    {
      "id": "woman-in-white",
      "iconKey": "case",
      "type": "case",
      "categoryLabel": "CASE FILES",
      "title": "WOMAN IN WHITE",
      "subtitle": "Case File // Roadside Apparition",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "crimson",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 6,
      "summary": "A roadside apparition is connected to unexplained disappearances near Jericho.",
      "briefing": "The reported encounters give the brothers their first case after reuniting on the road.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Check the sightings",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "sam-winchester",
        "hunters-journal"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "Road pattern",
          "value": "Separate eyewitness reports put the phenomenon on the same stretch of road.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "FIELD NOTES",
          "title": "Local record",
          "value": "The brothers compare the reported sightings with the area's history before committing to a theory.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "CASE INDEX",
          "title": "Search pattern",
          "value": "The trail of missing motorists gives the investigators an initial set of encounters to compare.",
          "accent": "crimson",
          "minSeason": 1
        }
      ]
    },
    {
      "id": "bobby-singer",
      "iconKey": "badge",
      "type": "hunter",
      "categoryLabel": "HUNTERS & ALLIES",
      "title": "BOBBY SINGER",
      "subtitle": "Hunter // Trusted Contact",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "emerald",
      "minSeason": 1,
      "timelineDate": "SEASON 1",
      "chronologyOrder": 7,
      "summary": "An experienced hunter and a familiar contact for the Winchester family.",
      "briefing": "Bobby listens to the details, challenges easy answers and offers practical help when a case gets out of hand.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Independent perspective",
      "appearances": [
        "Season 1"
      ],
      "connections": [
        "john-winchester",
        "dean-winchester",
        "sam-winchester"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "An outside view",
          "value": "Bobby can spot connections the brothers miss when the case involves someone close to them.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "FIELD NOTES",
          "title": "A place to regroup",
          "value": "His contacts and knowledge make him useful even when the brothers arrive with little warning.",
          "accent": "emerald",
          "minSeason": 1
        },
        {
          "label": "CASE INDEX",
          "title": "Old family ties",
          "value": "John’s acquaintance with Bobby gives his sons a trusted contact outside their own traveling pair.",
          "accent": "emerald",
          "minSeason": 1
        }
      ]
    },
    {
      "id": "roadhouse",
      "iconKey": "compass",
      "type": "location",
      "categoryLabel": "LOCATIONS",
      "title": "HARVELLE’S ROADHOUSE",
      "subtitle": "Meeting Place // Hunter Network",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "gold",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 8,
      "summary": "The Roadhouse gives traveling hunters a place to trade leads and find help.",
      "briefing": "Ellen keeps the gathering place working while Jo looks for her own place in the trade.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Trade a lead",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "ellen-harvelle",
        "jo-harvelle",
        "sam-winchester"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "Shared information",
          "value": "Hunters who mostly work alone can compare reports here.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "FIELD NOTES",
          "title": "Local connections",
          "value": "The same lead can bring people with very different methods into contact.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE INDEX",
          "title": "Ash’s workspace",
          "value": "Ash helps make sense of scattered reports that would be difficult to follow on the road.",
          "accent": "gold",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "ellen-harvelle",
      "iconKey": "badge",
      "type": "hunter",
      "categoryLabel": "HUNTERS & ALLIES",
      "title": "ELLEN HARVELLE",
      "subtitle": "Allied Contact // Roadhouse Keeper",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "emerald",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 9,
      "summary": "Ellen runs a meeting place where hunters can exchange information.",
      "briefing": "She knows the reputation of the Winchester family and is willing to help without treating every visitor as trustworthy.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Keep the network open",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "roadhouse",
        "jo-harvelle"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "A trusted stop",
          "value": "The Roadhouse gives Ellen a way to match reports with people who can investigate them.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "FIELD NOTES",
          "title": "Family boundaries",
          "value": "Ellen's concern for Jo shapes how she handles requests to join a case.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "CASE INDEX",
          "title": "Known associates",
          "value": "Ellen can place names and reputations that are unfamiliar to Sam and Dean.",
          "accent": "emerald",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "jo-harvelle",
      "iconKey": "badge",
      "type": "hunter",
      "categoryLabel": "HUNTERS & ALLIES",
      "title": "JO HARVELLE",
      "subtitle": "Allied Contact // Aspiring Hunter",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "gold",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 10,
      "summary": "Jo wants field experience, not just the stories hunters bring back to the Roadhouse.",
      "briefing": "Her practical familiarity with the network gives her a way to find leads, even when others would rather she sit out.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Earn a place in the field",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "roadhouse",
        "ellen-harvelle"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "Firsthand experience",
          "value": "Jo pushes back when people make decisions for her based on her family.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "FIELD NOTES",
          "title": "Home base",
          "value": "Her ties to Ellen and the Roadhouse connect her to hunters passing through.",
          "accent": "gold",
          "minSeason": 2
        },
        {
          "label": "CASE INDEX",
          "title": "A case of her own",
          "value": "Jo’s interest in unexplained disappearances brings her into a field investigation.",
          "accent": "gold",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "crossroads",
      "iconKey": "case",
      "type": "case",
      "categoryLabel": "CASE FILES",
      "title": "CROSSROADS CASE",
      "subtitle": "Case File // Cost of a Bargain",
      "era": "EARLY CASE FILES",
      "status": "ON FILE",
      "accent": "crimson",
      "minSeason": 2,
      "timelineDate": "SEASON 2",
      "chronologyOrder": 11,
      "summary": "Unconnected people report extraordinary good fortune, followed years later by a similar threat.",
      "briefing": "The brothers look into what the people promised and whether the original bargain can be challenged.",
      "intelLabel": "FIELD NOTE",
      "intelValue": "Identify the common link",
      "appearances": [
        "Season 2"
      ],
      "connections": [
        "sam-winchester",
        "dean-winchester"
      ],
      "lens": [
        {
          "label": "BACKGROUND",
          "title": "A shared pattern",
          "value": "The cases resemble one another even though the beneficiaries wanted very different things.",
          "accent": "crimson",
          "minSeason": 2
        },
        {
          "label": "FIELD NOTES",
          "title": "Unclear terms",
          "value": "A favorable outcome tells investigators little about what the bargain will eventually demand.",
          "accent": "crimson",
          "minSeason": 2
        },
        {
          "label": "CASE INDEX",
          "title": "The interview trail",
          "value": "Accounts of sudden success give the brothers a lead before they know what the witnesses agreed to.",
          "accent": "crimson",
          "minSeason": 2
        }
      ]
    },
    {
      "id": "ruby",
      "title": "RUBY",
      "type": "hunter",
      "subtitle": "Uneasy Ally // Unverified Motives",
      "accent": "crimson",
      "summary": "A demon offers Sam information and help that other hunters would refuse on principle.",
      "briefing": "Ruby seems to understand the threats the brothers are facing. Sam weighs the value of her help against the risk of relying on someone whose motives he cannot verify.",
      "connections": [
        "sam-winchester",
        "dean-winchester"
      ],
      "iconKey": "badge",
      "categoryLabel": "HUNTERS & ALLIES",
      "era": "THE THIRD CASEBOOK",
      "status": "ON FILE",
      "minSeason": 3,
      "timelineDate": "SEASON 3",
      "chronologyOrder": 12,
      "intelLabel": "FIELD NOTE",
      "intelValue": "Evaluate the source, not just the lead",
      "appearances": [
        "Season 3"
      ],
      "image": "images/supernatural/ruby.jpg",
      "imagePos": "center 12%",
      "lens": [
        {
          "label": "CONTACT",
          "title": "Unexpected help",
          "value": "Ruby steps into the hunters’ orbit when several hostile forces are already in motion.",
          "accent": "crimson",
          "minSeason": 3
        },
        {
          "label": "TRUST",
          "title": "An open question",
          "value": "What Ruby knows and why she chooses to share it are separate questions.",
          "accent": "crimson",
          "minSeason": 3
        },
        {
          "label": "CASEWORK",
          "title": "A contested lead",
          "value": "Sam and Dean do not always agree on the risk of acting on Ruby’s advice.",
          "accent": "crimson",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "bela-talbot",
      "title": "BELA TALBOT",
      "type": "hunter",
      "subtitle": "Relic Broker // Rival Operator",
      "accent": "gold",
      "summary": "Bela acquires unusual objects for clients and rarely shares what she stands to gain.",
      "briefing": "She and the Winchesters pursue some of the same relics for very different reasons. They can cooperate when their interests align, but the agreement may not last past the job.",
      "connections": [
        "sam-winchester",
        "dean-winchester"
      ],
      "iconKey": "badge",
      "categoryLabel": "HUNTERS & ALLIES",
      "era": "THE THIRD CASEBOOK",
      "status": "ON FILE",
      "minSeason": 3,
      "timelineDate": "SEASON 3",
      "chronologyOrder": 13,
      "intelLabel": "FIELD NOTE",
      "intelValue": "Check who benefits from the exchange",
      "appearances": [
        "Season 3"
      ],
      "image": "images/supernatural/bela-talbot.jpg",
      "imagePos": "center 12%",
      "lens": [
        {
          "label": "TRADE",
          "title": "A commercial interest",
          "value": "Bela treats supernatural artifacts as valuable inventory, not just evidence.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "CONTACT",
          "title": "A rival with leverage",
          "value": "Her information can be useful even when she is not forthcoming about how she got it.",
          "accent": "gold",
          "minSeason": 3
        },
        {
          "label": "CASEWORK",
          "title": "Shared objectives",
          "value": "Cases involving rare objects sometimes force her and the brothers to work together.",
          "accent": "gold",
          "minSeason": 3
        }
      ]
    },
    {
      "id": "ghostfacers",
      "title": "GHOSTFACERS",
      "type": "case",
      "subtitle": "Field Crew // Found Footage",
      "accent": "emerald",
      "summary": "A crew of self-styled paranormal investigators tries to document an allegedly haunted house.",
      "briefing": "Their cameras record a parallel account of the investigation. The footage shows why keeping track of who saw what matters when nobody has the whole story.",
      "connections": [
        "sam-winchester",
        "dean-winchester"
      ],
      "iconKey": "case",
      "categoryLabel": "CASE FILES",
      "era": "THE THIRD CASEBOOK",
      "status": "ON FILE",
      "minSeason": 3,
      "timelineDate": "SEASON 3",
      "chronologyOrder": 14,
      "intelLabel": "FIELD NOTE",
      "intelValue": "Separate footage from interpretation",
      "appearances": [
        "Season 3"
      ],
      "image": "images/supernatural/ghostfacers.jpg",
      "imagePos": "center center",
      "lens": [
        {
          "label": "CREW",
          "title": "An independent team",
          "value": "The crew arrives with its own plan and little knowledge of the brothers’ investigation.",
          "accent": "emerald",
          "minSeason": 3
        },
        {
          "label": "EVIDENCE",
          "title": "Witnesses with cameras",
          "value": "Multiple recordings give different views of the same event.",
          "accent": "emerald",
          "minSeason": 3
        },
        {
          "label": "FIELD NOTES",
          "title": "Competing priorities",
          "value": "Getting a usable recording and getting everyone out safely do not always point to the same decision.",
          "accent": "emerald",
          "minSeason": 3
        }
      ]
    }
  ],
  "seasons": [
    {
      "season": 1,
      overview: {"synopsis":"The Winchester brothers follow their missing father’s trail through disappearances and local legends."},
      "title": "SEASON 1",
      "year": "2005–2006",
      "minSeason": 1,
      "summary": "A search for John takes Sam and Dean from one unexplained case to the next, while clues draw them back toward the fire that changed their family.",
      "episodes": [
        {
          "title": "Pilot",
          "minSeason": 1,
          "summary": "A disappearance sends the brothers to a lonely road where drivers vanish.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "woman-in-white"
          ],
          "episode": 1,
          "airdate": "2005-09-13"
        },
        {
          "title": "Wendigo",
          "minSeason": 1,
          "summary": "A campsite search leads to something hunting in the woods.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 2,
          "airdate": "2005-09-20"
        },
        {
          "title": "Dead in the Water",
          "minSeason": 1,
          "summary": "A lakeside community faces a series of unexplained drownings.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 3,
          "airdate": "2005-09-27"
        },
        {
          "title": "Phantom Traveler",
          "minSeason": 1,
          "summary": "An aircraft disaster leaves a pattern the survivors cannot explain.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 4,
          "airdate": "2005-10-04"
        },
        {
          "title": "Bloody Mary",
          "minSeason": 1,
          "summary": "A mirror legend turns deadly after a group puts it to the test.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 5,
          "airdate": "2005-10-11"
        },
        {
          "title": "Skin",
          "minSeason": 1,
          "summary": "A murder investigation points to something that can borrow a familiar face.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 6,
          "airdate": "2005-10-18"
        },
        {
          "title": "Hook Man",
          "minSeason": 1,
          "summary": "A college-town death echoes a local legend about a hook-handed figure.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 7,
          "airdate": "2005-10-25"
        },
        {
          "title": "Bugs",
          "minSeason": 1,
          "summary": "A new housing development faces a strange pattern of insect attacks.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 8,
          "airdate": "2005-11-08"
        },
        {
          "title": "Home",
          "minSeason": 1,
          "summary": "A distressing vision draws the brothers back to their childhood home.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "hunters-journal"
          ],
          "episode": 9,
          "airdate": "2005-11-15"
        },
        {
          "title": "Asylum",
          "minSeason": 1,
          "summary": "A tip brings the brothers to an abandoned asylum with a violent history.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 10,
          "airdate": "2005-11-22"
        },
        {
          "title": "Scarecrow",
          "minSeason": 1,
          "summary": "A series of disappearances points to a small town and a sinister harvest tradition.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "john-winchester"
          ],
          "episode": 11,
          "airdate": "2006-01-10"
        },
        {
          "title": "Faith",
          "minSeason": 1,
          "summary": "A faith healer gives Dean a reason to question the cost of a miracle.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 12,
          "airdate": "2006-01-17"
        },
        {
          "title": "Route 666",
          "minSeason": 1,
          "summary": "A truck appears where a recent death should have ended the story.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 13,
          "airdate": "2006-01-31"
        },
        {
          "title": "Nightmare",
          "minSeason": 1,
          "summary": "Sam's visions lead to a family whose troubles feel disturbingly familiar.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 14,
          "airdate": "2006-02-07"
        },
        {
          "title": "The Benders",
          "minSeason": 1,
          "summary": "People disappear in a rural county without the signs the brothers expect.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 15,
          "airdate": "2006-02-14"
        },
        {
          "title": "Shadow",
          "minSeason": 1,
          "summary": "A message from their father leads to a town bracing for a coming threat.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 16,
          "airdate": "2006-02-28"
        },
        {
          "title": "Hell House",
          "minSeason": 1,
          "summary": "An online ghost story and a deserted house begin feeding each other.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 17,
          "airdate": "2006-03-30"
        },
        {
          "title": "Something Wicked",
          "minSeason": 1,
          "summary": "A childhood case returns when children fall ill in their sleep.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 18,
          "airdate": "2006-04-06"
        },
        {
          "title": "Provenance",
          "minSeason": 1,
          "summary": "A portrait changes hands, and its new owners are soon in danger.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 19,
          "airdate": "2006-04-13"
        },
        {
          "title": "Dead Man's Blood",
          "minSeason": 1,
          "summary": "A hunt brings the family together over a missing relic.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "john-winchester"
          ],
          "episode": 20,
          "airdate": "2006-04-20"
        },
        {
          "title": "Salvation",
          "minSeason": 1,
          "summary": "Sam follows a vision to a family in danger, with little time to spare.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "john-winchester"
          ],
          "episode": 21,
          "airdate": "2006-04-27"
        },
        {
          "title": "Devil's Trap",
          "minSeason": 1,
          "summary": "The hunt for John forces the brothers to confront a dangerous adversary.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bobby-singer"
          ],
          "episode": 22,
          "airdate": "2006-05-04"
        }
      ]
    },
    {
      "season": 2,
      overview: {"synopsis":"A family crisis changes what the brothers are willing to risk as their hunts bring them closer to the force they are pursuing."},
      "title": "SEASON 2",
      "year": "2006–2007",
      "minSeason": 2,
      "summary": "The brothers follow a broader pattern of cases and meet hunters outside their family. New leads force them to question how much of their path was chosen for them.",
      "episodes": [
        {
          "title": "In My Time of Dying",
          "minSeason": 2,
          "summary": "The aftermath of a crash leaves the family facing a choice it never planned for.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "impala",
            "john-winchester"
          ],
          "episode": 1,
          "airdate": "2006-09-28"
        },
        {
          "title": "Everybody Loves a Clown",
          "minSeason": 2,
          "summary": "A string of deaths brings the brothers to a traveling carnival.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "roadhouse",
            "ellen-harvelle",
            "jo-harvelle"
          ],
          "episode": 2,
          "airdate": "2006-10-05"
        },
        {
          "title": "Bloodlust",
          "minSeason": 2,
          "summary": "An old hunter's trail forces the brothers to reconsider who is being hunted.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 3,
          "airdate": "2006-10-12"
        },
        {
          "title": "Children Shouldn't Play with Dead Things",
          "minSeason": 2,
          "summary": "An apparent haunting sends the brothers digging into the recent death of a college student.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 4,
          "airdate": "2006-10-19"
        },
        {
          "title": "Simon Said",
          "minSeason": 2,
          "summary": "Sam meets a young man with a gift that feels unsettlingly familiar.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "roadhouse"
          ],
          "episode": 5,
          "airdate": "2006-10-26"
        },
        {
          "title": "No Exit",
          "minSeason": 2,
          "summary": "A trail of disappearances takes the brothers and Jo into an old apartment building.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "jo-harvelle"
          ],
          "episode": 6,
          "airdate": "2006-11-02"
        },
        {
          "title": "The Usual Suspects",
          "minSeason": 2,
          "summary": "An investigation leads to an inn whose guests are not safe.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 7,
          "airdate": "2006-11-09"
        },
        {
          "title": "Crossroad Blues",
          "minSeason": 2,
          "summary": "People who once got everything they wanted now fear the debt coming due.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "crossroads"
          ],
          "episode": 8,
          "airdate": "2006-11-16"
        },
        {
          "title": "Croatoan",
          "minSeason": 2,
          "summary": "An empty town leaves a trail of frightening clues and no easy answers.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 9,
          "airdate": "2006-12-07"
        },
        {
          "title": "Hunted",
          "minSeason": 2,
          "summary": "A warning sends Sam looking for answers while Dean learns another hunter is tracking him.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 10,
          "airdate": "2007-01-11"
        },
        {
          "title": "Playthings",
          "minSeason": 2,
          "summary": "A hotel with a long history is the center of a family mystery.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 11,
          "airdate": "2007-01-18"
        },
        {
          "title": "Nightshifter",
          "minSeason": 2,
          "summary": "A bank visit becomes a standoff when familiar faces can no longer be trusted.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 12,
          "airdate": "2007-01-25"
        },
        {
          "title": "Houses of the Holy",
          "minSeason": 2,
          "summary": "A series of killings leaves the brothers investigating claims of an angelic command.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 13,
          "airdate": "2007-02-01"
        },
        {
          "title": "Born Under a Bad Sign",
          "minSeason": 2,
          "summary": "Sam returns after a gap in his memory and asks Dean to retrace his steps.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bobby-singer"
          ],
          "episode": 14,
          "airdate": "2007-02-08"
        },
        {
          "title": "Tall Tales",
          "minSeason": 2,
          "summary": "Conflicting accounts and escalating pranks complicate a series of impossible incidents on campus.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bobby-singer"
          ],
          "episode": 15,
          "airdate": "2007-02-15"
        },
        {
          "title": "Roadkill",
          "minSeason": 2,
          "summary": "An unexpected encounter on the road leads to a wreck and an unfinished journey.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 16,
          "airdate": "2007-03-15"
        },
        {
          "title": "Heart",
          "minSeason": 2,
          "summary": "A mauling puts the brothers on the trail of a werewolf in San Francisco.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 17,
          "airdate": "2007-03-22"
        },
        {
          "title": "Hollywood Babylon",
          "minSeason": 2,
          "summary": "A film set becomes the site of a haunting that no one wrote into the script.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 18,
          "airdate": "2007-04-19"
        },
        {
          "title": "Folsom Prison Blues",
          "minSeason": 2,
          "summary": "The brothers enter a prison to investigate deaths linked to its past.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 19,
          "airdate": "2007-04-26"
        },
        {
          "title": "What Is and What Should Never Be",
          "minSeason": 2,
          "summary": "A hunt leaves Dean facing a life that looks like everything he ever wanted.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 20,
          "airdate": "2007-05-03"
        },
        {
          "title": "All Hell Breaks Loose: Part One",
          "minSeason": 2,
          "summary": "Sam wakes among strangers in an abandoned town with no clear way out.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ],
          "episode": 21,
          "airdate": "2007-05-10"
        },
        {
          "title": "All Hell Breaks Loose: Part Two",
          "minSeason": 2,
          "summary": "The surviving hunters race to stop a threat gathering at a cemetery.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bobby-singer"
          ],
          "episode": 22,
          "airdate": "2007-05-17"
        }
      ]
    },
    {
      "season": 3,
      overview: {"synopsis":"A series of unexplained deaths draws other hunters into the Winchesters’ fight."},
      "title": "SEASON 3",
      "year": "2007–2008",
      "minSeason": 3,
      "summary": "As new threats scatter across the backroads, Sam and Dean follow a wider trail of cases while trying to buy more time. A broker and an unlikely source both offer help on terms the brothers are reluctant to accept.",
      "episodes": [
        {
          "episode": 1,
          "title": "The Magnificent Seven",
          "airdate": "2007-10-04",
          "minSeason": 3,
          "summary": "An outbreak of strange deaths brings several hunters together to investigate what escaped the Devil’s Gate.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "ruby",
            "bobby-singer"
          ]
        },
        {
          "episode": 2,
          "title": "The Kids Are Alright",
          "airdate": "2007-10-11",
          "minSeason": 3,
          "summary": "Dean stops to see an old friend while a cluster of frightening incidents points the brothers toward a group of children.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "ruby"
          ]
        },
        {
          "episode": 3,
          "title": "Bad Day at Black Rock",
          "airdate": "2007-10-18",
          "minSeason": 3,
          "summary": "A stolen rabbit’s foot leaves its owner with uncanny luck, and losing it turns out to be worse than finding it.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bela-talbot"
          ]
        },
        {
          "episode": 4,
          "title": "Sin City",
          "airdate": "2007-10-25",
          "minSeason": 3,
          "summary": "The brothers investigate a town where unsettling changes in behavior have become an everyday occurrence.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ]
        },
        {
          "episode": 5,
          "title": "Bedtime Stories",
          "airdate": "2007-11-01",
          "minSeason": 3,
          "summary": "A series of attacks follows the pattern of old fairy tales, but the details keep putting the investigators off the trail.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ]
        },
        {
          "episode": 6,
          "title": "Red Sky at Morning",
          "airdate": "2007-11-08",
          "minSeason": 3,
          "summary": "A ghost ship appears to people shortly before their deaths, and the brothers have to work with a rival to trace the sightings.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bela-talbot"
          ]
        },
        {
          "episode": 7,
          "title": "Fresh Blood",
          "airdate": "2007-11-15",
          "minSeason": 3,
          "summary": "An encounter with a vampire draws a hostile hunter back into the brothers’ path.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bela-talbot"
          ]
        },
        {
          "episode": 8,
          "title": "A Very Supernatural Christmas",
          "airdate": "2007-12-13",
          "minSeason": 3,
          "summary": "A holiday case has the Winchesters revisiting their own traditions as they investigate a string of disappearances.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ]
        },
        {
          "episode": 9,
          "title": "Malleus Maleficarum",
          "airdate": "2008-01-31",
          "minSeason": 3,
          "summary": "A suspicious death leads to a coven, and Ruby has her own reasons for taking an interest in the case.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "ruby"
          ]
        },
        {
          "episode": 10,
          "title": "Dream a Little Dream of Me",
          "airdate": "2008-02-07",
          "minSeason": 3,
          "summary": "When Bobby cannot wake up, the brothers search for a way to reach him inside a dream.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bobby-singer",
            "bela-talbot"
          ]
        },
        {
          "episode": 11,
          "title": "Mystery Spot",
          "airdate": "2008-02-14",
          "minSeason": 3,
          "summary": "Sam wakes to the same Tuesday again and again, with each attempt to change the day taking him down a new path.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ]
        },
        {
          "episode": 12,
          "title": "Jus in Bello",
          "airdate": "2008-02-21",
          "minSeason": 3,
          "summary": "A police station becomes a siege site, forcing the brothers to find common ground with people who want them in custody.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "ruby",
            "bela-talbot"
          ]
        },
        {
          "episode": 13,
          "title": "Ghostfacers",
          "airdate": "2008-04-24",
          "minSeason": 3,
          "summary": "A team of amateur investigators enters a haunted house, where their footage captures more than they expected.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "ghostfacers"
          ]
        },
        {
          "episode": 14,
          "title": "Long Distance Call",
          "airdate": "2008-05-01",
          "minSeason": 3,
          "summary": "Calls that seem to come from dead loved ones make it hard for the brothers to tell a genuine lead from a trap.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester"
          ]
        },
        {
          "episode": 15,
          "title": "Time is on My Side",
          "airdate": "2008-05-08",
          "minSeason": 3,
          "summary": "Sam investigates a man who seems to have survived far beyond an ordinary lifetime as time grows short for Dean.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "bela-talbot"
          ]
        },
        {
          "episode": 16,
          "title": "No Rest for the Wicked",
          "airdate": "2008-05-15",
          "minSeason": 3,
          "summary": "With Dean’s deadline approaching, the brothers look for one last way to confront the force behind his bargain.",
          "dossiers": [
            "sam-winchester",
            "dean-winchester",
            "ruby"
          ]
        }
      ]
    }
  ],
  "credits": {
    "creators": [{ "personId": "eric-kripke", "role": "Creator" }],
    "directors": [],
    "writers": [{ "personId": "eric-kripke", "role": "Written by · Pilot", "season": 1, "episode": 1 }],
    "cast": [
      {
        "personId": "jared-padalecki",
        "character": "Sam Winchester",
        "dossierId": "sam-winchester"
      },
      {
        "personId": "jensen-ackles",
        "character": "Dean Winchester",
        "dossierId": "dean-winchester"
      },
      {
        "personId": "jeffrey-dean-morgan",
        "character": "John Winchester",
        "dossierId": "john-winchester"
      },
      {
        "personId": "katie-cassidy",
        "character": "Ruby",
        "dossierId": "ruby"
      },
      {
        "personId": "lauren-cohan",
        "character": "Bela Talbot",
        "dossierId": "bela-talbot"
      },
      {"personId": "jim-beaver", "character": "Bobby Singer", "dossierId": "bobby-singer"},
    ]
  }
};
