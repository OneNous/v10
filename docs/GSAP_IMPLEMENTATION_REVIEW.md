# GSAP Implementation Review

## Comparison with Official GSAP Documentation

### ✅ **Correct Implementations**

#### 1. Plugin Registration

**Our Code:**

```typescript
gsap.registerPlugin(ScrollTrigger, CustomEase, Draggable);
```

**Status**: ✅ **CORRECT** - Matches GSAP documentation exactly. Plugins must be registered before use.

**Locations:**

- `src/scripts/lib-init.ts:17` - Main registration
- `src/scripts/lib-init-lazy.ts:48` - Lazy loading registration
- Multiple files register individually (redundant but safe)

---

#### 2. Horizontal Scroll with Pinning

**Our Code:**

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

**Status**: ✅ **CORRECT** - Matches GSAP documentation patterns:

- ✅ `ease: 'none'` - Required for scroll-linked animations (linear)
- ✅ `x` property - Correct for horizontal movement
- ✅ `pin` - Correctly pins the wrapper element
- ✅ `pinSpacing: true` - Default, ensures proper spacing
- ✅ `anticipatePin: 1` - Recommended for fast scrolling
- ✅ `scrub: 1` - Links animation to scroll with 1s smoothing
- ✅ `invalidateOnRefresh: true` - Recalculates on refresh
- ✅ `refreshPriority: -1` - Lower priority refresh (good for complex animations)

**Documentation Reference**: Matches GSAP's recommended pattern for horizontal scroll controlled by vertical scroll.

---

#### 3. ScrollTrigger.create() Usage

**Our Code:**

```typescript
window.ScrollTrigger.create({
  trigger: timelineEl,
  start: "top 80%",
  onEnter: () => {
    window.gsap.to(timelineEl, {
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
    });
  },
});
```

**Status**: ✅ **CORRECT** - Proper use of `ScrollTrigger.create()` for one-time animations.

---

#### 4. ScrollTrigger.refresh() Patterns

**Our Code:**

```typescript
// After Lenis initialization
setTimeout(() => {
  window.ScrollTrigger.refresh();
}, 100);

// After creating animations
window.ScrollTrigger.refresh();

// Safe refresh
window.ScrollTrigger.refresh(true);
```

**Status**: ✅ **CORRECT** - Multiple refresh calls are appropriate:

- After DOM changes
- After layout calculations
- After smooth scroll initialization
- Using `refresh(true)` for safe refresh during momentum scrolling

**Documentation Reference**: GSAP docs recommend calling `refresh()` after:

- Creating all ScrollTriggers
- DOM manipulations
- Layout changes
- Custom scroller initialization

---

#### 5. Lenis Integration

**Our Code:**

```typescript
// In smooth-scroll.ts
this.lenis.on("scroll", window.ScrollTrigger.update);
window.gsap.ticker.add((time: number) => this.lenis.raf(time * 1000));
window.gsap.ticker.lagSmoothing(0);
```

**Status**: ✅ **CORRECT** - Matches GSAP + Lenis integration pattern:

- ✅ `lenis.on('scroll', ScrollTrigger.update)` - Notifies ScrollTrigger of scroll events
- ✅ `gsap.ticker.add()` - Integrates Lenis RAF with GSAP ticker
- ✅ `gsap.ticker.lagSmoothing(0)` - Disables lag smoothing for immediate response

**Documentation Reference**: This is the standard pattern for GSAP + Lenis integration.

---

#### 6. ScrollTrigger Options Usage

**Our Implementation:**

- ✅ `scrub: true` or `scrub: 1` - Correct for scroll-linked animations
- ✅ `start: 'top top'` - Standard trigger point
- ✅ `end: () => \`+=\${scrollHeight}\`` - Dynamic end calculation (correct)
- ✅ `pin: element` - Correct pinning syntax
- ✅ `pinSpacing: true` - Default, ensures proper spacing
- ✅ `anticipatePin: 1` - Recommended value for fast scrolling
- ✅ `invalidateOnRefresh: true` - Forces recalculation on refresh
- ✅ `refreshPriority: -1` - Lower priority (executes after higher priority refreshes)

---

### ⚠️ **Potential Improvements**

#### 1. Redundant Plugin Registration

**Issue**: Plugins are registered in multiple files:

- `lib-init.ts` (main)
- `lib-init-lazy.ts` (lazy)
- `init-page-scripts.ts` (redundant)
- `init-page-scripts-optimized.ts` (redundant)
- `scroll-animations.ts` (redundant)
- `sticky-cards.ts` (redundant)
- `text-animations.ts` (redundant)

**Recommendation**: Since plugins are already registered in `lib-init.ts` and `lib-init-lazy.ts`, the redundant registrations in other files are safe but unnecessary. Consider removing them for cleaner code, or keep them as defensive programming (current approach is fine).

**Status**: ⚠️ **MINOR** - Not an error, but could be optimized.

---

#### 2. Multiple ScrollTrigger.refresh() Calls

**Issue**: `ScrollTrigger.refresh()` is called in multiple places with various delays:

