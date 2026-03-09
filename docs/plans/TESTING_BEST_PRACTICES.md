# Testing Best Practices (Mapped to Our Stack)

This guide maps recommended testing practices to our Astro + Vitest + Testing Library + Playwright setup.

## 1) Unit Tests (Vitest)

**Goal:** Validate isolated logic and small UI pieces quickly.

**What to test here**

- Pure utilities (formatters, data transforms, URL helpers).
- Stateless component rendering where inputs are props and output is markup.
- Edge cases that don’t require a browser (empty arrays, missing props).

**Practices we apply**

- Keep tests fast and deterministic.
- Use the Astro container API for `.astro` rendering where possible.
- Prefer testing output/behavior, not internal implementation.

**Project mapping**

- Tests live in `src/**/*.test.ts`
- Config in `vitest.config.ts` (Astro `getViteConfig()` + `jsdom`).
- Shared setup in `src/test/setup.ts`.

## 2) Integration Tests (Vitest + DOM)

**Goal:** Verify multiple components working together (layout, nav, sections).

**What to test here**

- Hero sections with nested components.
- Nav/Footer render + key links.
- Component interactions that don’t require a real browser.

**Practices we apply**

- Use Testing Library DOM queries (`getByRole`, `getByText`).
- Prefer user-facing output over markup internals.
- Avoid brittle selectors (CSS classes and DOM structure).

## 3) E2E Tests (Playwright)

**Goal:** Validate real user flows in a real browser.

**What to test here**

- Critical routes (home, services, contact, resources).
- Forms submit behavior and visible feedback.
- Navigation flows and key CTAs.

**Practices we apply**

- Use locators (role/text/test-id) with Playwright auto-wait.
- Use web-first assertions (`toBeVisible`, `toHaveURL`).
- Use tracing in CI for flaky failures.

**Project mapping**

- Tests in `tests/e2e/*.spec.ts`
- Config in `playwright.config.ts`
- Run via `npm run test:e2e` (post-build).

## 4) Accessibility & Performance

**Goal:** Catch regressions early.

**Practices we apply**

- Accessibility checks in Playwright using `@axe-core/playwright`.
- Lighthouse CI via `npm run check:lighthouse`.

## 5) Reliability and Flake Reduction

**Practices we apply**

- Avoid timers and fixed waits.
- Prefer built-in auto-waiting behavior (Playwright locators).
- Keep test data local and deterministic.

## 6) What Goes Where (Quick Mapping)

- **Unit:** `src/utils/*`, simple components (`shared/*`).
- **Integration:** section/hero/layout components.
- **E2E:** page flows and critical business paths.

## 7) References

- Astro testing guide: https://docs.astro.build/en/guides/testing/
- Testing Library principles: https://testing-library.com/docs/guiding-principles/
- Playwright best practices: https://playwright.dev/docs/best-practices
