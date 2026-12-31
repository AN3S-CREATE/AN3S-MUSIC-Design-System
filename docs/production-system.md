# AN3S-Music Production System

## Executive position

AN3S-Music is the music imprint and experimental-audio practice within the parent AN3S identity. Its supplied campaign designs contain two distinct fictional story characters, documented separately in the character continuity bible. Neither character is a portrait of the user. The imprint carries the parent Neon Night design language into releases while keeping the parent wordmark geometry and executive advisory role intact.

The sonic translation is consistent across genres: **pink asks** through lead voice, lyric, analog source and human impulse; **cyan answers** through programming, synths, drums, DSP and mastering; violet bridges harmony, reverb and transition but never carries text. The Chaos Gap is a controlled silence or a single action between lead and answer.

## Naming and lockup

| Context | Approved form |
|---|---|
| Running text, metadata, release catalog and spoken reference | `AN3S-Music` |
| Display lockup | Unchanged official AN3S wordmark asset with `MUSIC` centered beneath it |
| Uppercase descriptor | `MUSIC` only as the descriptor element inside a lockup, not a replacement wordmark |
| `AN3S MUSIC` | Not a primary written lockup; use only where a platform forces plain uppercase metadata |
| `AN3S | MUSIC` | Not approved; the vertical bar creates a second architecture |
| Small-size fallback | Official pink 3 tile only; do not squeeze the full parent mark and descriptor |

The parent glowing wordmark is used only at 120px wide or larger on the approved dark grounds. The parent flat wordmark is used at 72–120px and where filters cannot render. Below 72px use the official mark tile. The supplied lockup template keeps the parent wordmark as an image reference and does not redraw its paths. Clear space is at least one numeral-3 height around the complete lockup.

## Tagline and voice

Candidate lines:

1. Parent bridge: “Fueling growth at the intersection of Strategy, Chaos, and Experimental Tech.” Use only in approved parent crossover material and preserve punctuation exactly.
2. Music-native: “Signal the human. Shape the sound.”
3. Music-native: “Pink asks. Cyan answers.”

Voice: declarative, compact, emotionally specific and never breathless. Song blurbs describe the feeling and arrangement; press bios describe the imprint and actual release history; liner notes credit contributors and signal provenance; fan replies use complete sentences without emoji or exclamation marks. English and Afrikaans can sit side by side; do not force literal translation where a line is idiomatic. Montserrat supports the requested diacritics; test `ê, ë, ï, ô, û, é, è, á, í, ó, ú` in every export.

## Genre positioning lanes

| Lane | Sonic emphasis | Stable visual treatment |
|---|---|---|
| A — Cyberpunk / Electronic / Synthwave | Sequenced synth, programmed drums, spacious transitions | Higher cyan signal density; pink remains the human lead; single halo and dark ground stay fixed |
| B — Afro-Electronic / South African club / experimental fusion | Percussion-forward groove, call-and-response, regional rhythmic detail | Pink lead vocal marks and cyan production marks keep equal rhythm; no borrowed cultural symbols without context or contributor credit |
| C — Hybrid alt / acoustic-electronic / bilingual | Organic guitar or piano against electronic pulse; English/Afrikaans lyric layers | Warm neutral skin and acoustic texture rise; pink/cyan edge lighting remains restrained but correctly polarized |

Primary genre, artist/stage alias and English/Afrikaans balance are open release inputs. The system does not choose them on the artist's behalf.

## Typography, title and metadata

Use the verified parent type family stacks and exact source styles. The parent source sets `name-light` and `name-bold` to 56px with 60px line-height; this takes precedence over the duplicate 68px value in the request. Keep uppercase display tracking and sentence-case running copy. Use tabular numerals for BPM, duration, catalog numbers, chart position and timestamps. Use `feat.` for an individually credited guest; use `&` in co-lead title or track-credit lockups only when both acts are equal billing.

| Element | Rule |
|---|---|
| Title | One dominant line or two balanced lines; don't place microcopy near the crop edge |
| Featured artist | Credit the guest with their approved spelling and equal visual respect |
| Explicit content | Use `assets/badges/explicit-content.svg` only when the release metadata marks it explicit; keep the badge legible at final platform scale |
| Key/BPM | Use compact bordered chips, tabular figures and one label per value |
| Liner notes | Body style, maximum 68ch, contributor credit preserved |
| Bilingual lyrics | Keep original line breaks, accents and apostrophes; proof the actual embedded font and export |
| Provenance | Select one of the three provenance badges after a release-level human review; don't infer origin from artwork |

## Layout, motion and sound-reactive grammar

