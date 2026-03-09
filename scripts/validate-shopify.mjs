#!/usr/bin/env node
/**
 * Shopify validation script
 *
 * 1. Lists known GraphQL operations (validate with MCP validate_graphql_codeblocks)
 * 2. Runs shopify theme check on extensions/coilshield-theme (if Shopify CLI available)
 *
 * MCP validation (run in Cursor with Shopify MCP):
 * - validate_graphql_codeblocks for Storefront/Admin GraphQL
 * - validate_theme for Liquid changes
 * - validate_component_codeblocks for Admin extension components
 *
 * See docs/SHOPIFY_CODING_RULES.md
 */

import { existsSync } from 'fs';
import { resolve } from 'path';
import { spawnSync } from 'child_process';

const ROOT = resolve(import.meta.dirname, '..');

const KNOWN_GRAPHQL_OPS = [
  { type: 'query', name: 'getProducts', api: 'storefront-graphql', file: 'src/utils/shopify.ts' },
  { type: 'query', name: 'getProductByHandle', api: 'storefront-graphql', file: 'src/utils/shopify.ts' },
  { type: 'query', name: 'getCart', api: 'storefront-graphql', file: 'src/utils/shopify.ts' },
  { type: 'mutation', name: 'createCart', api: 'storefront-graphql', file: 'src/utils/shopify.ts' },
  { type: 'mutation', name: 'addCartLines', api: 'storefront-graphql', file: 'src/utils/shopify.ts' },
  { type: 'mutation', name: 'updateCartLines', api: 'storefront-graphql', file: 'src/utils/shopify.ts' },
  { type: 'mutation', name: 'removeCartLines', api: 'storefront-graphql', file: 'src/utils/shopify.ts' },
  { type: 'query', name: 'getCustomerOrders', api: 'admin', file: 'src/pages/api/shopify/sync.ts' },
  { type: 'query', name: 'findCustomer', api: 'admin', file: 'src/pages/api/shopify/sync.ts' },
  { type: 'mutation', name: 'customerCreate', api: 'admin', file: 'src/pages/api/shopify/sync.ts' },
];

function main() {
  console.log('Shopify validation\n');

  console.log('GraphQL operations (validate with MCP validate_graphql_codeblocks):');
  for (const op of KNOWN_GRAPHQL_OPS) {
    console.log(`  - ${op.type} ${op.name} [${op.api}] (${op.file})`);
  }
  console.log('');

  const themePath = resolve(ROOT, 'extensions/coilshield-theme');
  if (existsSync(themePath)) {
    console.log('Running shopify theme check on extensions/coilshield-theme...');
    const result = spawnSync('npx', ['shopify', 'theme', 'check', themePath], {
      stdio: 'inherit',
      cwd: ROOT,
      shell: true,
    });
    if (result.status !== 0) {
      console.log('\nTheme check reported issues (non-fatal). Run validate_theme MCP in Cursor for details.');
    }
  } else {
    console.log('extensions/coilshield-theme not found, skipping theme check.');
  }

  console.log('\nPre-commit: run validate_graphql_codeblocks and validate_theme in Cursor (Shopify MCP).');
}

main();
