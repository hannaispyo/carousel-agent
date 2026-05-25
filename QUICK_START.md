# Carrusel Skill - Quick Start

**Skill Name:** `carrusel-skill`

The autonomous Instagram carousel design skill for Hermes and Paperclip frameworks.

---

## Installation (2 minutes)

```bash
# Prerequisites: Node.js, Python 3, curl
cd /Users/hannaback/Desktop/Claude-Carrusel

# 1. Install core library
cd carrusel-skill && npm install && npm run build

# 2. Start Open Carrusel API
cd ../open-carrusel && npm run dev
# Server at http://localhost:3000

# 3. In another terminal, choose your framework:

# For Hermes (Python)
cd hermes-carrusel-skill
export CAROUSEL_API_BASE=http://localhost:3000
python3 tests/hermes-integration.test.py

# For Paperclip (TypeScript)
cd ../paperclip-plugin-carrusel
npm install && npm run build
export CAROUSEL_API_BASE=http://localhost:3000
npx ts-node example.ts
```

---

## Skill Name

When integrating with frameworks:

```python
# Hermes
from hermes_carrusel_skill import CAROUSEL_TOOLS
hermes.register_skill("carrusel-skill", CAROUSEL_TOOLS)

# Paperclip
from paperclip_plugin_carrusel import CarouselPlugin
paperclip.register_plugin("carrusel-skill", CarouselPlugin)
```

---

## 5-Minute Example: Hermes

```python
from hermes_carrusel_skill.carousel_agent import CarouselAgent

# Define brand
brand = {
    'name': 'MyBrand',
    'colors': {'primary': '#2563EB', 'accent': '#DC2626'},
    'fonts': {'heading': 'Poppins', 'body': 'Inter'},
    'styleKeywords': ['modern', 'bold']
}

# Create agent
agent = CarouselAgent('carousel-123', brand)

# Get system prompt and run with Hermes
prompt = agent.get_system_prompt()
response = hermes.run(prompt=prompt, user_message="Create a carousel about AI")

# Result: AI automatically creates 8-slide carousel ✅
```

---

## 5-Minute Example: Paperclip

```typescript
import { CarouselPlugin, createCarouselTools } from 'paperclip-plugin-carrusel';

// Define brand
const brand = {
  name: 'MyBrand',
  colors: { primary: '#2563EB', accent: '#DC2626' },
  fonts: { heading: 'Poppins', body: 'Inter' },
  styleKeywords: ['modern', 'bold']
};

// Initialize
const plugin = new CarouselPlugin({
  carouselApiBase: 'http://localhost:3000',
  brandConfig: brand
});

// Register tools
const tools = createCarouselTools('http://localhost:3000');
for (const [name, tool] of Object.entries(tools)) {
  paperclip.registerMCPTool(name, tool);
}

// Run AI
const response = await paperclip.run({
  systemPrompt: 'You are a carousel design expert. Create stunning carousels.',
  userMessage: 'Create a carousel about AI',
  tools: Object.entries(tools).map(([name, tool]) => ({
    name,
    description: tool.description,
    inputSchema: tool.inputSchema
  }))
});

// Result: AI automatically creates 8-slide carousel ✅
```

---

## Available Tools (Both Frameworks)

All 6 tools available:

| Tool | Purpose | Parameters |
|------|---------|-----------|
| `create_carousel_slide` | Add new slide | `carouselId`, `html`, `notes?` |
| `update_carousel_slide` | Edit slide | `carouselId`, `slideId`, `html` |
| `delete_carousel_slide` | Remove slide | `carouselId`, `slideId` |
| `get_carousel` | Fetch carousel | `carouselId` |
| `export_carousel` | Generate PNG ZIP | `carouselId` |
| `save_carousel_caption` | Add caption+hashtags | `carouselId`, `caption`, `hashtags[]` |

---

## Brand Config (Injected into AI)

```json
{
  "name": "Brand Name",
  "colors": {
    "primary": "#2563EB",
    "secondary": "#FFFFFF",
    "accent": "#DC2626",
    "background": "#FFFFFF",
    "surface": "#F3F4F6"
  },
  "fonts": {
    "heading": "Poppins",
    "body": "Inter"
  },
  "styleKeywords": ["modern", "bold", "tech-forward"]
}
```

---

## Autonomous Mode

AI **automatically**:
1. Creates 8-slide narrative arc (Hook → Setup → Value → Summary → CTA)
2. Injects brand colors and fonts
3. Generates each slide via API calls
4. Adds caption + hashtags
5. Never asks for confirmation

No human interaction needed between slides!

---

## Slide HTML Rules

✅ **CORRECT:**
```html
<div style="padding: 60px; text-align: center;">
  <h1 style="font-size: 64px; color: #2563EB;">Hook</h1>
</div>
```

❌ **WRONG:**
```html
<!DOCTYPE html>
<html>
<body>
  <!-- System adds these automatically -->
</body>
</html>
```

