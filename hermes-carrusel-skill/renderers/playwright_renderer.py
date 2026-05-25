"""
HTML to PNG Renderer using Playwright
Renders carousel slides from HTML to PNG images

Usage:
    from renderers import render_slide_to_png

    html = '<div>...</div>'
    png_bytes = await render_slide_to_png(html, aspect_ratio='4:5')
"""

import asyncio
from typing import Dict, List, Optional, Tuple
from pathlib import Path

DIMENSIONS: Dict[str, Tuple[int, int]] = {
    "1:1": (1080, 1080),
    "4:5": (1080, 1350),
    "9:16": (1080, 1920),
}


def wrap_html(body_html: str, aspect_ratio: str = "4:5") -> str:
    """
    Wraps body-level HTML in a complete HTML document

    Args:
        body_html: Body-level HTML (no <html>, <head>, <body> tags)
        aspect_ratio: One of '1:1', '4:5', '9:16'

    Returns:
        Complete HTML document
    """
    width, height = DIMENSIONS.get(aspect_ratio, (1080, 1350))

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Carousel Slide</title>
  <style>
    * {{
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }}

    html, body {{
      width: {width}px;
      height: {height}px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      overflow: hidden;
    }}

    /* Google Fonts auto-loading */
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@400;500;600;700&family=Poppins:wght@400;600;700&family=Space+Grotesk:wght@400;700&family=IBM+Plex+Mono:wght@400;600&family=Fredoka:wght@400;600&family=Syne:wght@400;700&family=EB+Garamond:wght@400;500;700&display=swap');
  </style>
</head>
<body>
  {body_html}
</body>
</html>"""


async def render_slide_to_png(
    body_html: str,
    aspect_ratio: str = "4:5",
    use_browser: bool = True,
) -> bytes:
    """
    Renders HTML to PNG using Playwright

    Args:
        body_html: Body-level HTML
        aspect_ratio: One of '1:1', '4:5', '9:16'
        use_browser: If True, use Playwright. If False, return wrapped HTML

    Returns:
        PNG image as bytes

    Raises:
        ImportError: If Playwright not installed and use_browser=True
    """
    wrapped_html = wrap_html(body_html, aspect_ratio)

    if not use_browser:
        # Fallback: return wrapped HTML as UTF-8 bytes
        # Caller can render later or with other tools
        return wrapped_html.encode('utf-8')

    try:
        from playwright.async_api import async_playwright
    except ImportError:
        print("⚠️  Playwright not installed. Install with: pip install playwright")
        print("   Returning wrapped HTML instead. You can render it later.")
        return wrapped_html.encode('utf-8')

    width, height = DIMENSIONS.get(aspect_ratio, (1080, 1350))

    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            args=['--no-sandbox', '--disable-setuid-sandbox']
        )

        page = await browser.new_page(
            viewport={"width": width, "height": height}
        )

        try:
            await page.set_content(wrapped_html, wait_until='networkidle')
            screenshot = await page.screenshot(type='png')
            return screenshot
        finally:
            await browser.close()


async def render_slides_to_png(
    slides: List[Dict[str, str]],
    aspect_ratio: str = "4:5",
    use_browser: bool = True,
) -> List[bytes]:
    """
    Batch render multiple slides to PNG

    Args:
        slides: List of dicts with 'html' key
        aspect_ratio: One of '1:1', '4:5', '9:16'
        use_browser: If True, use Playwright

    Returns:
        List of PNG images as bytes
    """
    return await asyncio.gather(
        *[render_slide_to_png(slide.get('html', ''), aspect_ratio, use_browser)
          for slide in slides]
    )


def render_slide_to_png_sync(
    body_html: str,
    aspect_ratio: str = "4:5",
) -> bytes:
    """
    Synchronous wrapper for render_slide_to_png
    Use this if you're not in an async context

    Args:
        body_html: Body-level HTML
        aspect_ratio: One of '1:1', '4:5', '9:16'

    Returns:
        PNG image as bytes
    """
    try:
        loop = asyncio.get_event_loop()
    except RuntimeError:
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)

    return loop.run_until_complete(
        render_slide_to_png(body_html, aspect_ratio, use_browser=True)
    )


__all__ = [
    "render_slide_to_png",
    "render_slides_to_png",
    "render_slide_to_png_sync",
    "wrap_html",
    "DIMENSIONS",
]
