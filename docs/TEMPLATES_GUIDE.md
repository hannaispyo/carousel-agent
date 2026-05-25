# Carousel Templates - Complete Guide

**11 pre-designed carousel templates** ready to use as design bases.

---

## What Are Templates?

Templates are **production-ready HTML/CSS designs** that you can use instead of generating slides from scratch. Each template:

- ✅ Has proven typography and layout
- ✅ Includes responsive design
- ✅ Supports brand customization (colors, fonts)
- ✅ Ready for immediate use
- ✅ Professional quality

---

## Available Templates (9)

### Visual Design Templates (6)

#### 1. **Elegant Typography** (`elegant`)
**Sophisticated with luxury typography**

- **Use for:** Portfolios, editorial content, luxury brands, professional presentations
- **Colors:** White, black, grays
- **Fonts:** Playfair Display (serif) + Inter (sans)
- **Vibe:** Premium, editorial, sophisticated
- **Best Cases:** Fashion, design portfolios, high-end services

```typescript
templateManager.getTemplate('elegant')
// Returns template object with styles, colors, fonts
```

---

#### 2. **Dark Neon** (`dark`)
**Futuristic and energetic with glow effects**

- **Use for:** Tech, startups, gaming, modern creative portfolio
- **Colors:** Dark background (#0a0e27) with neon accents (#00ff99, #ff007f, #00d9ff)
- **Fonts:** Space Grotesk + IBM Plex Mono
- **Vibe:** Tech, cutting-edge, energetic
- **Best Cases:** SaaS, tech startups, gaming, hackathons

```typescript
const template = templateManager.getTemplate('dark');
const content = templateManager.getTemplateContent('dark');
```

---

#### 3. **Colorful Playful** (`colorful`)
**Vibrant and accessible with animated gradients**

- **Use for:** SaaS, education, creative marketing, playful apps
- **Colors:** 5 vibrant gradients per slide
- **Fonts:** Fredoka + Syne (both playful)
- **Vibe:** Fun, approachable, creative
- **Best Cases:** EdTech, creative apps, marketing campaigns

---

#### 4. **Editorial Artistic** (`editorial`)
**Sophisticated and asymmetric for premium content**

- **Use for:** Magazines, medias, design portfolios, luxury brands
- **Colors:** Cream background (#faf8f3) with grays and blacks
- **Fonts:** Playfair Display + EB Garamond + Inter
- **Vibe:** Artistic, editorial, sophisticated
- **Best Cases:** Publications, art, design, lifestyle

---

#### 5. **Ultra Minimal** (`minimal`)
**Pure, clean, zero distractions**

- **Use for:** Corporate, minimalist portfolios, serious startups, documentation
- **Colors:** Pure white and grayscale
- **Fonts:** Inter only
- **Vibe:** Minimal, corporate, professional
- **Best Cases:** Finance, corporate, B2B, minimalist brands

---

#### 6. **Dynamic Animated** (`dynamic`)
**Movement as narrative with transitions**

- **Use for:** Interactive stories, narrative-driven content, dynamic presentations
- **Colors:** Dark with white, red, and blue accents
- **Fonts:** Poppins + Inter
- **Vibe:** Dynamic, narrative, animated
- **Best Cases:** Storytelling, tutorials, case studies

---

### Typography-Focused Templates (3)

#### 7. **Typography Real** (`typography_real`)
**Deep dive into real-world typography**

- **Use for:** Typography education, font analysis, design education
- **Colors:** White, black, rust (#cc5500)
- **Fonts:** Playfair Display + Inter
- **Vibe:** Educational, analytical
- **Best Cases:** Design courses, font studies, articles

---

#### 8. **Typography Showcase** (`typography_showcase`)
**Catalog of fonts and typographic styles**

- **Use for:** Font catalogs, design system documentation, typography demos
- **Colors:** White, black, blue
- **Fonts:** Multiple (designed to showcase variety)
- **Vibe:** Demonstrative, catalog-like
- **Best Cases:** Font showcases, design systems, catalogs

---

#### 9. **Typography Styles** (`typography_styles`)
**System of typographic hierarchy and styles**

- **Use for:** Design system documentation, typography guidelines, style guides
- **Colors:** White, black, blue
- **Fonts:** Inter + Playfair Display
- **Vibe:** Systematic, documented
- **Best Cases:** Design guides, documentation, specifications

---

## How to Use Templates

### In Your Code

#### TypeScript (Core Library)

```typescript
import { templateManager, TemplateManager, CAROUSEL_TEMPLATES } from 'carrusel-skill';

// Get list of all templates
const templates = templateManager.listTemplates();
console.log(templates);
// Output: Array of 9 CarouselTemplate objects

// Get specific template info
const template = templateManager.getTemplate('elegant');
console.log(template.name);        // "Elegant Typography"
console.log(template.description); // "Sofisticata con..."
console.log(template.colors);      // ['#ffffff', '#000000', '#999999']
console.log(template.fonts);       // ['Playfair Display', 'Inter']

// Get HTML content
const htmlContent = templateManager.getTemplateContent('elegant');
// Returns full HTML file as string

// Extract just the body content (for slides)
const bodyOnly = templateManager.extractBodyContent('elegant');
// Returns HTML without <html>, <head>, <body> tags - ready for carousel slides

// Get templates by use case
const forTech = templateManager.getTemplatesByUseCase('tech');
// Returns: [dark, dynamic, minimal]

const forEducation = templateManager.getTemplatesByUseCase('education');
// Returns: [colorful, typography_real, typography_showcase]
```

#### Python (Hermes)

```python
from hermes_carrusel_skill.carousel_agent import CarouselAgent
from carrusel_skill import CAROUSEL_TEMPLATES, templateManager

# List all templates
templates = list(CAROUSEL_TEMPLATES.keys())
print(templates)
# Output: ['elegant', 'dark', 'colorful', 'editorial', 'minimal', ...]

# Get template info
template = CAROUSEL_TEMPLATES['elegant']
print(template['name'])
print(template['description'])
print(template['colors'])

# Get template content (if wrapper exists)
# content = get_template_content('elegant')
```

#### Paperclip (MCP)

```typescript
import { CarouselPlugin, createCarouselTools } from 'paperclip-plugin-carrusel';
import { CAROUSEL_TEMPLATES, templateManager } from 'carrusel-skill';

// List templates in system prompt
const systemPrompt = `
Available templates:
${Object.entries(CAROUSEL_TEMPLATES)
  .map(([id, t]) => `- ${t.name} (${id}): ${t.description}`)
  .join('\n')}

When the user requests a carousel, choose the most appropriate template.
`;

// AI can then request template content and use it as base
```

---

## Template Selection Guide

### By Industry

| Industry | Templates |
|----------|-----------|
| **Tech/Startup** | dark, dynamic, minimal |
| **Creative/Design** | editorial, dynamic, elegant |
| **Education** | colorful, typography_real, typography_showcase |
| **Fashion/Luxury** | elegant, editorial, colorful |
| **Corporate/Finance** | minimal, elegant, typography_styles |
| **SaaS/App** | dark, colorful, minimal |
| **Portfolio** | elegant, editorial, dark |

### By Vibe

| Vibe | Template |
|------|----------|
| Professional | elegant, minimal, editorial |
| Modern/Tech | dark, dynamic, minimal |
| Fun/Playful | colorful, dynamic |
| Minimal | minimal, elegant |
| Artistic | editorial, dynamic |
| Educational | typography_showcase, typography_styles |

---

## System Prompt Integration

When using with AI agents (Hermes/Paperclip), use the enhanced prompt:

```typescript
import { buildCarouselSystemPromptWithTemplates } from 'carrusel-skill';

const prompt = buildCarouselSystemPromptWithTemplates(brandConfig, carousel);
// AI can now see available templates and choose the best one
```

The prompt will include:
- All 9 template names and descriptions
- Best use cases for each template
- Instructions on how to use templates
- Selection guide by industry/purpose

---

## Customizing Templates

### Change Colors

```typescript
const customized = templateManager.customizeTemplate(
  'elegant',
  {
    primary: '#2563EB',    // Your brand primary
    accent: '#DC2626',     // Your brand accent
    secondary: '#FFFFFF'
  },
  {
    heading: 'Poppins',    // Your brand fonts
    body: 'Inter'
  }
);
// Returns customized HTML
```

### Modify Content

Extract the template and modify specific sections:

```typescript
let html = templateManager.extractBodyContent('dark');

// Replace text/colors/fonts as needed
html = html.replace('Default Title', 'Your Title');
html = html.replace('#00ff99', '#your-brand-color');

// Use modified HTML in carousel slide
api.createSlide(carouselId, html);
```

---

## Complete Workflow Example

### Scenario: Create a startup carousel

```typescript
import { templateManager, CarouselAPI } from 'carrusel-skill';

// Step 1: Choose template (AI would do this automatically)
const templateId = 'dark';  // Dark Neon - perfect for tech startup
const template = templateManager.getTemplate(templateId);
console.log(`Using template: ${template.name}`);

// Step 2: Get template content
const templateContent = templateManager.getTemplateContent(templateId);
const bodyContent = templateManager.extractBodyContent(templateId);

// Step 3: Create carousel
const api = new CarouselAPI('http://localhost:3000');
const carousel = await api.createCarousel('Tech Startup 2026', '4:5');

// Step 4: Create slides from template
// Slide 1: Hook
const slide1Html = bodyContent
  .replace('{{title}}', 'The Future of AI')
  .replace('{{color}}', '#00ff99');
await api.createSlide(carousel.id, slide1Html);

// Slide 2: Problem
const slide2Html = bodyContent
  .replace('{{title}}', 'Current Tools Break Down')
  .replace('{{color}}', '#ff007f');
await api.createSlide(carousel.id, slide2Html);

// ... Slides 3-8 following same pattern

// Step 5: Export
const result = await api.exportCarousel(carousel.id);
console.log('Carousel exported:', result.zipUrl);
```

---

## Why Templates?

### ✅ Benefits

1. **Speed** - Start with proven design, not blank page
2. **Quality** - Professional typography and layout already built
3. **Consistency** - Same design language across carousels
4. **Accessibility** - Templates tested for contrast and readability
5. **Flexibility** - Easily customizable with your brand colors
6. **Learning** - See how professional carousels are structured

### Templates vs Custom HTML

| Aspect | Templates | Custom HTML |
|--------|-----------|------------|
| **Speed** | ⚡ Fast | 🐢 Slow |
| **Quality** | ⭐⭐⭐⭐⭐ | Depends |
| **Customization** | Flexible | Full control |
| **Learning curve** | Low | Medium |
| **Best for** | Most carousels | Complex designs |

---

## Integration Checklist

- [ ] Templates copied to `src/templates/`
- [ ] `TemplateManager` class created
- [ ] Templates exported in `index.ts`
- [ ] System prompt updated with `buildCarouselSystemPromptWithTemplates`
- [ ] AI agents can list templates
- [ ] AI agents can select templates
- [ ] Brand customization working
- [ ] Tested with Hermes
- [ ] Tested with Paperclip

---

## Template Metadata

Each template includes:

```typescript
{
  id: string;              // Unique identifier
  name: string;            // Display name
  description: string;     // What it's good for
  style: string;           // Style category
  fileName: string;        // HTML file name
  colors: string[];        // Default color palette
  fonts: string[];         // Google Fonts used
  bestFor: string[];       // Use case tags
}
```

---

## Next Steps

1. **Try templates locally:** Copy template ID and render in browser
2. **Integrate with Hermes:** Update agent to mention templates
3. **Integrate with Paperclip:** Add to system prompt
4. **Create AI workflows:** Let AI choose template based on topic
5. **Gather feedback:** Which templates get used most?

---

See also:
- `USAGE.md` - General usage
- `docs/HERMES_USAGE.md` - Hermes integration
- `docs/PAPERCLIP_USAGE.md` - Paperclip integration
- `src/template-manager.ts` - Full API reference
