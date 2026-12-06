import { defineConfig } from '@playwright/test';

// Platform-specific snapshot directory (darwin for macOS, linux for CI)
const platform = process.platform;

/**
 * Playwright configuration for visual regression testing.
 * Tests run against the local Jekyll development server.
 *
 * Snapshots are stored per-platform to allow both local (macOS) and CI (Linux)
 * testing with their own baselines.
 */
export default defineConfig({
  testDir: './e2e',

  // Tests share no state (each gets its own page and screenshot file),
  // so run them all in parallel, including tests within the spec file
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 2 : 0,

  // One worker per vCPU on the CI runner (ubuntu-latest has 4 for public
  // repos); locally, Playwright's default of half the logical cores
  workers: process.env.CI ? 4 : undefined,

  // Reporter configuration
  reporter: process.env.CI
    ? [['html', { open: 'never' }], ['github']]
    : [['html', { open: 'on-failure' }]],

  // Shared settings for all projects
  use: {
    // Base URL for the Jekyll dev server
    baseURL: 'http://localhost:4000',

    // Collect trace when retrying the failed test
    trace: 'on-first-retry',

    // Screenshot settings
    screenshot: 'only-on-failure',

    // The site gates every transition behind
    // prefers-reduced-motion: no-preference, so emulating reduce removes
    // them from the test build instead of racing them.
    reducedMotion: 'reduce',
  },

  // Configure snapshot settings (platform-specific directories)
  snapshotPathTemplate: `{testDir}/{testFileDir}/__snapshots__/${platform}/{arg}-{projectName}{ext}`,
  expect: {
    toHaveScreenshot: {
      // No differing pixels allowed. The test build's content is frozen and
      // repeated runs are pixel-identical on both platforms, so any
      // difference is a real change. If a Chromium upgrade shifts rendering,
      // regenerate the baselines rather than loosening this.
      maxDiffPixels: 0,
      // Threshold for per-pixel color difference (0-1)
      threshold: 0.2,
    },
  },

  // Projects for different viewport sizes and color schemes.
  // All use Chromium for consistency. Color scheme is set explicitly
  // so baselines are deterministic regardless of OS preference.
  projects: [
    {
      name: 'Desktop',
      use: {
        browserName: 'chromium',
        viewport: { width: 1280, height: 720 },
        colorScheme: 'dark',
      },
    },
    {
      name: 'Tablet',
      use: {
        browserName: 'chromium',
        viewport: { width: 768, height: 1024 },
        colorScheme: 'dark',
      },
    },
    {
      name: 'Mobile',
      use: {
        browserName: 'chromium',
        viewport: { width: 375, height: 667 },
        isMobile: true,
        colorScheme: 'dark',
      },
    },
    {
      name: 'Desktop-Light',
      use: {
        browserName: 'chromium',
        viewport: { width: 1280, height: 720 },
        colorScheme: 'light',
      },
    },
    {
      name: 'Tablet-Light',
      use: {
        browserName: 'chromium',
        viewport: { width: 768, height: 1024 },
        colorScheme: 'light',
      },
    },
    {
      name: 'Mobile-Light',
      use: {
        browserName: 'chromium',
        viewport: { width: 375, height: 667 },
        isMobile: true,
        colorScheme: 'light',
      },
    },
  ],

  // Run local Jekyll server before starting tests. The _config.visual.yml
  // overlay freezes the post list and build year so new posts do not change
  // any baseline.
  webServer: {
    command:
      'bundle exec jekyll serve --no-watch --config _config.yml,_config.visual.yml',
    url: 'http://localhost:4000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000, // Jekyll can take a while to build
  },
});
