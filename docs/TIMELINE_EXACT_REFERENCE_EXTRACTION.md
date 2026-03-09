# Exact Reference HTML Structure Extraction

## Critical Finding: Webflow Interactions

The reference HTML uses **Webflow's built-in interaction system** via `data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"` on `.sticky__trigger`. This means the horizontal scroll animation is handled by Webflow's compiled JavaScript, NOT by a visible GSAP script in the HTML.

## Exact Reference Structure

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
                <!-- Left Column: Heading (sticky) -->
                <div data-hero="" class="cards__wrapper is--sticky-track">
                  <div class="spacer-8 hide-on-desktop"></div>
                  <div class="flex-vertical mvno__hero">
                    <div class="flex-gap-0-25">
                      <div class="subtitle opacity-03">(</div>
                      <div class="subtitle">Simple, Seamless, Successful</div>
                      <div class="subtitle opacity-03">)</div>
                    </div>
                    <div class="flex-vertical flex-gap-1-5">
                      <h2 class="section__heading text-balance">
                        Your MVNO Journey: Simple, Seamless, Successful
                      </h2>
                      <p class="p-large text-balance">
                        Effortel engineers MVNO success for Communication
                        Service Providers with its proven LaunchPad program,
                        providing the expertise, technology, and support.
                      </p>
                    </div>
                  </div>
                </div>
                <!-- Right Column: Scrolling Cards -->
                <div class="cards__wrapper is-items-holder">
                  <!-- Cards with class: et__card is_sticky-card -->
                </div>
                <div class="spacer-2 hide-on-desktop"></div>
              </div>
            </div>
          </div>
          <!-- Timeline Progress Indicator -->
          <div class="mvno__timeline">
            <div class="timeline__progress">
              <div class="swiper-pagination">
                <div class="timeline__progess-indiator"></div>
              </div>
              <div class="flex-between">
                <div class="subtitle">start</div>
                <div class="subtitle">MVNO launch</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  </div>
</section>
```

## Key Differences Found

### 1. Section Attributes

- **Reference**: `section=""` (not `data-section=""`) and `STYLE=""` (uppercase)
- **Our MVNO**: `id="" style=""` (lowercase, missing `section=""`)
- **Our Anode**: ✅ Has `section=""` and `STYLE=""` (correct!)

### 2. Card Heading Attribute

- **Reference**: `STYLE=""` (uppercase)
- **Our MVNO**: `style=""` (lowercase)
- **Our Anode**: `style=""` (lowercase) ❌

### 3. Content

- **Reference**: MVNO-specific content ("Simple, Seamless, Successful", "Effortel engineers MVNO success...")
- **Our MVNO**: Has correct content ✅
- **Our Anode**: Has sacrificial anode content ✅ (correct for that page)

### 4. Timeline Labels

- **Reference**: "start" and "MVNO launch" (lowercase)
- **Our MVNO**: ✅ Has "start" and "MVNO launch"
- **Our Anode**: Has "features" and "protection" ✅ (correct for that page)

## The Real Problem

**Webflow's interaction system** (`data-w-id`) is handling the horizontal scroll animation. We're trying to replicate it with GSAP, but we may not be matching Webflow's exact behavior.

Webflow interactions typically:

1. Use ScrollTrigger internally (Webflow uses GSAP under the hood)
2. Have specific timing and easing
3. May have different pin behavior
4. May calculate scroll distances differently

## What We Need to Do

1. **Match exact HTML structure** - including `section=""` and `STYLE=""` attributes
2. **Reverse-engineer Webflow's interaction** - figure out what the `data-w-id` interaction does
3. **Match the exact GSAP configuration** that Webflow uses internally
