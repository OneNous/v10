# Webflow vs GSAP Timeline Scroll

## The Issue

Webflow interactions are **compiled** into the JavaScript files. The `data-w-id` attribute tells Webflow which interaction to run, but the interaction definition must exist in the compiled scripts.

**Problem**: We're loading Webflow scripts from the reference site, but those scripts contain interactions compiled for THAT site. Our `data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"` might not match any interaction in those compiled scripts.

## Solution: Hybrid Approach

We use **both** Webflow and GSAP:

1. **Webflow** - Handles other interactions (buttons, animations, etc.) that ARE in the compiled scripts
2. **GSAP** - Handles the timeline scroll (which isn't in the compiled scripts)

This gives us:

- ✅ Webflow interactions for things that work
- ✅ GSAP timeline scroll for the specific animation we need
- ✅ Best of both worlds

## Implementation

The GSAP timeline scroll script (`sacrificial-anode-timeline-scroll.ts`) is now re-enabled in `global-scripts.ts`. It:

1. Finds `.section.mvno_hero` sections
2. Sets up GSAP ScrollTrigger with pinning
3. Animates horizontal scroll of cards
4. Updates progress indicator

This runs **after** Webflow initialization, so both can coexist.

## Why This Works

- Webflow handles interactions that exist in compiled scripts
- GSAP handles custom animations we need
- Both use the same DOM structure
- No conflicts - they work on different elements/attributes
