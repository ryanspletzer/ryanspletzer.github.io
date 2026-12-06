import { test, expect, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * Visual regression tests for the Jekyll blog.
 * These tests capture screenshots of all major page types to ensure
 * visual consistency during HTML/CSS refactoring.
 */

/**
 * Prepare the page for consistent screenshots:
 * - Wait for fonts to load
 * - Wait for network to be idle
 * - Disable all animations and transitions
 */
async function preparePageForScreenshot(page: Page): Promise<void> {
  // Wait for fonts to load
  await page.evaluate(() => document.fonts.ready);

  // Wait for network to settle
  await page.waitForLoadState('networkidle');

  // Disable animations, transitions, scrollbar flicker, and caret blink
  // for deterministic screenshots
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
        caret-color: transparent !important;
      }
      *::-webkit-scrollbar {
        display: none !important;
      }
      * {
        scrollbar-width: none !important;
      }
    `,
  });

  // Wait for styles to apply and rendering to fully settle
  await page.waitForTimeout(500);
}

/**
 * Take a full-page screenshot with a descriptive name.
 * Use for pages with fixed content (individual posts, the visual fixture).
 */
async function takeFullPageScreenshot(page: Page, name: string): Promise<void> {
  await preparePageForScreenshot(page);

  // Force a full layout pass by scrolling to the bottom and back.
  // This ensures the browser resolves the final page height before
  // Playwright's stability check resizes the viewport for full-page capture.
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(200);
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(200);

  await expect(page).toHaveScreenshot(`${name}.png`, {
    fullPage: true,
    timeout: 15000,
  });
}

/**
 * Take a viewport-only screenshot with a descriptive name.
 * Use for content-listing pages (homepage, archive, tags) whose length
 * changes when new posts are published. This avoids baseline churn
 * while still catching CSS/layout regressions in the visible area.
 */
async function takeViewportScreenshot(page: Page, name: string): Promise<void> {
  await preparePageForScreenshot(page);

  await expect(page).toHaveScreenshot(`${name}.png`, {
    timeout: 15000,
  });
}

/**
 * Run axe-core accessibility checks against the current page.
 * Checks WCAG 2.0 Level A and AA conformance.
 */
async function checkAccessibility(
  page: Page,
  exclude: string[] = [],
): Promise<void> {
  let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']);
  for (const selector of exclude) {
    builder = builder.exclude(selector);
  }
  const results = await builder.analyze();
  // Map to a concise shape so failures report rule id, impact, and target
  // selectors instead of dumping each violation's full HTML node tree.
  const violations = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    targets: v.nodes.map((n) => n.target.join(' ')),
  }));
  expect(violations, 'Accessibility violations found').toEqual([]);
}

test.describe('Homepage', () => {
  test('visual appearance', async ({ page }) => {
    await page.goto('/');
    await takeViewportScreenshot(page, 'homepage');
    await checkAccessibility(page);
  });
});

test.describe('Blog Post', () => {
  test('post with code blocks', async ({ page }) => {
    // Test a post that contains code blocks to verify syntax highlighting
    await page.goto('/2024/04/a-no-nonsense-guide-to-setting-up-python-environments/');
    await takeFullPageScreenshot(page, 'post-with-code');
    await checkAccessibility(page);
  });

  test('standard post', async ({ page }) => {
    // Test a standard text-heavy post
    await page.goto('/2023/03/the-return/');
    await takeFullPageScreenshot(page, 'post-standard');
    await checkAccessibility(page);
  });
});

test.describe('Archive', () => {
  test('visual appearance', async ({ page }) => {
    await page.goto('/archive/');
    await takeViewportScreenshot(page, 'archive');
    await checkAccessibility(page);
  });
});

test.describe('Tags', () => {
  test('tags index page', async ({ page }) => {
    await page.goto('/tags/');
    await takeViewportScreenshot(page, 'tags-index');
    await checkAccessibility(page);
  });

  test('individual tag page', async ({ page }) => {
    // Test a tag page with multiple posts
    await page.goto('/tag/ai/');
    await takeViewportScreenshot(page, 'tag-ai');
    await checkAccessibility(page);
  });
});

test.describe('Visual Fixture', () => {
  // _visual/styleguide.md holds one of each content element and is built
  // only by the test server. It stands in for real content pages, whose
  // copy changes would otherwise churn full-page baselines.
  test('visual appearance', async ({ page }) => {
    await page.goto('/visual-fixture/');
    await takeFullPageScreenshot(page, 'visual-fixture');
    // The footnote backlink arrows are styled without an underline, which
    // axe reports as link-in-text-block. No other test loads a page with
    // footnotes, so this is a known open finding in the site CSS rather
    // than something the fixture introduced.
    await checkAccessibility(page, ['.reversefootnote']);
  });
});

// About and Linkfarm are edited often, so they get accessibility checks
// only; the Visual Fixture page covers their styles.
test.describe('About', () => {
  test('accessibility', async ({ page }) => {
    await page.goto('/about/');
    await checkAccessibility(page);
  });
});

test.describe('Linkfarm', () => {
  test('accessibility', async ({ page }) => {
    await page.goto('/linkfarm/');
    await checkAccessibility(page);
  });
});

test.describe('404 Page', () => {
  test('visual appearance', async ({ page }) => {
    await page.goto('/404.html');
    // Lists recent posts, so viewport-only like the other listing pages
    await takeViewportScreenshot(page, '404');
    await checkAccessibility(page);
  });
});

test.describe('Mobile Navigation', () => {
  test('hamburger menu open state', async ({ page }, testInfo) => {
    if (!testInfo.project.name.includes('Mobile')) {
      test.skip();
      return;
    }
    await page.goto('/');
    await page.click('.nav-toggle-btn');
    await page.waitForSelector('.site-nav-links:popover-open',
                               { state: 'visible' });
    await takeViewportScreenshot(page, 'mobile-nav-open');
    await checkAccessibility(page);
  });
});
