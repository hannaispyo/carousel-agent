# Carrusel Skill - Multi-Platform Architecture

**agnóstic renderización: cada plataforma renderiza donde está**

---

## Overview

Carrusel Skill ahora funciona nativamente en:
- ✅ **Paperclip** (TypeScript/Node.js)
- ✅ **Hermes** (Python)
- ✅ **Local CLI** (Node.js o Python)

Cada plataforma:
1. Genera HTML (agnóstico)
2. Renderiza con herramientas disponibles
3. Almacena en BD nativa

---

## Architecture

```
carrusel-skill/                    # TypeScript (compartido + Node.js)
├── src/
│   ├── core/
│   │   ├── template-manager.ts
│   │   ├── system-prompt.ts
│   │   ├── html-generator.ts
│   │   └── carousel-api.ts
│   ├── renderers/
│   │   └── sharp-renderer.ts      # Node.js: Playwright + Sharp
│   ├── paperclip-carousel-plugin.ts
│   └── templates/                 # ← TEMPLATES COMPARTIDAS
│       ├── carousel-elegant-typography.html
│       ├── carousel-dark-neon.html
│       └── ... (9 total)

hermes-carrusel-skill/             # Python (Node.js templates + Python logic)
├── renderers/
│   └── playwright_renderer.py     # Python: Playwright
├── template_manager.py            # Python version
├── system_prompt.py               # Updated with templates
├── hermes_carousel_plugin.py      # Hermes-native plugin
├── templates/ → symlink           # ← POINTING TO SHARED TEMPLATES
└── carousel_agent.py
```

---

## Shared Components

### 1. **Templates** (HTML)
```
Templates vivem una sola vez:
  carrusel-skill/src/templates/

Ambas plataformas comparten:
  - TypeScript: import from src/templates
  - Python: symlink a src/templates
  - CLI: acceso directo a archivos HTML
```

**Ventajas:**
- ✅ Una fuente de verdad
- ✅ Actualizaciones automáticas
- ✅ No duplicación

### 2. **Template Metadata** (JSON)
```typescript
// TypeScript
export const CAROUSEL_TEMPLATES = {
  elegant: { id, name, colors, fonts, bestFor, ... },
  dark: { ... },
  // ... 9 templates
}
```

```python
# Python (copia exacta)
CAROUSEL_TEMPLATES = {
    "elegant": { "id": ..., "name": ..., "colors": ..., },
    "dark": { ... },
    # ... 9 templates
}
```

---

## Platform-Specific Implementation

### Paperclip (TypeScript)

**Plugin: `PaperclipCarouselPlugin`**
```typescript
import { PaperclipCarouselPlugin } from 'carrusel-skill';

const plugin = new PaperclipCarouselPlugin(paperclipDB);

// Create carousel (stores HTML in Paperclip DB)
const carousel = await plugin.createCarousel({
  name: 'My Carousel',
  aspectRatio: '4:5',
  brand: { ... }
});

// Create slide (stores HTML, optionally renders PNG with Sharp)
const slide = await plugin.createSlide(carouselId, {
  html: '<div>...</div>',
  renderToPNG: true  // Uses Playwright or Sharp
});

// Export (renders all to PNG if needed)
const { slides } = await plugin.exportCarousel(carouselId);
```

**Renderer: Sharp + Playwright (Node.js)**
```typescript
import { renderSlideToPNG } from 'carrusel-skill/renderers/sharp-renderer';

// Auto-detects available tools:
// 1. Try Playwright (headless browser)
// 2. Fallback to returning HTML (client-side rendering)

const png = await renderSlideToPNG('<div>...</div>', {
  aspectRatio: '4:5',
  useBrowser: true  // Use Playwright if available
});
```

### Hermes (Python)

**Plugin: `HermesCarouselPlugin`**
```python
from hermes_carrusel_skill import HermesCarouselPlugin

plugin = HermesCarouselPlugin(
    carousel_id='carousel-001',
    brand_config={ ... }
)

# Get system prompt (includes templates)
prompt = plugin.get_system_prompt()

# Create slide
slide = plugin.create_slide(
    html='<div>...</div>',
    notes='Slide 1: Hook',
    render_to_png=True
)

# Access templates
templates = plugin.get_templates()
template = plugin.get_template('dark')
content = plugin.get_template_content('dark')
```

**Renderer: Playwright (Python)**
```python
from hermes_carrusel_skill.renderers import render_slide_to_png_sync

# Sync wrapper for Python (Hermes is sync)
png_bytes = render_slide_to_png_sync(
    '<div>...</div>',
    aspect_ratio='4:5'
)

# If Playwright not installed, returns wrapped HTML
# (can be rendered later with other tools)
```

### Local CLI (Node.js or Python)

**Node.js:**
```bash
npm install carrusel-skill

node -e "
const { PaperclipCarouselPlugin, renderSlideToPNG } = require('carrusel-skill');
// Or use CarouselAPI for Open Carrusel
"
```

**Python:**
```bash
pip install hermes-carrusel-skill

python -c "
from hermes_carrusel_skill import HermesCarouselPlugin, render_slide_to_png_sync
"
```

---

