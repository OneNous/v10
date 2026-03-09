# Dependency Check & Missing Packages

## Currently Installed (package.json)

✅ astro: ^4.15.0
✅ @astrojs/tailwind: ^5.1.0
✅ tailwindcss: ^3.4.1
✅ gsap: ^3.12.7
✅ swiper: ^11.0.0
✅ lenis: ^1.1.4
✅ split-type: ^0.3.4
✅ @rive-app/canvas: ^2.0.0

## CDN Scripts Loaded (BaseLayout.astro)

✅ GSAP 3.12.7 (core, ScrollTrigger, CustomEase, Draggable)
✅ Swiper 11
✅ Lenis 1.2.0
✅ SplitType 0.3.4

## Missing/Issues Found

### 1. Rive Package Issue

- Package installed: `@rive-app/canvas@^2.0.0`
- Issue: May need `@rive-app/rive-wasm` instead, or the import syntax is wrong
- Reference HTML uses: Simple Intersection Observer with `.rive__file` class
- Our components use: `.rive__bento` class with `@rive-app/canvas`

### 2. Missing Global Classes/Functions

The reference HTML defines these classes that we're missing:

- `SmoothScroll` class (wraps Lenis)
- `Nav` class (navigation system)
- `PageTransition` class (Barba.js wrapper)
- `Globe` class (for contact page)

### 3. Missing Animation Functions

- `headingAnimation()` - Uses SplitType for letters-slide-up and line-slide-up ✅ NOW ADDED
- All other functions are implemented ✅

### 4. Initialization Order Issue

Reference HTML order:

1. GSAP plugins registered
2. SmoothScroll created
3. Nav created
4. PageTransition created (calls globalScripts)
5. globalScripts() called (includes cardsStack)

Our current order:

1. GSAP plugins registered
2. Lenis created (but not wrapped in SmoothScroll pattern)
3. Scripts initialized individually

## Fixes Needed

1. ✅ Add headingAnimation function (text-animations.ts)
2. ✅ Fix Lenis integration with ScrollTrigger.update
3. ⚠️ Verify Rive package works correctly
4. ⚠️ Ensure sticky cards animation triggers correctly
5. ⚠️ Ensure bento animations work

## Next Steps

1. Test if @rive-app/canvas works or if we need @rive-app/rive-wasm
2. Ensure all scripts initialize in correct order
3. Verify ScrollTrigger.refresh() is called after Lenis
4. Test sticky cards and bento animations
