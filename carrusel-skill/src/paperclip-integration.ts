/**
 * Paperclip Integration Guide
 *
 * This file shows how to integrate PaperclipCarouselPlugin into Paperclip
 */

import { PaperclipCarouselPlugin } from './paperclip-carousel-plugin';
import { CAROUSEL_TEMPLATES } from './template-manager';
import { BrandConfig } from './types';

/**
 * Example 1: Register plugin in Paperclip
 *
 * In your Paperclip src/plugins.ts or equivalent:
 */

export const setupCarouselSkill = (paperclipDB: any) => {
  // Initialize plugin with Paperclip's database
  const carouselPlugin = new PaperclipCarouselPlugin(paperclipDB);

  return {
    name: 'carrusel-skill',
    version: '0.1.0',
    plugin: carouselPlugin,

    // Initialize hook
    initialize: async () => {
      console.log('✅ Carrusel Skill initialized in Paperclip');
      return carouselPlugin;
    },

    // Get system prompt for AI agents
    getSystemPrompt: (brand: BrandConfig) => {
      return carouselPlugin.getSystemPrompt(brand);
    },

    // Tool definitions for Paperclip
    tools: {
      create_carousel: {
        description: 'Create a new carousel',
        parameters: {
          name: { type: 'string', description: 'Carousel name' },
          aspectRatio: { type: 'string', enum: ['1:1', '4:5', '9:16'] },
          brand: { type: 'object', description: 'Brand config (optional)' },
        },
        handler: async (params: any) => {
          return carouselPlugin.createCarousel({
            name: params.name,
            aspectRatio: params.aspectRatio,
            brand: params.brand,
          });
        },
      },

      create_carousel_slide: {
        description: 'Create a slide in carousel',
        parameters: {
          carouselId: { type: 'string' },
          html: { type: 'string', description: 'Body-level HTML' },
          notes: { type: 'string', description: 'Optional notes' },
          renderToPNG: { type: 'boolean', description: 'Render to PNG image' },
        },
        handler: async (params: any) => {
          return carouselPlugin.createSlide(params.carouselId, {
            html: params.html,
            notes: params.notes,
            renderToPNG: params.renderToPNG || false,
          });
        },
      },

      update_carousel_slide: {
        description: 'Update a slide',
        parameters: {
          carouselId: { type: 'string' },
          slideId: { type: 'string' },
          html: { type: 'string' },
          notes: { type: 'string' },
        },
        handler: async (params: any) => {
          return carouselPlugin.updateSlide(params.carouselId, params.slideId, {
            html: params.html,
            notes: params.notes,
          });
        },
      },

      get_carousel: {
        description: 'Get carousel with all slides',
        parameters: {
          carouselId: { type: 'string' },
        },
        handler: async (params: any) => {
          return carouselPlugin.getCarousel(params.carouselId);
        },
      },

      export_carousel: {
        description: 'Export carousel as PNG images',
        parameters: {
          carouselId: { type: 'string' },
        },
        handler: async (params: any) => {
          const result = await carouselPlugin.exportCarousel(params.carouselId);
          return {
            count: result.count,
            slides: result.slides.map((s, i) => ({
              name: s.name,
              size: s.imageBuffer?.length || 0,
            })),
          };
        },
      },

      list_templates: {
        description: 'List available carousel templates',
        parameters: {},
        handler: async () => {
          return Object.values(carouselPlugin.getTemplates()).map(t => ({
            id: t.id,
            name: t.name,
            description: t.description,
            bestFor: t.bestFor,
          }));
        },
      },

      get_template: {
        description: 'Get template by ID',
        parameters: {
          templateId: { type: 'string', description: 'Template ID' },
        },
        handler: async (params: any) => {
          return carouselPlugin.getTemplate(params.templateId);
        },
      },

      get_template_content: {
        description: 'Get template HTML content',
        parameters: {
          templateId: { type: 'string' },
        },
        handler: async (params: any) => {
          const content = carouselPlugin.getTemplateContent(params.templateId);
          return {
            templateId: params.templateId,
            contentLength: content?.length || 0,
            preview: content?.substring(0, 200) + '...',
          };
        },
      },
    },
  };
};

/**
 * Example 2: Use in Paperclip agent
 *
 * In your Paperclip agent code:
 */

export async function exampleCarouselAgent() {
  // This would run inside Paperclip with access to:
  // - carouselPlugin (initialized above)
  // - tools (defined above)
  // - brand config
  // - user message from Paperclip

  const userMessage = 'Create a tech startup carousel about AI';
  const brandConfig: BrandConfig = {
    name: 'TechFlow',
    colors: {
      primary: '#1E40AF',
      secondary: '#FFFFFF',
      accent: '#DC2626',
      background: '#FFFFFF',
      surface: '#F3F4F6',
    },
    fonts: {
      heading: 'Poppins',
      body: 'Inter',
    },
    styleKeywords: ['modern', 'tech-forward'],
  };

  // Simulate Paperclip calling the agent
  const systemPrompt = `You are a carousel design AI in Paperclip.
Your mission: Create 8-slide Instagram carousels.

${setupCarouselSkill(null).getSystemPrompt(brandConfig)}

User request: "${userMessage}"

Use available tools to:
1. Create carousel
2. Create 8 slides from template
3. Export as PNG
4. Return summary`;

  return systemPrompt;
}

/**
 * Example 3: Paperclip plugin configuration
 *
 * In your Paperclip paperclip.config.ts:
 */

export const carouselPluginConfig = {
  plugins: [
    {
      name: 'carrusel-skill',
      module: 'carrusel-skill',
      config: {
        enabled: true,
        renderPNG: true, // Render slides to PNG
        templates: {
          enabled: true,
          allowCustomization: true,
        },
        export: {
          format: 'png', // or 'html'
          compress: true,
        },
      },
    },
  ],
};

/**
 * Example 4: In Paperclip main.ts
 */

export function setupPaperclipWithCarouselSkill() {
  return `
// In src/main.ts or src/index.ts

import { setupCarouselSkill } from 'carrusel-skill/paperclip-integration';

// Initialize Paperclip
const paperclip = new Paperclip({
  database: myDatabase,
  plugins: [
    // ... other plugins
  ],
});

// Register carousel skill
const carouselSkill = setupCarouselSkill(paperclip.db);
paperclip.registerPlugin(carouselSkill);

// Register tools for agent
for (const [toolName, toolDef] of Object.entries(carouselSkill.tools)) {
  paperclip.registerTool({
    name: toolName,
    ...toolDef,
  });
}

// System prompt now includes carousel tools
const systemPrompt = carouselSkill.getSystemPrompt(brandConfig);

export { paperclip };
`;
}

/**
 * Example 5: MCP Tool Definition (if using Paperclip as MCP server)
 */

export const carouselMCPTools = [
  {
    name: 'create_carousel',
    description: 'Create a new Instagram carousel',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        aspectRatio: { type: 'string', enum: ['1:1', '4:5', '9:16'] },
      },
      required: ['name', 'aspectRatio'],
    },
  },
  {
    name: 'create_carousel_slide',
    description: 'Add a slide to carousel',
    inputSchema: {
      type: 'object',
      properties: {
        carouselId: { type: 'string' },
        html: { type: 'string' },
        notes: { type: 'string' },
      },
      required: ['carouselId', 'html'],
    },
  },
  {
    name: 'list_templates',
    description: 'List available carousel templates',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'export_carousel',
    description: 'Export carousel as PNG images',
    inputSchema: {
      type: 'object',
      properties: {
        carouselId: { type: 'string' },
      },
      required: ['carouselId'],
    },
  },
];

export default setupCarouselSkill;