- After Lenis init (100ms delay)
- After creating animations (immediate)
- After layout calculations (300ms delay)
- In timeline scroll (immediate + delayed)

**Recommendation**: This is actually **correct** according to GSAP docs. Multiple refreshes are needed when:

- Layout changes occur
- Animations are created dynamically
- Custom scrollers are initialized
- DOM is manipulated

**Status**: ✅ **CORRECT** - Multiple refreshes are appropriate for our use case.

---

#### 3. ScrollTrigger.create() vs gsap.to() with scrollTrigger

**Our Usage:**

- `ScrollTrigger.create()` - Used for one-time callbacks (onEnter, onLeave)
- `gsap.to()` with `scrollTrigger` - Used for continuous animations

**Status**: ✅ **CORRECT** - Both patterns are used appropriately:

- `ScrollTrigger.create()` for event-based triggers
- `gsap.to()` with `scrollTrigger` for scroll-linked animations

---

### Standard `data-trigger` and scroll animation usage

Scroll-triggered effects are driven by **one code path**: `globalScripts()` (called from `init-page-scripts-optimized.ts` after GSAP loads). ScrollTrigger is **registered once** in `lib-init-lazy.ts` when `loadGSAP()` runs; `configureScrollTrigger()` is called at the start of `globalScripts()` to set batch-update config.

**Standard `data-trigger` values (main site):**

| Value                                     | Purpose                                       | Selector / Notes                                            |
| ----------------------------------------- | --------------------------------------------- | ----------------------------------------------------------- |
| `stagger-smaller`                         | Stagger children: opacity, y, stagger         | Parent wrapper (e.g. `.footer__links-wrap`)                 |
| `stagger-subtitle`                        | 3-child subtitle: middle opacity, sides slide | Parent with 3 children                                      |
| `fade-in-small`                           | Single element: fade + y + scale              | Any element                                                 |
| `clip-in`                                 | Clip-path + scale + blur reveal               | Section media                                               |
| `clip-in-nb`                              | Clip-path + scale (no blur)                   | e.g. partner logos                                          |
| `parallax-hero`                           | Strong parallax (yPercent -50)                | `[parallax-hero]` or `data-trigger="parallax-hero"`         |
| `parallax-pure`                           | Light parallax (yPercent -30)                 | `[parallax-pure]` or `data-trigger="parallax-pure"`         |
| `speed-one` / `speed-two` / `speed-three` | Scroll-linked y (desktop only)                | Custom attributes `[speed-one]` etc. on PartnerLogosSection |

**Other `data-trigger` (non-scroll):** `demo-form`, `demo-form-close`, `job-opening`, `job-close`, `close-nav`, `share`.

**Component standardization:**

- Use **`data-trigger="..."`** for all scroll-triggered effects (parallax supports both `data-trigger="parallax-pure"` and legacy `parallax-pure=""`).
- **`[data-hero]`** is handled by `heroAnimation()` (opacity + y + stagger when hero enters view).
- **`prefers-reduced-motion: reduce`** is respected: parallax, clip-in, clip-in-nb, and speed effects are skipped when the user prefers reduced motion.

---

### 📋 **Summary**

| Aspect                    | Status     | Notes                                                  |
| ------------------------- | ---------- | ------------------------------------------------------ |
| Plugin Registration       | ✅ Correct | Multiple registrations are safe                        |
| Horizontal Scroll Pattern | ✅ Correct | Matches GSAP docs exactly                              |
| Pin Configuration         | ✅ Correct | All options properly used                              |
| Lenis Integration         | ✅ Correct | Standard GSAP + Lenis pattern                          |
| Refresh Patterns          | ✅ Correct | Multiple refreshes are appropriate                     |
| ScrollTrigger Options     | ✅ Correct | All options used correctly                             |
| Animation Patterns        | ✅ Correct | Proper use of `gsap.to()` and `ScrollTrigger.create()` |

---

### 🎯 **Conclusion**

**Our GSAP implementation is CORRECT and follows GSAP documentation best practices.**

**Key Strengths:**

1. ✅ Proper plugin registration
2. ✅ Correct horizontal scroll pattern with pinning
3. ✅ Proper Lenis integration
4. ✅ Appropriate refresh patterns
5. ✅ Correct use of ScrollTrigger options

**Recent standardizations:**

1. ScrollTrigger is registered only in `lib-init-lazy.ts`; duplicate registration removed from `init-page-scripts-optimized.ts`.
2. Parallax supports both `[parallax-hero]`/`[parallax-pure]` and `data-trigger="parallax-hero"`/`data-trigger="parallax-pure"` for consistent component usage.
3. `configureScrollTrigger()` runs at the start of `globalScripts()`; auto-init removed from `scroll-animations.ts` so one code path runs all scroll animations.
4. `prefers-reduced-motion: reduce` is respected for parallax, clip-in, clip-in-nb, and speed effects.

**No critical issues found.** The implementation matches GSAP documentation patterns and best practices.

---

**Last Updated**: 2025-01-01
**Reviewed Against**: GSAP v3.14.2 Documentation
