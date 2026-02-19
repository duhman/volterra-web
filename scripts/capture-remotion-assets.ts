/**
 * Screenshot capture script for Remotion video assets
 *
 * Captures screenshots of the volterra-web website for use in the Remotion showcase video.
 * Run with: npx tsx scripts/capture-remotion-assets.ts
 *
 * Prerequisites:
 * - Dev server must be running: npm run dev
 * - Playwright must be installed: npx playwright install chromium
 */

import { chromium } from "playwright";
import { mkdir } from "fs/promises";
import { existsSync } from "fs";

const BASE_URL = "http://localhost:3000";
const OUTPUT_DIR = "public/remotion";

interface ScreenshotConfig {
  name: string;
  url: string;
  selector?: string;
  fullPage?: boolean;
  waitFor?: string;
  scroll?: { x: number; y: number };
}

const screenshots: ScreenshotConfig[] = [
  {
    name: "hero.png",
    url: "/no",
    fullPage: false,
    // Capture the hero section (viewport)
  },
  {
    name: "portal-map.png",
    url: "/no/portal/facility",
    waitFor: "[data-testid='facility-map'], .maplibregl-map",
    fullPage: false,
  },
];

async function captureScreenshots() {
  console.log("Starting screenshot capture...\n");

  // Create output directory
  await mkdir(OUTPUT_DIR, { recursive: true });
  console.log(`Output directory: ${OUTPUT_DIR}\n`);

  // Launch browser
  const browser = await chromium.launch({
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 2, // High DPI for crisp images
  });

  const page = await context.newPage();

  for (const shot of screenshots) {
    try {
      console.log(`Capturing: ${shot.name}`);
      console.log(`  URL: ${shot.url}`);

      await page.goto(`${BASE_URL}${shot.url}`, {
        waitUntil: "networkidle",
        timeout: 30000,
      });

      // Wait for specific element if specified
      if (shot.waitFor) {
        console.log(`  Waiting for: ${shot.waitFor}`);
        try {
          await page.waitForSelector(shot.waitFor, { timeout: 10000 });
        } catch {
          console.log(
            `  Warning: Selector ${shot.waitFor} not found, continuing anyway`,
          );
        }
      }

      // Additional wait for animations to settle
      await page.waitForTimeout(1500);

      // Scroll if needed
      if (shot.scroll) {
        await page.evaluate(({ x, y }) => window.scrollTo(x, y), shot.scroll);
        await page.waitForTimeout(500);
      }

      // Take screenshot
      if (shot.selector) {
        const element = page.locator(shot.selector).first();
        await element.screenshot({
          path: `${OUTPUT_DIR}/${shot.name}`,
          type: "png",
        });
      } else {
        await page.screenshot({
          path: `${OUTPUT_DIR}/${shot.name}`,
          fullPage: shot.fullPage ?? false,
          type: "png",
        });
      }

      console.log(`  ✓ Saved to ${OUTPUT_DIR}/${shot.name}\n`);
    } catch (error) {
      console.error(`  ✗ Failed to capture ${shot.name}:`, error);
    }
  }

  await browser.close();

  console.log("Screenshot capture complete!");
  console.log(`\nFiles saved to ${OUTPUT_DIR}/`);

  // Verify files exist
  console.log("\nVerifying files:");
  for (const shot of screenshots) {
    const path = `${OUTPUT_DIR}/${shot.name}`;
    const exists = existsSync(path);
    console.log(`  ${exists ? "✓" : "✗"} ${shot.name}`);
  }
}

// Run the script
captureScreenshots().catch(console.error);
