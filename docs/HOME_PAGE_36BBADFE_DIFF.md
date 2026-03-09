# Home Page: Commit 36bbadfe vs Local – What’s Different

Comparison of **commit 36bbadfe** (works) vs **current local** (hero + sticky cards broken).

---

## 1. Hero (`src/components/hero/Hero.astro`)

| Item                 | Commit 36bbadfe (works)                                                                                                                                               | Local (broken)                          |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| **Rive canvas**      | `<canvas style="height: 100%; width: 100%"></canvas>`                                                                                                                 | `<canvas class="canvas-full"></canvas>` |
| **Button data attr** | `data-wf--button--variant`                                                                                                                                            | Same ✓                                  |
| **Rest of hero**     | Same structure (section is-home-hero, padding-section is-home-hero, aside, flex-section is-hero centered, rive\_\_hero, rive-home-hero with inline transform/opacity) | Same ✓                                  |

**Fix:** Use the commit’s canvas: inline `style="height: 100%; width: 100%"` and no `class="canvas-full"`. The working deploy uses that; local switched to `canvas-full` and things broke.

---

## 2. Sticky cards / InterfaceSection (`src/components/sections/InterfaceSection.astro`)

| Item                     | Commit 36bbadfe (works)                                                                                                                                       | Local (broken)                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **Header**               | Uses **SectionHeader** component (subtitle, heading, description, maxWidth, headingClass, descriptionClass).                                                  | Inlined markup (no SectionHeader).                                                                                                       |
| **Rive canvas in cards** | `<canvas style="height: 100%; width: 100%"></canvas>` (no width/height attrs, no long style).                                                                 | `<canvas style="height: 100%; width: 100%; display: block; position: absolute; inset: 0%; object-fit: contain;" width="0" height="0" />` |
| **Card structure**       | Same (large**card, col-33, col-66, reversedClasses split, et**card, visual**el, rive**visua-wrap, rive_wrapper is-stack, rive\_\_bento, sticky-card-overlay). | Same ✓                                                                                                                                   |
| **productShowcase**      | Same data (reversedClasses, imageUrl, riveUrl, etc.).                                                                                                         | Same ✓                                                                                                                                   |

**Fix:**

- Restore **SectionHeader** for the value-prop block so the DOM and structure match the commit.
- In sticky cards, use the commit’s simple canvas again: only `style="height: 100%; width: 100%"`, no extra inline style and no `width`/`height` on the element.

---

## 3. BaseLayout (`src/layouts/BaseLayout.astro`)

| Item             | Commit 36bbadfe                                                                                                                                            | Local                                                                                           |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Home content** | Hero → Logos → CorrosionTypes → ManufacturerValidation → **InterfaceSection** → CathodicProtection → Awards → **CTASection** (no FeaturedProductsSection). | Same sections but adds **FeaturedProductsSection** (conditional) between Awards and CTASection. |
| **main class**   | `class="main-wrapper"` (no theme class).                                                                                                                   | `class={mainClass}` (can be `main-wrapper shop-page-theme` for shop).                           |
| **CartDrawer**   | Present (after Nav).                                                                                                                                       | Present ✓ (if not, add it).                                                                     |
| **Scripts**      | Same: jQuery, webflow.schunk.js, webflow.3d216da1.js, then `import "@scripts/page-init-browser"`.                                                          | Same ✓                                                                                          |
| **Props**        | No `mainTheme`.                                                                                                                                            | Has `mainTheme`, `mainClass`, `featuredProducts`, `getShopifyProducts`.                         |

Layout and script load order match except for the extra FeaturedProductsSection and main class logic. Unlikely to be the cause of hero/Rive/sticky breakage, but if you want pixel-perfect match to 36bbadfe, remove FeaturedProductsSection and use a fixed `main-wrapper` on the home.

---

## 4. Scripts (init flow)

- Both use **page-init-browser** → **initPageScriptsOptimized**.
- **Single 500ms delay:** One `setTimeout(500)` runs `initWebflowInteractions()` then `globalScripts(document.body)`. Sticky cards are initialized **only** inside `globalScripts` (via `initStickyCards(container)`). Do **not** add an “early” init of sticky cards (e.g. right after Lenis); that breaks layout.
- Rive loads after the animation path. Commit and local both treat `[data-trigger]`, `[data-hero]`, and `.sticky__card-wrap` as “hasAnimations” and run the same path.

## 5. Sticky cards: section markup + CSS (commit 36bbadfe)

| Item                         | Working (36bbadfe)                                                                                         | What breaks                                                                       |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **InterfaceSection wrapper** | `<section class="section">` and `<div class="padding-section">` (with `section-spacer`). No extra classes. | Adding `is-sticky-cards` / `is-sticky-cards-inner` to section or padding-section. |
| **CSS targeting**            | `.section:has(.sticky__card-wrap)` only (no `.is-sticky-cards` classes).                                   | Relying on classes we don’t add in markup.                                        |
| **Sticky container height**  | `.section:has(.sticky__card-wrap) > .padding-section` has `min-height: 100vh`.                             | Using `min-height: 400vh` or other values.                                        |
| **Init**                     | Sticky cards run only in `globalScripts()` after the 500ms delay.                                          | Running `initStickyCards()` earlier (e.g. in Phase 2 right after Lenis).          |

**Files:** `InterfaceSection.astro` (plain section/padding-section), `custom.css` (Sticky Card Styles, 100vh), `init-page-scripts-optimized.ts` (single 500ms, no early sticky init).

---

## 6. Summary: what to change locally to match 36bbadfe

1. **Hero.astro**
   - Replace `<canvas class="canvas-full"></canvas>` with  
     `<canvas style="height: 100%; width: 100%"></canvas>`.

2. **InterfaceSection.astro**
   - Use **SectionHeader** again for “Prevention Beats Replacement” / “The CoilShield Value Proposition” / description (same props as in the commit).
   - In each sticky card’s Rive container, use the same canvas as in the commit:  
     `<canvas style="height: 100%; width: 100%"></canvas>`  
     (no `width`, `height`, or extra style).

3. **Sticky cards (InterfaceSection + CSS + init)**
   - InterfaceSection: plain `<section class="section">` and `<div class="padding-section">` (no `is-sticky-cards` / `is-sticky-cards-inner`).
   - custom.css: target only `.section:has(.sticky__card-wrap)`; padding-section `min-height: 100vh` (not 400vh).
   - init-page-scripts-optimized.ts: single 500ms callback with `initWebflowInteractions()` then `globalScripts(document.body)`; no early `initStickyCards()`.

4. **Optional (if you want layout identical to 36bbadfe)**
   - In BaseLayout, for the home page only, don’t render FeaturedProductsSection and use `class="main-wrapper"` for main.

After 1–3, hero and sticky cards should match the working commit and behave the same on localhost. See **`docs/REFERENCE_HTML_LOCK.md`** for ongoing rules.
