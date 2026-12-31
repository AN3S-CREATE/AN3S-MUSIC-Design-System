# Fictional Character Dataset Kit

This optional kit is for the two fictional story characters visible in the music artwork. Keep Character 01 (C01) and Character 02 (C02) in separate identity datasets. Duo frames may be used for relationship and scene context, but must never merge the two identities.

## Canonical source order

1. Use the latest user-supplied music artwork catalogued in `docs/character-source-map.md` as primary evidence.
2. Use the packaged C01/C02 model boards under `assets/characters/references/` as supplemental summaries.
3. For exact scene details, use the specific supplied scene image. Do not transfer clothing, medical equipment, tattoos or jewelry to another scene or character.
4. Record unknown side/back anatomy, hidden wardrobe construction and unseen tattoo extent as GAP. Do not synthesize missing anatomy.

## Directory layout

```text
dataset/
  source/C01/             # immutable references for Character 01
  source/C02/             # immutable references for Character 02
  train/C01/              # approved fictional-character frames
  train/C02/
  validation/C01/         # held-out scenes and crops
  validation/C02/
  duo/                    # relationship/scene frames, not identity merges
  captions/               # one JSONL record per image
  manifests/              # checksums, source and generation metadata
```

## Naming and caption rules

- Prefix every record with `C01` or `C02`; use `DUO` only for a two-character scene.
- Caption visible identity traits and scene evidence only: hair, face, scar, compass tattoo, clothing, medical items, pose and environment.
- Never infer or add real-world identity, biography, health history or relationships beyond what the selected artwork depicts.
- Keep crops from one original scene in the same data split to prevent near-duplicate leakage.
- Record source filename, SHA-256, crop, model/version, prompt version, seed (if known), and review result.

## Example JSONL record

```json
{"file":"train/C01/empty-table-c01-close.png","character":"C01","source":"user_supplied/assets/covers/portrait/The Empty Side of the Table.png","scene":"empty-table","visible_traits":["dark tousled hair","beard stubble","cheek scar","dark layered clothing"],"visible_props":[],"gaps":["rear hair shape","hidden clothing construction"],"checksum_sha256":"recorded-file-checksum","review":"pending"}
```

## Review checks

1. Confirm the image belongs to the intended C01 or C02 source set.
2. Check face and defining traits against that character's references.
3. Confirm visible scene details remain attached to the correct character.
4. Reject merged faces, swapped traits, invented hidden details and malformed hands or props.
5. Keep a correction note for any rejected frame; do not quietly fold it into the source set.
