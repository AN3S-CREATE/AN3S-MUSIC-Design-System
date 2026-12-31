# Raster Render Packets

## Character reference correction

The previous packet draft incorrectly treated the AN3S parent key visual as the character anchor and described one artist persona. That path is retired. This build maps the two fictional characters shown in the supplied designs: Character 01 (rugged dark-haired man) and Character 02 (curly-haired man). Neither is identified as the user. The packaged model boards are the current visual anchors; the parent founder visual is not a character reference.

## Shared constraints

- Preserve each character separately from their supplied model board and scene art. Do not merge faces or swap their defining features.
- Follow the source scene's lighting. Technical reference sheets use neutral even studio lighting on a plain light background.
- Keep wardrobe, accessories and medical props scene-specific.
- Unknown side/back anatomy, full-body proportions, hidden garment construction and unseen tattoo extent are GAPs. Label or leave them neutral; do not invent them.
- Add exact logo and typography later using the locked supplied assets. Do not generate replacement lettering.
- Character-model sheets are references, not promotional artwork. Use the actual campaign artwork for promotional-image packets.

| ID | Asset | Ratio / target | Reference slots | Prompt-specific instruction | Status |
|---|---|---|---|---|---|
| R01 | Character 01 continuity sheet | 16:9, 3840×2160 target | `assets/characters/references/AN3S_Character_01_Model_Board.png` | Show only source-supported front/three-quarter evidence, scar, hair, face and visible clothing. Label unsupported side/back anatomy GAP; no invented full-body design. | `[SOURCE_BOARD_AVAILABLE]` |
| R02 | Character 02 continuity sheet | 16:9, 3840×2160 target | `assets/characters/references/AN3S_Character_02_Model_Board.png` | Show only source-supported face, curls, earring, chest compass tattoo and visible clothing. Label unsupported side/back anatomy and tattoo extent GAP. | `[SOURCE_BOARD_AVAILABLE]` |
| R03 | Duo scene and identity comparison | 16:9 target; generated PNG 1672×941 | Both supplied character boards | Neutral side-by-side evidence view; labels C01/C02; no invented biography. **Generated and visually reviewed.** | `[GENERATED_REVIEWED]` |
| R04 | Expression evidence grid | 16:9, 3840×2160 target | Separate C01 and C02 model boards plus supplied story covers | Two labeled sections; record only expressions visible in supplied references. Do not assign one character's expression or face to the other. | `[PENDING_RENDER]` |
| R05 | Scene-specific wardrobe index | 16:9, 3840×2160 target | Supplied campaign art and both character boards | Make separate C01/C02 columns; list only clothing actually shown, including hospital wear only in hospital scenes. Do not invent unseen outfit backs. | `[PENDING_RENDER]` |
| R06 | Visible props and identity marks | 16:9, 3840×2160 target | Supplied campaign art | Keep C01 dog tag and hospital items with C01 only where visible; keep C02 compass tattoo, jewelry and bracelets with C02 only where visible. | `[PENDING_RENDER]` |
| R07 | Harmonic Drone / 3-Core companion | 1:1, 2048×2048 target | Approved token palette and `assets/templates/harmonic-drone-blueprint.svg` | Abstract floating beveled form and cyan circuit nodes; no face, eyes or mascot features. | `[PENDING_RENDER]` |
| R08 | Flagship release artwork | 1:1, 3000×3000 target | Selected campaign cover and relevant character board(s) | Keep both identities distinct when both are shown. Use an empty title slot; place exact title and logo from locked assets afterward. | `[PENDING_RENDER]` |
| R09 | Canvas keyframe | 9:16, 2160×3840 target | Approved R08 composition and matching story reference | Preserve the selected character(s), scene continuity and safe top/bottom area. Static image must work without motion. | `[PENDING_RENDER]` |
| R10 | YouTube thumbnail | 16:9, 3840×2160 target | Selected cover and matching character board(s) | Preserve source roles and identities. Leave title and wordmark slots empty for exact typesetting later. | `[PENDING_RENDER]` |
| R11 | Lyric-video backdrop | 16:9, 3840×2160 target | Selected song artwork and supplied palette reference | Quiet center for subtitles; maintain scene mood and lighting; no character required. | `[PENDING_RENDER]` |
| R12 | Vinyl sleeve and mockup | Square sleeve plus 3:2 presentation frame | Approved release artwork and locked parent assets | Preserve approved art and logo. Keep the spindle safe zone clear and use exact type assets. | `[PENDING_RENDER]` |
| R13 | Sub-brand lockup and dark-tile badge preview | 1:1, 2048×2048 target | Official locked assets in `assets/brand/` | Present the unchanged parent wordmark, MUSIC descriptor and separate dark-tile mark. Never redraw parent glyphs. | `[PENDING_RENDER]` |

## Execution order

1. Use the two packaged model boards as distinct approved source anchors (R01 and R02).
2. Build R03–R06 from the character boards and supplied campaign references; keep evidence and GAPs explicit.
3. Build R07–R13 only after the relevant character or release reference is selected. Treat all dimensions as targets until actual output dimensions are measured.
