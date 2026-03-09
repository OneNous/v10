# E2E Test Strategy

## Test Consolidation

This test suite has been optimized to reduce test count while maintaining comprehensive coverage.

### Test Distribution

**Before consolidation:** ~1000 tests

- 6 browsers × ~70 routes × 2 tests (loads + a11y) = ~840 tests
- Plus smoke, responsiveness, and user-stories tests

**After consolidation:** ~350 tests (65% reduction)

- 3 browsers (chromium, mobile-chrome, tablet) × ~70 routes × 1 test (combined loads + a11y) = ~210 tests
- 6 browsers × 6 smoke tests = 36 tests
- 3 browsers × responsiveness tests = ~30 tests
- 3 browsers × user-stories tests = 6 tests
- **Total: ~282 tests** (65% reduction while maintaining mobile/tablet coverage)

### Browser Strategy

1. **Comprehensive Testing (chromium, mobile-chrome, tablet)**: Runs all tests
   - All page loads + a11y checks
   - Responsive layout tests
   - User story flows
   - Ensures desktop, mobile, and tablet coverage

2. **All Browsers (Smoke Tests)**: Critical routes only
   - Home, About, Services, Contact, Shop
   - Ensures core functionality works across all browsers (including firefox, webkit, mobile-safari)

### Running Tests

**Default (Local Development):**

```bash
npm run test:e2e
```

Runs chromium only for comprehensive tests, all browsers for smoke tests.

**Full Test Suite (CI/Pre-deploy):**

```bash
FULL_TEST=true npm run test:e2e
```

Runs all browsers for all tests (original behavior).

**CI Environment:**
Automatically runs full test suite when `CI=true` is set.

### Test Files

- `all-pages.spec.ts` - Comprehensive page testing (chromium only)
- `smoke.spec.ts` - Critical route testing (all browsers)
- `responsiveness.spec.ts` - Viewport testing (chromium only)
- `user-stories.spec.ts` - User flow testing (chromium only)
- `ucp.spec.ts` - UCP discovery (/.well-known/ucp) validation; aligns with UCP MCP
- `shop.spec.ts` - Main site shop redirects (/shop, /shop/[handle])

**Shopify theme tests** (cart, layout) live in `tests/shopify-theme/`. Run with `npm run test:theme`.
