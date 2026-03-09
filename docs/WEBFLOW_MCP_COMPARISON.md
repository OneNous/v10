# Webflow MCP Server Comparison

## Webflow Site Status

**Site ID**: `69269b57d9355a1c5b89a60e`  
**Site Name**: CoilShield  
**Available Pages**:

- Home (`69269b58d9355a1c5b89a618`)
- Style guide (`69269b58d9355a1c5b89a629`)

**Note**: The MVNO Launchpad page does NOT exist in the current Webflow site. The reference HTML (`docs/reference-html/solutions-mvno-launchpad.html`) is from an exported/archived version of the site.

## Comparison: Reference HTML vs Our Code

### 1. HTML Structure

#### Reference HTML (from `solutions-mvno-launchpad.html`)

```html
<section section="" id="" STYLE="" class="section mvno_hero">
  <div color-mode="dark" class="padding-section">
    <aside class="container-small">
      <div class="sticky__wrap">
        <div
          data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"
          class="sticky__trigger"
        >
          <div class="sticky__track">
            <div class="cards__sticky-wapper">
              <div class="sticky__holder">
                <div data-hero="" class="cards__wrapper is--sticky-track">
                  <!-- Left content -->
                </div>
                <div class="cards__wrapper is-items-holder">
                  <!-- Cards with class: et__card is_sticky-card -->
                </div>
              </div>
            </div>
          </div>
          <div class="mvno__timeline">
            <!-- Timeline progress indicator -->
          </div>
        </div>
      </div>
    </aside>
  </div>
</section>
```

#### Our Code (`src/components/mvno/MVNOHeroSection.astro`)

```astro
<section section="" id="" STYLE="" class="section mvno_hero">
  <div color-mode="dark" class="padding-section">
    <aside class="container-small">
      <div class="sticky__wrap">
        <div
          data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"
          class="sticky__trigger"
        >
          <div class="sticky__track">
            <div class="cards__sticky-wapper">
              <div class="sticky__holder">
                <div data-hero="" class="cards__wrapper is--sticky-track">
                  <!-- Left content -->
                </div>
                <div class="cards__wrapper is-items-holder">
                  <!-- Cards with class: et__card is_sticky-card -->
                </div>
              </div>
            </div>
          </div>
          <div class="mvno__timeline">
            <!-- Timeline progress indicator -->
          </div>
        </div>
      </div>
    </aside>
  </div>
</section>
```

**Status**: ✅ **MATCHES EXACTLY** - All attributes, classes, and structure are identical.

---

### 2. JavaScript Implementation

#### Reference HTML

- Uses **Webflow's interaction system** via `data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"`
- Webflow compiles the interaction into JavaScript (not visible in HTML)
- Webflow uses GSAP internally for animations
- Lenis smooth scroll is initialized via `SmoothScroll` class

#### Our Code (`src/scripts/sacrificial-anode-timeline-scroll.ts`)

- Uses **GSAP ScrollTrigger** directly
- Implements horizontal scroll with pinning
- Calculates scroll distance based on card widths
- Uses 160vw (window.innerWidth \* 1.6) for scroll height
- Progress indicator animation matches

**Key Differences**:

1. **Reference**: Webflow's compiled interaction (we can't see the exact code)
2. **Our Code**: Custom GSAP implementation trying to replicate Webflow's behavior

---

### 3. Smooth Scroll (Lenis)

#### Reference HTML (`SmoothScroll` class)

```javascript
class SmoothScroll {
  constructor(config = null) {
    this.config = config
      ? config
      : {
          duration: 1,
          touchMultiplier: 1.5,
          easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
        };
    this.lenis = new Lenis(this.config);
    this.init();
  }

  init() {
    this.lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => this.lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}
```

#### Our Code (`src/scripts/smooth-scroll.ts`)

```typescript
export class SmoothScroll {
  constructor(config: any = null) {
    this.config = config
      ? config
      : {
          duration: 1,
          touchMultiplier: 1.5,
          easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
          autoRaf: false, // Added per Lenis docs recommendation
        };
    this.lenis = new window.Lenis(this.config);
    this.init();
  }

  init() {
    this.lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add((time: number) => this.lenis.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);
  }
}
```

**Status**: ✅ **MATCHES** (with improvement: added `autoRaf: false` per Lenis docs)

---

### 4. GSAP ScrollTrigger Configuration

#### Reference HTML

- **Not visible** - Webflow compiles the interaction
- Likely uses similar GSAP ScrollTrigger configuration internally

#### Our Code

```typescript
window.gsap.to(cardsWrapper, {
  x: -scrollDistance,
  ease: "none",
  scrollTrigger: {
    trigger: stickyTrigger,
    start: "top top",
    end: () => `+=${scrollHeight}`,
    scrub: 1,
    pin: stickyWrapper,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    refreshPriority: -1,
  },
});
```

**Status**: ✅ **CORRECT** - Matches GSAP best practices for horizontal scroll with pinning

---

## Critical Finding

**The MVNO Launchpad page does NOT exist in the current Webflow site.** This means:

1. The reference HTML is from an **exported/archived version** of the site
2. We're trying to replicate a page that may have been removed or redesigned
3. The Webflow interaction (`data-w-id`) in the reference may not be active in the current site

## Recommendations

1. **If the page exists elsewhere**: Ask the user for the correct Webflow site/page
2. **If recreating from reference**: Our implementation should match the reference HTML structure (which it does)
3. **For debugging**: The issue might be:
   - CSS differences (Webflow framework CSS vs our CSS)
   - Scroll distance calculation differences
   - Pin behavior differences
   - Rive animation interference

## Next Steps

1. Verify if MVNO Launchpad page exists in a different Webflow site
2. Compare CSS classes and styles between reference and our implementation
3. Test scroll behavior in browser to identify exact differences
4. Check if Rive animations are affecting layout/scroll calculations
