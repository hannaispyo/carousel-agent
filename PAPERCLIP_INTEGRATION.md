# Carrusel Skill - Paperclip Integration Guide

**Complete guide to integrating carrusel-skill into your Paperclip instance**

---

## Overview

Carrusel Skill is a native Paperclip plugin that provides:

- ✅ **8-slide carousel generation** — AI creates narratives automatically
- ✅ **9 professional templates** — No design skills needed
- ✅ **Local PNG rendering** — Playwright-based, no external API
- ✅ **MCP tools** — Ready for Paperclip agents and tools
- ✅ **Full database integration** — Stores everything in Paperclip DB

---

## Installation

### Step 1: Install Package

```bash
cd your-paperclip-project

npm install carrusel-skill
```

### Step 2: Register Plugin

In your **src/plugins.ts** or **src/index.ts**:

```typescript
import { setupCarouselSkill } from 'carrusel-skill/paperclip-integration';

// Initialize Paperclip
const paperclip = new Paperclip({
  database: myDatabase,
  // ... other config
});

// Register carousel skill
const carouselSkill = setupCarouselSkill(paperclip.db);
paperclip.registerPlugin(carouselSkill);

// Register tools for agents
for (const [toolName, toolDef] of Object.entries(carouselSkill.tools)) {
  paperclip.registerTool({
    name: toolName,
    ...toolDef,
  });
}

export { paperclip };
```

### Step 3: Configure Agent

In your **agent system prompt** or config:

```typescript
const systemPrompt = carouselSkill.getSystemPrompt(brandConfig);

const agent = paperclip.createAgent({
  systemPrompt,
  tools: carouselSkill.tools,
  model: 'gpt-4-turbo',
});
```

### Step 4: Test Integration

```bash
node examples/paperclip-demo.js
```

You should see:
```
✅ Carousel created: carousel-1
✅ Slide 1/8: Hook - Eye-catching title
✅ Slide 2/8: Problem statement
...
✅ Integration Demo Complete!
```

---

## Usage in Agents

### Example 1: Simple Carousel

```typescript
// User says: "Create a carousel about AI trends"

const agent = paperclip.agents.get('carousel-agent');
const result = await agent.run({
  systemPrompt: carouselSkill.getSystemPrompt(brandConfig),
  userMessage: "Create a carousel about AI trends",
  tools: carouselSkill.tools,
});

// Agent automatically:
// 1. Creates carousel
// 2. Selects template (dark for tech)
// 3. Generates 8 slides
// 4. Exports as PNG
```

### Example 2: Using Templates

```typescript
// Get available templates
const templates = carouselSkill.listTemplates();
// [
//   { id: 'elegant', name: 'Elegant Typography', ... },
//   { id: 'dark', name: 'Dark Neon', ... },
//   ...
// ]

// AI can choose template based on topic
const darkTemplate = carouselSkill.getTemplate('dark');
console.log(darkTemplate.bestFor); // ['Tech', 'Startup', 'Gaming']
```

### Example 3: Manual Slide Creation

```typescript
// Create carousel
const carousel = await carouselSkill.createCarousel({
  name: 'Q4 2026 Roadmap',
  aspectRatio: '4:5',
  brand: BRAND_CONFIG,
});

// Add slides manually
await carouselSkill.createSlide(carousel.id, {
  html: `<div style="padding:60px;">
    <h1 style="font-size:64px;">Q4 Roadmap</h1>
  </div>`,
  notes: 'Hook slide',
  renderToPNG: true, // Optional: render to PNG
});

// Export
const result = await carouselSkill.exportCarousel(carousel.id);
// result.slides = [{ name: 'slide-1.png', imageBuffer: ... }, ...]
```

---

## API Reference

### PaperclipCarouselPlugin

```typescript
class PaperclipCarouselPlugin {
  // Carousel operations
  createCarousel(input: CreateCarouselInput): Promise<Carousel>
  getCarousel(id: string): Promise<Carousel | null>
  listCarousels(): Promise<Carousel[]>
  deleteCarousel(id: string): Promise<void>

  // Slide operations
  createSlide(carouselId: string, input: CreateSlideInput): Promise<SlideWithImage>
  updateSlide(carouselId: string, slideId: string, input: CreateSlideInput): Promise<SlideWithImage | null>
  exportCarousel(carouselId: string): Promise<{ slides: [...], count: number }>

  // Template API
  getTemplates(): Record<string, CarouselTemplate>
  getTemplate(templateId: string): CarouselTemplate | null
  getTemplateContent(templateId: string): string
  getSystemPrompt(brand: BrandConfig, carousel?: Carousel): string
}
```

### Available Tools

```typescript
// Tools automatically registered with Paperclip:

carouselSkill.tools = {
  create_carousel: { ... },           // Create new carousel
  create_carousel_slide: { ... },     // Add slide
  update_carousel_slide: { ... },     // Update slide
  get_carousel: { ... },              // Get carousel with slides
  export_carousel: { ... },           // Export as PNG
  list_templates: { ... },            // List all templates
  get_template: { ... },              // Get template by ID
  get_template_content: { ... },      // Get template HTML
}
```

---

## System Prompt

The skill auto-generates a system prompt for agents:

