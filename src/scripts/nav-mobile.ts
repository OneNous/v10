/**
 * Mobile navigation menu toggle
 * Handles hamburger (m-nav__expander) click to open/close the mobile menu,
 * and closes on overlay or close-nav animation trigger click.
 */

import { logger } from "@utils/logger";

const MOBILE_OPEN_ATTR = "data-mobile-open";

function getMobileNavElements(container: HTMLElement) {
  return {
    mobileNav: container.querySelector<HTMLElement>(".mobile_nav"),
    expander: container.querySelector<HTMLElement>(".m-nav__expander"),
    overlay: container.querySelector<HTMLElement>(".nav__overlay"),
    closeTriggers: container.querySelectorAll<HTMLElement>(
      '[data-animate="close-nav"]',
    ),
  };
}

function isMobileMenuOpen(mobileNav: HTMLElement | null): boolean {
  return mobileNav?.getAttribute(MOBILE_OPEN_ATTR) === "true";
}

function setMobileMenuOpen(mobileNav: HTMLElement | null, open: boolean): void {
  if (!mobileNav) return;
  mobileNav.setAttribute(MOBILE_OPEN_ATTR, open ? "true" : "false");
  document.body.style.overflow = open ? "hidden" : "";
}

/**
 * Initialize mobile nav toggle for a given nav component.
 * Call once per page load; safe to call when desktop nav is visible (no-op for expander visibility).
 */
function initMobileNavForContainer(container: HTMLElement): void {
  const { mobileNav, expander, overlay, closeTriggers } =
    getMobileNavElements(container);
  if (!mobileNav || !expander) return;

  const close = () => setMobileMenuOpen(mobileNav, false);

  // Toggle menu on expander click (matches reference: .m-nav__expander is a div)
  expander.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const open = !isMobileMenuOpen(mobileNav);
    setMobileMenuOpen(mobileNav, open);
    expander.setAttribute("aria-expanded", String(open));
    expander.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    logger.log("Mobile nav toggled:", open ? "open" : "closed");
  });

  // Close on Enter/Space when expander is focused (role="button")
  expander.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      expander.click();
    }
  });

  overlay?.addEventListener("click", close);

  closeTriggers.forEach((el) => {
    el.addEventListener("click", () => {
      close();
    });
  });

  // Close when clicking any link inside mobile menu (matches reference: "Close navigation on link click")
  const menuLinks = mobileNav.querySelectorAll<HTMLElement>(
    ".m-nav__links a:not(.social-links a)",
  );
  menuLinks.forEach((link) => {
    link.addEventListener("click", close);
  });
}

/**
 * Initialize mobile nav toggle on all .nav-component instances.
 * Invoked from init-page-scripts-optimized (critical scripts).
 */
export function initMobileNav(): void {
  const containers = document.querySelectorAll<HTMLElement>(".nav-component");
  containers.forEach(initMobileNavForContainer);
}
