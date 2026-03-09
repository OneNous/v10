#!/usr/bin/env node
/**
 * One-time script: create a Storefront API access token using the Admin API.
 * Use this when your store only shows "Build apps in Dev Dashboard" and no custom app list.
 *
 * Requires:
 *   - PUBLIC_SHOPIFY_STORE_DOMAIN (e.g. coilshield-v10.myshopify.com)
 *   - SHOPIFY_ADMIN_ACCESS_TOKEN (Admin API token for that store; see docs)
 *
 * Run: node scripts/shopify-create-storefront-token.mjs
 * Then add the printed token to .env as PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=
 */

const store = process.env.PUBLIC_SHOPIFY_STORE_DOMAIN || process.env.SHOPIFY_STORE_DOMAIN;
const adminToken = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;

if (!store || !adminToken) {
  console.error('Missing env. Set PUBLIC_SHOPIFY_STORE_DOMAIN and SHOPIFY_ADMIN_ACCESS_TOKEN');
  console.error('Example:');
  console.error('  set PUBLIC_SHOPIFY_STORE_DOMAIN=coilshield-v10.myshopify.com');
  console.error('  set SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_xxxx');
  console.error('  node scripts/shopify-create-storefront-token.mjs');
  process.exit(1);
}

const url = `https://${store.replace(/^https?:\/\//, '')}/admin/api/2025-01/graphql.json`;

const mutation = `
  mutation StorefrontAccessTokenCreate($input: StorefrontAccessTokenInput!) {
    storefrontAccessTokenCreate(input: $input) {
      storefrontAccessToken {
        accessToken
        title
      }
      userErrors { field message }
    }
  }
`;

async function main() {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': adminToken,
    },
    body: JSON.stringify({
      query: mutation,
      variables: { input: { title: 'CoilShield Astro storefront' } },
    }),
  });

  if (!res.ok) {
    console.error('Request failed:', res.status, res.statusText);
    const text = await res.text();
    console.error(text.slice(0, 500));
    process.exit(1);
  }

  const json = await res.json();
  const payload = json?.data?.storefrontAccessTokenCreate;
  const errs = payload?.userErrors || json?.errors;

  if (errs?.length) {
    console.error('API errors:', errs);
    process.exit(1);
  }

  const token = payload?.storefrontAccessToken?.accessToken;
  if (!token) {
    console.error('No token in response:', JSON.stringify(json, null, 2));
    process.exit(1);
  }

  console.log('\nAdd this to your .env:\n');
  console.log('PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=' + token);
  console.log('\n(Keep PUBLIC_SHOPIFY_STORE_DOMAIN=' + store + ')\n');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
