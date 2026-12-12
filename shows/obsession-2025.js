window.LORE_SHOWS = window.LORE_SHOWS || {};
{
  const art = "images/obsession-2025/";
  const publicity = "https://www.focusfeatures.com/article/obsession-cinematographer-looks-beyond-the-darkness-to-what-lies-beneath";
  const castGuide = "https://www.peacocktv.com/blog/obsession-cast";
  const lens = (label, title, value, minSeason = 1) => ({ label, title, value, minSeason, accent: "gold" });
  const dossier = (id, type, title, fields) => ({
    id, type, title, iconKey: "badge",
    categoryLabel: { character: "CHARACTER DOSSIER", location: "LOCATION DOSSIER", artifact: "RELIC DOSSIER", event: "TIMELINE EVENT" }[type],
    imagePos: type === "character" ? "center 12%" : "center center", accent: "gold", ...fields,
  });
  const card = (id, title, fields) => dossier(id, "character", title, {
    minSeason: 1, era: "Opening", status: "ON RECORD", appearances: ["Opening"], ...fields,
  });

  window.LORE_SHOWS["obsession-2025"] = {
    id: "obsession-2025", title: "Obsession", medium: "film", mode: "archive", releaseYear: 2025,
    releaseDate: "2026-05-15",
    archiveStats: { status: "FEATURE FILM", span: "2025 FESTIVAL PREMIERE", seasons: "1 FILM", episodes: "108 MIN" },
    badge: "CASE FILE", archiveLabel: "ONE WISH WILLOW",
    subtitle: "A wish changes the terms of a friendship",
    synopsis: "Bear Bailey struggles to tell his longtime friend Nikki Freeman how he feels. When a novelty trinket appears to grant his wish, he must decide what to do about a change neither of them understands.",
    coverImage: art + "cover.jpg", coverPos: "center center",
    trailerUrl: "https://www.youtube.com/watch?v=gMC8kkwbIQQ",
    tags: ["supernatural horror", "psychological horror", "cursed object"],
    themes: [{ id: "obsession-willow", label: "WILLOW CASE FILE" }], defaultTheme: "obsession-willow",
    spoilerLabels: { 1: "Opening", 2: "After the wish", 3: "The cost", 4: "Ending" },
    categories: [
      { id: "all", label: "ALL DOSSIERS" }, { id: "character", label: "CHARACTERS" },
      { id: "location", label: "LOCATIONS" }, { id: "artifact", label: "RELICS" }, { id: "event", label: "TIMELINE EVENTS" },
    ],
    icons: {
      badge: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 50 50 14M20 38l-3-14m26 2 14 3M30 34l-6-17m10 13 15 5M25 45l-5 7m25-31 4-7"/><circle cx="32" cy="32" r="27"/></svg>',
    },
    dossiers: [
      card("bear", "Baron “Bear” Bailey", {
        image: art + "bear.jpg", sources: [{ label: "Publicity still", url: castGuide }],
        subtitle: "Music store employee", intelLabel: "IMMEDIATE OBJECTIVE", intelValue: "Find the words to tell Nikki how he feels",
        summary: "Bear works alongside his closest friends and has kept his feelings for Nikki to himself. A gift he picks up for her gives him an alternative to saying what he wants.",
        briefing: "Bear knows Nikki well enough to look for a replacement for a lost necklace. Even when she opens the door to an honest conversation, he struggles to answer her directly.",
        chronologyOrder: 1, connections: ["nikki", "ian", "sarah", "music-store", "one-wish-willow"],
        lens: [
          lens("GIFT", "The lost necklace", "Bear visits a crystal shop intending to replace a necklace Nikki lost."),
          lens("AFTERMATH", "Calling for help", "Bear tries to learn whether his wish can be changed once its consequences become clear.", 3),
        ],
      }),
      card("nikki", "Nikki Freeman", {
        image: art + "nikki-at-dinner.jpg", sources: [{ label: "Publicity still", url: castGuide }],
        subtitle: "Bear’s longtime friend and coworker", intelLabel: "BASELINE", intelValue: "Her friendship with Bear predates the wish",
        summary: "Nikki and Bear share a workplace and a circle of friends. Her willingness to ask him how he feels gives him a chance to be honest.",
        briefing: "Nikki is part of the group’s ordinary routine before Bear acts. That established friendship gives the others a point of comparison when her behavior changes.",
        chronologyOrder: 2, connections: ["bear", "ian", "sarah", "the-wish"],
        relationships: [{ dossierId: "the-wish", label: "Affected by the wish", minSeason: 2 }],
        lens: [
          lens("TRUST", "She asks first", "Nikki directly asks Bear whether he likes her."),
          lens("WARNING", "An abrupt reversal", "Nikki asks to stay with Bear soon after he breaks the trinket.", 2),
        ],
      }),
      card("ian", "Ian", {
        image: art + "friends.jpg", imagePos: "79% 12%", sources: [{ label: "Publicity still", url: publicity }],
        subtitle: "Friend and coworker", intelLabel: "ROLE IN THE GROUP", intelValue: "Can compare what Nikki says to Bear with what she tells her friends",
        summary: "Ian works with Bear and Nikki and spends time with them away from the store. His friendship with both gives him a view that Bear lacks.",
        briefing: "As a mutual friend, Ian hears details that Bear might never hear directly. His perspective matters once Bear and Nikki’s accounts stop lining up.",
        chronologyOrder: 3, connections: ["bear", "nikki", "sarah", "music-store"],
        lens: [
          lens("CIRCLE", "Shared routines", "Ian knows Bear and Nikki through both their shifts and their off-hours friendship."),
          lens("WARNING", "A conflicting account", "Ian relays that Nikki had described her feelings for Bear differently before their sudden change in status.", 2),
        ],
      }),
      card("sarah", "Sarah", {
        image: art + "friends.jpg", sources: [{ label: "Publicity still", url: publicity }],
        subtitle: "Friend and Carter’s daughter", intelLabel: "ROLE IN THE GROUP", intelValue: "Nikki confides in her",
        summary: "Sarah is part of the music-store circle and knows Nikki separately from Bear. Carter is both her father and the group’s boss.",
        briefing: "Sarah shares the group’s work and social life. Her friendship with Nikki gives her access to conversations Bear cannot hear.",
        chronologyOrder: 4, connections: ["nikki", "ian", "carter", "music-store"],
        lens: [
          lens("FAMILY", "At work with Carter", "The group’s boss is also Sarah’s father."),
          lens("CONFIDENCE", "Before the change", "What Nikki told Sarah becomes an important point of comparison after the wish.", 2),
        ],
      }),
      card("carter", "Carter Harper", {
        subtitle: "Music store boss and Sarah’s father", intelLabel: "CONNECTION TO THE GROUP", intelValue: "Runs the store where the friends work",
        summary: "Carter knows the group from the music store and through his daughter, Sarah.",
        briefing: "Carter’s relationships with the group overlap: he sees their working lives as their boss and knows Sarah as a parent.",
        chronologyOrder: 5, connections: ["music-store", "sarah"],
        lens: [
          lens("WORK", "Behind the counter", "Carter supervises the friends at the music store."),
          lens("FAMILY", "Sarah Harper", "His daughter is part of the same circle that includes Bear, Nikki, and Ian."),
        ],
      }),
      dossier("music-store", "location", "The Music Store", {
        minSeason: 1, era: "Opening", status: "FAMILIAR GROUND", appearances: ["Opening"],
        subtitle: "Shared workplace", intelLabel: "WHY IT MATTERS", intelValue: "The group’s ordinary routine starts here",
        summary: "Bear, Nikki, Ian, and Sarah work together at Carter’s store.",
        chronologyOrder: 6, connections: ["bear", "nikki", "ian", "sarah", "carter"],
        lens: [
          lens("ROUTINE", "More than coworkers", "The group’s friendships continue outside their shifts."),
          lens("AFFILIATION", "Carter’s store", "Carter supervises the same group his daughter spends time with."),
        ],
      }),
      dossier("one-wish-willow", "artifact", "One Wish Willow", {
        minSeason: 1, era: "Opening", status: "ACQUIRED", appearances: ["Opening", "After the wish"],
        subtitle: "A novelty from a crystal shop", intelLabel: "ADVERTISED USE", intelValue: "One wish when the willow is broken",
        summary: "Bear comes away from a crystal shop with a novelty that promises to grant a single wish.",
        chronologyOrder: 7, connections: ["bear", "the-wish"],
        lens: [
          lens("PURCHASE", "A different gift", "Bear was looking for a replacement necklace when he found the willow."),
          lens("TERMS", "No revision", "The representative tells Bear the wish cannot be modified.", 3),
        ],
      }),
      dossier("the-wish", "event", "The Wish", {
        minSeason: 2, era: "After the wish", status: "GRANTED", appearances: ["After the wish"],
        subtitle: "The willow is broken", intelLabel: "REQUEST", intelValue: "Bear asks for Nikki to love him above anyone else",
        summary: "After failing to say how he feels, Bear breaks the willow and asks it to change Nikki’s feelings for him.",
        chronologyOrder: 8, connections: ["bear", "nikki", "one-wish-willow", "bears-house"],
        lens: [
          lens("CHOICE", "After the missed chance", "Bear breaks the willow after he cannot answer Nikki directly.", 2),
          lens("EFFECT", "An immediate change", "Nikki returns and asks to stay with him soon after the wish.", 2),
        ],
      }),
      dossier("bears-house", "location", "Bear’s House", {
        minSeason: 2, era: "After the wish", status: "PRESSURE RISING", appearances: ["After the wish", "The cost"],
        subtitle: "The place Nikki asks to stay", intelLabel: "SHIFT", intelValue: "An offer of shelter becomes the center of the crisis",
        image: art + "nikki.jpg", sources: [{ label: "Publicity still", url: publicity }],
        summary: "Nikki asks to stay at Bear’s place after the wish. The house gives them privacy as the change in their relationship becomes harder to explain.",
        chronologyOrder: 9, connections: ["bear", "nikki", "the-wish", "the-call"],
        lens: [
          lens("RESIDENCE", "Private space", "Bear and Nikki’s new arrangement takes shape away from their coworkers.", 2),
          lens("WARNING", "The door", "Bear finds the front door taped shut as the arrangement grows more disturbing.", 3),
        ],
      }),
      dossier("the-call", "event", "The Customer Service Call", {
        minSeason: 3, era: "The cost", status: "TERMS DISCLOSED", appearances: ["The cost"],
        subtitle: "Bear tries to undo the wish", intelLabel: "VERDICT", intelValue: "The wish cannot be edited",
        summary: "Bear calls the number attached to the willow to ask whether he can change the wish. The answer gives him a reason to fear that the situation cannot be reversed safely.",
        chronologyOrder: 10, connections: ["bear", "one-wish-willow", "bears-house", "the-release"],
        lens: [
          lens("TERMS", "A condition is named", "The representative says the wish ends only when Bear dies.", 3),
          lens("EVIDENCE", "A voice on the line", "Bear hears Nikki screaming on the call before he hangs up.", 3),
        ],
      }),
      dossier("the-release", "event", "The Wish Ends", {
        minSeason: 4, era: "Ending", status: "CONDITION MET", appearances: ["Ending"],
        subtitle: "The lasting cost of the bargain", intelLabel: "OUTCOME", intelValue: "Nikki is freed from the wish",
        summary: "The compulsion breaks after Bear dies. Nikki regains control and is left to face what happened while the wish held her.",
        chronologyOrder: 11, connections: ["bear", "nikki", "the-call"],
        lens: [
          lens("CONSEQUENCE", "The stated condition", "The wish ends under the condition Bear heard during the call.", 4),
          lens("AFTERMATH", "Facing the damage", "Nikki’s freedom leaves her with the immediate aftermath of the wish.", 4),
        ],
      }),
    ],
    credits: {
      creators: [],
      directors: [{ personId: "curry-barker", role: "Director" }],
      writers: [{ personId: "curry-barker", role: "Screenwriter" }],
      crew: [
        { personId: "curry-barker", role: "Editor" },
        { personId: "taylor-clemons", role: "Director of Photography" },
        { personId: "rock-burwell", role: "Composer" },
        { personId: "james-harris-obsession", role: "Producer" },
        { personId: "haley-nicole-johnson", role: "Producer" },
        { personId: "christian-mercuri", role: "Producer" },
        { personId: "roman-viaris", role: "Producer" },
      ],
      cast: [
        { personId: "michael-johnston", character: "Baron “Bear” Bailey", dossierId: "bear" },
        { personId: "inde-navarrette", character: "Nikki Freeman", dossierId: "nikki" },
        { personId: "cooper-tomlinson", character: "Ian", dossierId: "ian" },
        { personId: "megan-lawless", character: "Sarah", dossierId: "sarah" },
        { personId: "andy-richter", character: "Carter Harper", dossierId: "carter" },
      ],
    },
  };
}