- Ground: one dark Neon Night background. In a light-mode host surface, place the dark tile as a contained opaque artwork object with its own safe margin; do not invert it or create a light variant.
- Panels: one 2px parent gradient edge, 18px corner radius, one notched tab, 24px internal padding and one hairline row system. Avoid boxes inside boxes.
- Chaos Gap: pink lead field, empty center gap at twice the numeral-3 height, cyan answer field. Center holds only the release offer, release date/price or one CTA.
- Strata: one vertical hairline per year from 2000 forward; cyan Est. tick at 2003; current year pink; releases use small cyan markers.
- Motion tokens: 120ms fast, 240ms base, 420ms transition, 4s breath. At 120 BPM a quarter-beat is 500ms and a bar is 2s; scale beat timing to actual BPM.
- Pulse: low-amplitude halo pulse on quarter-beat; one-bar haze drift; transient-driven circuit travel; one restrained drop accent. Keep flash cadence below 3Hz and prefer luminance-safe movement over full-field flashing.
- Camera: slow dolly, low-parallax starfield only, subtle single halo orbital arc. Reduced-motion mode freezes parallax, pulse and grain and preserves state changes through labels.

## Platform and print matrix

| Placement | Master / delivery | Safety and review |
|---|---|---|
| Release art | 3000×3000, 1:1 | Check title, face and mark at 64×64; retain single focal point |
| Spotify Canvas | 1080×1920, 9:16, 3–8s loop | Center-safe face/title; leave player chrome clear; loop seam and reduced-motion poster checked |
| Instagram / LinkedIn tile | 1080×1350, 4:5 | Keep primary mark and title within 72px outer margin |
| Open Graph card | 1200×630 | Keep title and subject central; avoid tiny metadata |
| YouTube thumbnail | 1280×720, 16:9 | One focal subject; validate on a phone-size crop |
| YouTube banner | 2560×1440 | Keep critical content within 1546×423 center safe zone |
| Spotify artist header | 2660×1140 | Keep face and title away from edge crop |
| TikTok / Reels | 1080×1920, 9:16 | Center-safe hook; keep captions clear of app controls |
| Event poster | 4:5 digital and A3 print | Confirm date, venue, ticket and accessibility details before release |
| Vinyl sleeve | 12-inch jacket | Add bleed and safe area per printer dieline; label spindle safe area is Ø 84 units in the vector master |
| CD / apparel / stickers | Printer-specific | Request physical proof; use spot UV or metallic foil on sleeves, underbase and strike-off on black cotton, and matched contrast on small stickers |

Neon RGB values do not guarantee a CMYK match. Keep the sRGB master, request a printer-managed conversion and spot-color proof on the real stock, then approve a physical strike-off. No Pantone or CMYK code is invented in this system. YouTube dark gradients use a 2.5% turbulence overlay at screen size; remove it for print and reduced-motion output. Do not use it over small text.

## Production component map

| Component | File | Interaction / status |
|---|---|---|
| Audio player bar and waveform | `src/index.html`, `src/player.js`, `an3s-music.css` | Accessible visual preview and keyboard scrubbing; no master audio is bundled |
| Tracklist | `src/index.html` | Number, title, release type and tabular duration rows |
| Stem and provenance card | `src/index.html` | Pink voice / violet bridge / cyan production semantics; release source status remains explicit |
| Chaos Gap action | `src/index.html` | One pre-save action; connect a real release destination before production deployment |
| Music icons | `assets/icons/` | 16 stand-alone 48-unit SVG icons and one sprite; two-tone parent palette |
| Explicit / provenance badges | `assets/badges/` | One explicit badge and three release provenance choices |
| Lockup / Strata / vinyl | `assets/templates/` | Lockup uses official asset slot; timeline and label keep parent colors |

## Five-angle analysis

| Perspective | Considerations | Concrete risk | Short-term mitigation | Long-term implication |
|---|---|---|---|---|
| Creative and brand architecture | Music imprint extends the parent while the unchanged wordmark and dark ground remain the authority cue. | Too much neon or a second wordmark makes the imprint look unrelated. | Locked parent asset, single halo, casing rules and one Chaos Gap. | New music eras can change subject and genre without changing identity grammar. |
| Technical and design operations | JSON is source; CSS and Tailwind are mapped outputs; SVGs are standalone. | Token drift between hand-edited files or breakage from unavailable fonts. | Keep exact parent token subtree; audit hex values and local font fallback. | Add a generated token-sync step only after the schema and build environment are selected. |
| Music industry and DSP reality | Square art must survive 64px; video crops and player overlays differ by platform. | Tiny titles disappear, dark gradients band, or exported artwork clips safe zones. | Per-platform safe-area matrix, crop proof, 2.5% screen grain and loop poster. | Maintain a release manifest with platform dimensions and approved masters. |
| Audience, stage and fan experience | Large LED walls, small phones and bilingual lyric use require clear hierarchy. | Fine detail vanishes on stage or over-animated imagery harms comfort. | Silhouette test, readable type, below-3Hz cap, reduced-motion alternative. | Track audience feedback and add regional collaborators with credited context. |
| Legal, IP, ethics and governance | Likeness, contributor credits, training permission and AI origin must be explicit. | Unapproved digital-twin, dataset or contributor use damages trust and can create rights disputes. | Record consent and source provenance before training or publication; obtain release review. | Review current distributor/platform disclosure requirements and trademark namespace before each release. |