---

## Aspect Ratios

- `1:1` - Square (1080×1080)
- `4:5` - Portrait (1080×1350) ← Most common
- `9:16` - Full stories (1080×1920)

---

## File Structure

```
Claude-Carrusel/
├── carrusel-skill/               # Core library (TypeScript)
│   ├── src/
│   │   ├── types.ts             # Type definitions
│   │   ├── carousel-api.ts      # API client
│   │   ├── system-prompt.ts     # Prompt builder
│   │   └── html-generator.ts    # HTML utilities
│   └── dist/                     # Compiled JS
│
├── hermes-carrusel-skill/        # Hermes adapter (Python)
│   ├── carousel_tool.py          # 6 tool functions
│   ├── carousel_agent.py         # Agent wrapper
│   ├── system_prompt.py          # Prompt builder
│   └── __init__.py
│
├── paperclip-plugin-carrusel/    # Paperclip plugin (TypeScript)
│   ├── src/
│   │   ├── index.ts             # Plugin class
│   │   └── tools.ts             # MCP tool definitions
│   └── dist/
│
└── open-carrusel/                # Carousel design app (Next.js)
```

---

## Common Tasks

### Create a Carousel

**Hermes:**
```python
from hermes_carrusel_skill.carousel_tool import create_carousel_slide
slide = create_carousel_slide(
    carousel_id='abc123',
    html='<div><h1>Hook</h1></div>',
    notes='Slide 1'
)
```

**Paperclip:**
```typescript
const result = await tools['create_carousel_slide'].handler({
  carouselId: 'abc123',
  html: '<div><h1>Hook</h1></div>',
  notes: 'Slide 1'
});
```

### Get Carousel State

**Hermes:**
```python
from hermes_carrusel_skill.carousel_tool import get_carousel
carousel = get_carousel('abc123')
print(f"Slides: {len(carousel['slides'])}")
```

**Paperclip:**
```typescript
const carousel = await tools['get_carousel'].handler({
  carouselId: 'abc123'
});
```

### Export to PNG

**Hermes:**
```python
from hermes_carrusel_skill.carousel_tool import export_carousel
result = export_carousel('abc123')
# Download ZIP from http://localhost:3000/downloads/abc123.zip
```

**Paperclip:**
```typescript
const result = await tools['export_carousel'].handler({
  carouselId: 'abc123'
});
```

---

## Environment Setup

```bash
# Set API URL (defaults to http://localhost:3000)
export CAROUSEL_API_BASE=http://localhost:3000

# Verify Open Carrusel is running
curl http://localhost:3000/health
# Should return: { "status": "ok" }

# Python path for imports
export PYTHONPATH="${PYTHONPATH}:/Users/hannaback/Desktop/Claude-Carrusel"
```

---

## Troubleshooting

| Error | Solution |
|-------|----------|
| "Connection refused" | Start Open Carrusel: `npm run dev` in open-carrusel/ |
| "Module not found" | Add to PYTHONPATH: `export PYTHONPATH=...:Claude-Carrusel` |
| "Fonts not loading" | Use Google Fonts names: "Poppins", "Inter", "Lato" |
| "curl not found" | Install curl: `brew install curl` (macOS) or `apt install curl` (Linux) |

---

## Documentation

| Document | For | Content |
|----------|-----|---------|
| `USAGE.md` | Everyone | General setup, tools, examples |
| `docs/HERMES_USAGE.md` | Hermes users | Python examples, CarouselAgent |
| `docs/PAPERCLIP_USAGE.md` | Paperclip users | TypeScript examples, MCP tools |
| `docs/CAROUSEL_SKILL.md` | Developers | API reference, types, utilities |

---

## Next Steps

1. **Install** all dependencies
2. **Start** Open Carrusel API
3. **Choose** your framework (Hermes or Paperclip)
4. **Read** the corresponding usage doc
5. **Create** your first carousel
6. **Customize** brand colors and fonts
7. **Deploy** to production

---

## Examples

**Generate carousel in 10 seconds:**

```python
from hermes_carrusel_skill.carousel_agent import CarouselAgent

agent = CarouselAgent('carousel-123', {
    'name': 'Brand',
    'colors': {'primary': '#2563EB', 'accent': '#DC2626'},
    'fonts': {'heading': 'Poppins', 'body': 'Inter'},
    'styleKeywords': ['modern', 'bold']
})

prompt = agent.get_system_prompt()
# Run with Hermes → 8 slides created automatically ✅
```

---

**All tools are framework-agnostic:**
- Same API in Hermes (Python) and Paperclip (TypeScript)
- Same brand configuration format
- Same system prompt structure
- Fully compatible with Open Carrusel

---

**Skill Status:** ✅ Ready for Production

- Core library: Tested
- Hermes integration: Tested
- Paperclip integration: Tested
- Documentation: Complete
- Examples: Included

Get started now! 🚀
