# Detailed Animation Mapping & SVG Interactions

Generated: 2026-02-02 03:25:31 UTC

## Timeline Scroll Effect - MVNO Launchpad

### Page: `solutions-mvno-launchpad.html`

### Implementation

**Script**: `src/scripts/mvno-timeline-scroll.ts`

**Library**: Motion Plus (`motion.scroll()`)

### How It Works

1. **Vertical Scroll → Horizontal Translation**
   - User scrolls vertically through `.sticky__trigger` element
   - Cards container (`.cards__wrapper.is-items-holder`) translates horizontally
   - Scroll range: 160vw (viewport width × 1.6)

2. **Sticky Positioning**
   - `.cards__sticky-wapper` uses CSS `position: sticky`
   - Cards stay in viewport while content scrolls

3. **Progress Indicator**
   - `.timeline__progess-indiator` width animates from 0% to 100%
   - Synced with horizontal scroll progress

4. **Card Calculation**
   - Calculates total width of all `.cs__card.is_sticky-card` elements
   - Accounts for 24px gap between cards
   - Horizontal scroll distance = totalWidth - containerWidth

### HTML Structure

```html
<section class="section mvno_hero">
  <div class="sticky__trigger"><!-- Scroll trigger --></div>
  <div class="sticky__holder">
    <div class="cards__sticky-wapper">
      <!-- Sticky wrapper -->
      <div class="cards__wrapper is-items-holder">
        <!-- Cards container -->
        <div class="cs__card is_sticky-card"><!-- Card 1 --></div>
        <div class="cs__card is_sticky-card"><!-- Card 2 --></div>
        <!-- ... more cards ... -->
      </div>
    </div>
    <div class="mvno__timeline">
      <div class="timeline__progress">
        <div class="timeline__progess-indiator"></div>
      </div>
    </div>
  </div>
</section>
```

### Animation Code Pattern

```javascript
scroll(
  (progress) => {
    const translateX = -scrollDistance * progress;
    cardsWrapper.style.transform = `translateX(${translateX}px)`;
  },
  {
    target: stickyTrigger,
    axis: "y",
    offset: [`${triggerTop}px start`, `${triggerEnd}px start`],
  },
);
```

### Key CSS Classes

- `.section.mvno_hero` - Main container
- `.sticky__trigger` - Scroll trigger element
- `.sticky__holder` - Grid container (2 columns)
- `.cards__sticky-wapper` - Sticky positioned wrapper
- `.cards__wrapper.is-items-holder` - Horizontal scrolling container
- `.cs__card.is_sticky-card` - Individual timeline cards (8 cards)
- `.mvno__timeline` - Timeline element
- `.timeline__progress` - Progress bar container
- `.timeline__progess-indiator` - Animated progress indicator

---

## Stacked Card Effect - Home Page

### Page: `home.html`

### Implementation

**Script**: `src/scripts/sticky-cards.ts`

**Library**: GSAP + ScrollTrigger

### How It Works

1. **ScrollTrigger per Card**
   - Each `.sticky-card` gets its own ScrollTrigger
   - Trigger: `start: 'top 70%'`, `end: 'top 30%'`
   - Scrub: 2 (smooth scrubbing)

2. **Stacking Animation**
   - When card enters viewport, previous cards animate:
     - **Previous card (index - 1)**:
       - `y: -1em` (moves up)
       - `scale: 0.9` (shrinks)
       - Overlay opacity: `0 → 0.6`
     - **Card before that (index - 2)**:
       - `y: -2em` (moves up more)
       - `scale: 0.8` (shrinks more)
       - Overlay opacity: `0 → 1.0`

3. **Z-Index Layering**
   - Active card has highest z-index
   - Previous cards stack behind with overlays

### HTML Structure

```html
<div class="sticky__card-wrap">
  <div class="sticky-card">
    <!-- Card 1 (active) -->
    <div class="sticky-card-overlay"></div>
    <!-- Card content -->
  </div>
  <div class="sticky-card">
    <!-- Card 2 -->
    <div class="sticky-card-overlay"></div>
    <!-- Card content -->
  </div>
  <div class="sticky-card">
    <!-- Card 3 -->
    <div class="sticky-card-overlay"></div>
    <!-- Card content -->
  </div>
  <!-- ... more cards ... -->
</div>
```

