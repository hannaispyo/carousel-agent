# Paperclip MCP Plugin

## Overview

Paperclip plugin exposes carousel tools via MCP (Model Context Protocol).

## Files

- `src/index.ts`: CarouselPlugin class
- `src/tools.ts`: 6 MCP tool definitions with input schemas

## Tool Registration

```typescript
import { createCarouselTools, registerMCPTools } from 'paperclip-plugin-carrusel';

const tools = createCarouselTools(process.env.CAROUSEL_API_BASE);
const registry = registerMCPTools(tools);

// Expose to Paperclip
for (const [name, tool] of registry) {
  paperclip.registerTool(name, tool);
}
```

## MCP Tool Schema

Each tool defines `inputSchema` with JSON Schema validation:

- `create_carousel_slide`: carouselId, html, notes?
- `update_carousel_slide`: carouselId, slideId, html
- `delete_carousel_slide`: carouselId, slideId
- `get_carousel`: carouselId
- `export_carousel`: carouselId
- `save_carousel_caption`: carouselId, caption, hashtags[]

## Example

```typescript
const carousel = await plugin.createCarousel('Campaign', '4:5');
const slide = await api.createSlide(carousel.id, '<h1>Hook</h1>');
```