## Rendering Strategy

### Por Plataforma

| Plataforma | Renderer | Fallback | HD |
|-----------|----------|----------|-----|
| **Paperclip** | Playwright | HTML wrapper | Sharp post-process |
| **Hermes** | Playwright | HTML wrapper | Post-export |
| **CLI** | Playwright | html2canvas / offline | Manual |
| **Browser** | - | client-side canvas | Built-in |

### Flujo Estándar

```
1. HTML Generation (agnóstico)
   ↓
2. Try Browser Rendering (Playwright)
   ├─ Success → PNG
   └─ Fail → Return wrapped HTML
   ↓
3. Use Result
   ├─ Paperclip → Store in DB + optionally render
   ├─ Hermes → Store in memory + optionally render
   └─ CLI → Save to disk
```

---

## Dependencies

### Paperclip (Optional)
```json
{
  "dependencies": {
    "sharp": "^0.33.0"
  },
  "devDependencies": {
    "playwright": "^1.40.0"  // Optional for rendering
  }
}
```

### Hermes (Optional)
```
playwright>=1.40.0  # Optional for rendering
# If not installed, plugin still works (returns HTML wrappers)
```

---

## Usage Examples

### Example 1: Paperclip - Create carousel with template

```typescript
import { PaperclipCarouselPlugin, CAROUSEL_TEMPLATES } from 'carrusel-skill';

const plugin = new PaperclipCarouselPlugin(db);

// Create carousel
const carousel = await plugin.createCarousel({
  name: 'Tech Startup Pitch',
  aspectRatio: '4:5',
  brand: BRAND_CONFIG
});

// Get dark template
const darkTemplate = plugin.getTemplate('dark');
const templateHTML = plugin.getTemplateContent('dark');

// Create slide from template
const slide1 = await plugin.createSlide(carousel.id, {
  html: templateHTML + '<h1>The Future of AI</h1>',
  notes: 'Hook slide',
  renderToPNG: true
});

// Export with PNG
const result = await plugin.exportCarousel(carousel.id);
// result.slides[0].imageBuffer contains PNG data
```

### Example 2: Hermes - AI creates carousel from templates

```python
from hermes_carrusel_skill import HermesCarouselPlugin

plugin = HermesCarouselPlugin('carousel-001', BRAND_CONFIG)

# System prompt includes all templates
prompt = plugin.get_system_prompt()

# Hermes AI sees templates and chooses one
# "I'll use the 'Dark Neon' template for this tech carousel..."

# Get template content for reference
dark_content = plugin.get_template_content('dark')

# AI creates slides
slide1 = plugin.create_slide(
    html=dark_content + custom_content,
    notes='Slide 1: Hook',
    render_to_png=True
)

# Export when done
result = plugin.export()
```

---

## Key Decisions

### ✅ Templates Shared (No Duplication)
- Single source of truth
- Updates propagate to all platforms
- Reduced maintenance

### ✅ Core Logic Duplicated (Language-Native)
- TypeScript for Paperclip (native)
- Python for Hermes (native)
- No cross-language bindings

### ✅ Rendering Agnóstic
- Each platform uses available tools
- Playwright when possible
- HTML wrappers as fallback
- No external API dependency

### ✅ Local Storage (No Open Carrusel required)
- Paperclip stores in its DB
- Hermes stores in memory/local
- Open Carrusel optional (for legacy support)

---

## Migration Path

### From Open Carrusel

If you have Open Carrusel running:

**Before (external API):**
```
Paperclip → HTTP → Open Carrusel → PNG
```

**After (local rendering):**
```
Paperclip → Sharp/Playwright → PNG (same machine)
```

**Benefits:**
- ✅ No network latency
- ✅ No external service dependency
- ✅ Scalable (parallel rendering)
- ✅ Offline capability

---

## Next Steps

1. **Test Paperclip plugin:**
   ```bash
   cd carrusel-skill
   npm install
   npm run build
   npm test  # Test PaperclipCarouselPlugin
   ```

2. **Test Hermes plugin:**
   ```bash
   cd hermes-carrusel-skill
   pip install -e .
   python -m pytest tests/  # Test HermesCarouselPlugin
   ```

3. **Integrate with Paperclip:**
   - Install carrusel-skill in Paperclip
   - Register PaperclipCarouselPlugin
   - Update system prompt with templates

4. **Integrate with Hermes:**
   - Install hermes-carrusel-skill
   - Use HermesCarouselPlugin in Hermes
   - AI automatically sees templates

---

## Summary

| Aspecto | Antes | Ahora |
|---------|-------|-------|
| **Arquitectura** | Monolítica (Open Carrusel) | Modular (Paperclip + Hermes nativas) |
| **Templates** | En Open Carrusel | Compartidas (1 copia) |
| **Rendering** | Externo (API) | Local (cada plataforma) |
| **BD** | Open Carrusel | Paperclip / Hermes / Local |
| **Dependencias** | Node.js + Python | Cada cual su stack |
| **Escalabilidad** | API bottleneck | Distributed |
| **Offline** | No | Sí |

✅ **Resultado: Carrusel Skill agnóstico, rapido, portable y escalable.**
