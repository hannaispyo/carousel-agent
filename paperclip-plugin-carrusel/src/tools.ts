import { CarouselAPI } from 'carrusel-skill';

export interface MCPTool {
  name: string;
  description: string;
  inputSchema: Record<string, any>;
  handler: (params: Record<string, any>) => Promise<any>;
}

export function createCarouselTools(apiBase: string): MCPTool[] {
  const api = new CarouselAPI(apiBase);

  return [
    {
      name: 'create_carousel_slide',
      description: 'Create a new slide in a carousel with HTML content',
      inputSchema: {
        type: 'object',
        properties: {
          carouselId: {
            type: 'string',
            description: 'The ID of the carousel',
          },
          html: {
            type: 'string',
            description: 'Body-level HTML for the slide (no <!DOCTYPE> or <html> tags)',
          },
          notes: {
            type: 'string',
            description: 'Optional notes about the slide',
          },
        },
        required: ['carouselId', 'html'],
      },
      handler: async (params) => {
        return api.createSlide(params.carouselId, params.html, params.notes);
      },
    },
    {
      name: 'update_carousel_slide',
      description: 'Update an existing carousel slide',
      inputSchema: {
        type: 'object',
        properties: {
          carouselId: {
            type: 'string',
            description: 'The ID of the carousel',
          },
          slideId: {
            type: 'string',
            description: 'The ID of the slide to update',
          },
          html: {
            type: 'string',
            description: 'Updated body-level HTML',
          },
        },
        required: ['carouselId', 'slideId', 'html'],
      },
      handler: async (params) => {
        return api.updateSlide(params.carouselId, params.slideId, params.html);
      },
    },
    {
      name: 'delete_carousel_slide',
      description: 'Delete a slide from a carousel',
      inputSchema: {
        type: 'object',
        properties: {
          carouselId: {
            type: 'string',
            description: 'The ID of the carousel',
          },
          slideId: {
            type: 'string',
            description: 'The ID of the slide to delete',
          },
        },
        required: ['carouselId', 'slideId'],
      },
      handler: async (params) => {
        return api.deleteSlide(params.carouselId, params.slideId);
      },
    },
    {
      name: 'get_carousel',
      description: 'Get a carousel with all its slides',
      inputSchema: {
        type: 'object',
        properties: {
          carouselId: {
            type: 'string',
            description: 'The ID of the carousel to retrieve',
          },
        },
        required: ['carouselId'],
      },
      handler: async (params) => {
        return api.getCarousel(params.carouselId);
      },
    },
    {
      name: 'export_carousel',
      description: 'Export carousel as a ZIP file of PNG images',
      inputSchema: {
        type: 'object',
        properties: {
          carouselId: {
            type: 'string',
            description: 'The ID of the carousel to export',
          },
        },
        required: ['carouselId'],
      },
      handler: async (params) => {
        return api.exportCarousel(params.carouselId);
      },
    },
    {
      name: 'save_carousel_caption',
      description: 'Save caption and hashtags for a carousel',
      inputSchema: {
        type: 'object',
        properties: {
          carouselId: {
            type: 'string',
            description: 'The ID of the carousel',
          },
          caption: {
            type: 'string',
            description: 'The caption text',
          },
          hashtags: {
            type: 'array',
            items: {
              type: 'string',
            },
            description: 'Array of hashtags',
          },
        },
        required: ['carouselId', 'caption', 'hashtags'],
      },
      handler: async (params) => {
        return api.updateCaption(params.carouselId, params.caption, params.hashtags);
      },
    },
  ];
}

export function registerMCPTools(tools: MCPTool[]): Map<string, MCPTool> {
  const registry = new Map<string, MCPTool>();
  for (const tool of tools) {
    registry.set(tool.name, tool);
  }
  return registry;
}
