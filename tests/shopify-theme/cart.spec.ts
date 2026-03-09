import { test, expect } from "@playwright/test";
import { selectors } from "./theme-selectors";

/**
 * Shopify theme: Add-to-cart and cart behavior.
 *
 * These tests validate that the theme's commerce flows work correctly.
 * When they fail, the error messages should help you debug (e.g. "Cart count
 * did not increase after clicking Add to cart – check product-form.js or
 * cart-drawer.liquid").
 *
 * @see docs/shop/ADD_TO_CART_TESTING.md
 * @see docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm
 */

test.describe("Collection page – add to cart", () => {
  test.beforeEach(async ({ page }) => {
    const res = await page.goto("/collections/all", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });
    if (page.url().includes("/password")) {
      test.skip(
        true,
        "Store is password-protected. Use PUBLIC_SHOP_URL with a public store or disable password in Shopify Admin.",
      );
      return;
    }
    expect(res?.status()).toBeLessThan(400);
  });

  test("product cards are visible", async ({ page }) => {
    const cards = page.locator(selectors.productCard);
    const count = await cards.count();
    expect(
      count,
      "Collection should have at least one product card. Check main-collection-product-grid.liquid and card-product.liquid",
    ).toBeGreaterThan(0);
  });

  test("clicking Add to cart increases cart count or opens drawer", async ({
    page,
  }) => {
    const addButtons = page.getByRole("button", { name: /add to cart/i });
    const addCount = await addButtons.count();

    if (addCount === 0) {
      test.skip(
        true,
        "No inline Add to cart buttons. Products may all use 'Choose options' – verify in theme settings / card-product.liquid",
      );
      return;
    }

    const cartCountEl = page.locator(selectors.cartCountBubble).first();
    const beforeCount = (await cartCountEl.textContent()) || "0";
    const beforeNum = parseInt(beforeCount, 10) || 0;

    await addButtons.first().click();

    await page.waitForTimeout(2500);

    const drawer = page.locator(selectors.cartDrawer);
    const drawerVisible = await drawer.isVisible();
    const drawerActive = await drawer.evaluate(
      (el: Element) =>
        el.classList.contains("active") || el.hasAttribute("open"),
    );
    const afterCount = (await cartCountEl.textContent()) || beforeCount;
    const afterNum = parseInt(afterCount, 10) || 0;
    const countIncreased = afterNum > beforeNum;
    const cartItems = await page.locator(selectors.cartDrawerItems).count();

    expect(
      drawerVisible || drawerActive || countIncreased || cartItems > 0,
      `Add to cart did not update cart. Before: ${beforeNum}, After: ${afterNum}. Drawer visible: ${drawerVisible}, active: ${drawerActive}, items in drawer: ${cartItems}. Check product-form.js and cart-drawer.liquid.`,
    ).toBeTruthy();
  });

  test("Choose options opens quick-add modal with Add to cart", async ({
    page,
  }) => {
    const chooseBtn = page.getByRole("button", {
      name: /choose options|choose product options/i,
    });
    const count = await chooseBtn.count();

    if (count === 0) {
      test.skip(
        true,
        "No 'Choose options' buttons. All products may be single-variant – this is fine.",
      );
      return;
    }

    await chooseBtn.first().click();
    await page.waitForTimeout(2500);

    const modal = page.locator(selectors.quickAddModal);
    await expect(
      modal,
      "Quick-add modal did not open. Check quick-add.js and card-product.liquid modal trigger.",
    ).toBeVisible({ timeout: 5000 });

    const addInModal = page.locator("quick-add-modal").getByRole("button", {
      name: /add to cart/i,
    });
    const hasAddInModal = (await addInModal.count()) > 0;

    if (hasAddInModal) {
      await addInModal.first().click();
      await page.waitForTimeout(2000);
      const drawer = page.locator(selectors.cartDrawer);
      const active = await drawer.evaluate(
        (el: Element) =>
          el.classList.contains("active") || el.hasAttribute("open"),
      );
      const items = await page.locator(selectors.cartDrawerItems).count();
      expect(
        active || items > 0,
        "Quick-add Add to cart did not update cart. Check product-form in modal and cart-drawer.",
      ).toBeTruthy();
    }
  });
});

test.describe("Product page – add to cart", () => {
  test("product page Add to cart works", async ({ page }) => {
    await page.goto("/collections/all", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });
    if (page.url().includes("/password")) {
      test.skip(true, "Store password-protected.");
      return;
    }

    const firstProductLink = page.locator(selectors.productCardLink).first();
    await expect(
      firstProductLink,
      "No product links on collection page",
    ).toBeVisible({ timeout: 5000 });
    const href = await firstProductLink.getAttribute("href");
    const path = href?.startsWith("http") ? new URL(href).pathname : href || "";

    if (!path.includes("/products/")) {
      test.skip(true, "No product link found.");
      return;
    }

    await page.goto(path.startsWith("/") ? path : `/${path}`, {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });
    if (page.url().includes("/password")) {
      test.skip(true, "Store password-protected.");
      return;
    }

    const addBtn = page.getByRole("button", { name: /add to cart/i });
    await expect(
      addBtn.first(),
      "Product page should have Add to cart button",
    ).toBeVisible({
      timeout: 5000,
    });

    const disabled =
      (await addBtn.first().getAttribute("disabled")) !== null ||
      (await addBtn.first().getAttribute("aria-disabled")) === "true";
    if (disabled) {
      test.skip(true, "Product is sold out or Add to cart disabled.");
      return;
    }

    await addBtn.first().click();
    await page.waitForTimeout(2000);

    const drawer = page.locator(selectors.cartDrawer);
    const active = await drawer.evaluate(
      (el: Element) =>
        el.classList.contains("active") || el.hasAttribute("open"),
    );
    const items = await page.locator(selectors.cartDrawerItems).count();

    expect(
      active || items > 0,
      "Product page Add to cart did not open drawer or add item. Check main-product.liquid, buy-buttons.liquid, product-form.js.",
    ).toBeTruthy();
  });
});

test.describe("Cart drawer", () => {
  test("cart icon opens drawer", async ({ page }) => {
    await page.goto("/collections/all", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });
    if (page.url().includes("/password")) {
      test.skip(true, "Store password-protected.");
      return;
    }

    const cartIcon = page
      .locator(
        'a[href*="/cart"], #cart-icon-bubble, [class*="header__icon--cart"]',
      )
      .first();
    if ((await cartIcon.count()) === 0) {
      test.skip(
        true,
        "Cart icon not found. Check header.liquid / cart-icon-bubble.liquid.",
      );
      return;
    }

    await cartIcon.click();
    await page.waitForTimeout(1000);

    const drawer = page.locator(selectors.cartDrawer);
    const visible = await drawer.isVisible();
    const active = await drawer.evaluate(
      (el: Element) =>
        el.classList.contains("active") || el.hasAttribute("open"),
    );

    expect(
      visible || active,
      "Cart drawer did not open. Check cart-drawer.liquid and drawer toggle logic.",
    ).toBeTruthy();
  });
});
