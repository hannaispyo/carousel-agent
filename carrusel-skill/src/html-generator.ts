import { AspectRatio } from './types';

const DIMENSIONS = {
  '1:1': { width: 1080, height: 1080 },
  '4:5': { width: 1080, height: 1350 },
  '9:16': { width: 1080, height: 1920 },
};

export function extractFontFamilies(html: string): string[] {
  const families = new Set<string>();
  const regex = /font-family:\s*['"]?([^;'"}\n]+?)['"]?\s*[;}"]/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const raw = match[1].trim();
    for (const part of raw.split(',')) {
      const name = part.trim().replace(/['"]/g, '');
      if (name && !['serif', 'sans-serif', 'monospace'].includes(name.toLowerCase())) {
        families.add(name);
      }
    }
  }
  return Array.from(families);
}

export function wrapSlideHtml(
  bodyHtml: string,
  aspectRatio: AspectRatio,
  options?: { googleFontsCss?: string }
): string {
  const { width, height } = DIMENSIONS[aspectRatio];
  const fontFamilies = extractFontFamilies(bodyHtml);

  let fontCss = '';
  if (options?.googleFontsCss) {
    fontCss = options.googleFontsCss;
  } else if (fontFamilies.length > 0) {
    const fontQuery = fontFamilies.join('&family=').replace(/ /g, '+');
    fontCss = `<link href="https://fonts.googleapis.com/css2?family=${fontQuery}" rel="stylesheet">`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Carousel Slide</title>
  ${fontCss}
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      width: ${width}px;
      height: ${height}px;
      font-family: system-ui, -apple-system, sans-serif;
      overflow: hidden;
    }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;
}

export function validateSlideHtml(html: string, aspectRatio: AspectRatio): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (/<script/i.test(html)) {
    errors.push('Script tags are not allowed');
  }

  if (/on\w+\s*=/i.test(html)) {
    errors.push('Event handlers (onclick, onerror, etc.) are not allowed');
  }

  if (/<link[^>]*href[^>]*>/i.test(html) && !/<link[^>]*fonts\.googleapis/i.test(html)) {
    errors.push('External stylesheets should be avoided; use inline <style> tags instead');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
