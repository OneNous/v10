# Phase 5: Per-Component Migration (Steps 14–16)

## Step 14 – Migration order

Order by **dependency and risk**: layout first, then shared UI, then sections, then domain-specific. When Webflow is removed (Step 18), migrate in this order so layout and shared styles are in place first.

### Batch 1 – Layout and global (already have component CSS)

| Order | Component | Notes |
|-------|-----------|--------|
| 1 | Nav | `components/nav.css` ✅ (Phase 4) |
| 2 | Footer | Add `components/footer.css` or scoped in Footer.astro when needed |

### Batch 2 – Shared components

| Order | Component | Path | Action |
|-------|-----------|------|--------|
| 3 | SectionHeader | `shared/SectionHeader.astro` | Uses only layout + typography classes; no w-*. Verify after Step 18. |
| 4 | CTASection | `sections/CTASection.astro` | Add `components/cta.css`; replace `w-inline-block` on CTA link. **Example done below.** |
| 5 | ContactForm | `shared/ContactForm.astro` | Ensure form classes (w-form, w-input) covered by buttons-forms.css. |
| 6 | DemoModal, JobModal | `shared/DemoModal.astro`, `JobModal.astro` | Scoped styles or modal.css for .modal__* |
| 7 | Logo | `shared/Logo.astro` | Minimal; verify after Step 18. |
| 8 | EventCard, EventCardGrid | `shared/EventCard.astro`, etc. | Card styles in custom/site; move to components/cards.css or scoped. |
| 9 | ResponsiveCtaLayout, ResponsiveBentoLayout, ResponsiveCardsLayout | `shared/*.astro` | Layout-only; use our layout classes. |

### Batch 3 – Reusable sections (high traffic)

| Order | Component | Path | Action |
|-------|-----------|------|--------|
| 10 | BentoSection | `sections/BentoSection.astro` | cards__*, et__card, bento__visual; add sections/bento.css or scoped. |
| 11 | StickyCardsSection | `sections/StickyCardsSection.astro` | sticky-card, sticky__card-wrap; add or keep in custom. |
| 12 | TimelineSection | `sections/TimelineSection.astro` | timeline__*; add or keep in custom. |
| 13 | KeyInsightsSection | `sections/KeyInsightsSection.astro` | key__*; scoped or components. |
| 14 | PrettyImageSection | `sections/PrettyImageSection.astro` | card__item, pretty layout; shared with Product/SacrificialAnode. |
| 15 | LogosSection, PartnerLogosSection | `sections/LogosSection.astro`, etc. | logos-section__*, partner__* |
| 16 | AwardsSection, TestimonialsSection, TeamSection | `sections/*.astro` | Section-specific classes; scoped or one sections.css. |
| 17 | IconCardsSection, InterfaceSection, CathodicProtectionSection, etc. | `sections/*.astro` | Same pattern: our layout + scoped or shared section styles. |

### Batch 4 – Heros

| Order | Component | Path | Action |
|-------|-----------|------|--------|
| 18 | SimpleHero | `hero/SimpleHero.astro` | Simplest; good early target. |
| 19 | Hero (home) | `hero/Hero.astro` | is-home-hero, rive__hero; many rules in custom.css. |
| 20 | ContactHero, BookAMeetingHero, SplitHero, ProductDetailHero | `hero/*.astro` | Hero-specific + layout. |

### Batch 5 – Domain sections (ICCP, MNO, MVNO, Sacrificial Anode, Product, Blog, Shop)

| Order | Component | Path | Action |
|-------|-----------|------|--------|
| 21+ | ICCP*, MNO*, MVNO*, SacrificialAnode* | `iccp/`, `mno/`, `mvno/`, `sacrificial-anode/` | Same pattern: layout classes + component-specific in scoped or domain CSS. |
| 21+ | Product* | `product/*.astro` | pretty__slider, product__* |
| 21+ | Blog* | `blog/*.astro` | blog__*, blog-content, w-richtext |
| 21+ | Shop* | `shop/*.astro` | shop-tabs__*, cart, etc. |

---

## Step 15 – Procedure (per component)

For **each** component in the order above:

1. **Open the component** and list every class used (especially `w-*`).
2. **Replace or drop**  
   - `w-inline-block` → remove or use utility (e.g. our layout already treats links as block where needed).  
   - `w-richtext` → replace with a class we own (e.g. `.rich-text` or `.prose`) and add to typography or components.  
   - `w-dyn-list`, `w-dyn-items`, `w-dyn-item` → replace with `.list`, `.list__items`, `.list__item` (or keep and add to our CSS).  
   - `w-variant-*` → remove; use `data-variant` or BEM modifier instead where design differs.
3. **Ensure styles exist in our codebase**  
   - Layout/typography: already in `layout/`, `base/`, `variables.css`.  
   - Component-specific (e.g. `.cta__button`, `.sticky-card`): add to `components/*.css` or a scoped `<style>` in the `.astro` file.
4. **Test**  
   - Run `npm run dev`, open a page that uses the component, check desktop and mobile.  
   - Optionally run baseline screenshot comparison.
5. **Commit** one component (or one batch) at a time.

### Worked example: CTASection

- **Step 15 applied**:  
  - Replaced `class="cta__button w-inline-block"` with `class="cta__button"` (inline-block for links can come from our CTA styles).  
  - Added `src/styles/components/cta.css` with CTA-specific rules (`.section.is-cta`, `.padding-section.is-cta`, `.cta__inner-wrap`, `.cta__text-wrap`, `.cta__button`, `.cta__btn-text`, `.cta__btn-icon`, `.cta__arrow`, etc.) using variables, so when Webflow is removed the CTA still looks correct.  
- **Result**: CTASection no longer depends on Webflow for CTA styling; only on our layout + components/cta.css.

---

## Step 16 – Remaining shared sections (checklist)

After Batch 3, these sections should be migrated with the same procedure:

- [ ] FeaturedProductsSection  
- [ ] CorrosionTypesSection  
- [ ] ManufacturerValidationSection  
- [ ] OfficesSection  
- [ ] PrettyImageSection (and product/sacrificial-anode variants)  
- [ ] All TimelineSection variants (ICCP, MNO, MVNO, Sacrificial Anode)  
- [ ] All PrettySliderSection variants  
- [ ] All KeyInsightsSection, SolutionsSection variants  
- [ ] Revolution graph sections (MVNO, Sacrificial Anode)  
- [ ] Blog: BlogListingSection, BlogContentSection, CaseStudiesGrid, CaseStudyHero, BlogHeroSlider, ResourceTabs, TabNavigation  
- [ ] Shop: ShopSegmentTabs and shop components  

Use the same pattern: **our layout + component classes + scoped or shared CSS**; remove or replace `w-*`; ensure styles live in our files.

---

**Next**: Phase 6 (Steps 17–19) — own animations, remove Webflow CSS, consolidate.
