# Deployment Guide - Vercel

This document provides instructions for deploying the Effortel Clone website to Vercel.

## Prerequisites

- A Vercel account (sign up at https://vercel.com)
- Git repository connected to Vercel
- Motion Plus API token (required for animations)

## Quick Start

### 1. Import Project to Vercel

1. Go to https://vercel.com/new
2. Import your Git repository
3. Vercel will automatically detect Astro framework

### 2. Configure Environment Variables

In your Vercel project settings, add the following environment variables:

#### Required Variables

```
MOTION_PLUS_TOKEN=your_motion_plus_token_here
PUBLIC_SITE_URL=https://yourdomain.com
```

#### Optional Variables

```
PUBLIC_GA_ID=G-XXXXXXXXXX
PUBLIC_HUBSPOT_API_KEY=your_hubspot_api_key_here
```

**Note:** Get your Motion Plus token from https://motion.dev

### 3. Deploy

1. Click "Deploy" in Vercel
2. Vercel will automatically:
   - Run `npm install`
   - Run `npm run build` (which includes `astro check && astro build`)
   - Deploy the static files from the `dist/` directory

## Configuration Details

### Build Settings

The project includes a `vercel.json` configuration file with:

- **Framework:** Astro (auto-detected)
- **Build Command:** `npm run build`
- **Install Command:** `npm install`
- **Output Directory:** `dist`

### Cache Headers

The following cache headers are configured for optimal performance:

- **Assets** (`/assets/*`, `/_assets/*`): 1 year cache
- **Fonts** (`/fonts/*`): 1 year cache
- **JS/CSS files**: 1 year cache

These are set in `vercel.json` and ensure optimal CDN caching.

### Performance Optimization

The project is configured for optimal performance:

- HTML minification enabled
- CSS minification enabled
- Automatic asset optimization
- Bundle analysis available (`npm run build:analyze`)

## Environment-Specific Configuration

### Production

```bash
# Set PUBLIC_SITE_URL to your production domain
PUBLIC_SITE_URL=https://effortel.com
```

### Preview/Staging

Vercel automatically creates preview deployments for pull requests. Environment variables can be configured separately for:

- **Production** - Main branch deployments
- **Preview** - Pull request deployments
- **Development** - Local development

## Deployment Checklist

Before deploying to production:

- [ ] All environment variables are configured in Vercel
- [ ] `PUBLIC_SITE_URL` is set to the production domain
- [ ] Build succeeds locally (`npm run build`)
- [ ] Preview deployment tested and verified
- [ ] Lighthouse performance scores are acceptable
- [ ] All critical images and assets load correctly
- [ ] Navigation and routing work as expected
- [ ] Forms submit correctly (if applicable)
- [ ] Analytics tracking is configured (if enabled)

## Troubleshooting

### Build Failures

If your build fails:

1. Check the build logs in Vercel dashboard
2. Verify all environment variables are set
3. Test the build locally: `npm run build`
4. Ensure all dependencies are in `package.json`

### Missing Environment Variables

Error: `MOTION_PLUS_TOKEN is not defined`

**Solution:** Add `MOTION_PLUS_TOKEN` to Vercel project settings → Environment Variables

### TypeScript Errors

If you encounter TypeScript errors during build:

1. Run `npm run check` locally to see detailed errors
2. Fix any type errors in the code
3. Ensure `tsconfig.json` is properly configured
4. Commit and push fixes

### Asset Loading Issues

If assets (images, fonts) don't load:

1. Verify assets are in the `public/` directory
2. Check that paths don't include `/public/` prefix
3. Ensure `PUBLIC_SITE_URL` is correctly set
4. Check browser console for 404 errors

## Post-Deployment

After successful deployment:

1. **Verify Core Functionality:**
   - Test all pages load correctly
   - Check navigation works
   - Verify responsive design on mobile

2. **Performance Testing:**
   - Run Lighthouse audit on production URL
   - Check Core Web Vitals in Google Search Console
   - Verify CDN caching is working

3. **SEO Setup:**
   - Submit sitemap to Google Search Console: `https://yourdomain.com/sitemap-index.xml`
   - Verify robots.txt is accessible: `https://yourdomain.com/robots.txt`
   - Check meta tags and structured data

## Custom Domain

To add a custom domain:

1. Go to Vercel project → Settings → Domains
2. Add your domain
3. Configure DNS records as instructed
4. Update `PUBLIC_SITE_URL` environment variable
5. Redeploy (will trigger automatically)

## Automatic Deployments

Vercel automatically deploys:

- **Production:** Every push to main branch
- **Preview:** Every push to feature branches and pull requests

## Monitoring

Monitor your deployment:

- **Vercel Dashboard:** Real-time deployment status and logs
- **Analytics:** Built-in Vercel Analytics (optional)
- **Performance:** Vercel Speed Insights (optional)

## Support

For deployment issues:

- **Vercel Documentation:** https://vercel.com/docs
- **Astro Documentation:** https://docs.astro.build
- **Project Issues:** Check project repository issues

## Additional Resources

- [Vercel Astro Deployment Guide](https://vercel.com/guides/deploying-astro-with-vercel)
- [Astro Build Configuration](https://docs.astro.build/en/reference/configuration-reference/)
- [Environment Variables in Vercel](https://vercel.com/docs/concepts/projects/environment-variables)

---

**Last Updated:** 2025-12-01
**Vercel Platform Version:** Latest
**Astro Version:** 4.15.0
