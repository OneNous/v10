# Theme CSS Audit: Styling & Contrast

Quick audit of the CoilShield theme CSS for odd styling, out-of-place rules, and contrast issues. Covers `coilshield-main.css`, `coilshield-tokens.css`, `coilshield-contact.css`, and `coilshield-animations.css`.

---

## 1. Contrast

### 1.1 Body / secondary text (WCAG)

- **Token:** `--color--text-body: var(--swatch--n-600)` → `#5f6f77`
- **Background:** Typically `--color--background` / `--swatch--n-200` → `#e4edf1`
- **Result:** ~3.3:1 contrast — below WCAG AA for normal text (4.5:1). Acceptable for large text or “secondary” copy; borderline for small body or labels.
- **Recommendation:** For critical UI (form labels, captions, required body copy), use a darker gray. In `coilshield-main.css`, labels and captions already use `--color--text-body`; consider overriding to `var(--swatch--n-700)` for `.field__label`, `.caption-with-letter-spacing`, and similar where readability matters. Tokens file is generated — do not edit by hand; override in coilshield-main if needed.

### 1.2 Contact section

- **`.coilshield-contact__subtitle`** and **`.coilshield-contact__card-body p`**: Use `--cs-left-text-body` (n-400) on dark (n-800). Subtitle also has `opacity: 0.9`, which further reduces contrast.
- **Fix applied:** Subtitle `opacity: 0.9` removed so contrast is not unnecessarily reduced. Left column text remains n-300 / n-400 on n-800 (light on dark — sufficient).

### 1.3 Buttons and badges

- **Primary button:** Dark bg (n-700/n-900), light text (n-200) — good.
- **Badge:** Accent (a-400) + `--color--text` (n-800) — good.
- **Sale badge:** Yellow (yellow-400) + dark text — good.
- **Footer / announcement:** Light text (n-200) on dark (n-800); links use accent on hover — good.

### 1.4 Form error

- **`.form__message` / `.field__message`:** `--swatch--neg-400` (#d23356) on light background — good contrast.

---

## 2. Odd or out-of-place styling

### 2.1 Broad global overrides

- **`coilshield-main.css`** targets `a, a.link--text, .link` globally (color + hover). Footer and announcement bar then override again with `!important`. Cascade is correct (main loads last), but the pattern is aggressive. No change needed; just be aware when adding new link areas.

### 2.2 Heavy use of `!important`

- CoilShield overrides rely on `!important` to beat Taste’s specificity. Intentional; keep in one place (coilshield-main) and avoid adding more in Liquid or other CSS unless necessary.

### 2.3 Header vs header-wrapper

- First block sets both `.header-wrapper` and `.header` to `--color--background` (light). If a future “dark header” block only targets `.header-wrapper`, the inner `.header` could stay light and look inconsistent. If you add a dark nav style, set both `.header-wrapper` and `.header` to the same dark background.

### 2.4 Token files

- **coilshield-tokens.css:** Uses hex with alpha in a few places (e.g. `--blue--background-secondary: #fff6`). Valid in modern CSS. No change.
- **coilshield-brand.css** defines `--font-heading-family`; contact and other sections use it. Load order (brand before contact) is correct.

### 2.5 Contact form placeholders

- Placeholder color `--cs-form-placeholder` (n-600) on white — acceptable for placeholder text (WCAG allows relaxed contrast for disabled/placeholder).

---

## 3. Summary of fixes applied

| Item                      | Fix                                                                                                                                                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contact subtitle contrast | Removed `opacity: 0.9` on `.coilshield-contact__subtitle` so n-400 on dark is not further reduced.                                                                                                               |
| (Optional) Body text      | If you need WCAG AA for all body/labels, add an override in coilshield-main for `.field__label`, `.card-information .caption-with-letter-spacing` to use `var(--swatch--n-700)` instead of `--color--text-body`. |

---

## 4. No issues found

- Announcement bar: dark bg, light text, accent links — consistent.
- Cards, product form, quantity selector: borders and backgrounds consistent with tokens.
- Breadcrumb, pagination, predictive search: use theme tokens; no odd colors.
- coilshield-animations.css: respects `prefers-reduced-motion`; no contrast issues introduced.

---

**Last updated:** 2026-02-08
