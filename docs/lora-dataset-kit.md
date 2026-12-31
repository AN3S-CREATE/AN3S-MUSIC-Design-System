# Character Fine-Tune Dataset Kit

## Use and consent gate

Only include frames with documented likeness, image-use and model-training permission. Keep raw reference assets read-only. Record the permission reference in the dataset register without copying personal legal documents into the image set. Do not train on user-supplied fictional cover characters as though they are the parent persona.

## Directory layout

```text
dataset/
  source/                 # immutable approved references
  train/T1/               # photoreal digital twin, consent-gated
  train/T2/               # semi-real / neon graphic
  train/T3/               # low-detail silhouette
  validation/             # held-out identity and lighting checks
  captions/               # one JSONL record and optional .txt per image
  manifests/              # checksums, permission IDs, generation metadata
```

## Naming schema

`an3sm_{tier}_{angle}_{expression}_{wardrobe}_{light}_{sequence}.{ext}`

Allowed angle labels: `front`, `threequarter-left`, `left-profile`, `back`, `right-profile`, `threequarter-right`, `head-close`, `hands-props`.

Allowed polarity labels: `pink-left-cyan-right`, `neutral-key-pink-left-cyan-right`, `acoustic-reduced-rim`. Wardrobe labels: `stage`, `studio`, `street`, `acoustic`, `executive`. Expression labels use the `E01`–`E12` codes in `character-bible.an3s-music.json`.

## Capture and split plan

- Capture all six full-body angles plus a head close-up at consistent 85mm-equivalent perspective.
- Balance front and profile views; do not let one angle exceed 25% of the identity set.
- Keep lighting, wardrobe and expression tags factual. Do not caption inferred emotion or identity details.
- Keep source resolution at or above 1024px on the short side for Tier 1 and Tier 2; preserve vector masters for Tier 3.
- Hold out at least one full angle, one wardrobe and one lighting condition for validation. Do not split near-identical frames across train and validation.
- Store generation seed, source checksum, permission ID, model/version, prompt version and review result in the manifest.
- Lock the seed for a controlled series; use a new documented seed only when the camera, expression or wardrobe set changes.

## JSONL caption record

```json
{"file":"train/T1/an3sm_T1_front_E01_executive_neutral-key-pink-left-cyan-right_001.png","trigger":"AN3S_MUSIC_ARTIST_T1","tier":"T1","angle":"front","expression":"E01","wardrobe":"executive","lighting":"neutral-key-pink-left-cyan-right","reference_id":"approved-reference-001","permission_id":"recorded-permission-id","seed":314159,"prompt_version":"1.0.0","checksum_sha256":"recorded-file-checksum","caption":"AN3S_MUSIC_ARTIST_T1, adult South African man, dark swept hair, thin rectangular glasses, connected trimmed goatee, direct calm gaze, dark tailored blazer, neutral key, pink rim camera-left, cyan rim camera-right, one halo."}
```

## Plain-text caption example

`AN3S_MUSIC_ARTIST_T1, front view, E01 Neutral Authority, executive wardrobe, neutral key, pink-left/cyan-right rim, one halo, rectangular glasses visible, connected trimmed goatee.`

## Review checks

1. Confirm permission record and source checksum.
2. Compare eye line, frame shape, hair silhouette, beard connection and jaw proportions to the approved anchor.
3. Confirm pink is camera-left and cyan is camera-right.
4. Reject extra fingers, malformed props, hidden pupils, skin color contamination, double halos and invented marks.
5. Record reviewer, date, result and correction in the manifest.
