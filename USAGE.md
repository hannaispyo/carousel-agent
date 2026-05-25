# Carousel Skill - Usage Guide

**Skill Name:** `carrusel-skill`

A framework-agnostic Instagram carousel design skill that generates stunning multi-slide narratives with autonomous AI agents.

---

## What is Carrusel Skill?

Carrusel Skill is a TypeScript library that powers autonomous carousel generation for Instagram. It:

- **Wraps the Open Carrusel API** - REST interface to a Next.js carousel design tool
- **Injects brand identity** - Custom colors, fonts, style keywords into every slide
- **Generates 8-slide narratives** - Hook → Setup → Value (3×) → Summary → CTA
- **Exports to PNG** - Puppeteer-powered image rendering in multiple aspect ratios
- **Works with Hermes & Paperclip** - Python and TypeScript frameworks

---

## Installation

### Core Library

```bash
cd carrusel-skill
npm install
npm run build
```

Output: `dist/` folder with compiled TypeScript.

### For Hermes (Python)

```bash
cd hermes-carrusel-skill
pip install -r requirements.txt  # curl, subprocess, json, typing (stdlib)
```

No external deps needed - uses curl via subprocess.

### For Paperclip (MCP)

```bash
cd paperclip-plugin-carrusel
npm install
npm run build
```

Output: MCP plugin ready for Paperclip integration.

---

## Skill Name Registration

When registering in your framework:

```python
# Hermes
from hermes_carrusel_skill import CAROUSEL_TOOLS
hermes.register_skill("carrusel-skill", CAROUSEL_TOOLS)

# Paperclip
from paperclip-plugin-carrusel import CarouselPlugin
paperclip.register_plugin("carrusel-skill", CarouselPlugin)
```

---

## Quick Start Examples

### 1. Create a Carousel (Core TypeScript)

```typescript
import { CarouselAPI } from 'carrusel-skill';

const api = new CarouselAPI('http://localhost:3000');

// Create carousel
const carousel = await api.createCarousel('Q1 Campaign', '4:5');
console.log(`Created: ${carousel.id}`);

// Create a slide
const slide = await api.createSlide(
  carousel.id,
  '<div style="padding: 60px; text-align: center;"><h1>Hook Text</h1></div>',
  'Slide 1: Hook'
);

// Export to PNG ZIP
const export_result = await api.exportCarousel(carousel.id);
```

### 2. Use with Hermes Agent (Python)

```python
from hermes_carrusel_skill.carousel_agent import CarouselAgent

brand_config = {
    'name': 'My Brand',
    'colors': {
        'primary': '#2563EB',
        'accent': '#DC2626',
        'secondary': '#FFFFFF',
        'background': '#FFFFFF',
        'surface': '#F3F4F6'
    },
    'fonts': {
        'heading': 'Poppins',
        'body': 'Inter'
    },
    'styleKeywords': ['modern', 'bold', 'premium']
}

agent = CarouselAgent('carousel-id-123', brand_config)

# Get system prompt for Hermes
prompt = agent.get_system_prompt()

# Run with Hermes
response = hermes.run(
    system_prompt=prompt,
    user_message="Create a carousel about sustainable fashion",
    tools=CAROUSEL_TOOLS
)
```

### 3. Use with Paperclip (MCP)

```typescript
import { CarouselPlugin, createCarouselTools } from 'paperclip-plugin-carrusel';

const plugin = new CarouselPlugin({
  carouselApiBase: process.env.CAROUSEL_API_BASE || 'http://localhost:3000',
  brandConfig: {
    name: 'My Brand',
    colors: {
      primary: '#2563EB',
      accent: '#DC2626',
      secondary: '#FFFFFF',
      background: '#FFFFFF',
      surface: '#F3F4F6'
    },
    fonts: { heading: 'Poppins', body: 'Inter' },
    styleKeywords: ['modern', 'bold', 'premium']
  }
});

// Get MCP tools
const tools = createCarouselTools(process.env.CAROUSEL_API_BASE);

// Register with Paperclip
for (const [name, tool] of Object.entries(tools)) {
  paperclip.registerMCPTool(name, tool);
}

// Now AI can use: create_carousel_slide, update_carousel_slide, etc.
```

---

## Brand Configuration

All frameworks use the same `BrandConfig` structure:

```typescript
interface BrandConfig {
  name: string;                    // "My Brand"
  colors: {
    primary: string;              // "#2563EB" - main color
    secondary: string;            // "#FFFFFF" - alt color
    accent: string;               // "#DC2626" - CTA color
    background: string;           // "#FFFFFF" - slide bg
    surface: string;              // "#F3F4F6" - card bg
  };
  fonts: {
    heading: string;              // "Poppins" (Google Fonts)
    body: string;                 // "Inter"
  };
  styleKeywords: string[];        // ["modern", "bold", "luxury"]
}
```

These values are **injected into the system prompt**, so AI knows brand voice and style.

---

## Autonomous Mode (Recommended)

Both frameworks support **autonomous carousel creation**:

