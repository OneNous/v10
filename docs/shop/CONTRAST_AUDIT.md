# Theme contrast audit (WCAG AA)

Text and UI labels in the CoilShield Taste theme are overridden so they meet **WCAG 2.1 Level AA** contrast (≥4.5:1 for normal text, ≥3:1 for large text) on their backgrounds.

**Where:** Theme `assets/coilshield-main.css`, section **“Contrast (WCAG AA)”** (at end of file).

**Tokens used:** `--color--text` (n-800), `--color--text-body` (n-600), `--swatch--n-500` for disabled states. Backgrounds use `--color--background` (e4edf1) or dark footer/header (`--swatch--n-800`).

---

## Pairings checked

| Area                                   | Background                      | Text (before → after)                                            | Notes                                          |
| -------------------------------------- | ------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------- |
| Body                                   | `--color--background`           | Taste `rgba(foreground, 0.75)` → `var(--color--text)`            | Global override at top of coilshield-main.css. |
| Price compare-at / unit                | Card / page background          | Taste 0.75 / 0.7 → `--color--text-body`                          | Solid n-600 on light passes.                   |
| Slider counter numbers                 | Same                            | Taste 0.5 → `--color--text-body`; hover/active → `--color--text` | Numbers and arrows readable.                   |
| Slider disabled icon                   | Same                            | Taste 0.3 → `--swatch--n-500`                                    | Clearly visible as disabled.                   |
| Quick-add modal toggle                 | `--color--background`           | Taste 0.55 → `--color--text-body`; hover → `--color--text`       | Icon meets 4.5:1.                              |
| Variant picker disabled label          | Same                            | Taste 0.6 → `--color--text-body`                                 | Still reads as disabled, contrast OK.          |
| Predictive search / quick-add captions | `--color--background-secondary` | Taste 0.7/0.75 → `--color--text-body`                            | Consistent with body text.                     |
| Volume pricing, pickup, article card   | Same                            | Caption / muted → `--color--text-body`                           | Secondary info readable.                       |
| Footer / header (dark)                 | `--swatch--n-800`               | `--swatch--n-200`                                                | Already in place; passes.                      |

---

## Possible remaining risks

- **Accent `#66e8fa` on light background:** Used for link hover and some highlights. Ratio on #e4edf1 is below 4.5:1. Consider using a darker accent (e.g. `--swatch--a-700`) for **link text** on light sections if you need link text to meet AA; decorative use (icons, underlines) is acceptable.
- **Custom sections:** Any new section that sets its own text color (e.g. `rgba(var(--color-foreground), 0.5)`) should use `--color--text` or `--color--text-body` instead so contrast is maintained.
- **Third-party apps / embeds:** Not in scope; contrast is the app’s responsibility.

---

## Maintenance

- After changing **variables.css** (n-600, n-800, etc.), run `npm run export-shop-tokens` and refresh the theme so token values stay in sync.
- When adding new theme CSS that sets text color, prefer `var(--color--text)` or `var(--color--text-body)` instead of `rgba(var(--color-foreground), …)`.
