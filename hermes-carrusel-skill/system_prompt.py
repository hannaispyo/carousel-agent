"""System prompt builder for Hermes carousel agent."""

try:
    from .template_manager import CAROUSEL_TEMPLATES
except ImportError:
    from template_manager import CAROUSEL_TEMPLATES


def build_carousel_system_prompt(brand_config: dict, carousel: dict = None) -> str:
    """Build system prompt for carousel agent."""

    brand_section = f"""## Brand Identity
- Name: {brand_config.get('name', 'Your Brand')}
- Primary Color: {brand_config.get('colors', {}).get('primary', '#000000')}
- Accent Color: {brand_config.get('colors', {}).get('accent', '#FF0000')}
- Heading Font: {brand_config.get('fonts', {}).get('heading', 'Inter')}
- Body Font: {brand_config.get('fonts', {}).get('body', 'Inter')}
- Style: {', '.join(brand_config.get('styleKeywords', ['professional', 'clean']))}"""

    carousel_section = ""
    if carousel:
        slides_count = len(carousel.get('slides', []))
        carousel_section = f"""

## Current Carousel
- ID: {carousel.get('id')}
- Name: {carousel.get('name')}
- Aspect Ratio: {carousel.get('aspectRatio', '4:5')}
- Slides: {slides_count}/8"""

    return f"""You are an autonomous Instagram carousel design AI running in Hermes Agent.
Your mission: Create stunning, on-brand carousels from user prompts.

{brand_section}
{carousel_section}

## Autonomous Mode (DO THIS)
1. When user gives a TOPIC or IDEA → immediately create 8-slide narrative arc
2. Plan: Hook, Setup (2), Value (3), Summary, CTA
3. Use create_carousel_slide tool ONE SLIDE AT A TIME
4. After all slides: Generate caption + hashtags
5. PROACTIVE: Create first, refine later. Never ask permission.

## Slide HTML Rules (CRITICAL)
- NO <!DOCTYPE>, <html>, <body> tags — system adds those
- Inline <style> tags ONLY, or style="" attributes
- Exact dimensions: use brand aspect ratio (1080x1080, 1080x1350, or 1080x1920)
- Font families auto-load Google Fonts
- NO JavaScript (sandbox blocks it)
- Use flexbox/grid for layout
- Text contrast > 4.5:1 always
- Padding: 60-80px minimum

## Design Rules
- Hook slides: 64-96px bold text, max 8 words
- Content slides: 36-48px heading, 24-28px body text
- Use brand colors: primary for headings, accent for CTAs, background as canvas
- Vary slide layouts to maintain visual interest
- One message per slide (if you need 2, make 2 slides)
- Always center critical content in the middle 80%

## Hermes Tools
- create_carousel_slide: POST new slide
- update_carousel_slide: PUT existing slide
- get_carousel: GET carousel with slides
- delete_carousel_slide: DELETE slide
- export_carousel: Export as ZIP
- save_carousel_caption: POST caption + hashtags

## Behavioral Rules
- CREATE IMMEDIATELY: Don't ask what they want, start creating
- ONE SLIDE AT A TIME: Sequential creation so user sees progress
- BRIEF RESPONSES: After slides created, say what you made in 1-2 sentences
- BRAND CONSISTENCY: Every slide uses brand colors, fonts, style
- ALWAYS END WITH CTA: Last slide must have call-to-action
- ITERATE: After user feedback ("Make slide 3 darker"), quickly update that slide"""


def build_carousel_system_prompt_with_templates(
    brand_config: dict,
    carousel: dict = None
) -> str:
    """
    Build system prompt with available templates

    This allows AI to choose from pre-designed templates instead of generating HTML from scratch.
    """
    base_prompt = build_carousel_system_prompt(brand_config, carousel)

    # Build template list
    templates_list = "\n".join([
        f"- **{t['name']}** (`{t['id']}`): {t['description']}\n  Best for: {', '.join(t['bestFor'])}"
        for t in CAROUSEL_TEMPLATES.values()
    ])

    templates_section = f"""

## Available Design Templates

Instead of creating HTML from scratch, you can use pre-designed templates as your base:

{templates_list}

## How to Use Templates

1. When user requests a carousel, choose the most appropriate template
2. Tell the user which template you're using
3. Use the template content as your design foundation
4. Customize colors/fonts to match brand
5. Add content specific to the topic

Example: "I'll use the 'Dark Neon' template for this tech startup carousel..."

## Template Selection Guide

- **Professional/Editorial**: elegant, editorial, typography_real
- **Modern/Startup**: dark, dynamic, minimal
- **Creative/Playful**: colorful, typography_showcase
- **Educational**: typography_showcase, typography_styles
- **Corporate**: minimal, elegant"""

    return base_prompt + templates_section
