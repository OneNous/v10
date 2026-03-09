# Step 3: Visual / Regression Baseline

**Phase 1 – CSS Migration (Webflow → Astro-owned)**  
**Purpose**: Define how to run the site and capture a “correct” visual baseline so every migration step can be checked for regressions.

---

## 1. Run the site locally

```bash
cd c:\Users\vashe\OneDrive\Desktop\v10
npm run dev
```

- **URL**: http://localhost:4321  
- Use a consistent browser and viewport (or multiple viewports) when capturing baselines.

---

## 2. Key pages to baseline

Capture at least these (desktop and mobile if possible):

| Page | Path | Why |
|------|------|-----|
| Home | `/` | Hero, nav, sections, footer, Rive/animations |
| About | `/about` | Split layout, buttons, section spacing |
| Contact | `/contact` | Form, map/globe, CTA |
| One product | `/products/ems` | Product hero, cards, guides |
| One solution | e.g. `/solutions/iccp-device` or `/solutions/mvno-launchpad` | Pretty slider, timeline, bento |
| One blog/resource | e.g. `/resources/` or first article | Blog layout, rich text (`.w-richtext`), TOC |
| Legal | `/legal/terms-of-use` or `/privacy-policy` | Legal layout, back button, typography |
| Nav states | (any page) | Desktop nav open; mobile nav open (hamburger); dropdown if present |
| 404 | `/404` or invalid path | Error page styles |

---

## 3. How to capture baseline

### Option A: Manual screenshots (minimal)

1. Open each key page at http://localhost:4321.
2. Set viewport to **desktop** (e.g. 1440×900) and **mobile** (e.g. 375×667).
3. Save screenshots to e.g. `docs/plans/css-migration/baseline-screenshots/` with names like:
   - `home-desktop.png`, `home-mobile.png`
   - `about-desktop.png`, `contact-desktop.png`
   - `nav-desktop-open.png`, `nav-mobile-open.png`
4. **Baseline = “this is correct.”** After each migration step, compare new screenshots to these (visually or with a diff tool).

### Option B: Playwright (recommended for repeatability)

- Use existing Playwright setup (`npm run test:e2e`).
- Add a script that:
  1. Starts dev server (or points to a known URL).
  2. Navigates to each key page.
  3. Takes a screenshot per page (and optionally per viewport).
  4. Saves to `docs/plans/css-migration/baseline-screenshots/` or `tests/e2e/snapshots/`.
- First run = baseline. Later runs = compare with `expect(screenshot).toMatchSnapshot()` or a visual diff.

Example (conceptual):

```js
// tests/e2e/baseline.spec.ts or scripts/baseline-screenshots.ts
const pages = ['/', '/about', '/contact', '/products/ems', '/legal/terms-of-use'];
for (const path of pages) {
  await page.goto(baseUrl + path);
  await page.screenshot({ path: `baseline-screenshots/${path.replace(/\//g, '_') || 'home'}.png` });
}
```

### Option C: Percy or similar

- Integrate Percy (or another visual testing service) with your CI.
- First run establishes baseline; subsequent runs compare against it.
- Best for ongoing regression after migration.

---

## 4. Viewports to use

| Label | Width | Height | Notes |
|-------|-------|--------|--------|
| Desktop | 1440 | 900 | Primary desktop |
| Tablet | 768 | 1024 | Optional |
| Mobile | 375 | 667 | Primary mobile |

Match breakpoints used in the project (see `src/constants/breakpoints.ts` or CSS media queries).

---

## 5. What “baseline” means for migration

- **Before Phase 2+**: Capture baseline so current look is the reference.
- **After each component or step**: Re-run the same pages/viewports; compare to baseline; fix any regressions before moving on.
- **After Step 18** (Webflow CSS removed): Full pass again; baseline becomes the new “post-migration” reference.

---

## 6. Checklist

- [ ] Dev server runs at http://localhost:4321.
- [ ] Key pages listed above load without errors.
- [ ] Baseline screenshots (or Playwright snapshots) saved for desktop and mobile.
- [ ] Location of baseline assets documented (e.g. `docs/plans/css-migration/baseline-screenshots/`).
- [ ] Optional: Playwright/Percy script committed so anyone can regenerate or compare.

---

## Next step

**Step 4**: Decide naming and file structure for Astro-owned CSS → `04-css-architecture.md`.
