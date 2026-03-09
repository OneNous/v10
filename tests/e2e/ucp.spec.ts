import { test, expect } from "@playwright/test";

/**
 * UCP (Universal Commerce Protocol) E2E Tests
 *
 * Tests align with UCP MCP: get_discovery_profile_schema, discover_merchant.
 * Validates /.well-known/ucp returns a valid discovery profile per https://ucp.dev
 *
 * @see docs/UCP_MCP_WHAT_IT_CAN_DO.md
 */

test.describe("UCP Discovery (/.well-known/ucp)", () => {
  test("discovery profile returns 200 and JSON", async ({ request }) => {
    const res = await request.get("/.well-known/ucp");
    expect(res.status()).toBe(200);
    const ct = res.headers()["content-type"];
    expect(ct).toMatch(/application\/json/);
  });

  test("profile has required ucp object (version, services, capabilities)", async ({
    request,
  }) => {
    const res = await request.get("/.well-known/ucp");
    const profile = await res.json();

    expect(profile.ucp, "ucp object required").toBeDefined();
    expect(profile.ucp.version, "ucp.version required").toBeTruthy();
    expect(profile.ucp.services, "ucp.services required").toBeDefined();
    expect(profile.ucp.capabilities, "ucp.capabilities required").toBeDefined();
    expect(Array.isArray(profile.ucp.capabilities)).toBe(true);
  });

  test("profile advertises checkout and order capabilities", async ({
    request,
  }) => {
    const res = await request.get("/.well-known/ucp");
    const profile = await res.json();
    const caps = profile.ucp?.capabilities || [];

    const names = caps.map((c: { name?: string }) => c.name);
    expect(
      names.some((n: string) => n?.includes("checkout")),
      "must advertise checkout capability",
    ).toBe(true);
    expect(
      names.some((n: string) => n?.includes("order")),
      "must advertise order capability",
    ).toBe(true);
  });

  test("profile includes shopify hints (store_url, checkout_via)", async ({
    request,
  }) => {
    const res = await request.get("/.well-known/ucp");
    const profile = await res.json();

    expect(
      profile.shopify,
      "shopify object required for Shopify-backed store",
    ).toBeDefined();
    expect(profile.shopify.checkout_via).toBe("shopify");
    expect(profile.shopify.store_url).toBeTruthy();
  });

  test("store URL from discovery is reachable for add-to-cart tests", async ({
    request,
  }) => {
    const res = await request.get("/.well-known/ucp");
    const profile = await res.json();
    const storeUrl = profile.shopify?.store_url;

    if (!storeUrl) {
      test.skip(
        true,
        "No store_url in discovery; add-to-cart tests use fallback",
      );
      return;
    }

    const storeRes = await request.get(storeUrl, { timeout: 15000 });
    expect(
      storeRes.status(),
      `Store URL ${storeUrl} should be reachable`,
    ).toBeLessThan(500);
  });
});
