/**
 * Paperclip Carousel Plugin
 *
 * Native Paperclip plugin that:
 * - Generates carousel slides as HTML
 * - Renders HTML to PNG locally (no external API needed)
 * - Stores in Paperclip's database
 */

import { AspectRatio, BrandConfig, Carousel, Slide } from './types';
import { templateManager, CAROUSEL_TEMPLATES } from './template-manager';
import { buildCarouselSystemPromptWithTemplates } from './system-prompt';
import { renderSlideToPNG } from './renderers/sharp-renderer';

interface CreateCarouselInput {
  name: string;
  aspectRatio: AspectRatio;
  brand?: BrandConfig;
}

interface CreateSlideInput {
  html: string;
  notes?: string;
  renderToPNG?: boolean; // If true, also generate PNG
}

interface SlideWithImage extends Slide {
  imageBuffer?: Buffer;
  imageDataUrl?: string;
}

export class PaperclipCarouselPlugin {
  private carousels: Map<string, Carousel> = new Map();
  private slides: Map<string, SlideWithImage[]> = new Map();
  private db: any; // Paperclip database instance

  constructor(paperclipDB?: any) {
    this.db = paperclipDB;
    console.log('✅ PaperclipCarouselPlugin initialized');
  }

  /**
   * Create a new carousel
   */
  async createCarousel(input: CreateCarouselInput): Promise<Carousel> {
    const id = `carousel-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

    const carousel: Carousel = {
      id,
      name: input.name,
      aspectRatio: input.aspectRatio,
      slides: [],
      brand: input.brand,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.carousels.set(id, carousel);
    this.slides.set(id, []);

    // Optional: Save to Paperclip DB
    if (this.db?.carousels) {
      await this.db.carousels.create({
        ...carousel,
        slides: [],
      });
    }

    return carousel;
  }

  /**
   * Get carousel by ID
   */
  async getCarousel(id: string): Promise<Carousel | null> {
    return this.carousels.get(id) || null;
  }

  /**
   * Create a slide in the carousel
   */
  async createSlide(carouselId: string, input: CreateSlideInput): Promise<SlideWithImage> {
    const carousel = this.carousels.get(carouselId);
    if (!carousel) {
      throw new Error(`Carousel ${carouselId} not found`);
    }

    const slideId = `slide-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const order = carousel.slides.length;

    const slide: SlideWithImage = {
      id: slideId,
      html: input.html,
      order,
      notes: input.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Optional: Render to PNG
    if (input.renderToPNG) {
      try {
        slide.imageBuffer = await renderSlideToPNG(input.html, {
          aspectRatio: carousel.aspectRatio,
        });
        slide.imageDataUrl = `data:image/png;base64,${slide.imageBuffer.toString('base64')}`;
      } catch (error) {
        console.warn(`Failed to render slide ${slideId} to PNG:`, error);
      }
    }

    // Add to carousel
    carousel.slides.push(slide);
    this.slides.get(carouselId)?.push(slide);
    carousel.updatedAt = new Date().toISOString();

    // Optional: Save to Paperclip DB
    if (this.db?.slides) {
      await this.db.slides.create({
        carouselId,
        ...slide,
      });
    }

    return slide;
  }

  /**
   * Update a slide
   */
  async updateSlide(
    carouselId: string,
    slideId: string,
    input: CreateSlideInput
  ): Promise<SlideWithImage> {
    const slides = this.slides.get(carouselId);
    if (!slides) {
      throw new Error(`Carousel ${carouselId} not found`);
    }

    const slideIndex = slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) {
      throw new Error(`Slide ${slideId} not found`);
    }

    const slide = slides[slideIndex];
    slide.html = input.html;
    if (input.notes) slide.notes = input.notes;
    slide.updatedAt = new Date().toISOString();

    // Re-render if needed
    if (input.renderToPNG) {
      try {
        const carousel = this.carousels.get(carouselId)!;
        slide.imageBuffer = await renderSlideToPNG(input.html, {
          aspectRatio: carousel.aspectRatio,
        });
        slide.imageDataUrl = `data:image/png;base64,${slide.imageBuffer.toString('base64')}`;
      } catch (error) {
        console.warn(`Failed to re-render slide ${slideId}:`, error);
      }
    }

    slides[slideIndex] = slide;

    // Optional: Update in Paperclip DB
    if (this.db?.slides) {
      await this.db.slides.update(slideId, {
        html: input.html,
        notes: input.notes,
        updatedAt: slide.updatedAt,
      });
    }

    return slide;
  }

  /**
   * Export carousel as ZIP with PNG images
   */
  async exportCarousel(carouselId: string): Promise<{
    slides: Array<{ name: string; imageBuffer: Buffer }>;
    count: number;
  }> {
    const carousel = this.carousels.get(carouselId);
    if (!carousel) {
      throw new Error(`Carousel ${carouselId} not found`);
    }

    const slides = this.slides.get(carouselId) || [];

    // Render all slides if not already rendered
    const rendered = await Promise.all(
      slides.map(async (slide, i) => {
        const imageBuffer = slide.imageBuffer ||
          await renderSlideToPNG(slide.html, {
            aspectRatio: carousel.aspectRatio,
          });

        return {
          name: `slide-${i + 1}.png`,
          imageBuffer,
        };
      })
    );

    return {
      slides: rendered,
      count: rendered.length,
    };
  }

  /**
   * Get system prompt for AI with available templates
   */
  getSystemPrompt(brand?: BrandConfig, carousel?: Carousel): string {
    return buildCarouselSystemPromptWithTemplates(brand || {
      name: 'Default',
      colors: {
        primary: '#2563EB',
        secondary: '#FFFFFF',
        accent: '#DC2626',
        background: '#FFFFFF',
        surface: '#F3F4F6',
      },
      fonts: {
        heading: 'Poppins',
        body: 'Inter',
      },
      styleKeywords: ['modern', 'clean'],
    }, carousel);
  }

  /**
   * Get all available templates
   */
  getTemplates() {
    return CAROUSEL_TEMPLATES;
  }

  /**
   * Get specific template
   */
  getTemplate(templateId: string) {
    return templateManager.getTemplate(templateId);
  }

  /**
   * Get template content as HTML
   */
  getTemplateContent(templateId: string): string {
    return templateManager.getTemplateContent(templateId) || '';
  }

  /**
   * List all carousels
   */
  async listCarousels(): Promise<Carousel[]> {
    return Array.from(this.carousels.values());
  }

  /**
   * Delete carousel
   */
  async deleteCarousel(id: string): Promise<void> {
    this.carousels.delete(id);
    this.slides.delete(id);

    if (this.db?.carousels) {
      await this.db.carousels.delete(id);
    }
  }
}

export default PaperclipCarouselPlugin;
