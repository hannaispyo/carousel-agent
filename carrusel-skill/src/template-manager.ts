import * as fs from 'fs';
import * as path from 'path';

export interface CarouselTemplate {
  id: string;
  name: string;
  description: string;
  style: 'elegant' | 'dark' | 'colorful' | 'editorial' | 'minimal' | 'dynamic' | 'typography';
  fileName: string;
  previewUrl?: string;
  colors: string[];
  fonts: string[];
  bestFor: string[];
}

export const CAROUSEL_TEMPLATES: Record<string, CarouselTemplate> = {
  elegant: {
    id: 'elegant',
    name: 'Elegant Typography',
    description: 'Sofisticada con tipografía de lujo. Perfecta para portfolios y contenido editorial.',
    style: 'elegant',
    fileName: 'carousel-elegant-typography.html',
    colors: ['#ffffff', '#000000', '#999999'],
    fonts: ['Playfair Display', 'Inter'],
    bestFor: ['Portfolio', 'Editorial', 'Lujo', 'Profesional']
  },

  dark: {
    id: 'dark',
    name: 'Dark Neon',
    description: 'Futurista y energético. Ideal para tech, startups y creativos modernos.',
    style: 'dark',
    fileName: 'carousel-dark-neon.html',
    colors: ['#0a0e27', '#00ff99', '#ff007f', '#00d9ff'],
    fonts: ['Space Grotesk', 'IBM Plex Mono'],
    bestFor: ['Tech', 'Startup', 'Gaming', 'Moderno']
  },

  colorful: {
    id: 'colorful',
    name: 'Colorful Playful',
    description: 'Vibrante y accesible. Perfecta para SaaS, educación y marketing creativo.',
    style: 'colorful',
    fileName: 'carousel-colorful-playful.html',
    colors: ['#FF6B6B', '#9B59B6', '#FF1493', '#20C997', '#FFD700'],
    fonts: ['Fredoka', 'Syne'],
    bestFor: ['SaaS', 'Educación', 'Creative', 'Playful']
  },

  editorial: {
    id: 'editorial',
    name: 'Editorial Artistic',
    description: 'Asimétrico y sofisticado. Para revistas, medios y portfolios de diseño.',
    style: 'editorial',
    fileName: 'carousel-editorial-artistic.html',
    colors: ['#faf8f3', '#1a1a1a', '#666666'],
    fonts: ['Playfair Display', 'EB Garamond', 'Inter'],
    bestFor: ['Revista', 'Editorial', 'Diseño', 'Lujo']
  },

  minimal: {
    id: 'minimal',
    name: 'Ultra Minimal',
    description: 'Puro y limpio, sin distracciones. Para corporativos y minimalistas.',
    style: 'minimal',
    fileName: 'carousel-ultra-minimal.html',
    colors: ['#ffffff', '#f5f5f5', '#333333'],
    fonts: ['Inter'],
    bestFor: ['Corporativo', 'Minimal', 'Startup', 'Limpio']
  },

  dynamic: {
    id: 'dynamic',
    name: 'Dynamic Animated',
    description: 'Movimiento como narrativa. Para historias interactivas y dinámicas.',
    style: 'dynamic',
    fileName: 'carousel-dynamic-animated.html',
    colors: ['#1a1a1a', '#ffffff', '#e74c3c', '#3498db'],
    fonts: ['Poppins', 'Inter'],
    bestFor: ['Animado', 'Narrativo', 'Interactivo', 'Dinámico']
  },

  typography_real: {
    id: 'typography_real',
    name: 'Typography Real',
    description: 'Enfoque profundo en tipografía real del mundo. Inspirado en casos reales.',
    style: 'typography',
    fileName: 'carousel-typography-real.html',
    colors: ['#ffffff', '#1a1a1a', '#cc5500'],
    fonts: ['Playfair Display', 'Inter'],
    bestFor: ['Tipografía', 'Editorial', 'Educación', 'Análisis']
  },

  typography_showcase: {
    id: 'typography_showcase',
    name: 'Typography Showcase',
    description: 'Vitrina de tipografías. Perfecto para catálogos y demostraciones.',
    style: 'typography',
    fileName: 'carousel-typography-showcase.html',
    colors: ['#ffffff', '#1a1a1a', '#0066cc'],
    fonts: ['Multiple (Showcase)'],
    bestFor: ['Catálogo', 'Demo', 'Tipografía', 'Educación']
  },

  typography_styles: {
    id: 'typography_styles',
    name: 'Typography Styles',
    description: 'Sistema de estilos tipográficos. Para documentar y aplicar estilos.',
    style: 'typography',
    fileName: 'carousel-typography-styles.html',
    colors: ['#ffffff', '#1a1a1a', '#3498db'],
    fonts: ['Inter', 'Playfair Display'],
    bestFor: ['Sistema', 'Diseño', 'Documentación', 'Guía']
  }
};

