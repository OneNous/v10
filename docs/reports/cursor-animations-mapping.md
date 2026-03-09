# Custom Cursor Animations & Pretty Slider Mapping

Generated: 2026-02-02 03:28:59 UTC

## Custom Cursor Animations

### Cursor System Overview

The site uses a **dual cursor system**:

1. **Legacy Cursor** (`.custom__cursor`, `.custom__cursor-img`)
   - GSAP-based smooth following
   - Text scrambling on hover
   - Multiple visual states

2. **Motion Cursor** (`.motion-cursor`)
   - Modern Motion Plus implementation
   - Simpler, lightweight
   - Currently used in Astro rebuild

### Cursor HTML Structure

```html
<div class="cursor__wrap">
  <div id="custom__cursor" class="custom__cursor">
    <div class="custom__cursor-img"></div>
  </div>
</div>

<!-- Text cursor (for data-cursor tooltips) -->
<div class="cursor">
  <p class="p-cursor">Text appears here</p>
</div>
```

### Cursor Initialization

**Legacy (Reference HTML)**:

```javascript
gsap.set(".custom__cursor", { xPercent: -50, yPercent: -50 });

window.addEventListener("mousemove", (e) => {
  gsap.set(".custom__cursor", { x: e.clientX, y: e.clientY });
});
```

**Modern (Astro)**: `src/scripts/motion-cursor.ts`

---

## Data-Cursor Values Catalog

All `data-cursor` attribute values found across pages:

- **`Click / Drag`**
- **`Don&#x27;t be shy`**
- **`click &amp; drag`**
- **`coming soon`**

### Usage by Value

| Value          | Context                        | Effect                    |
| -------------- | ------------------------------ | ------------------------- |
| `coming soon`  | Footer buttons, disabled links | Shows "coming soon" text  |
| `click & drag` | Draggable elements             | Shows "click & drag" text |
| `Click / Drag` | Sliders, carousels             | Shows "Click / Drag" text |
| `Learn More`   | CTA buttons                    | Shows "Learn More" text   |
| `Don't be shy` | Contact/CTA sections           | Shows "Don't be shy" text |

---

## Cursor Hover States & Visual Changes

### Hover Selectors & Classes

The cursor changes appearance based on hover targets:

```javascript
// From src/scripts/utils.ts - cursorAnimations()

handleHover(
  "a, button, .form__button, ...",
  ["is-circle"],
  true, // mix-blend-mode: difference
);

handleHover("[view]", ["is-view"], true);
handleHover("input, textarea, select", ["is-input"]);
handleHover("[circle-close]", ["is-circle-close"]);
handleHover('[color-mode="grey"]', ["is-grey"]);
handleHover('[color-mode="blue"]', ["is-blue"]);
handleHover('[color-mode="dark"]', ["is-dark"]);
handleHover('[color-mode="light"]', ["is-light"]);
handleHover('[no-cursor="true"]', ["hide-cursor"]);
```

### Cursor Classes

- **`.is-circle`**: Cursor becomes circular (links, buttons)
- **`.is-view`**: Special view state
- **`.is-input`**: Input field state
- **`.is-circle-close`**: Close button state
- **`.is-grey`**: Grey color mode
- **`.is-blue`**: Blue color mode
- **`.is-dark`**: Dark color mode
- **`.is-light`**: Light color mode
- **`.hide-cursor`**: Hides cursor

### Text Scrambling Effect

**Location**: `src/scripts/utils.ts` - `tooltip()` function

When hovering over elements with `data-cursor`:

1. Text scrambles character-by-character
2. Uses generator function with damping (14 steps per character)
3. Random letters shuffle until final text appears
4. Cursor position adjusts based on viewport:
   - Right side (>81% width): xPercent = -100
   - Bottom (>90% height): yPercent = -120

```javascript
function* shuffle(word) {
  const abc = "abcdefghijklmnopqrstuvwxyz";
  const w = [...word];
  const steps = (w.length + 1) * 14; // DAMPING = 14
  // ... scramble logic ...
}
```

---

## Pretty Slider Section - "Unparalleled BSS/OSS Capabilities"

### Page Location

**Page**: `home.html`
**Section**: After "Efficiency, Scalability, and Agility" subtitle
**Heading**: "Unparalleled BSS/OSS Capabilities"

### HTML Structure

```html
<section class="section">
  <div color-mode="grey" class="padding-section">
    <div class="section-spacer"></div>
    <aside class="container-small">
      <!-- Subtitle: Efficiency, Scalability, and Agility -->
      <div data-trigger="stagger-subtitle" class="flex-gap-0-25">
        <div class="subtitle opacity-03">(</div>
        <div class="subtitle">Efficiency, Scalability, and Agility</div>
        <div class="subtitle opacity-03">)</div>
      </div>

      <!-- Heading -->
      <h2 split-words="" letters-slide-up="" class="section__heading">
        <span class="highlight__text">Unparalleled </span>BSS/OSS Capabilities
      </h2>

      <!-- Pretty Slider -->
      <div data-trigger="fade-in-small" class="pretty__slider perspective-top">
        <div class="pretty__content__bg"></div>
        <div class="pretty__buttons-wrap">
          <button class="pretty__button-outter active">
            <div class="pretty__button">
              <div class="pretty__button-inner">
                <div class="pretty__bg-wrap">
                  <div class="pretty__bg opacity-04"></div>
                  <div class="pretty__time-line"></div>
                  <!-- Animated progress bar -->
                </div>
                <div class="pretty__icon-wrap is-1">
                  <img src="...Coins.svg" class="pretty__icon" />
                </div>
                <div class="button__text is-pretty-slider">Billing</div>
              </div>
            </div>
            <div class="pretty__content-wrap">
              <div class="pretty__content-inner">
                <div class="pretty__content">
                  <h3>Real-Time Convergent Billing</h3>
                  <p>Description text...</p>
                </div>
              </div>
              <div class="pretty__visual-wrap">
                <div class="rive_wrapper is-slider">
                  <div class="rive__bento" data-rive-url="...billing.riv">
                    <canvas></canvas>
                  </div>
                </div>
              </div>
            </div>
          </button>
          <!-- More buttons: Charging, Catalog, etc. -->
        </div>
      </div>
    </aside>
  </div>
</section>
```

