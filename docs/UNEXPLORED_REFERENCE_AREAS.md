# Unexplored Areas in Reference HTML

## Critical Missing Pieces

### 1. **Webflow Interaction System Initialization** ❌ NOT EXPLORED

**Reference HTML:**

```javascript
this.wfEngine = "ix2";
Webflow.require(this.wfEngine).init();
```

**What this does:**

- Initializes Webflow's interaction engine (ix2)
- Processes all `data-w-id` attributes
- Creates animations based on Webflow Designer settings
- The `data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"` on `.sticky__trigger` is handled by this

**Our Code:**

- We're NOT initializing Webflow interactions
- We're using custom GSAP instead
- This is likely the **MAIN DIFFERENCE**

**Action Needed:**

- We need to either:
  1. Initialize Webflow interactions (if Webflow library is available)
  2. OR reverse-engineer what the Webflow interaction does and replicate it exactly

---

### 2. **Webflow Framework CSS - Exact Styles** ⚠️ PARTIALLY EXPLORED

**What we found:**

- `.is-items-holder .pretty__icon-wrap { width: 3.7em; height: 3.7em; }` ✅ We have this
- `.sticky__trigger { height: 160vw; }` ✅ We have this
- `.cards__sticky-wapper { position: sticky; top: 0; height: 100vh; }` ✅ We have this

**What we haven't checked:**

- Exact breakpoint values in webflow-framework.css
- All media query overrides
- Specific z-index values
- Transform origins
- Overflow settings on all parent containers

**Action Needed:**

- Compare EVERY CSS rule in webflow-framework.css for these classes:
  - `.sticky__wrap`
  - `.sticky__trigger`
  - `.sticky__track`
  - `.cards__sticky-wapper`
  - `.sticky__holder`
  - `.cards__wrapper.is--sticky-track`
  - `.cards__wrapper.is-items-holder`
  - `.et__card.is_sticky-card`
  - `.mvno__timeline`

---

### 3. **Custom CSS Overrides** ⚠️ NEEDS REVIEW

**Our custom.css has:**

- Custom styles for `.sticky__trigger`, `.cards__sticky-wapper`, etc.
- These might be **conflicting** with webflow-framework.css
- We added `!important` flags which might be wrong

**Reference HTML:**

- Only has ONE custom CSS rule: `.is-items-holder .pretty__icon-wrap`
- Everything else comes from webflow-framework.css

**Action Needed:**

- Remove ALL custom CSS overrides for timeline section
- Let webflow-framework.css handle everything
- Only keep the `.is-items-holder .pretty__icon-wrap` rule

---

### 4. **Script Initialization Order** ❌ NOT EXPLORED

**Reference HTML:**

```javascript
window.addEventListener("DOMContentLoaded", () => {
  const smoothScroll = new SmoothScroll();
  const pageTransition = new PageTransition({
    onHero: () => heroAnimation(document.body),
  });
  // Webflow.require('ix2').init() is called inside PageTransition
});
```

**Our Code:**

- Different initialization order
- Different timing
- May not be calling `heroAnimation` on the `[data-hero]` element

**Action Needed:**

- Check if we're calling `heroAnimation` on the timeline section
- Verify initialization order matches reference

---

### 5. **The Actual Webflow Interaction Configuration** ❌ CANNOT ACCESS

**The `data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"` interaction:**

- Configured in Webflow Designer (not in HTML)
- We can't see what it does without Webflow Designer access
- It likely:
  - Triggers on scroll
  - Animates `.cards__wrapper.is-items-holder` horizontally
  - Uses GSAP internally (Webflow uses GSAP)
  - Has specific timing, easing, and scroll distance calculations

**Action Needed:**

- Inspect the reference site in browser DevTools
- Check computed styles during scroll
- Check transform values
- Check ScrollTrigger instances
- Reverse-engineer the exact behavior

---

### 6. **Card Structure and Attributes** ⚠️ PARTIALLY CHECKED

**Reference HTML (minified, hard to read):**

- Cards have class: `et__card is_sticky-card`
- We have this ✅
- But we need to check:
  - Exact padding values
  - Exact width/height
  - Exact gap between cards
  - Any data attributes we're missing

**Action Needed:**

- Extract exact card HTML from reference
- Compare padding, margin, gap values
- Check for any missing attributes

---

### 7. **Timeline Progress Indicator** ⚠️ PARTIALLY CHECKED

**Reference:**

- `.timeline__progess-indiator` (note: typo in "indiator")
- Positioned with `position: sticky; top: 77vh;`
- We have this ✅
- But need to check:
  - Exact animation timing
  - When it appears (opacity animation)
  - Exact width calculation

**Action Needed:**

- Verify our GSAP animation matches Webflow's
- Check if Webflow uses a different progress calculation

---

### 8. **Grid Layout and Flexbox** ⚠️ NEEDS VERIFICATION

**Reference CSS (from webflow-framework.css):**

```css
.sticky__holder {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5em;
}
```

**Our custom.css:**

- We have this ✅
- But we also have overrides that might conflict

**Action Needed:**

- Remove all custom CSS for `.sticky__holder`
- Let webflow-framework.css handle it
- Verify gap value matches (5em)

---

### 9. **Scroll Distance Calculation** ❌ NOT VERIFIED

**Our Code:**

- Calculates based on card widths + gaps
- Uses `window.innerWidth * 1.6` for scroll height

**Webflow Interaction:**

- Unknown calculation method
- Might use different approach
- Might account for container padding/margins differently

**Action Needed:**

- Inspect reference in browser
- Check actual scroll distance
- Check transform values at different scroll positions
- Compare with our calculation

---

### 10. **Lenis Smooth Scroll Integration** ⚠️ PARTIALLY CHECKED

**Reference:**

- Uses `SmoothScroll` class
- Integrates with GSAP ticker
- We have this ✅

**But:**

- Webflow interactions might expect specific Lenis configuration
- ScrollTrigger refresh timing might differ

**Action Needed:**

- Verify Lenis is initialized before Webflow interactions
- Check ScrollTrigger refresh timing

---

## Summary: What We're Missing

1. **Webflow Interaction Initialization** - This is likely the MAIN issue
2. **Custom CSS Conflicts** - We have too many overrides
3. **Exact CSS Values** - Need pixel-perfect comparison
4. **Script Initialization Order** - May be wrong
5. **Scroll Distance Calculation** - May not match Webflow's

## Recommended Action Plan

1. **Remove ALL custom CSS** for timeline section (except `.is-items-holder .pretty__icon-wrap`)
2. **Inspect reference in browser** to see actual behavior
3. **Check if Webflow library is available** - if so, initialize it
4. **Compare computed styles** between reference and our site
5. **Verify scroll distance calculation** matches reference
