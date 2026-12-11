# Catalog enrichment plan

Baseline is Lore-Clock v2.7.0 and Clock Engine v1.19.0. The catalog audit covers all **36 internal entries**, including 21 TV series, 12 films, and 3 universe hubs. The next release should use the features shipped in this phase to improve content coverage while preserving the catalog’s existing spoiler boundaries.

## Baseline and review method

| Measure | Released coverage |
|---|---:|
| Dossiers with at least two Lens cards | 520 of 749 |
| Catalog Overview Lens | 4 of 36 titles |
| Season overviews | 4 of 75 seasons across 1 of 21 TV titles |
| Dedicated season covers in the pilot | 0 of 4 |
| Sourced Credits Lens content | 6 cards across 4 people |
| Watch Order Board data | 4 archives with structured guides |

Use the original six dimensions. A **7** is the threshold for sufficient coverage and evidence. Scores below 7 identify the next work. A **9–10** requires broad coverage, verified factual claims, and user-flow checks. A **5–6** represents a usable but incomplete surface or an identified gap. A **1–4** represents missing or misleading information. **N/A** is reserved for entries without a meaningful viewing sequence beyond their normal episodes or single-film presentation.

The baseline ratings are triage estimates from shipped data and targeted inspection. Check authoritative sources and confirm in the running app before raising a rating. An ordered field or populated spoiler threshold establishes that a field exists. Accuracy requires checking what the viewer sees.

| Dimension | Evidence for a 7 or better |
|---|---|
| Dossier Filters | Meaningful categories and zones or eras, with counts and useful results on the carousel and board. Keyboard and pinned filters compose correctly. |
| Lens Info | Most priority dossiers have two or more specific, spoiler-safe facts. Catalog Lens, where useful, explains continuity, where to start, or how to enter the guide without recapping the premise. |
| Spoiler Guard | Check setup and reveal thresholds at each supported level. Cover card images, variants, titles, relationship labels, season summaries, credits, linked destinations, and board strings. |
| Timeline accuracy | Verify a sample of milestone anchors and reveal chronology, then inspect the remaining ordering for gaps. Use relative dates where canon is ambiguous and label separate timelines explicitly. |
| Watch Order accuracy | Check sequence, editions, branch entry points, optional titles, prerequisites, and links. Mark-through, single-title progress, and Undo must respect the selected continuity. |
| Cast info | Verify major roles, actors by era or voice where applicable, and links to the correct dossiers. Add short sourced bios and sourced Credits Lens cards for high-value cross-catalog, shared-role, or crew credits. |

## Rollout order

1. **Make catalog and season enrichment spoiler-safe.** The released overview currently renders Catalog Lens notes and season artwork, synopsis, and trailer links directly. Before authoring reveal-dependent content, add shared gating or require spoiler-safe card headings, artwork, and copy independently of viewer state. Test alternate roles, hidden episode names, and direct links at minimum and full access. Agree on source metadata and how credit links and relationship labels carry thresholds.
2. **Repair known low ratings and continuity blockers.** Start with MCU and Marvel Legacy Lens coverage and guide verification, Halloween's standalone and franchise views, Attack on Titan edition handling, Battlestar viewing prerequisites, and the weakest TV timeline anchors. Correct misleading classifications and dates before adding new commentary. Use work slices per archive, then integrate shared cast and registry edits centrally.
3. **Expand season overviews and Catalog Lens.** Use Yellowjackets to validate official season key art, verified playable trailers, original synopses, direct season links, and progress. Roll through all 21 TV series in batches. Use show artwork when a dedicated season asset is unavailable. Add short Catalog Lens cards where they can explain a starting point, continuity, or a useful archive entry. Handle the film and universe groups in separate batches.
4. **Enrich dossiers, connections, and credits.** Fill the sub-7 Lens backlog, starting with characters, locations, and events most useful to the viewing guide. Expand sourced biographies, prioritize variant pairs and episode-level creators, and link role cards to the correct portrayal. Author relationship labels only when their direction and safe reveal point are known. Reuse people records across archives.
5. **Verify release readiness.** Re-rate every entry, record remaining sub-7 scores with evidence, validate dossiers and local assets, and smoke-test list and board entry points. Use Yellowjackets for eras and season navigation, Fringe for spoiler-safe role links, Halloween for alternate paths and Undo, and MCU for scale. Compare low and high Spoiler Guard in both standard and full-screen board views.

## Review and implementation gates

- Record sources beside the claims they support. Prefer official credits and press material, original episode or film credits, and verified edition guides. Write original, concise summaries.
- Run `node scripts/validate-shows.mjs` and `node --check` for changed show scripts. Review a before-and-after score for all six dimensions on each content PR.
- Verify artwork provenance and framing. Keep real-world material in Cast & Crew and shared people records.
- Treat My Progress and Achievements as a separate pending milestone. The data should support that future dashboard through consistent episode and continuity identifiers. This rollout does not require shipping the dashboard.

## Catalog scorecard

Scores below are provisional and out of 10. A range indicates an area that needs factual review before a single score is defensible.