### Slider Buttons

**Total Buttons**: 1

1. Button structure found

**Button Types** (from reference):

1. **Billing** - Real-Time Convergent Billing
2. **Charging** - Online Charging System
3. **Catalog** - Product Catalog
4. **More buttons...**

### Rive Animations in Slider

### Animation System

**Key Features:**

1. **Auto-Cycle Timeline**
   - Each button has a `.pretty__time-line` progress bar
   - Progress bar animates from 0% to 100% width over 8 seconds
   - After 8 seconds, automatically switches to next button
   - Cycle repeats continuously

2. **Manual Click**
   - User can click any button to switch
   - Resets auto-cycle timer
   - Animates content fade in/out

3. **Content Animation**
   - Content children animate in with stagger (0.15s delay)
   - `y: '1em' → '0em'` with opacity fade
   - Duration: 0.4s, ease: 'power1.Out'

4. **Rive Animation Sync**
   - Each button has its own Rive animation
   - Rive animations play when button becomes active
   - Canvas elements render vector animations

### JavaScript Implementation

**Key Code Pattern** (from reference HTML):

```javascript
function setupPrettySlider(container) {
  const buttons = container.querySelectorAll(".pretty__button-outter");
  let activeIndex = 0;
  let autoCycleInterval;

  function updateActiveButton() {
    buttons.forEach((button, index) => {
      const timeline = button.querySelector(".pretty__time-line");
      const contentWrap = button.querySelector(".pretty__content-wrap");

      if (index === activeIndex) {
        button.classList.add("active");

        // Animate timeline progress bar
        timelineAnimation = gsap.to(timeline, {
          width: "100%",
          duration: 8, // 8 seconds
          ease: "linear",
          onComplete: () => {
            gsap.set(timeline, { width: "0%" });
            activeIndex = (activeIndex + 1) % buttons.length;
            updateActiveButton(); // Auto-cycle
          },
        });

        // Fade out timeline 0.1s before end
        opacityAnimation = gsap.to(timeline, {
          opacity: 0,
          delay: 7.9,
          duration: 0.1,
        });

        // Animate content in
        const contentChildren = contentWrap.querySelectorAll("*");
        gsap.set(contentChildren, { y: "1em", opacity: 0 });
        gsap.to(contentChildren, {
          y: "0em",
          opacity: 1,
          delay: 0.4,
          stagger: 0.15,
          duration: 0.4,
          ease: "power1.Out",
        });
      } else {
        button.classList.remove("active");
        gsap.killTweensOf(timeline);
        gsap.set(timeline, { opacity: 0, width: "0%" });

        // Animate content out
        gsap.to(contentChildren, {
          y: "1em",
          opacity: 0,
          duration: 0.4,
        });
      }
    });
  }

  // Auto-cycle every 8 seconds
  function startAutoCycle() {
    clearInterval(autoCycleInterval);
    autoCycleInterval = setInterval(() => {
      activeIndex = (activeIndex + 1) % buttons.length;
      updateActiveButton();
    }, 8000);
  }

  // Click handler
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      activeIndex = index;
      updateActiveButton();
      startAutoCycle(); // Reset timer
    });
  });

  // Initialize on scroll into view
  ScrollTrigger.create({
    trigger: ".pretty__slider",
    start: "top bottom",
    once: true,
    onEnter: () => {
      updateActiveButton();
      startAutoCycle();
    },
  });
}
```

### Key CSS Classes

- `.pretty__slider` - Main container
- `.pretty__slider.perspective-top` - 3D perspective effect
- `.pretty__buttons-wrap` - Button container
- `.pretty__button-outter` - Individual button wrapper
- `.pretty__button-outter.active` - Active button state
- `.pretty__button` - Button element
- `.pretty__button-inner` - Inner button content
- `.pretty__bg-wrap` - Background wrapper
- `.pretty__bg` - Background element
- `.pretty__time-line` - **Animated progress bar**
- `.pretty__icon-wrap` - Icon container
- `.pretty__icon` - SVG icon
- `.pretty__content-wrap` - Content container
- `.pretty__content-inner` - Inner content
- `.pretty__content` - Text content
- `.pretty__visual-wrap` - Visual/Rive container
- `.rive_wrapper.is-slider` - Rive animation wrapper

### Scroll Trigger

- **Trigger**: `.pretty__slider`
- **Start**: `'top bottom'` (when top of slider hits bottom of viewport)
- **Once**: `true` (only fires once)
- **Effect**: Initializes slider and starts auto-cycle

---

## Implementation Notes

### For Astro Rebuild

1. **Cursor System**:
   - Use `src/scripts/motion-cursor.ts` for base cursor
   - Add `tooltip()` function from `utils.ts` for text scrambling
   - Implement hover state classes via CSS

2. **Pretty Slider**:
   - Create component: `src/components/sections/PrettySlider.astro`
   - Initialize with GSAP ScrollTrigger
   - Use Rive runtime for animations
   - Auto-cycle with 8-second intervals

3. **Data Attributes**:
   - Add `data-cursor` to interactive elements
   - Use appropriate values from catalog above
