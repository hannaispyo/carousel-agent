# Paperclip MCP - Carousel Skill Usage

**For:** Paperclip Framework (TypeScript/MCP)

This guide shows how to use **carrusel-skill** as an MCP (Model Context Protocol) plugin in Paperclip.

---

## Setup

### 1. Install Dependencies

```bash
# From paperclip-plugin-carrusel directory
npm install

# Build TypeScript
npm run build

# Output: dist/ folder with compiled JavaScript
```

### 2. Ensure Open Carrusel is Running

```bash
cd open-carrusel
npm run dev
# Server will be at http://localhost:3000
```

### 3. Set API Base URL

```bash
export CAROUSEL_API_BASE=http://localhost:3000
```

---

## Import the Plugin

```typescript
import { CarouselPlugin, createCarouselTools, registerMCPTools } from 'paperclip-plugin-carrusel';
import type { MCPTool } from 'paperclip-plugin-carrusel/src/tools';
```

---

## Basic Usage

### Option 1: Use CarouselPlugin Class

Initialize the plugin with brand config:

```typescript
import { CarouselPlugin } from 'paperclip-plugin-carrusel';

const plugin = new CarouselPlugin({
  carouselApiBase: process.env.CAROUSEL_API_BASE || 'http://localhost:3000',
  brandConfig: {
    name: 'TechCorp',
    colors: {
      primary: '#1E40AF',
      secondary: '#FFFFFF',
      accent: '#DC2626',
      background: '#FFFFFF',
      surface: '#F3F4F6'
    },
    fonts: {
      heading: 'Poppins',
      body: 'Inter'
    },
    styleKeywords: ['modern', 'tech-forward', 'bold']
  }
});

// Create carousel
const carousel = await plugin.createCarousel('Q1 Campaign', '4:5');
console.log(`Created carousel: ${carousel.id}`);

// Get carousel state
const state = await plugin.getCarousel(carousel.id);
console.log(`Carousel has ${state.slides.length} slides`);

// Access brand config
const brand = plugin.getBrandConfig();
console.log(`Brand: ${brand.name}`);
```

### Option 2: Register MCP Tools (Recommended)

Get tools and register with Paperclip:

```typescript
import { createCarouselTools, registerMCPTools } from 'paperclip-plugin-carrusel';

const apiBase = process.env.CAROUSEL_API_BASE || 'http://localhost:3000';
const tools = createCarouselTools(apiBase);

// Register with Paperclip
for (const [toolName, tool] of Object.entries(tools)) {
  paperclip.registerMCPTool(toolName, tool);
}

// Now AI can use these tools:
// - create_carousel_slide
// - update_carousel_slide
// - delete_carousel_slide
// - get_carousel
// - export_carousel
// - save_carousel_caption
```

---

## Complete Example: Autonomous Carousel Generation

```typescript
import { CarouselPlugin, createCarouselTools, registerMCPTools } from 'paperclip-plugin-carrusel';

// Brand identity
const BRAND = {
  name: 'SustainTech',
  colors: {
    primary: '#065F46',      // Dark green
    secondary: '#FFFFFF',
    accent: '#F59E0B',       // Amber
    background: '#FFFFFF',
    surface: '#F0FDF4'       // Light green
  },
  fonts: {
    heading: 'Playfair Display',
    body: 'Lato'
  },
  styleKeywords: ['eco-friendly', 'premium', 'sustainable', 'modern']
};

async function createCarouselWorkflow() {
  console.log('📌 Initializing Paperclip carousel plugin...');
  
  // Step 1: Initialize plugin
  const plugin = new CarouselPlugin({
    carouselApiBase: 'http://localhost:3000',
    brandConfig: BRAND
  });
  
  // Step 2: Register tools
  console.log('🔧 Registering MCP tools...');
  const tools = createCarouselTools('http://localhost:3000');
  for (const [toolName, tool] of Object.entries(tools)) {
    paperclip.registerMCPTool(toolName, tool);
  }
  
  // Step 3: Run Paperclip AI with carousel tools
  console.log('🤖 Running Paperclip with carousel skill...');
  const response = await paperclip.run({
    systemPrompt: `You are an Instagram carousel design expert using the carrusel-skill MCP plugin.
    
    Brand: ${BRAND.name}
    Colors: Primary: ${BRAND.colors.primary}, Accent: ${BRAND.colors.accent}
    Fonts: ${BRAND.fonts.heading} (headings), ${BRAND.fonts.body} (body)
    Style: ${BRAND.styleKeywords.join(', ')}
    
    When asked to create a carousel:
    1. Use create_carousel_slide tool to add each slide
    2. Add slides ONE AT A TIME
    3. After all 8 slides, use save_carousel_caption to add caption + hashtags
    4. Use export_carousel to generate PNGs
    5. Never ask for confirmation - create proactively!`,
    
    userMessage: `Create a carousel about sustainable fashion. 
    8 slides: Hook (why matters) → Setup (2 slides on problem) → Value (3 brands) → Summary → CTA (shop today)`,
    
    tools: Object.entries(tools).map(([name, tool]) => ({
      name,
      description: tool.description,
      inputSchema: tool.inputSchema
    })),
    
    model: 'claude-3.5-sonnet'  // or your preferred model
  });
  
  console.log('✅ Carousel created!');
  console.log(`Response: ${response}`);
}

createCarouselWorkflow().catch(console.error);
```