| Entry | Filters | Lens | Guard | Timeline | Watch Order | Cast |
|---|---:|---:|---:|---:|---:|---:|
| YELLOWJACKETS | 8 | 9 | 8 | 8 | — | 9 |
| FROM | 7 | 9 | 8 | 8 | — | 8 |
| AVENGERS: DOOMSDAY | 7 | 9 | **6** | **6** | 7 | **6** |
| SILO | **6** | 8 | **6** | **5** | — | 7 |
| SEVERANCE | **6** | 8 | 8 | 7 | — | 7 |
| THE LAST OF US | **5** | 7 | 8 | 8 | — | 8 |
| FOUNDATION | **5** | **6** | 7 | **6** | — | 7 |
| FOR ALL MANKIND | **5** | 8 | 8 | 7 | — | 7 |
| EVIL | 8 | 8 | 8 | 7 | — | 7 |
| THE GOOD PLACE | 8 | 8 | 8 | 7 | — | 8 |
| THE FALL AND RISE OF REGGIE DINKINS | **5** | **5** | **6** | **6** | — | **6** |
| MARVEL CINEMATIC UNIVERSE | 8 | **4** | 7 | 7 | 7 | 7 |
| HALLOWEEN | 8 | **6** | **5** | 7 | 8 | 7 |
| HALLOWEEN (1978) | 8 | **5** | 7 | 7 | — | 7 |
| Halloween (2018) | **6** | **5** | **6** | 7 | — | 7 |
| HALLOWEEN III: SEASON OF THE WITCH | **6** | 8 | 7 | 7 | — | 7 |
| SUPERNATURAL | 7 | 8 | 7 | 7 | — | **6** |
| EUREKA | 7 | 8 | 8 | 7 | — | 8 |
| FRINGE | 8 | 9 | 8 | 8 | — | 8 |
| INVINCIBLE | 8 | 9 | 8 | 8 | **6** | 8 |
| HOUSE OF THE DRAGON | 8 | 8 | 8 | 7 | — | 8 |
| BLACK MONDAY | 7 | 8 | 8 | 8 | — | 7 |
| THE SECRET LIVES OF MORMON WIVES | **6** | 8 | 7 | **6** | — | 7 |
| Attack on Titan | 7 | **5** | 7 | 7 | **5** | 8 |
| Scrooged | 7 | **6** | 7 | 7 | — | 7 |
| Memento | 7 | **5** | 7 | 7 | — | 7 |
| Clue | 8 | **5** | 7 | 7 | — | 7 |
| Attack the Block | **5** | **6** | **5** | **6** | — | 7 |
| The Fifth Element | **6** | **5** | **6** | 7 | — | 7 |
| Warehouse 13 | 8 | **5** | 8 | 7 | 7 | 8 |
| Battlestar Galactica (1978) | **6** | **5** | 8 | 7 | **6** | 8 |
| Battlestar Galactica (2004) | **6** | **5** | 8 | 7 | **6** | 8 |
| Iron Man | 8 | 8 | 8 | 8 | — | 7 |
| The Avengers (2012) | 7 | 8 | 8 | 8 | — | 7 |
| Avengers: Infinity War | 8 | **5** | 8 | 8 | — | 7 |
| Marvel Screen Legacy | **6** | **4** | 7 | 7 | 7 | 7 |

**26 of 36** entries have at least one score below 7. A dash marks Watch Order as N/A. Ratings for announced or archive-limited titles apply to their declared scope.

### Evidence for the first batches

- **Spoiler safety**. Halloween’s level-2 label names the Classic and Thorn era, while later continuity installments also use level 2. Audit the full reveal ladder before changing descriptions. Silo’s Juliette dossier has a Season 1 Lens card describing her arrival at Silo 17. Verify the on-screen reveal before deciding whether to split the card. Confirm the intended reveal level for all Attack the Block dossier and Lens copy because all 13 dossiers use level 1.
- **Filters and time anchors**. Foundation has 11 single-item result groups across 12 sector choices. For All Mankind has 10 across 11, and The Last of Us has 9 across 11. Consolidate user-facing groupings where it improves navigation. Silo uses labels like “THE GENERATOR” as timeline anchors. Tie them to sequence or time without inventing dates. Review Memento’s narrative presentation and story chronology as separate concepts when enriching its timeline.
- **Lens coverage**. MCU has 28 of 88 dossiers with two or more cards, Marvel Legacy 20 of 54, Attack on Titan 14 of 25, Warehouse 13 11 of 19, and the Battlestar entries 10 of 19 and 16 of 29. The scorecard flags the other sub-7 Lens archives for the same pass.
- **Guide accuracy**. MCU has 197 placements across five branches. Marvel Legacy has 147 across 14. Validate distinct titles separately from guide placements, and cross-link the matching standalone archives. Battlestar’s viewing notes need actionable placement for the miniseries and supplemental releases. Invincible already lists the Atom Eve special, and Attack on Titan already includes the Final Chapters specials. Add placement and edition guidance to those records.
- **Credit depth**. Start with the linked variant pairs already in Yellowjackets and Fringe, then address Reggie Dinkins, Supernatural, and Doomsday gaps. Across films and hubs, prioritize credited characters linked to dossiers and sourced bios before expanding long crew lists. Four people currently have Credits Lens cards, including one director.

- **Board and list parity**. The Doomsday guide stores viewing notes as `whyWatch` and `connectsTo`. The Watch Guide displays them, while the board uses installment drawer rendering. Share safe viewing details across both surfaces and verify that later-stage notes remain hidden. Treat spoiler leaks, incorrect prerequisites, and destructive progress updates as release blockers regardless of the numeric score.
### Cast & Crew enrichment

- **Cast**. Verify principal and recurring credits. Record performers by era, continuity, or voice role where supported. Link each visible credit to the appropriate dossier, and reuse shared people records across archives.
- **TV crew**. Verify creators and showrunners at series level. Pilot episode-level writing and directing credits in Yellowjackets and Fringe, with the exact screen credit, a source, and a link to the credited episode.
- **Film crew**. Add verified department leads for directing, writing, cinematography, editing, music, and production design. Start with self-contained films and their linked franchise archives.
- **Profiles**. Add concise career bios and sourced Credits Lens cards for roles shared across eras, cross-catalog credits, and notable crew work. Apply Spoiler Guard to role names, cards, and destinations that reveal protected details.