### Animation Code Pattern

```javascript
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: card,
    start: "top 70%",
    end: "top 30%",
    scrub: 2,
  },
});

// Animate previous card
tl.fromTo(
  prevCard,
  {},
  {
    y: "-1em",
    scale: 0.9,
    ease: "power1.inOut",
  },
  0,
);

// Animate previous card overlay
tl.fromTo(
  prevCardOverlay,
  { opacity: 0 },
  {
    opacity: 0.6,
    ease: "power1.inOut",
  },
  0,
);
```

### Key CSS Classes

- `.sticky__card-wrap` - Container for all cards
- `.sticky-card` - Individual card element
- `.sticky-card-overlay` - Overlay for depth effect

---

## Rive Animations & SVG Interactions

### Rive Animation System

Rive animations use `<canvas>` elements, not inline SVGs, but render vector graphics:

### HTML Structure

```html
<div
  class="rive__bento"
  data-rive-url="/path/to/animation.riv"
  data-rive-state-machine="State Machine 1"
  data-rive-artboard="Artboard"
  data-rive-autoplay="true"
  data-rive-is-touch-scroll-enabled="false"
  data-rive-automatically-handle-events="false"
  data-rive-fit="contain"
  data-rive-alignment="center"
  data-animation-type="rive"
>
  <canvas class="canvas-full"></canvas>
</div>
```

### Initialization

**Script**: `src/scripts/rive-init.ts`

Rive animations are initialized via:

1. Find all elements with `data-rive-url`
2. Load Rive runtime
3. Create Rive instance for each canvas
4. Connect to state machine

### Common Rive Files

- `67c5dd31800336515002eea6_MNOHero.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c5dd31800336515002eea6_MNOHero.riv`
- `67c959699fb5dd1f9663f91e_RiveActivator.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c959699fb5dd1f9663f91e_RiveActivator.riv`
- `67c95ffa75697a5dd5f1f77e_BlogNew.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c95ffa75697a5dd5f1f77e_BlogNew.riv`
- `67c9d945e4880914fa5214ce_MNO_animation.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67c9d945e4880914fa5214ce_MNO_animation.riv`
- `67cebd4b6d9817dfa246bb8a_shield.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67cebd4b6d9817dfa246bb8a_shield.riv`
- `67d2d16ae9aa2b3d513ea5d4_ChoseBlog.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67d2d16ae9aa2b3d513ea5d4_ChoseBlog.riv`
- `67eabde92e7cba31540a8e35_home___slider___charging.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabde92e7cba31540a8e35_home___slider___charging.riv`
- `67eabdea5fc6f62a25a5bf00_home___slider___billing.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdea5fc6f62a25a5bf00_home___slider___billing.riv`
- `67eabdeaa347f433602c4709_home___slider___plans.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdeaa347f433602c4709_home___slider___plans.riv`
- `67eabdead08a42e296634422_home___slider___event.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdead08a42e296634422_home___slider___event.riv`
- `67eabdfb3bb7821ba4c09216_home___stack___dashboards_final.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdfb3bb7821ba4c09216_home___stack___dashboards_final.riv`
- `67eabdfb5cec85cbd9a56fd5_home___stack___dunning%20(1).riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdfb5cec85cbd9a56fd5_home___stack___dunning%20(1).riv`
- `67eabdfc4740322102620c37_home___stack___userinterface.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabdfc4740322102620c37_home___stack___userinterface.riv`
- `67eabe044ccd47ce4732cded_home___bento___chat%20(2).riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe044ccd47ce4732cded_home___bento___chat%20(2).riv`
- `67eabe04512ce29a391f1c8f_home___bento___launch.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04512ce29a391f1c8f_home___bento___launch.riv`
- `67eabe04a9adbc4bb69179e2_home___bento___performance.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04a9adbc4bb69179e2_home___bento___performance.riv`
- `67eabe04b8befb8a3707dc96_home___bento___flexibility.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04b8befb8a3707dc96_home___bento___flexibility.riv`
- `67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eabe04da3f942ebdcfe3b9_home___bento___business_plan%20(1).riv`
- `67eac1ba6a5ca8511c744bd1_mno___bento___flexible.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eac1ba6a5ca8511c744bd1_mno___bento___flexible.riv`
- `67eac1fc7c6c8c7a7e024642_mvno___bento___partnership.riv`
  - Full URL: `https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/67eac1fc7c6c8c7a7e024642_mvno___bento___partnership.riv`