export class TemplateManager {
  private templatesDir: string;

  constructor(templatesDir?: string) {
    this.templatesDir = templatesDir || path.join(__dirname, 'templates');
  }

  /**
   * Get list of all available templates
   */
  listTemplates(): CarouselTemplate[] {
    return Object.values(CAROUSEL_TEMPLATES);
  }

  /**
   * Get template by ID
   */
  getTemplate(templateId: string): CarouselTemplate | null {
    return CAROUSEL_TEMPLATES[templateId] || null;
  }

  /**
   * Get HTML content of a template
   */
  getTemplateContent(templateId: string): string | null {
    const template = this.getTemplate(templateId);
    if (!template) return null;

    try {
      const filePath = path.join(this.templatesDir, template.fileName);
      return fs.readFileSync(filePath, 'utf-8');
    } catch (error) {
      console.error(`Failed to read template ${templateId}:`, error);
      return null;
    }
  }

  /**
   * Extract body-level content from full HTML template
   * Removes <!DOCTYPE>, <html>, <head>, <body> tags
   */
  extractBodyContent(templateId: string): string | null {
    const html = this.getTemplateContent(templateId);
    if (!html) return null;

    // Extract content between <body> and </body>
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch && bodyMatch[1]) {
      return bodyMatch[1].trim();
    }

    // Fallback: return entire HTML if no body tags found
    return html;
  }

  /**
   * Get templates filtered by style
   */
  getTemplatesByStyle(style: string): CarouselTemplate[] {
    return Object.values(CAROUSEL_TEMPLATES).filter(t => t.style === style);
  }

  /**
   * Get templates suitable for a use case
   */
  getTemplatesByUseCase(useCase: string): CarouselTemplate[] {
    const lowerCase = useCase.toLowerCase();
    return Object.values(CAROUSEL_TEMPLATES).filter(t =>
      t.bestFor.some(tag => tag.toLowerCase().includes(lowerCase))
    );
  }

  /**
   * Customize template with brand colors and fonts
   * Replaces CSS variables or directly modifies inline styles
   */
  customizeTemplate(
    templateId: string,
    brandColors: { primary: string; accent: string; secondary: string },
    brandFonts: { heading: string; body: string }
  ): string | null {
    let content = this.getTemplateContent(templateId);
    if (!content) return null;

    // Simple replacement approach - can be extended with more sophisticated parsing
    const template = this.getTemplate(templateId);
    if (!template) return null;

    // Replace primary colors in the HTML
    content = content.replace(/--primary-color/g, brandColors.primary);
    content = content.replace(/--accent-color/g, brandColors.accent);
    content = content.replace(/--secondary-color/g, brandColors.secondary);

    // Replace fonts
    content = content.replace(
      new RegExp(`['"]${template.fonts[0]}['"]`, 'g'),
      `'${brandFonts.heading}'`
    );
    if (template.fonts[1]) {
      content = content.replace(
        new RegExp(`['"]${template.fonts[1]}['"]`, 'g'),
        `'${brandFonts.body}'`
      );
    }

    return content;
  }

  /**
   * Get template info for AI system prompt
   */
  getTemplateDescriptions(): string {
    const templates = this.listTemplates();
    const descriptions = templates
      .map(t => `- **${t.name}** (${t.id}): ${t.description}`)
      .join('\n');

    return `## Available Carousel Templates\n\n${descriptions}\n\nUse template ID to reference them.`;
  }
}

// Export singleton instance
export const templateManager = new TemplateManager();
