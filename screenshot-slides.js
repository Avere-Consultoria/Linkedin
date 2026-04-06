/**
 * screenshot-slides.js
 * Usage: node screenshot-slides.js <path-to-html>
 * Captures each .slide element as a 1080x1080 PNG in a slides-png/ folder
 * next to the HTML file.
 */

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const htmlArg = process.argv[2];
if (!htmlArg) {
  console.error('Usage: node screenshot-slides.js <path-to-html>');
  process.exit(1);
}

const HTML_FILE = path.resolve(htmlArg);
const OUTPUT_DIR = path.join(path.dirname(HTML_FILE), 'slides-png');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.setViewportSize({ width: 1080, height: 1080 });
  await page.goto('file:///' + HTML_FILE.replace(/\\/g, '/'));

  // Wait for fonts and images to load
  await page.waitForTimeout(2000);

  const slides = await page.$$('.slide');
  console.log(`Found ${slides.length} slides`);

  for (let i = 0; i < slides.length; i++) {
    const num = String(i + 1).padStart(2, '0');
    const filename = path.join(OUTPUT_DIR, `slide-${num}.png`);
    await slides[i].screenshot({ path: filename });
    console.log(`✓ slide-${num}.png`);
  }

  await browser.close();
  console.log(`\nDone! ${slides.length} PNGs saved to:\n${OUTPUT_DIR}`);
})();
