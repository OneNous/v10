/**
 * PurgeCSS Configuration (Optional)
 *
 * This configuration can be used to manually purge CSS from the build output
 * if the Webflow framework CSS is too large.
 *
 * Usage (after build):
 *   npx purgecss --config purgecss.config.js
 *
 * Note: Run this after `npm run build` to purge unused CSS from dist/
 */
export default {
  content: [
    './dist/**/*.html',
    './dist/**/*.js',
  ],
  css: [
    './dist/**/*.css',
  ],
  output: './dist/',
  // Preserve Webflow framework classes and dynamic patterns
  safelist: {
    // Standard patterns - keep these classes always
    standard: [
      // Webflow core classes
      /^w-/,
      /^wf-/,
      // Navigation states
      /^nav/,
      /^is-/,
      /^has-/,
      // Swiper classes
      /^swiper/,
      // GSAP ScrollTrigger classes
      /^pin-/,
      // Color mode
      /^color-mode/,
      // Dynamic state classes
      'active',
      'open',
      'closed',
      'visible',
      'hidden',
      'loading',
      'loaded',
      'error',
      'success',
    ],
    // Deep patterns - check within selectors
    deep: [
      /data-/,
      /\[data-/,
    ],
    // Greedy patterns - keep if any part matches
    greedy: [
      /^w-layout/,
      /^w-nav/,
      /^w-dropdown/,
      /^w-slider/,
      /^w-tab/,
      /^w-lightbox/,
      /^w-embed/,
      /^w-form/,
      /^w-button/,
      /^w-inline-block/,
      /^w-condition/,
      /^w-dyn/,
      // Common patterns
      /section/,
      /container/,
      /padding/,
      /spacer/,
      /hero/,
      /card/,
      /grid/,
      /flex/,
      /heading/,
      /text/,
      /button/,
      /slider/,
      /modal/,
      /overlay/,
    ],
  },
  // Default extractor
  defaultExtractor: (content) => {
    const matches = content.match(/[\w-/:]+(?<!:)/g) || [];
    const dataAttrs = content.match(/data-[\w-]+/g) || [];
    return [...matches, ...dataAttrs];
  },
};
