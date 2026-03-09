# Astro v5 Features Audit Report

**Date**: 2025-01-20  
**Current Astro Version**: 5.16.8  
**Status**: Project is on v5, but several features are not being utilized

---

## Executive Summary

This project is already using **Astro v5.16.8**, which is excellent! However, there are several v5 features (both stable and experimental) that could benefit the project but are currently not implemented. This audit identifies opportunities for improvement.

---

## ✅ Currently Using (Astro v5 Features)

### 1. View Transitions ✅

- **Status**: Fully implemented
- **Usage**:
  - `ClientRouter` imported from `astro:transitions`
  - `transition:persist` on navigation and cursor elements
  - `transition:animate` on main content
- **Location**: `src/layouts/BaseLayout.astro`, `src/layouts/ContactLayout.astro`
- **Notes**: Well implemented, using persist for navigation and cursor

### 2. Prefetching ✅

- **Status**: Configured
- **Usage**:
  ```javascript
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  }
  ```
- **Location**: `astro.config.mjs`
- **Notes**: Good balance between performance and bandwidth

### 3. Content Collections ✅

- **Status**: Using basic collections
- **Usage**:
  - `blog` collection
  - `resources` collection
  - Using Zod schemas for validation
- **Location**: `src/content/config.ts`
- **Notes**: Basic implementation, could leverage Content Layer API

### 4. Image Optimization ✅

- **Status**: Partial implementation
- **Usage**:
  - Using `Image` component from `astro:assets`
  - Custom `AstroImage` wrapper component
  - Sharp for image processing (configured)
- **Location**: `src/components/shared/AstroImage.astro`
- **Notes**: Using basic features, missing advanced v5 capabilities

### 5. Vite 6 Integration ✅

- **Status**: Automatic (via Astro v5)
- **Notes**: Inherited automatically, no configuration needed

---

## ❌ Not Using (Astro v5 Features)

### 1. Type-Safe Environment Variables (`astro:env`) ❌

**Priority**: 🔴 **HIGH** - Improves type safety and developer experience

**Current State**:

- Using `import.meta.env.PUBLIC_*` directly
- No type definitions for environment variables
- No validation of required vs optional variables
- Risk of typos and runtime errors

**Files Using Environment Variables**:

- `src/utils/logger.ts` - `import.meta.env.DEV`
- `src/utils/shopify.ts` - `PUBLIC_SHOPIFY_STORE_DOMAIN`, `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- `src/config/site.ts` - `PUBLIC_SITE_URL`
- `src/components/shared/StructuredData.astro` - `PUBLIC_SITE_URL`

**Benefits of Migration**:

- ✅ Type-safe environment variables
- ✅ Compile-time validation
- ✅ Clear documentation of required vs optional
- ✅ Prevents typos (TypeScript catches them)
- ✅ Can mark variables as secrets to prevent client exposure

**Implementation**:

Create `src/env.ts`:

```typescript
import { defineEnv } from "astro:env";

export const env = defineEnv({
  // Server-only variables (secrets)
  SHOPIFY_STOREFRONT_ACCESS_TOKEN: {
    context: "server",
    type: "string",
    optional: false,
    secret: true,
  },

  // Public variables (available on client)
  PUBLIC_SITE_URL: {
    context: "client",
    type: "string",
    optional: false,
  },
  PUBLIC_SHOPIFY_STORE_DOMAIN: {
    context: "client",
    type: "string",
    optional: false,
  },

  // Development-only variables
  DEV: {
    context: "server",
    type: "boolean",
    optional: true,
  },
});

// Usage becomes:
// import { env } from '@env';
// const siteUrl = env.PUBLIC_SITE_URL; // Fully typed!
```

**Migration Effort**: Medium (2-3 hours)

---

### 2. Remote Image Caching ❌

**Priority**: 🟡 **MEDIUM** - Performance optimization

**Current State**:

- Using local images only (from `/public/assets/`)
- No remote images detected
- If remote images are added later, they won't be cached

**Benefits**:

- ✅ Faster builds (images cached locally)
- ✅ Reduced bandwidth usage
- ✅ Conditional requests with `If-Modified-Since` headers
- ✅ Automatic cache invalidation when source changes

**Implementation** (if needed in future):

```typescript
// astro.config.mjs
export default defineConfig({
  image: {
    domains: ["example.com", "cdn.example.com"],
    // Remote images will be cached automatically
  },
});
```

**When to Implement**: Only if/when remote images are added to the project

---

### 3. Responsive Image Layouts (Experimental) ❌

**Priority**: 🟡 **MEDIUM** - Better responsive images

**Current State**:

- Manual `srcset` generation in `src/utils/images.ts`
- Manual `sizes` attribute management
- Using pre-generated image variants (`-p-500.webp`, `-p-800.webp`, etc.)

**Benefits**:

- ✅ Automatic `srcset` and `sizes` generation
- ✅ Better responsive image handling
- ✅ `fit` and `position` props for cropping
- ✅ Less manual work

**Implementation**:

```typescript
// astro.config.mjs
export default defineConfig({
  image: {
    experimentalLayout: 'responsive',
  },
  experimental: {
    responsiveImages: true,
  },
});

// Usage in components:
<Image
  src={myImage}
  alt="Description"
  width={800}
  height={600}
  fit="cover"  // NEW: cropping support
  position="center"  // NEW: positioning
