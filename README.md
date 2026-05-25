# Carousel AI Skill

Framework-agnostic Instagram carousel design skill compatible with Hermes Agent and Paperclip (MCP).

## Quick Start

### Install Dependencies

```bash
# Core library
cd carrusel-skill
npm install

# Hermes adapter
cd ../hermes-carrusel-skill
pip install -r requirements.txt

# Paperclip plugin
cd ../paperclip-plugin-carrusel
npm install
```

### Configure API Base

Set `CAROUSEL_API_BASE` environment variable (defaults to http://localhost:3000):

```bash
export CAROUSEL_API_BASE=http://localhost:3000
```

## Architecture

- **carrusel-skill/**: Core TypeScript library wrapping Open Carrusel REST API
- **hermes-carrusel-skill/**: Python integration for Hermes Agent framework
- **paperclip-plugin-carrusel/**: MCP plugin for Paperclip framework

## Features

- **Autonomous carousel generation** from topic/idea prompts
- **8-slide narrative arcs**: Hook, Setup, Value, Summary, CTA
- **Brand-aware design**: Inject brand identity into all slides
- **Multiple aspect ratios**: 1:1, 4:5, 9:16 (Instagram formats)
- **HTML-based slides**: Full design control with CSS/flexbox
- **Export to PNG**: Puppeteer-powered image generation

## Usage

### Hermes Agent

```python
from hermes_carrusel_skill.carousel_agent import CarouselAgent

brand_config = {
    'name': 'YourBrand',
    'colors': {
        'primary': '#000000',
        'accent': '#FF0000'
    },
    'fonts': {'heading': 'Inter', 'body': 'Inter'},
    'styleKeywords': ['modern', 'bold']
}

agent = CarouselAgent(carousel_id='abc123', brand_config=brand_config)
prompt = agent.get_system_prompt()
# Use prompt with Hermes Agent
```

### Paperclip (MCP)

```typescript
import { CarouselPlugin, createCarouselTools } from 'paperclip-plugin-carrusel';

const plugin = new CarouselPlugin({
  carouselApiBase: process.env.CAROUSEL_API_BASE,
  brandConfig: {...}
});

const tools = createCarouselTools(process.env.CAROUSEL_API_BASE);
// Register tools with Paperclip MCP
```

## Development

Build all packages:

```bash
npm run build  # carrusel-skill
cd ../hermes-carrusel-skill && python3 -m py_compile *.py
cd ../paperclip-plugin-carrusel && npm run build
```

## License

MIT
