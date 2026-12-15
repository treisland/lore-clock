// Central registry of all shows/films in Lore-Clock, plus optional external standalone links.
window.LORE_FOLDERS = [
  { id: "sci-fi", label: "SCI-FI & DYSTOPIA" },
  { id: "mystery", label: "MYSTERY & SUPERNATURAL" },
  { id: "horror", label: "HORROR & SLASHERS" },
  { id: "comedy", label: "COMEDY & SATIRE" },
  { id: "multiverse", label: "MULTIVERSE & HEROES" },
  { id: "reality", label: "REALITY TV" },
];

// Catalog subtitles are short, spoiler-free premises; the full synopsis lives in each show file.
window.LORE_CATALOG = [
  {
    id: "yellowjackets",
    overviewLens: [
      {
        "title": "Start the episodes",
        "summary": "Use the season carousel to jump into Season 1, then follow the episodes in order.",
        "item": "yellowjackets",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Two eras",
        "summary": "Start with Shauna and switch between the 1996 and present-day portrayals.",
        "item": "yellowjackets",
        "card": "shauna-shipman"
      }
    ],
    medium: "tv",
    title: "YELLOWJACKETS",
    subtitle: "A girls’ soccer team survives a plane crash. Decades later, the wilderness still haunts the survivors.",
    overviewSynopsis: "In 1996, a plane crash strands a high-school soccer team in the Canadian wilderness. Decades later, the survivors have built new lives, but a threat to expose their shared past forces them to confront what they left behind.",
    coverImage: "images/yellowjackets/cover.jpg",
    coverPos: "center 15%",
    trailerUrl: "https://www.youtube.com/watch?v=tjMyDPPkoSY",
    folders: ["mystery", "horror"],
    tags: ["survival", "mystery", "horror", "90s", "wilderness"],
    isExternal: false,
  },
  {
    id: "from",
    overviewLens: [
      {
        "title": "Start in the Township",
        "summary": "Follow the episodes from the beginning so each rule is introduced in context.",
        "item": "from",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Township leadership",
        "summary": "Boyd’s dossier is a starting point for the town’s residents and survival rules.",
        "item": "from",
        "card": "boyd-stevens"
      }
    ],
    medium: "tv",
    title: "FROM",
    subtitle: "Strangers are trapped in a town no road leads out of, with creatures that come after dark.",
    coverImage: "images/from/boyd-stevens.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=tLxTdC37iZw",
    folders: ["mystery", "horror"],
    tags: ["horror", "mystery", "sci-fi", "monsters", "township"],
    isExternal: false,
  },
  {
    id: "avengers-doomsday",
    overviewLens: [
      {
        "title": "Catch-up guide",
        "summary": "Choose an essential or optional title from the curated viewing guide.",
        "item": "avengers-doomsday",
        "view": "episodes"
      },
      {
        "title": "Continue in the MCU",
        "summary": "Use the broader cinematic universe guide for alternate paths through the earlier releases.",
        "item": "mcu",
        "view": "episodes"
      }
    ],
    medium: "film",
    title: "AVENGERS: DOOMSDAY",
    subtitle: "Marvel’s heroes face Doctor Doom as a threat brings their separate worlds together.",
    overviewSynopsis: "Heroes from different worlds come together as Doctor Doom threatens the future of the Marvel multiverse. The archive brings those characters and worlds into one place without assuming you’ve seen every earlier story.",
    coverImage: "images/avengers-doomsday/doctor-doom.webp",
    coverPos: "center 15%",
    trailerUrl: "https://www.youtube.com/watch?v=irVNGjRFZGk",
    folders: ["multiverse"],
    tags: ["marvel", "mcu", "film", "multiverse", "avengers", "incursion"],
    isExternal: false,
  },
  {
    id: "silo",
    overviewLens: [
      {
        "title": "Start at the beginning",
        "summary": "Follow Season 1 in episode order to discover the silo’s rules at the same pace as its residents.",
        "item": "silo",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore Mechanical",
        "summary": "Start with Juliette’s dossier to follow the links between Mechanical, IT, and civic authority.",
        "item": "silo",
        "card": "juliette-nichols"
      }
    ],
    medium: "tv",
    title: "SILO",
    subtitle: "An engineer investigates suspicious deaths in an underground city cut off from the world above.",
    coverImage: "images/silo/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=-lWrsO2OHBs",
    folders: ["sci-fi", "mystery"],
    tags: ["sci-fi", "mystery", "drama", "dystopian", "underground"],
    isExternal: false,
  },
  {
    id: "severance",
    overviewLens: [
      {
        "title": "Start at Lumon",
        "summary": "Watch the episodes in order to learn how severance affects the people on the severed floor.",
        "item": "severance",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Track the office",
        "summary": "Use Mark’s dossier to find the personnel and departments in the archive.",
        "item": "severance",
        "card": "mark-scout"
      }
    ],
    medium: "tv",
    title: "SEVERANCE",
    subtitle: "At Lumon, workers split their work and home memories. One team starts asking why.",
    coverImage: "images/severance/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=x4GskldYFmY",
    folders: ["sci-fi", "mystery"],
    tags: ["sci-fi", "mystery", "thriller", "lumon", "corporate"],
    isExternal: false,
  },
  {
    id: "the-last-of-us",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "The episode guide follows the television adaptation in broadcast order.",
        "item": "the-last-of-us",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Follow Joel and Ellie",
        "summary": "Use Joel’s connections as the entry point into the people he meets.",
        "item": "the-last-of-us",
        "card": "joel-miller"
      }
    ],
    medium: "tv",
    title: "THE LAST OF US",
    subtitle: "A smuggler escorts a teenage girl across a country devastated by a fungal outbreak.",
    coverImage: "images/the-last-of-us/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=_7koZpsENT0",
    folders: ["sci-fi", "horror"],
    tags: ["drama", "action", "sci-fi", "survival", "post-apocalyptic"],
    isExternal: false,
  },
  {
    id: "foundation",
    overviewLens: [
      {
        "title": "Follow episode order",
        "summary": "The show moves between eras. The episode guide preserves the order in which those stories are presented.",
        "item": "foundation",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore the Foundation",
        "summary": "Begin with Hari’s dossier to follow the people and institutions connected to psychohistory.",
        "item": "foundation",
        "card": "hari-seldon"
      }
    ],
    medium: "tv",
    title: "FOUNDATION",
    subtitle: "A mathematician predicts an empire’s fall and sets out to preserve humanity’s knowledge.",
    coverImage: "images/foundation/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=ozommwY6vEs",
    folders: ["sci-fi"],
    tags: ["sci-fi", "epic", "drama", "empire", "space"],
    isExternal: false,
  },
  {
    id: "for-all-mankind",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Track the series through the episode guide as its alternate space program develops.",
        "item": "for-all-mankind",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Follow the program",
        "summary": "Ed’s dossier connects the astronaut storyline with the people around him.",
        "item": "for-all-mankind",
        "card": "ed-baldwin"
      }
    ],
    medium: "tv",
    title: "FOR ALL MANKIND",
    subtitle: "What if the Soviets landed on the Moon first and the space race never ended?",
    coverImage: "images/for-all-mankind/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=oJkldkZXCYY",
    folders: ["sci-fi"],
    tags: ["sci-fi", "drama", "space", "mars", "alternate-history"],
    isExternal: false,
  },
  {
    id: "evil",
    overviewLens: [
      {
        "title": "Start with the cases",
        "summary": "Follow the episode guide from Season 1 to meet the assessment team.",
        "item": "evil",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore the team",
        "summary": "Kristen’s file links into the people involved in the investigations.",
        "item": "evil",
        "card": "kristen-bouchard"
      }
    ],
    medium: "tv",
    title: "EVIL",
    subtitle: "A psychologist, a seminarian and a tech expert investigate reports of miracles and possession.",
    overviewSynopsis: "A skeptical forensic psychologist, a seminarian and a tech expert investigate reports of miracles, hauntings and possessions on behalf of the Church. Each case tests where evidence ends and belief begins.",
    coverImage: "images/evil/cover.jpg",
    coverPos: "center 26%",
    trailerUrl: "https://www.youtube.com/watch?v=BjxXA3gGZ7w",
    folders: ["mystery", "horror"],
    tags: ["supernatural", "mystery", "horror", "church", "completed", "archive"],
    isExternal: false,
  },
  {
    id: "the-good-place",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Watch in episode order to keep the show’s reveals in sequence.",
        "item": "the-good-place",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Start with Eleanor",
        "summary": "Use Eleanor’s dossier to explore the neighborhood’s central relationships.",
        "item": "the-good-place",
        "card": "eleanor-shellstrop"
      }
    ],
    medium: "tv",
    title: "THE GOOD PLACE",
    subtitle: "Eleanor lands in a heavenly afterlife by mistake and enlists a philosopher to help her stay.",
    coverImage: "images/the-good-place/cover.jpg",
    coverPos: "center 55%",
    trailerUrl: "https://www.youtube.com/watch?v=uC8xkAnYSfk",
    folders: ["comedy"],
    tags: ["comedy", "fantasy", "philosophy", "afterlife", "completed", "archive"],
    isExternal: false,
  },
  {
    id: "reggie-dinkins",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Use the episode guide to follow the documentary project in broadcast order.",
        "item": "reggie-dinkins",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Follow the documentary",
        "summary": "Reggie’s dossier is the entry point for the people involved in the project.",
        "item": "reggie-dinkins",
        "card": "reggie-dinkins"
      }
    ],
    medium: "tv",
    title: "THE FALL AND RISE OF REGGIE DINKINS",
    subtitle: "A disgraced football star invites a film crew into his life to try to repair his reputation.",
    coverImage: "images/reggie-dinkins/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=YdKTMEbk86c",
    folders: ["comedy"],
    tags: ["comedy", "mockumentary", "sports", "football", "nbc"],
    isExternal: false,
  },
  {
    id: "mcu",
    overviewLens: [
      {
        "title": "Where to start",
        "summary": "Start with Iron Man for the main release path.",
        "item": "iron-man",
        "action": "Open Iron Man"
      },
      {
        "title": "Viewing paths",
        "summary": "The Watch Guide groups releases into phases and viewing paths.",
        "item": "mcu",
        "view": "episodes",
        "action": "Open the Watch Guide"
      }
    ],
    medium: "universe",
    title: "MARVEL CINEMATIC UNIVERSE",
    subtitle: "Explore selected MCU chapters across Earth, space, and branching realities.",
    coverImage: "images/mcu/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=irVNGjRFZGk",
    folders: ["multiverse"],
    tags: ["marvel", "mcu", "universe", "multiverse", "avengers", "tva", "archive"],
    isExternal: false,
  },
  {
    id: "halloween",
    overviewLens: [
      {
        "title": "Start with the original",
        "summary": "Several continuities share the 1978 film. The Watch Guide keeps each route separate.",
        "item": "halloween-1978"
      },
      {
        "title": "Choose the 2018 route",
        "summary": "Open the 2018 continuity directly to follow its trilogy from the original.",
        "item": "halloween",
        "view": "episodes",
        "branch": "blumhouse"
      }
    ],
    medium: "universe",
    title: "HALLOWEEN",
    subtitle: "Follow the Halloween films across branching timelines, from Michael Myers to Silver Shamrock.",
    coverImage: "images/halloween/films/halloween-1978.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=T5ke9IPTIJQ",
    folders: ["horror"],
    tags: ["horror", "slasher", "universe", "haddonfield", "michael-myers", "archive"],
    isExternal: false,
  },
  {
    id: "halloween-1978",
    overviewLens: [
      {
        "title": "Franchise starting point",
        "summary": "The 1978 original anchors several later viewing paths.",
        "item": "halloween",
        "view": "episodes"
      },
      {
        "title": "Explore Haddonfield",
        "summary": "Start with Laurie’s dossier for the people linked to the original film.",
        "item": "halloween-1978",
        "card": "laurie-strode-1978"
      }
    ],
    medium: "film",
    title: "HALLOWEEN (1978)",
    subtitle: "A masked killer returns to Haddonfield on Halloween night, putting a young babysitter in his path.",
    coverImage: "images/halloween/films/halloween-1978.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=T5ke9IPTIJQ",
    folders: ["horror"],
    tags: ["horror", "slasher", "film", "1978", "haddonfield", "michael-myers", "archive"],
    isExternal: false,
  },
  {
    id: "halloween-2018",
    overviewLens: [
      {
        "title": "Before you watch",
        "summary": "This film follows the 1978 original directly.",
        "item": "halloween-1978",
        "action": "Open the 1978 archive"
      },
      {
        "title": "Continue the trilogy",
        "summary": "Follow the 2018 continuity through Halloween Kills and Halloween Ends.",
        "item": "halloween",
        "view": "episodes",
        "action": "Open the franchise watch guide"
      }
    ],
    medium: "film",
    title: "Halloween (2018)",
    subtitle: "Forty Years After the Haddonfield Murders",
    overviewSynopsis: "Forty years after the Haddonfield murders, a scheduled transfer puts Michael Myers back on the road. Laurie Strode has spent those decades preparing for his return, even as her daughter and granddaughter try to put the past behind them.",
    coverImage: "images/halloween-2018/cover.jpg",
    coverPos: "center 40%",
    trailerUrl: "https://www.youtube.com/watch?v=ek1ePFp-nBI",
    folders: ["horror"],
    tags: ["horror", "slasher", "haddonfield", "halloween", "blumhouse"],
    isExternal: false,
  },
  {
    id: "halloween-3-1982",
    overviewLens: [
      {
        "title": "Standalone anthology story",
        "summary": "Season of the Witch has its own continuity. Open its anthology path in the franchise guide.",
        "item": "halloween",
        "view": "episodes",
        "branch": "anthology"
      },
      {
        "title": "Start with the masks",
        "summary": "Silver Shamrock’s dossier connects this film’s investigation and artifacts.",
        "item": "halloween-3-1982",
        "card": "silver-shamrock-novelties"
      }
    ],
    medium: "film",
    title: "HALLOWEEN III: SEASON OF THE WITCH",
    subtitle: "A doctor traces a mysterious death to a small town and its wildly popular Halloween masks.",
    overviewSynopsis: "After a mysterious death in his hospital, Dr. Dan Challis and the victim’s daughter follow a Halloween mask to the factory town of Santa Mira. The company’s relentless holiday advertising hints that the masks are more than a seasonal craze.",
    coverImage: "images/halloween/films/halloween-3-1982.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=T5ke9IPTIJQ",
    folders: ["horror", "sci-fi"],
    tags: ["horror", "sci-fi", "anthology", "film", "1982", "silver-shamrock", "santa-mira"],
    isExternal: false,
  },
  {
    id: "supernatural",
    overviewLens: [
      {
        "title": "Check archive scope",
        "summary": "The episode guide currently covers the first three seasons.",
        "item": "supernatural",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Start with the brothers",
        "summary": "Sam’s dossier connects to Dean, their family, and the early investigations.",
        "item": "supernatural",
        "card": "sam-winchester"
      }
    ],
    medium: "tv",
    title: "SUPERNATURAL",
    subtitle: "Seasons 1–3 • Sam and Dean Winchester hunt monsters while searching for their missing father.",
    coverImage: "images/supernatural/cover.jpg",
    coverPos: "center 12%",
    folders: ["mystery","horror"],
    tags: ["horror", "mystery", "hunters", "road trip", "archive"],
    isExternal: false,
  },
  {
    id: "eureka",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Use the episode guide to follow the town’s changes in broadcast order.",
        "item": "eureka",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore Global Dynamics",
        "summary": "Start with Jack Carter’s connections to find the researchers and officials he works with.",
        "item": "eureka",
        "card": "jack-carter"
      }
    ],
    medium: "tv",
    title: "EUREKA",
    subtitle: "A U.S. marshal becomes sheriff of a town where secret experiments regularly get out of hand.",
    overviewSynopsis: "A wrong turn brings U.S. Marshal Jack Carter and his daughter Zoe to a small Pacific Northwest town built around a secret research facility. As sheriff, Jack has to keep the town safe when its experiments go wrong, even when the scientists disagree about what they have built.",
    coverImage: "images/eureka/cover.jpg",
    coverPos: "center center",
    folders: ["sci-fi","comedy"],
    tags: ["small town", "secret research", "scientific accidents", "archive"],
    isExternal: false,
  },
  {
    id: "fringe",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Episode order introduces the pattern before the archive branches into later material.",
        "item": "fringe",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore Fringe Division",
        "summary": "Olivia’s dossier is an entry point into the team and its investigations.",
        "item": "fringe",
        "card": "olivia-dunham"
      }
    ],
    medium: "tv",
    title: "FRINGE",
    subtitle: "An FBI agent recruits a scientist and his estranged son to investigate a pattern of impossible crimes.",
    overviewSynopsis: "FBI agent Olivia Dunham follows a case that conventional forensics cannot explain. Working with the brilliant and unpredictable Walter Bishop and his estranged son Peter, she investigates a pattern of strange events that may be connected by the same experimental science.",
    coverImage: "images/fringe/cover.jpg",
    coverPos: "center 12%",
    folders: ["sci-fi","mystery","multiverse"],
    tags: ["fringe science", "FBI", "investigation", "archive"],
    isExternal: false,
  },
  {
    id: "invincible",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Use the episode guide for the main series and locate the Atom Eve special in its own entry.",
        "item": "invincible",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore the cast of heroes",
        "summary": "Start with Mark’s dossier to follow the people around his early training.",
        "item": "invincible",
        "card": "mark-grayson"
      }
    ],
    medium: "tv",
    title: "INVINCIBLE",
    subtitle: "A teenager inherits his father’s powers and learns what it takes to defend Earth.",
    overviewSynopsis: "Seventeen-year-old Mark Grayson develops powers and starts training with his father, Earth’s most famous superhero. As Mark finds his place among other young heroes, keeping up with school, family, and rescues proves harder than he expected.",
    coverImage: "images/invincible/cover.jpg",
    coverPos: "center center",
    folders: ["sci-fi","multiverse"],
    tags: ["animation", "superheroes", "sci-fi", "multiverse", "countdown"],
    isExternal: false,
  },
  {
    id: "house-of-the-dragon",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Follow episode order to see how the succession dispute develops.",
        "item": "house-of-the-dragon",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Follow the claim",
        "summary": "Begin with Rhaenyra’s dossier and use the connections to navigate the court.",
        "item": "house-of-the-dragon",
        "card": "rhaenyra-targaryen"
      }
    ],
    medium: "tv",
    title: "HOUSE OF THE DRAGON",
    subtitle: "The Targaryen royal family splits over who should inherit the Iron Throne.",
    overviewSynopsis: "King Viserys names his daughter Rhaenyra heir, forcing the great houses to weigh their oaths against their ambitions. As the Targaryens divide into rival households, the dragons that once kept the realm united become a threat to it.",
    coverImage: "images/house-of-the-dragon/cover.jpg",
    coverPos: "center 22%",
    folders: ["mystery"],
    tags: ["fantasy", "dragons", "royal succession", "westeros", "archive"],
    isExternal: false,
  },
  {
    id: "black-monday",
    overviewLens: [
      {
        "title": "Start before the crash",
        "summary": "Use the episode guide to follow the firm’s story from Season 1.",
        "item": "black-monday",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore the firm",
        "summary": "Mo’s dossier links to the traders and rivals central to the archive.",
        "item": "black-monday",
        "card": "mo-monroe"
      }
    ],
    medium: "tv",
    title: "BLACK MONDAY",
    subtitle: "An upstart Wall Street firm chases a takeover on the eve of the 1987 market crash.",
    overviewSynopsis: "In 1987, rookie trader Blair Pfaff crosses paths with Mo Monroe and Dawn Towner. Their independent firm targets a family clothing company while rival traders, personal relationships, and the approaching crash complicate the deal.",
    coverImage: "images/black-monday/cover.jpg",
    coverPos: "center 22%",
    folders: ["comedy"],
    tags: ["wall street", "satire", "1987", "trading", "archive"],
    isExternal: false,
  },
  {
    id: "the-secret-lives-of-mormon-wives",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Follow the episode guide as the group’s public and private lives change.",
        "item": "the-secret-lives-of-mormon-wives",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Follow the group",
        "summary": "Taylor’s dossier is a starting point for the relationships covered in the archive.",
        "item": "the-secret-lives-of-mormon-wives",
        "card": "taylor-frankie-paul"
      }
    ],
    medium: "tv",
    title: "THE SECRET LIVES OF MORMON WIVES",
    subtitle: "Utah’s MomTok creators navigate friendships, family, faith, and public life.",
    overviewSynopsis: "The women behind MomTok share an audience and build careers together, even as they disagree about their friendships, family obligations, and what they want to make public.",
    coverImage: "images/the-secret-lives-of-mormon-wives/cover.jpg",
    coverPos: "center 25%",
    folders: ["reality"],
    tags: ["reality", "momtok", "utah", "ensemble", "archive"],
    isExternal: false,
  },
  {
    id: "attack-on-titan",
    overviewLens: [
      {
        "title": "Start with Season 1",
        "summary": "Follow the episode guide from the first breach through the Final Chapters specials.",
        "item": "attack-on-titan",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore the recruits",
        "summary": "Eren’s dossier links into the people and organizations around the early story.",
        "item": "attack-on-titan",
        "card": "eren-yeager"
      }
    ],
    medium: "tv",
    title: "Attack on Titan",
    subtitle: "The Last Walls",
    overviewSynopsis: "Humanity shelters behind three concentric walls. When Titans breach the outer defenses, three childhood friends enlist and confront a threat their city barely understands.",
    coverImage: "images/attack-on-titan/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=KKzmOh4SuBc",
    folders: ["horror", "sci-fi"],
    tags: ["anime", "dark fantasy", "survival", "archive"],
    isExternal: false,
  },
  {
    id: "scrooged",
    overviewLens: [
      {
        "title": "Start here",
        "summary": "This is a standalone holiday film. Open the archive for its characters and encounters.",
        "item": "scrooged"
      },
      {
        "title": "Follow the broadcast",
        "summary": "Frank Cross is the entry point for the people at the network and the Christmas Eve broadcast.",
        "item": "scrooged",
        "card": "frank-cross"
      }
    ],
    medium: "film",
    title: "Scrooged",
    subtitle: "Christmas Eve Broadcast",
    overviewSynopsis: "Frank Cross stakes his network's Christmas Eve ratings on a live holiday special. An old acquaintance sends three visitors to show him what his relentless pursuit of an audience has cost.",
    coverImage: "images/scrooged/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=3YjrsSEEreY",
    folders: ["comedy"],
    tags: ["christmas", "supernatural", "satire", "archive"],
    isExternal: false,
  },
  {
    id: "memento",
    overviewLens: [
      {
        "title": "Watch the film as presented",
        "summary": "The film’s presentation and the underlying story chronology are distinct. Use the dossier timeline after viewing.",
        "item": "memento"
      },
      {
        "title": "Follow the evidence",
        "summary": "Leonard’s dossier connects the people and clues around his investigation.",
        "item": "memento",
        "card": "leonard-shelby"
      }
    ],
    medium: "film",
    title: "Memento",
    subtitle: "A Search Without New Memories",
    overviewSynopsis: "Leonard Shelby searches for the man he believes attacked his wife. Unable to form lasting new memories, he relies on photographs, handwritten notes, and tattoos to keep the search going.",
    coverImage: "images/memento/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=lTV-UJqqRRY",
    folders: ["mystery"],
    tags: ["neo-noir", "memory", "thriller", "archive"],
    isExternal: false,
  },
  {
    id: "clue",
    overviewLens: [
      {
        "title": "Preserve the endings",
        "summary": "Watch the film before opening ending-specific dossiers or attempting the quiz.",
        "item": "clue"
      },
      {
        "title": "Explore the mansion",
        "summary": "Wadsworth’s dossier connects the guests and the investigation.",
        "item": "clue",
        "card": "wadsworth"
      }
    ],
    medium: "film",
    title: "Clue",
    subtitle: "An Invitation to Hill House",
    overviewSynopsis: "Six guests arrive at a secluded mansion under aliases. When their host reveals why they were summoned, the evening becomes a search for a killer among people with good reasons to keep their pasts secret.",
    coverImage: "images/clue/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=W_7EL-KlbpE",
    folders: ["mystery", "comedy"],
    tags: ["whodunit", "black comedy", "ensemble", "archive"],
    isExternal: false,
  },
  {
    id: "attack-the-block",
    overviewLens: [
      {
        "title": "Start here",
        "summary": "This is a standalone story. Use the archive to explore the tower block after watching.",
        "item": "attack-the-block"
      },
      {
        "title": "Explore the block",
        "summary": "Moses’s dossier is an entry point for the residents at the center of the story.",
        "item": "attack-the-block",
        "card": "moses"
      }
    ],
    medium: "film",
    title: "Attack the Block",
    subtitle: "One Night in South London",
    overviewSynopsis: "On Bonfire Night in South London, a group of teenagers encounters a creature that falls from the sky. More creatures land nearby, forcing the teenagers and their neighbors to defend the tower block together.",
    coverImage: "images/attack-the-block/cover.jpg",
    coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=m0ntk1o4V3k",
    folders: ["sci-fi", "horror"],
    tags: ["alien invasion", "south london", "action", "archive"],
    isExternal: false,
  },
  {
    id: "the-fifth-element",
    overviewLens: [
      {
        "title": "Start here",
        "summary": "This is a standalone film. Open the archive to track the people, stones, and locations.",
        "item": "the-fifth-element"
      },
      {
        "title": "Follow the search",
        "summary": "Korben’s dossier links into the race to find the elemental stones.",
        "item": "the-fifth-element",
        "card": "korben-dallas"
      }
    ],
    medium: "film",
    title: "The Fifth Element",
    subtitle: "The Race for the Elemental Stones",
    overviewSynopsis: "A fugitive falls into a New York cab and pulls its driver into a race to recover four ancient stones. A priest believes they can stop a dark sphere approaching Earth, if the stones reach the temple before it does.",
    coverImage: "images/the-fifth-element/cover.jpg",
    coverPos: "center 40%",
    trailerUrl: "https://www.youtube.com/watch?v=5Sg2RkdkSvk",
    folders: ["sci-fi"],
    tags: ["sci-fi", "space-opera", "future", "archive"],
    isExternal: false,
  },
  {
    id: "warehouse-13",
    overviewLens: [
      {
        "title": "Start with the pilot",
        "summary": "Open the episode guide for the broadcast sequence and its holiday viewing notes.",
        "item": "warehouse-13",
        "view": "episodes",
        "season": 1
      },
      {
        "title": "Explore the Warehouse",
        "summary": "Pete’s dossier is an entry point for the retrieval agents and the people who support them.",
        "item": "warehouse-13",
        "card": "pete-lattimer"
      }
    ],
    medium: "tv",
    title: "Warehouse 13",
    subtitle: "Artifact Retrieval and Containment",
    overviewSynopsis: "Two Secret Service agents are reassigned to a remote South Dakota facility. Their new job is to recover objects with dangerous properties and bring them back before anyone else can use them.",
    coverImage: "images/warehouse-13/cover.jpg",
    coverPos: "center 37%",
    trailerUrl: "https://www.youtube.com/watch?v=3LSmZ9JwT8A",
    folders: ["sci-fi", "mystery"],
    tags: ["sci-fi", "mystery", "artifacts", "secret service"],
    isExternal: false,
  },
  {
    id: "battlestar-galactica-1978",
    overviewLens: [
      {
        "title": "Where to start",
        "summary": "Begin with Saga of a Star World.",
        "item": "battlestar-galactica-1978",
        "view": "episodes",
        "action": "Open the episode guide"
      },
      {
        "title": "Separate continuity",
        "summary": "The later revival retells the premise in a separate continuity.",
        "item": "battlestar-galactica-2004",
        "action": "Explore the revival"
      }
    ],
    medium: "tv",
    title: "Battlestar Galactica (1978)",
    subtitle: "The Original Colonial Fleet",
    overviewSynopsis: "A Cylon attack scatters the survivors of the Twelve Colonies. Commander Adama and the pilots of Galactica escort their ships in search of a new home and the legendary colony called Earth.",
    coverImage: "images/battlestar-galactica-1978/cover.jpg",
    coverPos: "center 32%",
    trailerUrl: "https://www.youtube.com/watch?v=5a5bEIf0UaU",
    folders: ["sci-fi"],
    tags: ["sci-fi", "space opera", "colonial fleet", "original series"],
    isExternal: false,
  },
  {
    id: "battlestar-galactica-2004",
    overviewLens: [
      {
        "title": "Where to start",
        "summary": "Watch the 2003 miniseries before Season 1.",
        "item": "battlestar-galactica-2004",
        "view": "episodes",
        "action": "Open viewing notes"
      },
      {
        "title": "Separate continuity",
        "summary": "The 1978 series tells a separate version of the story.",
        "item": "battlestar-galactica-1978",
        "action": "Explore the original series"
      }
    ],
    medium: "tv",
    title: "Battlestar Galactica (2004)",
    subtitle: "The Fleet After the Fall",
    overviewSynopsis: "The Cylons return and devastate the Twelve Colonies. An aging battlestar escorts the remaining ships while a civilian president and a military commander decide how to keep their people alive.",
    coverImage: "images/battlestar-galactica-2004/cover.jpg",
    coverPos: "center 40%",
    trailerUrl: "https://www.youtube.com/watch?v=q2x14ZhEc9k",
    folders: ["sci-fi"],
    tags: ["sci-fi", "space opera", "colonial fleet", "reimagined series"],
    isExternal: false,
  },
  {
    id: "iron-man",
    overviewLens: [
      {
        "title": "Start the MCU path",
        "summary": "The MCU guide places Iron Man at the start of its main release path.",
        "item": "mcu",
        "view": "episodes",
        "branch": "infinity"
      },
      {
        "title": "Explore Stark’s circle",
        "summary": "Tony’s dossier connects the people and technology introduced in the film.",
        "item": "iron-man",
        "card": "tony-stark"
      }
    ],
    medium: "film",
    title: "Iron Man",
    subtitle: "From the Jericho demonstration to the Mark I",
    overviewSynopsis: "A weapons demonstration ends with Tony Stark captured in Afghanistan. With a physician helping him survive, Tony starts building something his captors never asked him to make.",
    coverImage: "images/iron-man/cover.jpg",
    coverPos: "center 30%",
    folders: ["multiverse", "sci-fi"],
    tags: ["marvel", "archive", "mcu"],
    isExternal: false,
    trailerUrl: "https://www.youtube.com/watch?v=yExFACSbcdE",
  },
  {
    id: "the-avengers-2012",
    overviewLens: [
      {
        "title": "Follow the Infinity path",
        "summary": "Open the larger MCU guide for the titles leading to the team’s first film.",
        "item": "mcu",
        "view": "episodes",
        "branch": "infinity"
      },
      {
        "title": "Explore the team",
        "summary": "Nick Fury’s dossier connects the people recruited into the initiative.",
        "item": "the-avengers-2012",
        "card": "nick-fury"
      }
    ],
    medium: "film",
    title: "The Avengers (2012)",
    subtitle: "From the facility breach to Manhattan",
    overviewSynopsis: "Loki takes the Tesseract from a research facility. With the threat beyond ordinary containment, Nick Fury brings together people who disagree about who they can trust and what the agency is hiding.",
    coverImage: "images/the-avengers-2012/cover.jpg",
    coverPos: "center 30%",
    folders: ["multiverse", "sci-fi"],
    tags: ["marvel", "archive", "mcu"],
    isExternal: false,
    trailerUrl: "https://www.youtube.com/watch?v=eOrNdBpGMv8",
  },
  {
    id: "avengers-infinity-war",
    overviewLens: [
      {
        "title": "Follow the Infinity path",
        "summary": "Use the MCU guide for the buildup to Infinity War and the viewing sequence around it.",
        "item": "mcu",
        "view": "episodes",
        "branch": "infinity"
      },
      {
        "title": "Follow the Infinity Stones",
        "summary": "Thanos’s dossier is a starting point for the film’s competing groups.",
        "item": "avengers-infinity-war",
        "card": "thanos"
      }
    ],
    medium: "film",
    title: "Avengers: Infinity War",
    subtitle: "The hunt for the Infinity Stones",
    overviewSynopsis: "Thanos begins a campaign to collect the Infinity Stones. The Avengers and the Guardians have to respond on separate fronts as his forces follow the Stones from the wreckage of an Asgardian ship to Earth.",
    coverImage: "images/avengers-infinity-war/cover.jpg",
    coverPos: "center 30%",
    folders: ["multiverse", "sci-fi"],
    tags: ["marvel", "archive", "mcu"],
    isExternal: false,
    trailerUrl: "https://www.youtube.com/watch?v=6ZfuNTqbHE8",
  },
  {
    id: "marvel-legacy",
    overviewLens: [
      {
        "title": "Choose a screen continuity",
        "summary": "Start with one Watch Guide branch. Its titles may follow a different continuity from other Marvel adaptations.",
        "item": "marvel-legacy",
        "view": "episodes"
      },
      {
        "title": "Start with the Fox mutant films",
        "summary": "Open that branch directly for its grouped viewing order.",
        "item": "marvel-legacy",
        "view": "episodes",
        "branch": "fox-mutants"
      }
    ],
    medium: "universe",
    title: "Marvel Screen Legacy",
    subtitle: "Fox, Sony, classic television, and animated Marvel worlds",
    overviewSynopsis: "Explore the released Marvel-based films and series that sit outside the main MCU watch order, including Fox’s mutant films, Sony’s Spider-Man worlds, classic live-action television, and animated continuities. Each watch-order branch groups related entries and calls out reboots, crossovers, and companion stories. Older serials, televised stories, and selected narrative shorts are included. Unreleased productions, promotional material, motion comics, and alternate cuts of the same story are outside this index.",
    coverImage: "images/marvel-legacy/cover.jpg",
    coverPos: "center 38%",
    folders: ["multiverse"],
    tags: ["marvel", "archive", "legacy"],
    isExternal: false,
  },
  {
    id: "obsession-2025",
    medium: "film",
    title: "Obsession",
    releaseYear: 2025,
    mode: "archive",
    subtitle: "A wish changes the terms of a friendship",
    overviewSynopsis: "Bear Bailey struggles to tell his longtime friend Nikki Freeman how he feels. A novelty trinket offers him a shortcut, and a familiar friendship changes overnight.",
    overviewLens: [
      { title: "A friendship under pressure", summary: "Begin with the two coworkers at the center of the case.", item: "obsession-2025", card: "nikki", minSeason: 1 },
      { title: "The novelty at the crystal shop", summary: "Trace the object Bear buys while looking for a replacement gift.", item: "obsession-2025", card: "one-wish-willow", minSeason: 1 },
      { title: "The stated terms", summary: "Read what Bear learns when he asks whether the wish can be changed.", item: "obsession-2025", card: "the-call", minSeason: 3 },
    ],
    trailerUrl: "https://www.youtube.com/watch?v=gMC8kkwbIQQ",
    coverImage: "images/obsession-2025/cover.jpg",
    coverPos: "center center",
    folders: ["horror","mystery"],
    tags: ["horror", "mystery", "cursed object"],
    isExternal: false,
  },
];