```typescript
const prompt = carouselSkill.getSystemPrompt(BRAND_CONFIG);
// Includes:
// - Brand identity (colors, fonts, style)
// - All 9 available templates
// - Template selection guide
// - Slide creation rules
// - 8-slide narrative structure
// - HTML/CSS requirements
// - API tool documentation
```

---

## Templates

### Available (9 total)

| ID | Name | Best For | Vibe |
|----|------|----------|------|
| `elegant` | Elegant Typography | Portfolio, Editorial | Sophisticated |
| `dark` | Dark Neon | Tech, Startup | Futuristic |
| `colorful` | Colorful Playful | SaaS, Education | Fun |
| `editorial` | Editorial Artistic | Magazine, Design | Artistic |
| `minimal` | Ultra Minimal | Corporate, B2B | Clean |
| `dynamic` | Dynamic Animated | Narrative, Story | Motion |
| `typography_real` | Typography Real | Education | Educational |
| `typography_showcase` | Typography Showcase | Font Catalog | Catalog |
| `typography_styles` | Typography Styles | Documentation | System |

### Customizing Templates

```typescript
const customHTML = carouselSkill.customize Template(
  'dark',
  { primary: '#YOUR_COLOR', accent: '#YOUR_ACCENT' },
  { heading: 'Your Font', body: 'Your Font' }
);
```

---

## PNG Rendering

### Optional: Enable Playwright

For automatic PNG rendering (requires `playwright`):

```bash
npm install playwright
```

Then:

```typescript
const slide = await carouselSkill.createSlide(carouselId, {
  html: '<div>...</div>',
  renderToPNG: true, // Will render to PNG automatically
});

slide.imageDataUrl; // data:image/png;base64,...
```

### Without Playwright

If Playwright isn't installed:
- HTML is stored in database
- PNG rendering available via client-side (html2canvas)
- Can be rendered later with external tool

---

## Database Schema

### Carousels Table

```typescript
{
  id: string;
  name: string;
  aspectRatio: '1:1' | '4:5' | '9:16';
  slides: Slide[];
  brand?: BrandConfig;
  caption?: string;
  hashtags?: string[];
  createdAt: string;
  updatedAt: string;
}
```

### Slides Table

```typescript
{
  id: string;
  carouselId: string;
  html: string;           // Body-level HTML
  order: number;
  notes?: string;
  imageDataUrl?: string;  // Optional: base64 PNG
  createdAt: string;
  updatedAt: string;
}
```

---

## Example: Full AI Agent

```typescript
// In your Paperclip agent
async function carouselAgent(userMessage: string) {
  const plugin = paperclip.plugins.get('carrusel-skill');
  
  // Get system prompt with templates
  const systemPrompt = plugin.getSystemPrompt(brandConfig);

  // Run AI with carousel tools
  const response = await aiModel.complete({
    systemPrompt,
    userMessage,
    tools: plugin.tools,
  });

  // Response will use tools like:
  // 1. create_carousel("My Carousel", "4:5")
  // 2. create_carousel_slide(carouselId, html, notes)
  // 3. (repeat 8x)
  // 4. export_carousel(carouselId)

  return response;
}

// Usage:
const result = await carouselAgent(
  "Create a carousel about sustainable fashion trends"
);
```

---

## Troubleshooting

### Issue: Module not found

```
Error: Cannot find module 'carrusel-skill'
```

**Solution:** Make sure it's installed:
```bash
npm install carrusel-skill
```

### Issue: Plugin not registered

```
Error: Tool 'create_carousel' not found
```

**Solution:** Register the plugin in your main file:
```typescript
const carouselSkill = setupCarouselSkill(paperclip.db);
paperclip.registerPlugin(carouselSkill);
```

### Issue: Playwright not available

```
Warning: Playwright not installed. Returning HTML wrapper.
```

**Solution:** Install Playwright for PNG rendering:
```bash
npm install playwright
```

Or ignore this warning if you don't need PNG rendering.

---

## Performance Tips

### 1. Template Caching

Templates are loaded once and cached:
```typescript
const template = plugin.getTemplate('dark');
// Subsequent calls use cache, no file I/O
```

### 2. Parallel Slide Creation

Create multiple slides in parallel:
```typescript
await Promise.all([
  plugin.createSlide(carouselId, { html: slide1, ... }),
  plugin.createSlide(carouselId, { html: slide2, ... }),
  plugin.createSlide(carouselId, { html: slide3, ... }),
]);
```

### 3. Lazy PNG Rendering

Don't render to PNG until export:
```typescript
// Fast: just store HTML
await plugin.createSlide(carouselId, {
  html, 
  renderToPNG: false
});

// Later: render on export
const { slides } = await plugin.exportCarousel(carouselId);
```

---

## Next Steps

1. ✅ **Install** — `npm install carrusel-skill`
2. ✅ **Register** — Add to plugins.ts
3. ✅ **Test** — Run `node examples/paperclip-demo.js`
4. ✅ **Integrate** — Add tools to your agents
5. ✅ **Deploy** — Include in your Paperclip build

---

## Support

- **Docs**: `/docs/TEMPLATES_GUIDE.md` - Template reference
- **Demo**: `examples/paperclip-demo.js` - Working example
- **Tests**: `src/paperclip-carousel-plugin.test.ts` - Test suite
- **Architecture**: `/ARCHITECTURE.md` - How it all works

---

**🚀 Ready to create beautiful carousels in Paperclip!**
