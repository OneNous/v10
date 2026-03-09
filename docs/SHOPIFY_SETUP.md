# Shopify Integration Setup Guide

The shop page has been integrated with Horizon-inspired styling and is ready for Shopify Storefront API integration.

## Horizon Theme Integration

The shop page (`src/pages/services.astro`) now features:

- **Clean, minimalist design** inspired by Shopify's Horizon theme
- **Large product cards** with modern typography
- **Fast-loading experience** with optimized images
- **Compelling product showcases** with hover effects
- **Responsive grid layout** that works on all devices

## Shopify Storefront API Setup

To connect your Shopify store:

### 1. Create Shopify Store

- Sign up at [shopify.com](https://www.shopify.com)
- Set up your products (Sacrificial Anode, ICCP Device, etc.)
- Configure shipping, taxes, and payment methods

### 2. Get Storefront API Access Token

1. Go to Shopify Admin → **Apps** → **Develop apps**
2. Click **Create an app**
3. Name it (e.g., "CoilShield Storefront")
4. Click **Configure Admin API scopes** (optional, not needed for Storefront API)
5. Click **Configure Storefront API scopes**
6. Enable the following scopes:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_read_product_tags`
   - `unauthenticated_write_checkouts`
   - `unauthenticated_write_customers`
   - `unauthenticated_read_customers`
7. Click **Save**
8. Click **Install app**
9. Go to **API credentials** tab
10. Copy the **Storefront API access token**

### 3. Add Environment Variables

Add these to your `.env` file:

```env
PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_storefront_access_token_here
```

**Important:**

- Use `your-store.myshopify.com` format (without `https://`)
- Never commit the `.env` file (it's already in `.gitignore`)
- For production, add these to your hosting platform's environment variables (Vercel, Netlify, etc.)

### 4. How It Works

The shop page automatically:

1. **Checks if Shopify is configured** via environment variables
2. **Fetches products from Shopify** using the Storefront API (if configured)
3. **Falls back to static products** if Shopify isn't configured or fails
4. **Displays products** in Horizon-inspired clean design
5. **Links to Shopify checkout** when using Shopify products

### 5. Product Links

- **With Shopify:** Product cards link to `https://your-store.myshopify.com/products/product-handle`
- **Without Shopify:** Product cards link to `/solutions/sacrificial-anode` or `/solutions/iccp-device`

### 6. Cart Integration

Currently, the shop page uses localStorage for cart functionality when Shopify isn't configured.

For full Shopify integration:

- Products will link directly to Shopify product pages
- Checkout happens on Shopify
- Cart management is handled by Shopify

## Testing

1. **Without Shopify (Current State):**
   - Shop page displays static products from `src/data/products.ts`
   - Add to Cart uses localStorage
   - All styling and layout work perfectly

2. **With Shopify:**
   - Add environment variables
   - Products fetch from Shopify Storefront API
   - Product cards link to Shopify product pages
   - Checkout happens on Shopify

## References

- [Shopify Storefront API Documentation](https://shopify.dev/docs/api/storefront)
- [Horizon Theme](https://themes.shopify.com/themes/horizon/presets/horizon)
- [Astro E-commerce Guide](https://docs.astro.build/en/guides/ecommerce/)

## Next Steps

1. Set up your Shopify store
2. Add products
3. Get Storefront API access token
4. Add environment variables
5. Test the integration
6. Customize product display if needed

---

**Last Updated:** 2025-01-01