---

## MCP Tool Definitions

All 6 tools are automatically defined with JSON Schema input validation:

### create_carousel_slide
```typescript
{
  name: 'create_carousel_slide',
  description: 'Create a new slide in a carousel with HTML content',
  inputSchema: {
    type: 'object',
    properties: {
      carouselId: {
        type: 'string',
        description: 'The ID of the carousel'
      },
      html: {
        type: 'string',
        description: 'Body-level HTML for the slide (no <!DOCTYPE> or <html> tags)'
      },
      notes: {
        type: 'string',
        description: 'Optional notes about the slide'
      }
    },
    required: ['carouselId', 'html']
  }
}
```

### update_carousel_slide
```typescript
{
  name: 'update_carousel_slide',
  description: 'Update an existing carousel slide',
  inputSchema: {
    type: 'object',
    properties: {
      carouselId: { type: 'string' },
      slideId: { type: 'string' },
      html: { type: 'string' }
    },
    required: ['carouselId', 'slideId', 'html']
  }
}
```

### delete_carousel_slide
```typescript
{
  name: 'delete_carousel_slide',
  description: 'Delete a slide from a carousel',
  inputSchema: {
    type: 'object',
    properties: {
      carouselId: { type: 'string' },
      slideId: { type: 'string' }
    },
    required: ['carouselId', 'slideId']
  }
}
```

### get_carousel
```typescript
{
  name: 'get_carousel',
  description: 'Get a carousel with all its slides',
  inputSchema: {
    type: 'object',
    properties: {
      carouselId: { type: 'string' }
    },
    required: ['carouselId']
  }
}
```

### export_carousel
```typescript
{
  name: 'export_carousel',
  description: 'Export carousel as a ZIP file of PNG images',
  inputSchema: {
    type: 'object',
    properties: {
      carouselId: { type: 'string' }
    },
    required: ['carouselId']
  }
}
```

### save_carousel_caption
```typescript
{
  name: 'save_carousel_caption',
  description: 'Save caption and hashtags for a carousel',
  inputSchema: {
    type: 'object',
    properties: {
      carouselId: { type: 'string' },
      caption: { type: 'string' },
      hashtags: {
        type: 'array',
        items: { type: 'string' }
      }
    },
    required: ['carouselId', 'caption', 'hashtags']
  }
}
```

---

## Custom Implementation (Advanced)

### Create Custom System Prompt

```typescript
function buildCarouselSystemPrompt(brand: BrandConfig): string {
  return `You are an Instagram carousel design expert.

Brand: ${brand.name}
Colors:
  - Primary: ${brand.colors.primary} (headings, main CTA)
  - Accent: ${brand.colors.accent} (secondary CTA)
  - Background: ${brand.colors.background} (slide background)
  - Surface: ${brand.colors.surface} (card/box background)

Fonts:
  - Headings: ${brand.fonts.heading}
  - Body: ${brand.fonts.body}

Style Keywords: ${brand.styleKeywords.join(', ')}

When creating a carousel:
1. Plan 8-slide narrative arc: Hook → Setup (2) → Value (3) → Summary → CTA
2. Use create_carousel_slide ONE SLIDE AT A TIME
3. Inject brand colors into every slide:
   - Headings: primary color
   - CTAs: accent color
   - Backgrounds: surface color
4. Font sizes:
   - Hook slide: 64-96px bold text, max 8 words
   - Content slides: 36-48px heading, 24-28px body
5. Padding: minimum 60px
6. After all 8 slides, save caption + hashtags
7. PROACTIVE: Create first, refine later. Never ask for permission.`;
}
```

### Implement Tool Handlers

```typescript
interface ToolHandler {
  handler: (params: Record<string, any>) => Promise<any>;
}

const createSlideHandler: ToolHandler = {
  handler: async (params) => {
    const { carouselId, html, notes } = params;
    
    // Validate HTML
    if (html.includes('<script>')) {
      throw new Error('Script tags not allowed');
    }
    
    // Call Open Carrusel API
    const response = await fetch(
      `http://localhost:3000/api/carousels/${carouselId}/slides`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ html, notes: notes || '' })
      }
    );
    
    return response.json();
  }
};
```

---

## Integration with Paperclip Hooks

Register tools as Paperclip hooks:

```typescript
// paperclip.config.ts or similar
import { createCarouselTools } from 'paperclip-plugin-carrusel';

export const hooks = {
  onInitialize: async () => {
    const tools = createCarouselTools(process.env.CAROUSEL_API_BASE);
    
    for (const [name, tool] of Object.entries(tools)) {
      registerTool({
        name,
        description: tool.description,
        schema: tool.inputSchema,
        handler: tool.handler
      });
    }
  }
};
```

---

## Best Practices

### 1. Brand Consistency
Always use the same `BrandConfig` across requests:
```typescript
const BRAND = { /* ... */ };

