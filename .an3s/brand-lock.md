# Verified Brand Allowlist

- **Source:** Verified parent repository snapshot; commit recorded below. Local machine path omitted.
- **Branch / commit:** `main` @ `7d2a913`
- **Read date:** 2026-12-31
- **Source file:** `project/tokens.json`
- **Typeface stacks:** `"Montserrat", "Segoe UI", system-ui, sans-serif`; `ui-monospace, "Cascadia Code", "SF Mono", Menlo, Consolas, monospace`.

## Approved Palette

| Token | Exact source value | Permitted role |
|---|---|---|
| void | `#000000` | Outer bleed / far space |
| deep-space | `#03041d` | Primary background and dark text on glow |
| panel | `#080a24` | Raised surface |
| nebula | `#250533` | Background haze only |
| line | `#d0ccd852` | Decorative hairline |
| line-strong | `#b2b1b68c` | Control edge |
| ink | `#ffffff` | High contrast text |
| ink-soft | `#e3e5e5` | Body text |
| ink-muted | `#b2b1b6` | Secondary text |
| pink | `#fb49b6` | Left / lead / primary icon |
| violet | `#9020ca` | Midpoint gradient and halo only; never text |
| blue | `#2476f0` | Right-side light / gradient end |
| cyan | `#48e1fd` | Right / answer / detail / focus |
| pink-glow | `#f589d7` | Glow text and gradient start |
| violet-glow | `#d395f0` | Glow gradient midpoint |
| cyan-glow | `#85f5fd` | Glow text and gradient end |
| on-glow | `{deep-space}` | Text and icons on glow fill |
| link | `{cyan-glow}` | Underlined links |
| focus | `{cyan}` | Keyboard focus ring |
| danger | `#f2564a` | Error / destructive state |
| on-danger | `{deep-space}` | Label on danger fill |
| success | `#8af5b6` | Success / ready state |
| on-success | `{deep-space}` | Label on success fill |
| glow-pink outer | `#fb49b659` | Parent pink bloom |
| glow-pink wide | `#fb49b626` | Parent pink bloom |
| glow-blue outer | `#2476f066` | Parent blue bloom |
| glow-blue wide | `#2476f02e` | Parent blue bloom |
| glow-cyan outer | `#48e1fd66` | Parent cyan bloom |
| glow-cyan wide | `#48e1fd26` | Parent cyan bloom |

## Exact Parent Gradients

- `gradient-neon`: `linear-gradient(90deg, #fb49b6 0%, #9020ca 50%, #2476f0 100%)`
- `gradient-glow`: `linear-gradient(90deg, #f589d7 0%, #d395f0 50%, #85f5fd 100%)`
- `gradient-space`: `radial-gradient(120% 90% at 15% 110%, #250533 0%, #03041d 55%, #000000 100%)`

## Approved Official Assets

- `project/assets/Icons/3d-virtualization.svg`
- `project/assets/Icons/ai-systems.svg`
- `project/assets/Icons/brand-strategy.svg`
- `project/assets/Icons/business-growth.svg`
- `project/assets/Icons/experimental-marketing.svg`
- `project/assets/Icons/innovation-mentorship.svg`
- `project/assets/Icons/sales-leadership.svg`
- `project/assets/Icons/web-app-development.svg`
- `project/assets/Imagery/an3s-share.png`
- `project/assets/Logos/an3s-loader.svg`
- `project/assets/Logos/an3s-mark-180.png`
- `project/assets/Logos/an3s-mark-512.png`
- `project/assets/Logos/an3s-mark.svg`
- `project/assets/Logos/an3s-wordmark-flat.svg`
- `project/assets/Logos/an3s-wordmark-on-space.png`
- `project/assets/Logos/an3s-wordmark.png`
- `project/assets/Logos/an3s-wordmark.svg`

Copied byte-for-byte into `assets/brand/`: `an3s-wordmark-flat.svg`, `an3s-wordmark.svg`, `an3s-mark.svg`.

The parent key visual is excluded from this music project. The fictional story-character references under `user_supplied/assets/covers/` are the character source of truth.

The parent source's `name-light` and `name-bold` line-height is 60px (not the pasted 68px); source tokens are authoritative and remain unmodified.