- ... and 4 more Rive files

---

## Inline SVG Elements

### SVG Usage Patterns

1. **Navigation Icons**
   - Inline SVGs in navigation buttons
   - Animated via CSS transforms on hover
   - Classes: `.nav__plus`, `.arrow`, `.share__icon`

2. **Button Icons**
   - Arrow icons in buttons
   - Animated via GSAP on interaction

3. **Logo SVGs**
   - Static logo SVGs
   - Can be animated via `src/scripts/logo-animation.ts`

### SVG Animation Techniques

- **CSS Transforms**: `transform: rotate()`, `scale()`, `translate()`
- **GSAP Animations**: Timeline-based SVG path animations
- **Data Attributes**: `data-trigger` for scroll-based animations
- **Hover States**: CSS `:hover` with transitions

---

## Complete Animation Type Catalog

### Scroll-Based Animations

1. **Timeline Horizontal Scroll** (MVNO Launchpad)
   - Library: Motion Plus
   - Effect: Vertical scroll → horizontal card translation
   - Pages: 1 (solutions-mvno-launchpad.html)

2. **Stacked Cards** (Home)
   - Library: GSAP ScrollTrigger
   - Effect: Cards stack with scale/opacity as user scrolls
   - Pages: 1 (home.html)

3. **Scroll Triggers** (Universal)
   - Library: GSAP ScrollTrigger
   - Effects: fade-in, stagger, clip-in, parallax
   - Data attribute: `data-trigger="<type>"`
   - Pages: 53+

### Rive Animations

- **Total Rive Files**: ~20+ unique .riv files
- **Total Instances**: 118 across 53 pages
- **Common Locations**:
  - Footer bento box (49 pages)
  - Home page hero and sliders (16 instances)
  - Solution pages (6 instances each)
  - Resource/blog pages (3 instances each)

### Interactive Animations

1. **Navigation Modules**
   - Floating nav with dropdown modules
   - GSAP timeline animations
   - Script: `src/scripts/nav-modules.ts`

2. **Modal Animations**
   - Form modals with GSAP
   - Data trigger: `data-trigger="demo-form"`

3. **Button Interactions**
   - Hover animations
   - Click animations (scale, bounce)
   - Arrow animations

### Text Animations

- **Split Type**: Text splitting for character animations
- **Stagger Animations**: Sequential reveal
- **Heading Animations**: Scroll-triggered text reveals
- **Script**: `src/scripts/text-animations.ts`

---

## Data Trigger Reference

Common `data-trigger` values and their effects:

| Trigger            | Effect                    | Pages |
| ------------------ | ------------------------- | ----- |
| `stagger`          | Sequential element reveal | 53    |
| `stagger-smaller`  | Smaller stagger delay     | 53    |
| `stagger-subtitle` | Subtitle stagger          | 28    |
| `fade-in-small`    | Small fade in             | 45    |
| `clip-in`          | Clip path reveal          | 6     |
| `parallax-pure`    | Pure parallax effect      | 53    |
| `close-nav`        | Close navigation          | 53    |
| `demo-form`        | Open demo form            | 53    |
| `demo-form-close`  | Close demo form           | 53    |

---

## Implementation Notes for Rebuild

### Critical Dependencies

1. **GSAP 3.12.7** - Core animation library
   - ScrollTrigger plugin
   - CustomEase plugin
   - Draggable plugin

2. **Motion Plus** - Modern scroll animations
   - Requires API token
   - Used for timeline scroll effect

3. **Rive Runtime** - Vector animations
   - Loads .riv files
   - State machine control

4. **Lenis** - Smooth scrolling
   - Works with GSAP ScrollTrigger

5. **Split Type** - Text splitting
   - For character-by-character animations

### Animation Initialization Order

1. Load GSAP + plugins
2. Initialize Lenis (smooth scroll)
3. Initialize navigation
4. Initialize Rive animations
5. Initialize scroll triggers
6. Initialize page-specific animations (timeline, sticky cards)

### Performance Considerations

- Rive animations are lazy-loaded
- ScrollTrigger refreshes after layout
- Timeline scroll disabled on mobile (< 991px)
- Sticky cards only on desktop (>= 1024px)
