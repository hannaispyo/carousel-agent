/**
 * HTML to PNG Renderer
 * Supports Playwright (recommended) or returns HTML wrapper
 *
 * Usage:
 * 1. If Playwright installed: renders HTML → PNG via browser
 * 2. Otherwise: returns wrapped HTML (render client-side or with other tools)
 */

import { AspectRatio } from '../types';

const DIMENSIONS = {
  '1:1': { width: 1080, height: 1080 },
  '4:5': { width: 1080, height: 1350 },
  '9:16': { width: 1080, height: 1920 },
};

interface RenderOptions {
  aspectRatio?: AspectRatio;
  backgroundColor?: string;
  quality?: number; // 1-100
  useBrowser?: boolean; // Try to use Playwright if available
}

/**
 * Wraps body-level HTML in a complete HTML document
 */
export function wrapHTML(bodyHTML: string, aspectRatio: AspectRatio = '4:5'): string {
  const dims = DIMENSIONS[aspectRatio];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Carousel Slide</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html, body {
      width: ${dims.width}px;
      height: ${dims.height}px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      overflow: hidden;
    }

    /* Google Fonts auto-loading */
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@400;500;600;700&family=Poppins:wght@400;600;700&family=Space+Grotesk:wght@400;700&family=IBM+Plex+Mono:wght@400;600&family=Fredoka:wght@400;600&family=Syne:wght@400;700&family=EB+Garamond:wght@400;500;700&display=swap');
  </style>
</head>
<body>
  ${bodyHTML}
</body>
</html>`;
}

/**
 * Attempts to render HTML to PNG using Playwright
 * Requires: npm install playwright
 */
async function renderWithPlaywright(
  wrappedHTML: string,
  dimensions: { width: number; height: number }
): Promise<Buffer> {
  try {
    // Dynamically import Playwright to avoid hard dependency
    const playwright = await import('playwright');
    const browser = await playwright.chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage({
      viewport: {
        width: dimensions.width,
        height: dimensions.height,
      },
    });

    await page.setContent(wrappedHTML, { waitUntil: 'networkidle' });
    const screenshot = await page.screenshot({ type: 'png' });
    await browser.close();

    return Buffer.from(screenshot);
  } catch (error) {
    throw new Error(
      `Playwright rendering failed: ${error instanceof Error ? error.message : String(error)}\n` +
      `Install Playwright for HTML rendering: npm install playwright`
    );
  }
}

/**
 * Renders HTML to PNG
 *
 * Strategy:
 * 1. If useBrowser=true and Playwright available → Use browser rendering
 * 2. Otherwise → Return wrapped HTML (caller renders client-side or offline)
 */
export async function renderSlideToPNG(
  bodyHTML: string,
  options: RenderOptions = {}
): Promise<Buffer> {
  const {
    aspectRatio = '4:5',
    useBrowser = false,
  } = options;

  const dims = DIMENSIONS[aspectRatio];
  const wrappedHTML = wrapHTML(bodyHTML, aspectRatio);

  if (useBrowser) {
    try {
      return await renderWithPlaywright(wrappedHTML, dims);
    } catch (error) {
      console.warn(`Browser rendering not available: ${error instanceof Error ? error.message : String(error)}`);
      console.info('Falling back to HTML wrapper. Install playwright for full rendering: npm install playwright');
    }
  }

  // Fallback: return wrapped HTML as UTF-8 buffer
  // Caller can render this with Playwright, html2canvas, or other tools
  return Buffer.from(wrappedHTML, 'utf-8');
}

/**
 * Batch render multiple slides to PNG
 */
export async function renderSlidesToPNG(
  slides: Array<{ html: string; notes?: string }>,
  options: RenderOptions = {}
): Promise<Buffer[]> {
  return Promise.all(
    slides.map(slide => renderSlideToPNG(slide.html, options))
  );
}

export default {
  renderSlideToPNG,
  renderSlidesToPNG,
  wrapHTML,
  DIMENSIONS,
};