// Use same brand in all carousels
const carousel1 = await plugin.createCarousel('Campaign 1', '4:5');
const carousel2 = await plugin.createCarousel('Campaign 2', '4:5');
// Both inherit BRAND colors, fonts, keywords
```

### 2. Tool Chaining
Create slides sequentially, then finalize:
```typescript
// Create 8 slides one by one
for (let i = 0; i < 8; i++) {
  await tools['create_carousel_slide'].handler({
    carouselId,
    html: `<div>Slide ${i + 1}</div>`
  });
}

// Then save metadata
await tools['save_carousel_caption'].handler({
  carouselId,
  caption: 'My carousel caption',
  hashtags: ['#tag1', '#tag2']
});
```

### 3. Error Handling
Always handle API failures gracefully:
```typescript
try {
  const result = await tools['create_carousel_slide'].handler(params);
} catch (error) {
  if (error.message.includes('Connection refused')) {
    console.error('Open Carrusel is not running');
  } else {
    console.error('API error:', error.message);
  }
}
```

### 4. HTML Validation
Ensure slides are safe and properly formatted:
```typescript
function validateSlideHtml(html: string): boolean {
  // No scripts
  if (/<script/i.test(html)) return false;
  
  // No event handlers
  if (/on\w+\s*=/i.test(html)) return false;
  
  // Has content
  if (!html.trim()) return false;
  
  return true;
}
```

---

## Troubleshooting

### "ECONNREFUSED: Connection refused"
```bash
# Check if Open Carrusel is running
curl http://localhost:3000/health

# If not, start it:
cd open-carrusel && npm run dev
```

### "Cannot find module 'carrusel-skill'"
```bash
# Ensure package.json has the correct local path
# In paperclip-plugin-carrusel/package.json:
{
  "dependencies": {
    "carrusel-skill": "file:../carrusel-skill"
  }
}

# Reinstall
npm install
```

### MCP Tool Not Registered
```typescript
// Make sure you're calling registerMCPTool correctly:
const tools = createCarouselTools(apiBase);

for (const [name, tool] of Object.entries(tools)) {
  // ✅ Correct: Pass tool metadata
  paperclip.registerMCPTool(name, {
    description: tool.description,
    inputSchema: tool.inputSchema,
    handler: tool.handler
  });
}
```

### Fonts Not Loading
```typescript
// Use valid Google Fonts names
const VALID_FONTS = [
  'Poppins',
  'Inter',
  'Playfair Display',
  'Lato',
  'Montserrat',
  'Open Sans'
];

// System auto-generates:
// <link href="https://fonts.googleapis.com/css2?family=Poppins" rel="stylesheet">
```

---

## Complete Workflow Checklist

- [ ] Install `paperclip-plugin-carrusel` dependencies
- [ ] Build TypeScript: `npm run build`
- [ ] Set `CAROUSEL_API_BASE` environment variable
- [ ] Start Open Carrusel (`npm run dev`)
- [ ] Import `CarouselPlugin` or `createCarouselTools`
- [ ] Define `BrandConfig` with colors, fonts, keywords
- [ ] Initialize plugin or register tools
- [ ] Create first carousel via Paperclip
- [ ] AI generates 8 slides automatically
- [ ] Review carousel in browser at http://localhost:3000
- [ ] Export to PNG
- [ ] Share on Instagram

---

## Example TypeScript App

```typescript
// carousel-app.ts
import { CarouselPlugin, createCarouselTools } from 'paperclip-plugin-carrusel';

const BRAND = {
  name: 'MyBrand',
  colors: {
    primary: '#2563EB',
    secondary: '#FFFFFF',
    accent: '#DC2626',
    background: '#FFFFFF',
    surface: '#F3F4F6'
  },
  fonts: {
    heading: 'Poppins',
    body: 'Inter'
  },
  styleKeywords: ['modern', 'clean', 'professional']
};

async function main() {
  // Initialize plugin
  const plugin = new CarouselPlugin({
    carouselApiBase: 'http://localhost:3000',
    brandConfig: BRAND
  });
  
  // Create carousel
  const carousel = await plugin.createCarousel('My Campaign', '4:5');
  console.log(`Created: ${carousel.id}`);
  
  // Register tools for AI
  const tools = createCarouselTools('http://localhost:3000');
  console.log(`Registered ${Object.keys(tools).length} tools`);
  
  // Done
  console.log('✅ Ready for Paperclip integration');
}

main().catch(console.error);
```

Run:
```bash
npx ts-node carousel-app.ts
```

---

## Next Steps

1. **Test locally:** Build and run example above
2. **Create first carousel:** Follow the workflow
3. **Integrate with Paperclip:** Register tools in your app
4. **Deploy:** Use in production with your Paperclip instance
5. **Monitor:** Check logs and test regularly

---

See also:
- `docs/CAROUSEL_SKILL.md` - Core API reference
- `docs/HERMES_USAGE.md` - For Hermes users
- `USAGE.md` - General usage guide