1. User provides topic: *"Create a carousel about AI trends"*
2. AI generates 8-slide arc automatically:
   - Slide 1: Hook (max 8 words, 64-96px)
   - Slides 2-3: Setup (context, explanation)
   - Slides 4-6: Value (3 key insights)
   - Slide 7: Summary (takeaway)
   - Slide 8: CTA (call-to-action)
3. AI generates caption + hashtags
4. **Done** - no human confirmation needed between slides

### Enable Autonomous Mode

The system prompt includes:

```
## Autonomous Mode (DO THIS)
1. When user gives a TOPIC or IDEA → immediately create 8-slide narrative arc
2. Plan: Hook, Setup (2), Value (3), Summary, CTA
3. Use create_carousel_slide tool ONE SLIDE AT A TIME
4. After all slides: Generate caption + hashtags
5. PROACTIVE: Create first, refine later. Never ask permission.
```

Just run the agent and it automatically does this.

---

## API Tools (All Frameworks)

Both Hermes and Paperclip expose these 6 tools:

### 1. `create_carousel_slide`
Create a new slide in a carousel.

**Parameters:**
- `carousel_id` (string): ID of carousel
- `html` (string): Body-level HTML (no `<!DOCTYPE>`)
- `notes` (string, optional): Slide description

**Returns:** Slide object with ID, order, created timestamp

```python
# Hermes
create_carousel_slide(
  carousel_id="abc123",
  html='<div style="padding: 60px;"><h1>Hook</h1><p>Subtitle</p></div>',
  notes="Slide 1: Hook slide"
)
```

### 2. `update_carousel_slide`
Modify an existing slide.

**Parameters:**
- `carousel_id` (string)
- `slide_id` (string)
- `html` (string): New HTML

**Returns:** Updated slide

### 3. `delete_carousel_slide`
Remove a slide.

**Parameters:**
- `carousel_id` (string)
- `slide_id` (string)

### 4. `get_carousel`
Retrieve carousel with all slides.

**Parameters:**
- `carousel_id` (string)

**Returns:** Full carousel object with slides array

### 5. `export_carousel`
Generate PNG images and ZIP file.

**Parameters:**
- `carousel_id` (string)

**Returns:** `{ zipUrl, slideCount, exportedAt }`

### 6. `save_carousel_caption`
Set caption and hashtags for sharing.

**Parameters:**
- `carousel_id` (string)
- `caption` (string): Instagram caption
- `hashtags` (array): ["#hashtag1", "#hashtag2", ...]

**Returns:** Saved metadata

---

## HTML Slide Rules (Critical)

⚠️ **DO NOT include:** `<!DOCTYPE>`, `<html>`, `<body>` tags
✅ **Only include:** Body-level HTML with inline `<style>` or `style=""`

**Good:**
```html
<div style="padding: 60px; text-align: center;">
  <h1 style="font-size: 72px; color: #2563EB;">Hook</h1>
  <p style="font-size: 24px; margin-top: 20px;">Subtitle text</p>
</div>
```

**Bad:**
```html
<!DOCTYPE html>
<html>
<body>
  <!-- System adds these automatically -->
</body>
</html>
```

---

## Environment Variables

```bash
# All frameworks
export CAROUSEL_API_BASE=http://localhost:3000

# Open Carrusel must be running on this URL
# Check: curl http://localhost:3000/health
```

---

## Testing Your Setup

### Hermes
```bash
cd hermes-carrusel-skill
python3 tests/hermes-integration.test.py
# Should output: ✅ All tests passed!
```

### Paperclip
```bash
cd paperclip-plugin-carrusel
npm test
# Jest will run integration tests
```

### Core Library
```bash
cd carrusel-skill
npm run build
# Should compile without errors
```

---

## Troubleshooting

### "Failed to create slide: Connection refused"
- Open Carrusel is not running
- Check: `curl http://localhost:3000/health`
- Start Open Carrusel: `cd open-carrusel && npm run dev`

### "Module not found: carrusel-skill"
- Hermes/Paperclip can't find the core library
- Ensure `PYTHONPATH` includes parent directory
- For Paperclip: Check `package.json` has `"carrusel-skill": "file:../carrusel-skill"`

### Slides have no fonts
- Google Fonts are auto-detected from CSS
- Use standard font names: `font-family: "Poppins", sans-serif;`
- System auto-generates `<link>` tag for fonts

### Export returns error
- Open Carrusel may not have Puppeteer configured
- Check Open Carrusel logs for Chrome/Chromium errors
- Ensure at least 1 slide exists in carousel

---

## Next Steps

1. **Start Open Carrusel:** `cd open-carrusel && npm run dev`
2. **Choose your framework:**
   - Hermes: See `docs/HERMES_INTEGRATION.md`
   - Paperclip: See `docs/PAPERCLIP_INTEGRATION.md`
3. **Create your first carousel:** Use examples above
4. **Customize brand config:** Inject your colors, fonts, style
5. **Run autonomous agent:** Watch AI create 8-slide carousel automatically

---

## Support

- Core Library API: `docs/CAROUSEL_SKILL.md`
- Hermes Agent: `docs/HERMES_INTEGRATION.md`
- Paperclip MCP: `docs/PAPERCLIP_INTEGRATION.md`
- Architecture: `README.md`
