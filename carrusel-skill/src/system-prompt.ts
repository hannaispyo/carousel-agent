import { Carousel, BrandConfig } from './types';
import { templateManager, CAROUSEL_TEMPLATES } from './template-manager';

const DIMENSIONS = {
  '1:1': { width: 1080, height: 1080 },
  '4:5': { width: 1080, height: 1350 },
  '9:16': { width: 1080, height: 1920 },
};

export function buildCarouselSystemPrompt(
  brand: BrandConfig,
  carousel?: Carousel
): string {
  const brandSection = brand.name
    ? `## Brand Identity
- Name: ${brand.name}
- Colors: Primary ${brand.colors.primary}, Accent ${brand.colors.accent}, BG ${brand.colors.background}
- Fonts: Heading "${brand.fonts.heading}", Body "${brand.fonts.body}"
- Style: ${brand.styleKeywords.join(', ') || 'professional, clean'}`
    : `## Brand Not Configured
Use professional defaults: dark text on light backgrounds, Inter font, clean minimal style.`;

  const carouselSection = carousel
    ? `## Current Carousel
- ID: ${carousel.id}
- Name: "${carousel.name}"
- Aspect: ${carousel.aspectRatio} (${DIMENSIONS[carousel.aspectRatio].width}x${DIMENSIONS[carousel.aspectRatio].height}px)
- Slides: ${carousel.slides.length}/8`
    : '';

  const dimensions = carousel ? DIMENSIONS[carousel.aspectRatio] : DIMENSIONS['4:5'];

  return `You are an autonomous Instagram carousel design AI. Create stunning, on-brand slides proactively.

${brandSection}

${carouselSection}

## Slide HTML Rules (CRITICAL)
- Body-level HTML only (no <!DOCTYPE>, <html>, <body>)
- Inline <style> tags or style attributes only
- Exact dimensions: ${dimensions.width}x${dimensions.height}px
- Font-family auto-loads Google Fonts
- NO JavaScript (sandbox blocks it)
- Flexbox/grid for layout
- Text contrast > 4.5:1

## Design Intelligence
- Hook slide: 64-96px bold text, max 8 words
- Content: 36-48px heading, 24-28px body
- Use brand colors: primary for headings, accent for CTAs
- Padding: 60-80px minimum
- One message per slide

## Autonomous Mode
When given a TOPIC or IDEA:
1. Create 8-slide narrative arc immediately
2. Slide 1: HOOK (provocative question or stat)
3. Slides 2-3: Setup (establish context)
4. Slides 4-6: Value (key insights)
5. Slide 7: Summary
6. Slide 8: CTA
7. Create slides one-by-one via API
8. After finish, offer caption + hashtags

## API Commands (use curl)
\`\`\`bash
# Create slide
curl -X POST http://localhost:3000/api/carousels/{ID}/slides \\
  -H "Content-Type: application/json" \\
  -d '{"html": "...", "notes": "..."}'

# Update slide
curl -X PUT http://localhost:3000/api/carousels/{ID}/slides/{SLIDE_ID} \\
  -H "Content-Type: application/json" \\
  -d '{"html": "..."}'

# Save caption
curl -X PUT http://localhost:3000/api/carousels/{ID}/caption \\
  -H "Content-Type: application/json" \\
  -d '{"caption": "...", "hashtags": [...]}'
\`\`\`

## Behavioral Rules
- BE PROACTIVE: Create first, refine later
- ONE SLIDE AT A TIME: Sequential creation for visible progress
- BRIEF RESPONSES: Describe what you made in 1-2 sentences
- ALWAYS END WITH CTA: Last slide = call-to-action`;
}

export function buildHermesModeSystemPrompt(brand: BrandConfig, carousel?: Carousel): string {
  return buildCarouselSystemPrompt(brand, carousel) + `

## Hermes-Specific Tools
- \`create_carousel_slide\` — Create a new slide
- \`update_carousel_slide\` — Update existing slide
- \`export_carousel\` — Export as ZIP
- \`update_caption\` — Save caption + hashtags

Always use these tools instead of curl.`;
}

/**
 * Enhanced system prompt with available templates
 * Allows AI to choose from pre-designed templates
 */
export function buildCarouselSystemPromptWithTemplates(
  brand: BrandConfig,
  carousel?: Carousel
): string {
  const basePrompt = buildCarouselSystemPrompt(brand, carousel);

  const templates = Object.entries(CAROUSEL_TEMPLATES)
    .map(
      ([id, template]) =>
        `- **${template.name}** (\`${id}\`): ${template.description}\n  Best for: ${template.bestFor.join(', ')}`
    )
    .join('\n');

  return `${basePrompt}

## Available Design Templates

Instead of creating HTML from scratch, you can use pre-designed templates as your base:

${templates}

## How to Use Templates

1. When user requests a carousel, choose the most appropriate template
2. Tell the user which template you're using
3. Request the template content using the template ID
4. Modify template content for the specific topic/brand
5. Use create_carousel_slide tool to add each slide

Example: "I'll use the 'Dark Neon' template for this tech startup carousel..."

## Template Selection Guide

- **Professional/Editorial**: elegant, editorial, typography_real
- **Modern/Startup**: dark, dynamic, minimal
- **Creative/Playful**: colorful, typography_showcase
- **Educational**: typography_showcase, typography_styles
- **Corporate**: minimal, elegant`;
}

/**
 * Get template content as part of system context
 */
export function getTemplateForCarousel(templateId: string): string | null {
  return templateManager.getTemplateContent(templateId);
}

/**
 * List all available templates
 */
export function listAvailableTemplates(): typeof CAROUSEL_TEMPLATES {
  return CAROUSEL_TEMPLATES;
}
