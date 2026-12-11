window.LORE_SHOWS = window.LORE_SHOWS || {};

window.LORE_SHOWS.evil = {
  id: "evil",
  medium: "tv",
  mode: "archive",
  archiveBadge: "4 SEASONS",
  archiveStats: {
    status: "SERIES COMPLETE",
    span: "2019 – 2024",
    seasons: "4 SEASONS",
    episodes: "50 EPISODES",
    network: "CBS / PARAMOUNT+",
  },
  title: "EVIL",
  titleLeft: "EV",
  titleRight: "IL",
  badge: "ASSESSOR",
  archiveLabel: "ST. JOSEPH'S // CASE ARCHIVE",
  statusPill: "CASEBOOK CLOSED // 60 SIGIL HOUSES",
  eyebrow: "SCIENCE, FAITH & THE SUPERNATURAL",
  subtitle: "Complete Series Archive & Papal Assessor Casebook",
  synopsis: "Skeptical forensic psychologist Kristen Bouchard teams up with Catholic seminarian David Acosta and tech contractor Ben Shakir to investigate alleged miracles, demonic possessions, and unexplainable phenomena for the Church. As their casebook grows, they collide with Leland Townsend and a covert network of sixty demonic sigil houses.",
  coverImage: "images/evil/cover.jpg",
  coverPos: "center 26%",
  tags: ["supernatural", "mystery", "horror", "psychological", "church", "completed"],
  themes: [
    { id: "evil-church", label: "ASSESSOR" },
    { id: "evil-sigil", label: "60 SIGILS" },
    { id: "evil-static", label: "DF / STATIC" },
  ],
  defaultTheme: "evil-church",
  phaseLabels: {
    archive: "COMPLETE CASEBOOK // 2019–2024",
    arrived: "REWATCH TIME",
    imminent: "REWATCH APPROACHING",
    default: "REWATCH COUNTDOWN",
  },
  particleColors: ["#dc2626", "#f59e0b", "#38bdf8", "#cbd5e1"],
  categories: [
    { id: "all", label: "ALL DOSSIERS" },
    { id: "investigator", label: "ASSESSORS & ALLIES" },
    { id: "antagonist", label: "THE 60 & DF" },
    { id: "case", label: "MYSTERIES & CASES" },
  ],
  icons: {
    cross: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M32 10V54M18 24H46" stroke-linecap="round"/><circle cx="32" cy="24" r="7"/></svg>`,
    sigil: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="32,8 54,24 46,52 18,52 10,24" stroke-linejoin="round"/><circle cx="32" cy="32" r="9"/><path d="M32 14V23M32 41V50M16 28H23M41 28H48" stroke-linecap="round"/></svg>`,
    brain: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="24" cy="28" r="12"/><circle cx="40" cy="28" r="12"/><path d="M32 18V48M20 40H44" stroke-linecap="round"/></svg>`,
    horn: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 46C14 32 16 18 24 10C22 20 26 26 32 26C38 26 42 20 40 10C48 18 50 32 46 46" stroke-linecap="round"/><circle cx="26" cy="34" r="2.5" fill="currentColor"/><circle cx="38" cy="34" r="2.5" fill="currentColor"/></svg>`,
    flask: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M24 12H40M28 12V24L14 50H50L36 24V12" stroke-linejoin="round"/><path d="M20 40H44" stroke-linecap="round"/></svg>`,
  },
  dossiers: [
    {
      id: "kristen-bouchard",
      image: "images/evil/kristen-bouchard.jpg",
      imagePos: "center 30%",
      iconKey: "brain",
      type: "investigator",
      categoryLabel: "ASSESSOR DOSSIER",
      title: "DR. KRISTEN BOUCHARD",
      subtitle: "Forensic Psychologist // Skeptic of the Team",
      era: "ASSESSOR TEAM",
      status: "CASEBOOK COMPLETE",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 1,
      summary: "Sharp-witted forensic psychologist hired by the Catholic Church to separate clinical mental illness from alleged demonic possession—while fighting her own darkest impulses.",
      briefing: "Raising four daughters in Queens while facing Leland Townsend's psychological warfare and RSM Fertility's shadow, Kristen walks a razor's edge between rational science and undeniable dread.",
      intelLabel: "SPECIALTY",
      intelValue: "Clinical Assessment & Behavioral Profiling",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["david-acosta", "ben-shakir", "leland-townsend", "rsm-fertility"],
      lens: [
        {
          "label": "DISCIPLINE",
          "title": "FORENSIC PSYCHOLOGY",
          "value": "Evaluates alleged demonic phenomena through clinical pathology and courtroom rigor.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "NIGHT VISITOR",
          "title": "GEORGE THE INCUBUS",
          "value": "Haunted by sleep paralysis encounters that blur subconscious guilt and possession.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "SECRET SIN",
          "title": "LEROUX RECKONING",
          "value": "Crossed a lethal line to protect her daughters, triggering an unseen spiritual toll.",
          "accent": "crimson",
          "minSeason": 2
        },
        {
          "label": "BLOODLINE",
          "title": "RSM OVUM THEFT",
          "value": "Discovers her stolen egg was harvested by DF to birth a vessel for the Sixty.",
          "accent": "emerald",
          "minSeason": 3
        }
      ],
    },
    {
      id: "david-acosta",
      image: "images/evil/david-acosta.jpg",
      imagePos: "center 30%",
      iconKey: "cross",
      type: "investigator",
      categoryLabel: "ASSESSOR DOSSIER",
      title: "DAVID ACOSTA",
      subtitle: "Seminarian and assessor",
      era: "ASSESSOR TEAM",
      status: "INVESTIGATING",
      accent: "gold",
      minSeason: 1,
      timelineDate: "ASSESSMENT TEAM FORMS",
      chronologyOrder: 2,
      summary: "David studies for the priesthood and leads a team that assesses unusual cases for the Church.",
      briefing: "He tries to reconcile what the team observes with his own faith and experience.",
      intelLabel: "AFFILIATION",
      intelValue: "Church assessment team",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["kristen-bouchard", "sister-andrea", "the-60-sigils"],
      lens: [
        {
          "label": "CALLING",
          "title": "SEMINARY TO ORDINATION",
          "value": "Transitioned from war photojournalist to Catholic priest and lead Diocese assessor.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "COVERT WING",
          "title": "THE ENTITY",
          "value": "Recruited by Vatican intelligence for remote viewing and combating the Sixty.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "TEMPTATION",
          "title": "SACRED VOWS",
          "value": "Struggles against his unspoken bond with Kristen while demons exploit his doubt.",
          "accent": "crimson",
          "minSeason": 3
        }
      ],
    },
    {
      id: "ben-shakir",
      image: "images/evil/ben-shakir.jpg",
      imagePos: "center 30%",
      iconKey: "flask",
      type: "investigator",
      categoryLabel: "ASSESSOR DOSSIER",
      title: "BEN SHAKIR",
      subtitle: "Tech Contractor // The Rationalist",
      era: "ASSESSOR TEAM",
      status: "TESTING REALITY",
      accent: "gold",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 3,
      summary: "Pragmatic engineer and hardware specialist who debunks haunted pipes, infrasound, and deepfakes—until a particle-accelerator accident leaves him seeing a djinn.",
      briefing: "Even when confronted by phenomena his sensors can't explain, Ben refuses to surrender his scientific method, building custom rigs to expose fraud and protect his teammates.",
      intelLabel: "SPECIALTY",
      intelValue: "Acoustics, Forensics & Counter-Surveillance",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["kristen-bouchard", "david-acosta", "assessor-program"],
      lens: [
        {
          "label": "METHODOLOGY",
          "title": "EMPIRICAL DEBUNKER",
          "value": "Dismantles supposed hauntings with infrasound sensors, thermal rigs, and wiring checks.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "ANOMALY",
          "title": "THE JINN & ION BEAM",
          "value": "Experiences unexplained hallucinations and missing time after particle-accelerator exposure.",
          "accent": "emerald",
          "minSeason": 4
        },
        {
          "label": "SURVEILLANCE",
          "title": "DF DIGITAL TRACE",
          "value": "Tracks corporate occultists through server logs, viral apps, and encrypted sigil networks.",
          "accent": "crimson",
          "minSeason": 3
        }
      ],
    },
    {
      id: "leland-townsend",
      image: "images/evil/leland-townsend.jpg",
      imagePos: "center 30%",
      iconKey: "horn",
      type: "antagonist",
      categoryLabel: "DF // ANTAGONIST",
      title: "DR. LELAND TOWNSEND",
      subtitle: "Rival psychologist",
      era: "NEW YORK",
      status: "AT LARGE",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "EARLY ENCOUNTERS",
      chronologyOrder: 4,
      summary: "Leland meddles in Kristen's work and takes a personal interest in undermining her.",
      briefing: "He exploits what he learns about people to push them toward choices they might otherwise avoid.",
      intelLabel: "PRIMARY AGENDA",
      intelValue: "Psychological manipulation",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["kristen-bouchard", "sheryl-luria", "the-60-sigils"],
      lens: [
        {
          "label": "COVER",
          "title": "FORENSIC CONSULTANT",
          "value": "Infiltrates legal and psychological institutions to groom unstable minds toward violence.",
          "accent": "crimson",
          "minSeason": 1
        },
        {
          "label": "ALLEGIANCE",
          "title": "THE SIXTY & DF",
          "value": "Serves a demonic hierarchy disguised as a corporate conglomerate.",
          "accent": "emerald",
          "minSeason": 2
        },
        {
          "label": "ENDGAME",
          "title": "PROJECT TIMOTHY",
          "value": "Orchestrated the RSM Fertility harvest to raise the Antichrist in New York.",
          "accent": "crimson",
          "minSeason": 3
        },
        {
          "label": "PENANCE",
          "title": "MONASTERY CONTAINMENT",
          "value": "Confronted by David and Sister Andrea when his earthly schemes collapse.",
          "accent": "gold",
          "minSeason": 4
        }
      ],
    },
    {
      id: "sister-andrea",
      image: "images/evil/sister-andrea.jpg",
      imagePos: "center 30%",
      iconKey: "cross",
      type: "investigator",
      categoryLabel: "ALLY DOSSIER",
      title: "SISTER ANDREA",
      subtitle: "Cloistered Nun // Demon Slayer of St. Joseph's",
      era: "CHURCH / VATICAN",
      status: "VIGILANT",
      accent: "emerald",
      minSeason: 2,
      timelineDate: "SEASON 2 – SEASON 4",
      chronologyOrder: 5,
      summary: "Fearless nun who sees demons plainly with her own eyes—and battles them with garden shears, holy water, and unshakeable faith.",
      briefing: "While Church bureaucrats dismiss her warnings, Sister Andrea becomes David's sharpest mentor and Leland's worst nightmare inside St. Joseph's.",
      intelLabel: "UNIQUE GIFT",
      intelValue: "Direct Sight of Demonic Entities",
      appearances: ["Season 2", "Season 3", "Season 4"],
      connections: ["david-acosta", "leland-townsend", "george-incubus", "the-entity"],
      lens: [
        {
          label: "SECOND SIGHT",
          title: "VISIBLE DEMONS",
          value: "Perceives demonic manifestations plainly in hallways, confessionals, and hospital rooms.",
          accent: "emerald",
          minSeason: 2,
        },
        {
          label: "ARSENAL",
          title: "GARDEN SHEARS & FAITH",
          value: "Confronts literal fiends inside St. Joseph's using consecrated water and iron shears.",
          accent: "gold",
          minSeason: 3,
        },
        {
          label: "RIVALRY",
          title: "LELAND'S NEMESIS",
          value: "Dismantled Leland Townsend's spiritual facade inside the monastery and parish.",
          accent: "crimson",
          minSeason: 3,
        },
      ],
    },
    {
      id: "sheryl-luria",
      image: "images/evil/sheryl-luria.jpg",
      imagePos: "center 30%",
      iconKey: "sigil",
      type: "antagonist",
      categoryLabel: "DF // ANTAGONIST",
      title: "SHERYL LURIA",
      subtitle: "Kristen's Mother // DF Executive",
      era: "DF / THE SIXTY",
      status: "DECEASED // FINAL DEFIANCE",
      accent: "crimson",
      minSeason: 2,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 6,
      summary: "Drawn into Leland's orbit and DF's corporate-occult empire, Sheryl underwent strange youth-preserving infusions before ultimately turning on Leland.",
      briefing: "Though entangled in DF's darkest rituals for years, Sheryl's fierce love for her granddaughters led her to leave behind critical evidence exposing Leland's network.",
      intelLabel: "KEY ORGANIZATION",
      intelValue: "DF (Demonic Corporate Front)",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["leland-townsend", "kristen-bouchard", "rsm-fertility", "timothy-antichrist"],
      lens: [
        {
          label: "CORRUPTION",
          title: "EDDIE & INFUSIONS",
          value: "Kept a demonically linked doll and received mysterious youth-restoring drips.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "ASCENSION",
          title: "DF BOARDROOM",
          value: "Climbed the corporate-occult ladder to prove she could outmaneuver Leland.",
          accent: "gold",
          minSeason: 3,
        },
        {
          label: "REDEMPTION",
          title: "THE USB EVIDENCE",
          value: "Sacrificed her final days to leave Kristen proof of DF's crimes and Timothy's origin.",
          accent: "emerald",
          minSeason: 4,
        },
      ],
    },
    {
      id: "george-incubus",
      image: "images/evil/george.jpg",
      imagePos: "center 30%",
      iconKey: "horn",
      type: "case",
      categoryLabel: "ENTITY DOSSIER",
      title: "GEORGE THE INCUBUS",
      subtitle: "Night-Terror Entity // Sleep Paralysis Demon",
      era: "SUPERNATURAL",
      status: "RECURRING APPARITION",
      accent: "crimson",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 2,
      summary: "A sardonic, horned night-terror demon who visits Kristen during sleep paralysis—blurring the line between subconscious guilt and real possession.",
      briefing: "Mocking Kristen's skepticism from the foot of her bed, George appears whenever her moral compromises deepen.",
      intelLabel: "MANIFESTATION",
      intelValue: "Sleep Paralysis & Nightmares",
      appearances: ["Season 1", "Season 2", "Season 3"],
      connections: ["kristen-bouchard", "sister-andrea"],
      lens: [
        {
          label: "PHENOMENON",
          title: "SLEEP PARALYSIS",
          value: "Strikes at 3:00 AM while Kristen lies immobilized, mocking her clinical rationalism.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "AMBIGUITY",
          title: "GUILT OR DEMON",
          value: "Blurs the boundary between repressed trauma and genuine infernal visitation.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "COUNTERMEASURE",
          title: "SISTER ANDREA'S EYES",
          value: "Flees when confronted by consecrated prayer and Sister Andrea's direct sight.",
          accent: "emerald",
          minSeason: 2,
        },
      ],
    },
    {
      id: "the-60-sigils",
      image: "images/evil/sigil-map.jpg",
      imagePos: "center center",
      iconKey: "sigil",
      type: "case",
      categoryLabel: "MYSTERY // THE SIXTY",
      title: "THE 60 SIGIL MAP",
      subtitle: "Codex of Sixty Demonic Houses",
      era: "DF / THE SIXTY",
      status: "DECODED BY THE ENTITY",
      accent: "emerald",
      minSeason: 2,
      timelineDate: "SEASON 2 – SEASON 4",
      chronologyOrder: 7,
      summary: "An ancient parchment map cataloging sixty demonic lineages operating across modern institutions—tracked secretly by both the Vatican's Entity and DF.",
      briefing: "Each sigil corresponds to a specific demonic house embedded in tech, finance, medicine, or politics, forming the grand conspiracy behind the team's weekly cases.",
      intelLabel: "KEY ARTIFACT",
      intelValue: "60 Lineage Sigils & Vatican Codex",
      appearances: ["Season 2", "Season 3", "Season 4"],
      connections: ["david-acosta", "leland-townsend", "rsm-fertility", "the-entity", "grace-ling"],
      lens: [
        {
          "label": "CODEX",
          "title": "POVEGLIA MANUSCRIPT",
          "value": "Ancient Vatican ledger cataloging sixty demonic houses and their bloodline emblems.",
          "accent": "gold",
          "minSeason": 1
        },
        {
          "label": "MANIFESTATION",
          "title": "CORPORATE CONVERGENCE",
          "value": "Each sigil corresponds to a modern firm, fertility clinic, or tech platform.",
          "accent": "crimson",
          "minSeason": 2
        },
        {
          "label": "CONSEQUENCE",
          "title": "THE GREAT RESET",
          "value": "Prophesied alignment of the Sixty intended to usher in a dark new age.",
          "accent": "emerald",
          "minSeason": 4
        }
      ],
    },
    {
      id: "rsm-fertility",
      image: "images/evil/rsm-fertility.jpg",
      imagePos: "center center",
      iconKey: "flask",
      type: "case",
      categoryLabel: "MYSTERY // S01–S04",
      title: "RSM FERTILITY & TIMOTHY",
      subtitle: "Missing Ovum & Engineered Prophecy",
      era: "DF / THE SIXTY",
      status: "EXPOSED",
      accent: "crimson",
      minSeason: 2,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 8,
      summary: "A fertility clinic linked to the Sixty secretly harvested and altered embryos—including Kristen's missing egg, used by Leland to birth Timothy.",
      briefing: "Connecting Kristen's family directly to the Sixty's apocalyptic designs, the RSM conspiracy drove the emotional stakes of the final seasons.",
      intelLabel: "CONSPIRACY LINK",
      intelValue: "Genetic Engineering + Occult Lineage",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["kristen-bouchard", "leland-townsend", "sheryl-luria", "lexis-bouchard", "timothy-antichrist"],
      lens: [
        {
          label: "HARVEST",
          title: "STOLEN EMBRYOS",
          value: "Altered IVF lineages in secret labs linked to DF's demonic houses.",
          accent: "crimson",
          minSeason: 1,
        },
        {
          label: "DAUGHTER",
          title: "LEXIS BOUCHARD",
          value: "Kristen's second child exhibits hidden demonic traits traced to RSM's clinic.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "VESSEL",
          title: "PROJECT TIMOTHY",
          value: "Used Kristen's stolen ovum to engineer the Sixty's prophesied heir.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "assessor-program",
      image: "images/evil/assessor-program.jpg",
      imagePos: "center center",
      iconKey: "cross",
      type: "case",
      categoryLabel: "CHURCH PROTOCOL",
      title: "THE ASSESSOR PROGRAM",
      subtitle: "St. Joseph's Miracles & Exorcism Desk",
      era: "CHURCH / VATICAN",
      status: "TRANSFERRED TO ROME",
      accent: "gold",
      minSeason: 1,
      timelineDate: "2019 – 2024",
      chronologyOrder: 1,
      summary: "A three-person investigative unit—psychologist, priest, and tech contractor—tasked with vetting every reported miracle, haunting, or possession before the Church intervenes.",
      briefing: "Over 50 cases, the team investigated haunted elevators, cursed VR headsets, prophetic angels, and corporate demonology before the program's final chapter in Rome.",
      intelLabel: "CASE RECORD",
      intelValue: "50 Investigated Phenomena (2019–2024)",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["kristen-bouchard", "david-acosta", "ben-shakir", "the-entity"],
      lens: [
        {
          label: "TRIAD",
          title: "FAITH, MIND & TECH",
          value: "Paired a priest, forensic psychologist, and engineer to vet every miracle or haunting.",
          accent: "gold",
          minSeason: 1,
        },
        {
          label: "CASELOAD",
          title: "FIFTY INVESTIGATIONS",
          value: "Probed cursed apps, haunted elevators, stigmatists, and DF corporate fronts.",
          accent: "emerald",
          minSeason: 2,
        },
        {
          label: "RELOCATION",
          title: "TRANSFERRED TO ROME",
          value: "Disbanded in New York and reconstituted under direct Vatican oversight.",
          accent: "crimson",
          minSeason: 4,
        },
      ],
    },
    {
      id: "the-entity",
      image: "images/evil/assessor-program.jpg",
      imagePos: "center center",
      iconKey: "cross",
      type: "investigator",
      categoryLabel: "VATICAN INTELLIGENCE",
      title: "THE ENTITY",
      subtitle: "Clandestine Papal Espionage Wing",
      era: "CHURCH / VATICAN",
      status: "ACTIVE IN ROME",
      accent: "gold",
      minSeason: 2,
      timelineDate: "SEASON 2 – SEASON 4",
      chronologyOrder: 5,
      summary: "The Catholic Church's covert counter-demonic intelligence agency, operating out of Vatican shadows to track the Sixty and deploy remote-viewing operatives.",
      briefing: "Led in New York by Victor LeConte, the Entity recruits David Acosta for psychic reconnaissance—bridging ancient exorcism lore with modern intelligence tradecraft.",
      intelLabel: "PRIMARY TARGET",
      intelValue: "The Sixty & DF's Global Network",
      appearances: ["Season 2", "Season 3", "Season 4"],
      connections: ["david-acosta", "the-60-sigils", "grace-ling", "assessor-program"],
      lens: [
        {
          label: "TRADECRAFT",
          title: "REMOTE VIEWING",
          value: "Trained David Acosta to project his consciousness into distant demonic strongholds.",
          accent: "emerald",
          minSeason: 3,
        },
        {
          label: "HANDLER",
          title: "VICTOR LECONTE",
          value: "Coldly pragmatic Vatican liaison willing to bend moral rules to stop the Sixty.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "MANDATE",
          title: "POVEGLIA COUNTER-OPS",
          value: "Hunts down the sixty demonic bloodlines embedded across global institutions.",
          accent: "crimson",
          minSeason: 3,
        },
      ],
    },
    {
      id: "grace-ling",
      image: "images/evil/sigil-map.jpg",
      imagePos: "center center",
      iconKey: "cross",
      type: "case",
      categoryLabel: "PROPHETIC WITNESS",
      title: "GRACE LING",
      subtitle: "Mystic Prophetess // Witness of the 60",
      era: "CHURCH / VATICAN",
      status: "DISPLACED // PROPHETIC",
      accent: "emerald",
      minSeason: 1,
      timelineDate: "SEASON 1 – SEASON 3",
      chronologyOrder: 3,
      summary: "A quiet mystic whose uncanny drawings and 'Let x = 9' predictions baffled Ben's sensors—and whose visions exposed the Sixty's grand sigil map.",
      briefing: "Deported and later rescued from perilous captivity, Grace's prophetic sight proved genuine to the Entity, offering vital warnings about the Antichrist's timeline.",
      intelLabel: "PROPHECY",
      intelValue: "The 60 Sigils & Coming Reckoning",
      appearances: ["Season 1", "Season 3"],
      connections: ["david-acosta", "the-60-sigils", "the-entity"],
      lens: [
        {
          label: "TEST CASE",
          title: "LET X = 9",
          value: "Predicted real-world tragedies and drew impossible schematics before they occurred.",
          accent: "emerald",
          minSeason: 1,
        },
        {
          label: "REVELATION",
          title: "CODEX VISION",
          value: "Translated the Poveglia sigil network for the Entity after escaping captivity.",
          accent: "gold",
          minSeason: 3,
        },
        {
          label: "WARNING",
          title: "THE THIRTY-EIGHTH DAY",
          value: "Foresaw the accelerating convergence of the Sixty's apocalyptic timetable.",
          accent: "crimson",
          minSeason: 3,
        },
      ],
    },
    {
      id: "lexis-bouchard",
      image: "images/evil/lexis-bouchard.jpg",
      imagePos: "center 12%",
      iconKey: "horn",
      type: "investigator",
      categoryLabel: "BOUCHARD HOUSEHOLD // RSM",
      title: "LEXIS BOUCHARD",
      subtitle: "Kristen's Second Daughter // RSM Anomaly",
      era: "ASSESSOR TEAM",
      status: "SHIELDED BY FAMILY",
      accent: "crimson",
      minSeason: 2,
      timelineDate: "SEASON 1 – SEASON 4",
      chronologyOrder: 4,
      summary: "Conceived through RSM Fertility, Lexis exhibits unsettling physical and spiritual anomalies—including a hidden tail and sharp teeth—that tie Kristen's home directly to the Sixty.",
      briefing: "Targeted by Leland and Sheryl as a potential vessel of the demonic hierarchy, Lexis ultimately defies their grooming thanks to her sisters and Kristen's fierce protection.",
      intelLabel: "BLOODLINE MARK",
      intelValue: "RSM Fertility Alteration",
      appearances: ["Season 1", "Season 2", "Season 3", "Season 4"],
      connections: ["kristen-bouchard", "rsm-fertility", "sheryl-luria"],
      lens: [
        {
          label: "ORIGIN",
          title: "RSM CONCEPTION",
          value: "Born after Kristen underwent IVF treatment at the Sixty-linked fertility clinic.",
          accent: "crimson",
          minSeason: 2,
        },
        {
          label: "MANIFESTATION",
          title: "MIRROR & TAIL",
          value: "Hallucinates or manifests demonic anatomy when stressed or groomed by DF.",
          accent: "gold",
          minSeason: 2,
        },
        {
          label: "DEFENSE",
          title: "SISTERHOOD SHIELD",
          value: "Protected by Kristen and her three sisters from Leland's influence.",
          accent: "emerald",
          minSeason: 3,
        },
      ],
    },
    {
      id: "timothy-antichrist",
      image: "images/evil/rsm-fertility.jpg",
      imagePos: "center center",
      iconKey: "flask",
      type: "antagonist",
      categoryLabel: "THE SIXTY // PROJECT TIMOTHY",
      title: "TIMOTHY (THE ANTICHRIST)",
      subtitle: "Engineered Heir // Kristen's Stolen Ovum",
      era: "DF / THE SIXTY",
      status: "IN KRISTEN'S CUSTODY",
      accent: "crimson",
      minSeason: 3,
      timelineDate: "SEASON 3 – SEASON 4",
      chronologyOrder: 9,
      summary: "Birthed through a surrogate using Kristen's stolen RSM Fertility egg and Leland's demonic rituals, Timothy was meant to usher in the Sixty's reign.",
      briefing: "After Leland's plot collapsed and Sheryl exposed the truth, Kristen reclaimed Timothy—raising the prophesied Antichrist alongside her daughters in Rome.",
      intelLabel: "CURRENT GUARDIAN",
      intelValue: "Dr. Kristen Bouchard (Rome)",
      appearances: ["Season 3", "Season 4"],
      connections: ["kristen-bouchard", "leland-townsend", "rsm-fertility", "sheryl-luria"],
      lens: [
        {
          label: "CONCEPTION",
          title: "STOLEN OVUM",
          value: "Harvested from Kristen's RSM Fertility records without her knowledge or consent.",
          accent: "crimson",
          minSeason: 3,
        },
        {
          label: "PROPHECY",
          title: "HEIR TO THE SIXTY",
          value: "Anointed by DF's demonic houses to lead the coming global upheaval.",
          accent: "gold",
          minSeason: 4,
        },
        {
          label: "CUSTODY",
          title: "BAPTIZED & RECLAIMED",
          value: "Taken in by Kristen after Leland's defeat, leaving his ultimate nature uncertain.",
          accent: "emerald",
          minSeason: 4,
        },
      ],
    },
  ],
  seasons: [
    {
      "season": 1,
      overview: {"synopsis":"A forensic psychologist, a priest-in-training, and a technician investigate claims of possession and miracles."},
      "title": "Season 1",
      "episodes": [
        {
          "episode": 1,
          "title": "Pilot",
          "airdate": "2019-09-26",
          "summary": "Forensic psychologist Kristen Bouchard joins priest-in-training David Acosta and contractor Ben Shakir to assess whether killer Orson Leroux is possessed or merely calculating.",
          "dossiers": [
            "kristen-bouchard",
            "david-acosta",
            "ben-shakir",
            "assessor-program"
          ]
        },
        {
          "episode": 2,
          "title": "177 Minutes",
          "airdate": "2019-10-03",
          "summary": "The team investigates a teenage soccer player who revives after 177 minutes of clinical death. Meanwhile, Kristen clashes with rival consultant Leland Townsend.",
          "dossiers": [
            "kristen-bouchard",
            "david-acosta",
            "ben-shakir",
            "leland-townsend"
          ]
        },
        {
          "episode": 3,
          "title": "3 Stars",
          "airdate": "2019-10-10",
          "summary": "Kristen, David, and Ben evaluate a theater producer exhibiting erratic behavior while Kristen exposes Leland's manipulation in court.",
          "dossiers": [
            "kristen-bouchard",
            "leland-townsend",
            "assessor-program"
          ]
        },
        {
          "episode": 4,
          "title": "Rose 390",
          "airdate": "2019-10-17",
          "summary": "The assessors evaluate a troubled nine-year-old boy while Kristen worries over a sinister VR horror game her daughters received from Sheryl.",
          "dossiers": [
            "kristen-bouchard",
            "sheryl-luria",
            "david-acosta",
            "ben-shakir"
          ]
        },
        {
          "episode": 5,
          "title": "October 31",
          "airdate": "2019-10-24",
          "summary": "On Halloween night, Kristen and David clash over whether an exorcism involves demonic oppression or medical neglect, while Ben debunks a ghost-hunting crew.",
          "dossiers": [
            "kristen-bouchard",
            "david-acosta",
            "ben-shakir",
            "assessor-program"
          ]
        },
        {
          "episode": 6,
          "title": "Let x = 9",
          "airdate": "2019-11-07",
          "summary": "Tasked with vetting prophetess Grace Ling, the team witnesses an uncanny prediction come true. Sheryl begins a dangerous relationship with Leland.",
          "dossiers": [
            "grace-ling",
            "david-acosta",
            "kristen-bouchard",
            "leland-townsend"
          ]
        },
        {
          "episode": 7,
          "title": "Vatican III",
          "airdate": "2019-11-14",
          "summary": "When a woman confesses to murder during an exorcism, the team verifies whether her knowledge comes from a demon or a real crime scene.",
          "dossiers": [
            "david-acosta",
            "kristen-bouchard",
            "ben-shakir",
            "assessor-program"
          ]
        },
        {
          "episode": 8,
          "title": "2 Fathers",
          "airdate": "2019-11-21",
          "summary": "Recognizing a Poveglia Codex sigil from his father's paintings, David travels with Kristen to a remote commune to uncover its bloodline tie.",
          "dossiers": [
            "david-acosta",
            "the-60-sigils",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 9,
          "title": "Exorcism Part 2",
          "airdate": "2019-12-05",
          "summary": "A lawsuit over an exorcism forces David to defend the Church's methods and question his path to the priesthood.",
          "dossiers": [
            "david-acosta",
            "assessor-program",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 10,
          "title": "7 Swans a Singin'",
          "airdate": "2019-12-12",
          "summary": "The team traces an insidiously addictive Christmas jingle spreading among students to an online influencer campaign.",
          "dossiers": [
            "ben-shakir",
            "kristen-bouchard",
            "david-acosta"
          ]
        },
        {
          "episode": 11,
          "title": "Room 320",
          "airdate": "2020-01-09",
          "summary": "Severely wounded in the line of duty, David fights off a menacing spectral presence stalking Room 320 from his hospital bed.",
          "dossiers": [
            "david-acosta",
            "george-incubus",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 12,
          "title": "Justice x 2",
          "airdate": "2020-01-16",
          "summary": "Leland helps Orson Leroux overturn his conviction just as Kristen's daughter faces emergency surgery, pushing Kristen to a breaking point.",
          "dossiers": [
            "kristen-bouchard",
            "leland-townsend",
            "david-acosta"
          ]
        },
        {
          "episode": 13,
          "title": "Book 27",
          "airdate": "2020-01-30",
          "summary": "Investigating a pregnant woman's claim that one of her twins is evil leads the team to RSM Fertility—and a chilling link to Kristen's own family.",
          "dossiers": [
            "rsm-fertility",
            "kristen-bouchard",
            "the-60-sigils",
            "ben-shakir"
          ]
        }
      ]
    },
    {
      "season": 2,
      overview: {"synopsis":"Assessing Leland forces the team to apply its usual methods to someone it already knows."},
      "title": "Season 2",
      "episodes": [
        {
          "episode": 1,
          "title": "N Is for Night Terrors",
          "airdate": "2021-06-20",
          "summary": "The Diocese orders the team to evaluate Leland Townsend himself for demonic possession ahead of a formal exorcism.",
          "dossiers": [
            "leland-townsend",
            "kristen-bouchard",
            "david-acosta",
            "assessor-program"
          ]
        },
        {
          "episode": 2,
          "title": "A Is for Angel",
          "airdate": "2021-06-27",
          "summary": "Kristen, David, and Ben assess a man claiming an angel commands his acts of charity, even as his devotion turns dangerous.",
          "dossiers": [
            "david-acosta",
            "kristen-bouchard",
            "ben-shakir"
          ]
        },
        {
          "episode": 3,
          "title": "F Is for Fire",
          "airdate": "2021-07-04",
          "summary": "A nine-year-old girl surrounded by unexplained fires leads the team to investigate a Jinn, leaving Ben haunted by a lingering spirit.",
          "dossiers": [
            "ben-shakir",
            "kristen-bouchard",
            "david-acosta"
          ]
        },
        {
          "episode": 4,
          "title": "E Is for Elevator",
          "airdate": "2021-07-11",
          "summary": "Investigating a missing teenager draws the team into a subterranean elevator game that traps Ben and Kristen in an impossible basement.",
          "dossiers": [
            "ben-shakir",
            "kristen-bouchard",
            "assessor-program"
          ]
        },
        {
          "episode": 5,
          "title": "Z Is for Zombies",
          "airdate": "2021-07-18",
          "summary": "Father Mulvehill requests a confidential assessment for diabolical oppression, while Sister Andrea sharpens her vigil over St. Joseph's.",
          "dossiers": [
            "sister-andrea",
            "david-acosta",
            "assessor-program"
          ]
        },
        {
          "episode": 6,
          "title": "C Is for Cop",
          "airdate": "2021-07-25",
          "summary": "Following a police shooting, the team investigates whether supernatural influence or systemic malice drove the officer's actions.",
          "dossiers": [
            "kristen-bouchard",
            "david-acosta",
            "ben-shakir"
          ]
        },
        {
          "episode": 7,
          "title": "S Is for Silence",
          "airdate": "2021-08-29",
          "summary": "At a silent monastery, the team examines an incorruptible corpse—until Kristen's suppressed guilt breaks through the vow of silence.",
          "dossiers": [
            "kristen-bouchard",
            "david-acosta",
            "ben-shakir"
          ]
        },
        {
          "episode": 8,
          "title": "B Is for Brain",
          "airdate": "2021-09-05",
          "summary": "Bishop Marx sends the assessors to a university lab to test the 'God Helmet' and its ability to induce divine or demonic visions.",
          "dossiers": [
            "ben-shakir",
            "david-acosta",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 9,
          "title": "U Is for U.F.O.",
          "airdate": "2021-09-12",
          "summary": "An Air Force pilot's UFO encounter challenges Ben's skepticism and David's theology as unexplained phenomena escalate.",
          "dossiers": [
            "ben-shakir",
            "david-acosta",
            "assessor-program"
          ]
        },
        {
          "episode": 10,
          "title": "O Is for Ovaphobia",
          "airdate": "2021-09-19",
          "summary": "The team raids RSM Fertility's records after realizing too many dark cases trace back to the clinic's patient roster.",
          "dossiers": [
            "rsm-fertility",
            "the-60-sigils",
            "kristen-bouchard",
            "ben-shakir"
          ]
        },
        {
          "episode": 11,
          "title": "I Is for IRS",
          "airdate": "2021-09-26",
          "summary": "Tax investigators ask the Diocese team to audit a suspicious new religious movement tied to occult power brokers.",
          "dossiers": [
            "assessor-program",
            "ben-shakir",
            "leland-townsend"
          ]
        },
        {
          "episode": 12,
          "title": "D Is for Doll",
          "airdate": "2021-10-03",
          "summary": "A grieving widower and his son are terrorized by an antique doll linked to Sheryl's secretive new circle.",
          "dossiers": [
            "sheryl-luria",
            "kristen-bouchard",
            "sister-andrea"
          ]
        },
        {
          "episode": 13,
          "title": "C Is for Cannibal",
          "airdate": "2021-10-10",
          "summary": "Assessing a student's sudden compulsion for cannibalism pushes Kristen toward a confession to David just as he takes his priestly vows.",
          "dossiers": [
            "david-acosta",
            "kristen-bouchard",
            "the-60-sigils"
          ]
        }
      ]
    },
    {
      "season": 3,
      overview: {"synopsis":"An experiment to measure the soul gives the team a case with no obvious line between faith and evidence."},
      "title": "Season 3",
      "episodes": [
        {
          "episode": 1,
          "title": "The Demon of Death",
          "airdate": "2022-06-12",
          "summary": "David and Kristen wrestle with forbidden temptation while investigating a scale designed to weigh the human soul at the moment of death.",
          "dossiers": [
            "david-acosta",
            "kristen-bouchard",
            "ben-shakir"
          ]
        },
        {
          "episode": 2,
          "title": "The Demon of Memes",
          "airdate": "2022-06-19",
          "summary": "A viral internet meme incites teenagers to commit blasphemous acts to stave off a spectral stalker.",
          "dossiers": [
            "ben-shakir",
            "kristen-bouchard",
            "assessor-program"
          ]
        },
        {
          "episode": 3,
          "title": "The Demon of Sex",
          "airdate": "2022-06-26",
          "summary": "Sister Andrea joins the assessors to confront a demonic entity preying on a troubled marriage.",
          "dossiers": [
            "sister-andrea",
            "david-acosta",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 4,
          "title": "The Demon of the Road",
          "airdate": "2022-07-03",
          "summary": "A long-haul trucker's wife fears he is possessed, leading the team to a haunted stretch of highway.",
          "dossiers": [
            "ben-shakir",
            "david-acosta",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 5,
          "title": "The Angel of Warning",
          "airdate": "2022-07-10",
          "summary": "Leland puts Sister Andrea's sanity on trial before the Church while the team investigates an alleged angel sighting.",
          "dossiers": [
            "sister-andrea",
            "leland-townsend",
            "david-acosta"
          ]
        },
        {
          "episode": 6,
          "title": "The Demon of Algorithms",
          "airdate": "2022-07-17",
          "summary": "The viral app VidTap terrorizes a household through algorithmic manipulation that Ben suspects masks demonic sigil code.",
          "dossiers": [
            "ben-shakir",
            "the-60-sigils",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 7,
          "title": "The Demon of Cults",
          "airdate": "2022-07-24",
          "summary": "The team assesses a young man held by a secretive group to distinguish cult indoctrination from true possession.",
          "dossiers": [
            "assessor-program",
            "david-acosta",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 8,
          "title": "The Demon of Parenthood",
          "airdate": "2022-07-31",
          "summary": "Possessed toys plague a family while the Entity sends David on a covert mission to rescue prophet Grace Ling.",
          "dossiers": [
            "david-acosta",
            "the-60-sigils",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 9,
          "title": "The Demon of Money",
          "airdate": "2022-08-07",
          "summary": "A cursed stock tip drives investors to madness while David aids the Entity in extracting Grace Ling.",
          "dossiers": [
            "david-acosta",
            "ben-shakir",
            "leland-townsend"
          ]
        },
        {
          "episode": 10,
          "title": "The Demon of the End",
          "airdate": "2022-08-14",
          "summary": "A demonic infestation next door leads Kristen to a shattering discovery: her frozen ovum was stolen and implanted by Leland's network.",
          "dossiers": [
            "kristen-bouchard",
            "rsm-fertility",
            "lexis-bouchard",
            "leland-townsend"
          ]
        }
      ]
    },
    {
      "season": 4,
      overview: {"synopsis":"A particle accelerator becomes the focus of an investigation while pressure mounts on the team’s families."},
      "title": "Season 4",
      "episodes": [
        {
          "episode": 1,
          "title": "How to Split an Atom",
          "airdate": "2024-05-23",
          "summary": "Kristen confronts Sheryl over Leland's stolen-ovum plot while the team investigates a particle accelerator suspected of opening a hellgate.",
          "dossiers": [
            "kristen-bouchard",
            "sheryl-luria",
            "leland-townsend",
            "ben-shakir"
          ]
        },
        {
          "episode": 2,
          "title": "How to Train a Dog",
          "airdate": "2024-05-30",
          "summary": "A purported werewolf attack reveals darker motives as Andy battles trauma and Ben uses science to counter his lingering Jinn.",
          "dossiers": [
            "ben-shakir",
            "kristen-bouchard",
            "david-acosta"
          ]
        },
        {
          "episode": 3,
          "title": "How to Slaughter a Pig",
          "airdate": "2024-06-06",
          "summary": "Demonic anomalies at a pig farm coincide with David sharpening his remote viewing and Kristen's surrogate seeking shelter.",
          "dossiers": [
            "david-acosta",
            "kristen-bouchard",
            "rsm-fertility"
          ]
        },
        {
          "episode": 4,
          "title": "How to Build a Coffin",
          "airdate": "2024-06-13",
          "summary": "A speech-stealing demon afflicts the assessors while brainwashed Andy is driven toward violence and Sister Andrea faces a new fiend.",
          "dossiers": [
            "sister-andrea",
            "kristen-bouchard",
            "david-acosta",
            "leland-townsend"
          ]
        },
        {
          "episode": 5,
          "title": "How to Fly an Airplane",
          "airdate": "2024-06-20",
          "summary": "The team travels to Rome on Vatican business as sinister forces lay siege to the Bouchard household.",
          "dossiers": [
            "david-acosta",
            "kristen-bouchard",
            "assessor-program"
          ]
        },
        {
          "episode": 6,
          "title": "How to Dance in Three Easy Steps",
          "airdate": "2024-06-27",
          "summary": "A possessed dancer's coven-like troupe draws the team's scrutiny while Sheryl finally turns against Leland.",
          "dossiers": [
            "sheryl-luria",
            "leland-townsend",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 7,
          "title": "How to Dress a Wound",
          "airdate": "2024-07-04",
          "summary": "David and Ben ride with a haunted train engineer while Kristen tends to Sheryl and Ben questions his fracturing memory.",
          "dossiers": [
            "ben-shakir",
            "david-acosta",
            "sheryl-luria",
            "kristen-bouchard"
          ]
        },
        {
          "episode": 8,
          "title": "How to Save a Life",
          "airdate": "2024-07-11",
          "summary": "David's remote viewing uncovers a crisis in real time as Sheryl executes a desperate strike to stop baby Timothy's corruption.",
          "dossiers": [
            "david-acosta",
            "sheryl-luria",
            "timothy-antichrist",
            "leland-townsend"
          ]
        },
        {
          "episode": 9,
          "title": "How to Build a Chatbot",
          "airdate": "2024-07-18",
          "summary": "An AI chatbot mimicking a deceased monsignor draws the team's ire while Sheryl maneuvers DF's leadership against Leland.",
          "dossiers": [
            "ben-shakir",
            "sheryl-luria",
            "leland-townsend"
          ]
        },
        {
          "episode": 10,
          "title": "How to Survive a Storm",
          "airdate": "2024-07-25",
          "summary": "As a hurricane traps the Bouchards, Kristen discovers Leland's proxy living next door—culminating in a fatal clash with Sheryl.",
          "dossiers": [
            "kristen-bouchard",
            "sheryl-luria",
            "leland-townsend"
          ]
        },
        {
          "episode": 11,
          "title": "Fear of the Future",
          "airdate": "2024-08-01",
          "summary": "Disappointing news from the Diocese coincides with a mysterious visitor whose game reveals unsettling truths about Kristen's future.",
          "dossiers": [
            "kristen-bouchard",
            "assessor-program",
            "sheryl-luria"
          ]
        },
        {
          "episode": 12,
          "title": "Fear of the Other",
          "airdate": "2024-08-08",
          "summary": "Sister Andrea assigns a doppelganger case tied to her past as Leland stands trial amid judicial treachery.",
          "dossiers": [
            "sister-andrea",
            "leland-townsend",
            "david-acosta"
          ]
        },
        {
          "episode": 13,
          "title": "Fear of the Unholy",
          "airdate": "2024-08-15",
          "summary": "The Vatican orders an occult inquiry into a brilliant physicist as David and Sister Andrea bid farewell to St. Joseph's and confront Leland.",
          "dossiers": [
            "david-acosta",
            "sister-andrea",
            "leland-townsend",
            "the-60-sigils"
          ]
        },
        {
          "episode": 14,
          "title": "Fear of the End",
          "airdate": "2024-08-22",
          "summary": "An apocalyptic countdown begins as the Entity moves against the Sixty, forcing Kristen, David, and Ben into a final stand.",
          "dossiers": [
            "the-entity",
            "the-60-sigils",
            "timothy-antichrist",
            "kristen-bouchard"
          ]
        }
      ]
    }
  ],
  credits: {
    "creators": [
      {
        "personId": "robert-king",
        "role": "Creator & Co-Showrunner"
      },
      {
        "personId": "michelle-king",
        "role": "Creator & Co-Showrunner"
      }
    ],
    "directors": [
      {
        "personId": "robert-king",
        "role": "Director"
      },
      {
        "personId": "ron-underwood",
        "role": "Director"
      },
      {
        "personId": "gloria-muzio",
        "role": "Director"
      },
      {
        "personId": "michael-zinberg",
        "role": "Director"
      }
    ],
    "writers": [
      {
        "personId": "robert-king",
        "role": "Writer"
      },
      {
        "personId": "michelle-king",
        "role": "Writer"
      },
      {
        "personId": "rockne-s-obannon",
        "role": "Writer"
      }
    ],
    "cast": [
      {
        "personId": "katja-herbers",
        "character": "Dr. Kristen Bouchard",
        "dossierId": "kristen-bouchard"
      },
      {
        "personId": "mike-colter",
        "character": "Father David Acosta",
        "dossierId": "david-acosta"
      },
      {
        "personId": "aasif-mandvi",
        "character": "Ben Shakir",
        "dossierId": "ben-shakir"
      },
      {
        "personId": "michael-emerson",
        "character": "Dr. Leland Townsend",
        "dossierId": "leland-townsend"
      },
      {
        "personId": "andrea-martin",
        "character": "Sister Andrea",
        "dossierId": "sister-andrea"
      },
      {
        "personId": "christine-lahti",
        "character": "Sheryl Luria",
        "dossierId": "sheryl-luria"
      },
      {
        "personId": "marti-matulis",
        "character": "George the Incubus",
        "dossierId": "george-incubus"
      },
      {
        "personId": "li-jun-li",
        "character": "Grace Ling",
        "dossierId": "grace-ling"
      },
      {
        "personId": "maddy-crocco",
        "character": "Lexis Bouchard",
        "dossierId": "lexis-bouchard"
      },
      {
        "personId": "kurt-fuller",
        "character": "Dr. Kurt Boggs"
      }
    ]
  },
};
