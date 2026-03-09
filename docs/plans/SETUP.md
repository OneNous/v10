# Setup Guide

This guide covers the new tools and optimizations added to the project.

## 🚀 Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Set up environment variables:**

   ```bash
   cp .env.example .env
   # Edit .env and add your values
   ```

3. **Run development server:**

   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📦 New Dependencies

### Production

- `@astrojs/sitemap` - Automatic sitemap generation

### Development

- `rollup-plugin-visualizer` - Bundle size analysis
- `@lhci/cli` - Lighthouse CI for performance testing

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
# Motion Plus API Token (required)
MOTION_PLUS_TOKEN=your_token_here

# Site URL (for sitemap and structured data)
PUBLIC_SITE_URL=https://yourdomain.com

# Analytics (optional)
PUBLIC_GA_ID=G-XXXXXXXXXX

# HubSpot (optional)
PUBLIC_HUBSPOT_API_KEY=your_key_here
```

**Important:** The `.env` file is already in `.gitignore`. Never commit it!

## 📊 Bundle Analysis

Analyze your bundle size after building:

```bash
npm run build:analyze
```

This generates `dist/stats.html` which visualizes:

- Bundle sizes
- Gzip sizes
- Brotli sizes
- Dependency tree

## 🔍 Performance Testing

Run Lighthouse CI to test performance:

```bash
npm run check:lighthouse
```

This will:

1. Start the preview server
2. Run Lighthouse tests
3. Generate reports
4. Check against performance thresholds

## 🖼️ Image Optimization

Use the `OptimizedImage` component for better performance:

```astro
---
import OptimizedImage from "../components/OptimizedImage.astro";
---

<!-- Hero images (load immediately) -->
<OptimizedImage
  src="/path/to/image.jpg"
  alt="Description"
  loading="eager"
  fetchpriority="high"
  width={1200}
  height={800}
/>

<!-- Below fold (lazy load) -->
<OptimizedImage
  src="/path/to/image.jpg"
  alt="Description"
  loading="lazy"
  width={800}
  height={600}
/>
```

## 🗺️ SEO Features

### Sitemap

Automatically generated at `/sitemap-index.xml`

### Structured Data

Add to any page:

```astro
---
import StructuredData from "../components/StructuredData.astro";
---

<StructuredData type="Organization" />
<StructuredData type="Article" data={{ headline: "Article Title" }} />
```

### Robots.txt

Located at `public/robots.txt` - update with your domain

## 🛠️ Available Scripts

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run build:analyze` - Build and analyze bundle
- `npm run preview` - Preview production build
- `npm run check` - Run Astro type checking
- `npm run check:bundle` - Analyze bundle size
- `npm run check:lighthouse` - Run Lighthouse CI
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## 📝 Code Quality

### Logger

Use the logger utility instead of console.log:

```typescript
import { logger } from "../utils/logger";

logger.log("This only logs in development");
logger.warn("Warning message");
logger.error("Error message"); // Always logs, even in production
```

### Constants

Use shared constants:

```typescript
import { BREAKPOINTS, ANIMATION_DURATION } from "../config/constants";
```

## 🎯 Performance Tips

1. **Images:** Use `loading="lazy"` for below-fold images
2. **Scripts:** Heavy libraries are already lazy-loaded
3. **Bundle:** Run `npm run build:analyze` regularly to monitor size
4. **Lighthouse:** Run tests before deploying

## 🚨 Important Notes

1. **Motion Plus Token:** Currently hardcoded in `package.json`. Move to `.env` for production.
2. **Site URL:** Update in `.env` file (PUBLIC_SITE_URL) and `public/robots.txt` before production
3. **Bundle Size:** Monitor with `build:analyze` - aim for < 200KB initial JS
4. **Lighthouse Scores:** Minimum thresholds set in `lighthouserc.js`
5. **Astro Config:** Update `site` property in `astro.config.mjs` with your production URL

## 📚 Documentation

- [Astro Docs](https://docs.astro.build)
- [Speed Insights](https://docs.astro.build/en/guides/integrations-guide/speed-insights/)
- [Sitemap Integration](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