## Edge-case playbook

| Scenario | Failure risk | Exact handling rule |
|---|---|---|
| Dark tile inside light host UI | White host background appears to violate the dark identity or erases the mark | Keep the artwork tile opaque and dark with its own clear space; do not invert, recolor or create a light theme |
| H.264/JPEG banding | Deep gradients posterize | Apply screen-only 2.5% SVG turbulence; check actual encoded output; turn noise off for print and reduced motion |
| Print neon loss | RGB neon dulls on stock or fabric | Request stock-specific spot proof, spot UV/metallic foil where appropriate, textile underbase and strike-off |
| Explicit badge clash | Raw red badge breaks palette or disclosure becomes unreadable | Use supplied Neon Night badge and confirm platform metadata remains present |
| Button text contrast | Pale gradient fill makes white primary label weak | Filled gradient uses `on-glow {deep-space}`; outlined secondary uses `ink #ffffff` |
| Guest does not match dark aesthetic | Guest is recolored or visually subordinated | Keep guest's likeness and complexion intact; add dual rim lighting without changing identity; agree on mark hierarchy |
| Pink/cyan swap or spelling drift | Core visual meaning reverses or brand name is wrong | Camera-left pink, camera-right cyan; validate exact `AN3S` spelling in title, metadata and accessibility labels |
| English/Afrikaans diacritics | Font fallback corrupts lyrics | Use exact font stack, test all requested accented glyphs and proof exports at final size |
| Small-size logo | Glow blurs at small display; portrait details collapse | Glow at 120px+; flat parent wordmark from 72–120px; parent mark below 72px; use T3 silhouette only at 48px contexts |
| Strobe and photosensitivity | Repeated rapid luminance changes | Keep flash cadence below 3Hz, prefer no full-field flash, honor reduced motion |
| Character drift | C01 and C02 are merged, swapped or given unsupported features | Keep separate packaged model boards as anchors; compare each result against its own board and record unsupported areas as GAP |
| AI origin uncertainty | Badge overstates or hides contribution | Set Human Original, Hybrid / AI-Assisted or AI-Experimental only after contributor and release review |
| Parent file missing | Fake wordmark, broken path or accidental redraw | Keep parent slot locked; verify official file exists; halt that composition until source asset is available |

## Phased implementation roadmap

| Phase | Owner | Milestone | KPI / exit evidence |
|---|---|---|---|
| 0 — Audit | Brand architect | Verify parent tokens, assets, user-supplied inputs, unknowns | Source commit recorded; 23 parent color tokens intact; no parent asset altered |
| 1 — Tokens and lockups | Design systems lead | JSON, CSS, Tailwind, official wordmark slot, first vectors | JSON parses; token references resolve; every visual color passes allowlist audit |
| 2 — Character bible and dataset | Character lead + rights owner | Bible, caption kit, anchor approval, turnarounds | One approved anchor; all six views; 12 expressions; five wardrobes; documented consent |
| 3 — DSP and social templates | Release designer | Square, vertical, 16:9, 4:5 and platform templates | Safe zones measured; 64px thumbnail reviewed; title and mark survive crop |
| 4 — Motion, video and 3D | Motion / technical artist | Canvas loop, lyric backdrop, rig handoff, props | Loop seam reviewed; below-3Hz; reduced-motion poster; rig landmark checks documented |
| 5 — Governance and merch | Release manager + rights reviewer | Provenance, print proof, release register | Consent and origin recorded; stock proof approved; current platform rules checked |

## Definition of Done

- Parent numeric, color and type values remain unchanged; approved logo and mark assets remain byte-identical.
- All created JSON parses; CSS, Tailwind, HTML, JavaScript and SVG files have no placeholder code or broken local references.
- All new color literals match the verified allowlist; visual assets use approved fonts and parent grounds.
- C01 and C02 are reviewed against their separate supplied story references before dependent raster sheets are rendered.
- Every raster packet is marked pending until a real output is saved and reviewed.
- Platform crop, 64px thumbnail, reduced-motion and print-proof checks are recorded per release.
- Likeness, collaborator, training and AI-provenance decisions are written in the release record before publication.