/>
```

**Consideration**: Currently using pre-optimized images from Webflow. May require workflow changes.

**Migration Effort**: Medium-High (would need to refactor image handling)

---

### 4. SVG Component Support (Experimental) ❌

**Priority**: 🟢 **LOW** - Nice to have

**Current State**:

- SVGs are in `/public/assets/images/icons/`
- Using `<img>` tags or inline SVG
- No component-based SVG usage

**Benefits**:

- ✅ Import SVGs as components
- ✅ Pass props for dynamic styling (width, height, fill, stroke)
- ✅ Type safety
- ✅ Tree-shakeable

**Implementation**:

```typescript
// astro.config.mjs
export default defineConfig({
  experimental: {
    svg: true,
  },
});

// Usage:
---
import Logo from '@assets/images/icons/logo.svg';
---

<Logo width={48} height={48} fill="currentColor" />
```

**Migration Effort**: Low (optional enhancement)

---

### 5. Client-Side Prerendering (Experimental) ❌

**Priority**: 🟢 **LOW** - Performance optimization for specific cases

**Current State**:

- All components render server-side (as expected for SSG)
- No client prerendering needed for current use case

**When to Use**:

- Dynamic content that doesn't need SSR
- Interactive components that change frequently
- Components that fetch data on client side

**Implementation**:

```typescript
// astro.config.mjs
export default defineConfig({
  experimental: {
    clientPrerender: true,
  },
});

// Usage:
<MyDynamicComponent client:prerender />
```

**Note**: Not recommended for this static site unless specific performance needs arise.

---

### 6. Sessions API (Experimental) ❌

**Priority**: 🟢 **LOW** - Not needed for static site

**Current State**:

- Static site generator (SSG) mode
- No API routes detected
- No server-side state management needed

**When to Use**:

- User authentication
- Shopping carts
- Flash messages
- Server-side state per user

**Note**: This project is static, so Sessions API is not applicable unless migrating to SSR/API routes.

---

### 7. Actions API ❌

**Priority**: 🟢 **LOW** - Not needed for static site

**Current State**:

- No API routes (`src/pages/api/` doesn't exist)
- No server actions needed
- Static forms (likely handled by third-party)

**When to Use**:

- Form submissions
- Server-side mutations
- API endpoints
- Server actions without API routes

**Note**: If adding contact forms or dynamic features, Actions API would be useful.

---

### 8. Content Layer API ❌

**Priority**: 🟡 **MEDIUM** - Enhanced content management

**Current State**:

- Basic content collections with Zod schemas
- Local Markdown files only
- No remote content sources

**Benefits**:

- ✅ Load content from remote APIs
- ✅ Custom loaders for different sources
- ✅ Better caching mechanisms
- ✅ 5x faster builds for content-heavy sites (per Astro docs)

**Implementation**:

```typescript
// src/content/config.ts
import { defineCollection } from "astro:content";
import { rssLoader } from "@astrojs/content/rss";

export const collections = {
  blog: defineCollection({
    loader: rssLoader({
      url: "https://example.com/blog/rss.xml",
    }),
    // Or custom loader
  }),
};
```

**When to Use**: If blog content comes from CMS or external source.

---

### 9. Prerender Conflict Error Flag ❌

**Priority**: 🟡 **MEDIUM** - Build-time safety

**Current State**:

- Static site, no prerender conflicts detected
- Would be helpful during development to catch routing issues early

**Benefits**:

- ✅ Catches routing conflicts at build time
- ✅ Prevents silent prerender issues
- ✅ Better error messages

**Implementation**:

```typescript
// astro.config.mjs
export default defineConfig({
  experimental: {
    failOnPrerenderConflict: true,
  },
});
```

**Migration Effort**: Low (just enable flag)

---

## 📊 Priority Recommendations

### High Priority (Implement Soon)

1. **✅ `astro:env` Module** - Type safety, prevents runtime errors, better DX
   - **Effort**: 2-3 hours
   - **Impact**: High (developer experience, type safety)

### Medium Priority (Consider for Future)

2. **Responsive Image Layouts** - Better image handling (if refactoring images)
3. **Content Layer API** - If adding remote content sources
4. **Prerender Conflict Error Flag** - Enable for safety
5. **Remote Image Caching** - If/when adding remote images

### Low Priority (Optional Enhancements)

6. **SVG Component Support** - Nice DX improvement
7. **Client Prerendering** - Only if specific performance needs
8. **Sessions API** - Not applicable (static site)
9. **Actions API** - Not applicable (static site)

---

## Implementation Plan

### Phase 1: Type Safety (High Priority)

1. Create `src/env.ts` with `astro:env` definitions
2. Migrate all `import.meta.env` usage to typed `env` object
3. Update TypeScript config if needed
4. Test build and runtime

### Phase 2: Safety & Performance (Medium Priority)

1. Enable `failOnPrerenderConflict` experimental flag
2. Evaluate responsive image layouts (consider workflow impact)
3. Set up remote image caching config (even if not used yet)

### Phase 3: Optional Enhancements (Low Priority)

1. Evaluate SVG component support for icon system
2. Consider Content Layer API if content sources change
3. Document experimental features for future reference

---

## Notes

- **Static Site**: Many features (Sessions, Actions) are not applicable since this is a static site
- **Current Approach Works**: The project is functioning well; these are enhancements, not requirements
- **Webflow Integration**: Current image workflow uses pre-optimized Webflow images - changing this would require workflow modifications
- **Version**: Already on v5.16.8 - no upgrade needed, just feature adoption

---

## References

- [Astro v5 Release Notes](https://astro.build/blog/astro-5/)
- [Astro v5.1 Release Notes](https://astro.build/blog/astro-510/)
- [astro:env Documentation](https://docs.astro.build/en/guides/environment-variables/#astroenv)
- [Experimental Features Documentation](https://docs.astro.build/en/reference/experimental-flags/)

---

**Next Steps**:

1. Review this audit with the team
2. Prioritize features based on project needs
3. Create implementation tickets for high-priority items
4. Consider Phase 1 implementation in next sprint
