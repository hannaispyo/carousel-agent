# Carousel Skill Technical Reference

## Core Library (carrusel-skill)

TypeScript library that wraps the Open Carrusel API.

### Types

- `AspectRatio`: "1:1" | "4:5" | "9:16"
- `BrandConfig`: Brand identity with colors, fonts, style keywords
- `Carousel`: Container with slides, metadata, caption
- `Slide`: Individual slide with HTML, notes, order

### CarouselAPI Class

```typescript
const api = new CarouselAPI('http://localhost:3000');

// Create carousel
const carousel = await api.createCarousel('Q1 Campaign', '4:5');

// Create slide
const slide = await api.createSlide(carousel.id, '<div>...</div>', 'notes');

// Export
const result = await api.exportCarousel(carousel.id);
```

### HTML Utilities

- `wrapSlideHtml(bodyHtml, aspectRatio)`: Wraps body HTML with full document
- `validateSlideHtml(html, aspectRatio)`: Validates for security
- `extractFontFamilies(html)`: Extracts font names for Google Fonts

## System Prompt

Generated dynamically with brand context. Instructs AI to:

1. Create 8-slide narrative arc
2. Use body-level HTML only (no <!DOCTYPE>)
3. Follow design rules (contrast, padding, layout)
4. Iterate on user feedback
5. End with CTA

## Autonomous Mode

When activated, the agent creates all 8 slides without waiting for confirmation, then generates caption + hashtags.
