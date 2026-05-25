/**
 * Tests for PaperclipCarouselPlugin
 */

import { PaperclipCarouselPlugin } from './paperclip-carousel-plugin';
import { CAROUSEL_TEMPLATES } from './template-manager';

describe('PaperclipCarouselPlugin', () => {
  let plugin: PaperclipCarouselPlugin;

  const mockBrand = {
    name: 'Test Brand',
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
    styleKeywords: ['modern', 'test'],
  };

  beforeEach(() => {
    plugin = new PaperclipCarouselPlugin();
  });

  describe('createCarousel', () => {
    it('should create a carousel with valid data', async () => {
      const carousel = await plugin.createCarousel({
        name: 'Test Carousel',
        aspectRatio: '4:5',
        brand: mockBrand,
      });

      expect(carousel.id).toBeDefined();
      expect(carousel.name).toBe('Test Carousel');
      expect(carousel.aspectRatio).toBe('4:5');
      expect(carousel.slides).toEqual([]);
      expect(carousel.createdAt).toBeDefined();
    });

    it('should support all aspect ratios', async () => {
      const ratios = ['1:1', '4:5', '9:16'] as const;

      for (const ratio of ratios) {
        const carousel = await plugin.createCarousel({
          name: `Carousel ${ratio}`,
          aspectRatio: ratio,
        });

        expect(carousel.aspectRatio).toBe(ratio);
      }
    });
  });

  describe('createSlide', () => {
    let carouselId: string;

    beforeEach(async () => {
      const carousel = await plugin.createCarousel({
        name: 'Test Carousel',
        aspectRatio: '4:5',
      });
      carouselId = carousel.id;
    });

    it('should create a slide with HTML', async () => {
      const html = '<div style="padding: 60px"><h1>Test Slide</h1></div>';

      const slide = await plugin.createSlide(carouselId, {
        html,
        notes: 'Test slide',
      });

      expect(slide.id).toBeDefined();
      expect(slide.html).toBe(html);
      expect(slide.notes).toBe('Test slide');
      expect(slide.order).toBe(0);
      expect(slide.createdAt).toBeDefined();
    });

    it('should increment slide order', async () => {
      const slide1 = await plugin.createSlide(carouselId, {
        html: '<div>Slide 1</div>',
      });

      const slide2 = await plugin.createSlide(carouselId, {
        html: '<div>Slide 2</div>',
      });

      expect(slide1.order).toBe(0);
      expect(slide2.order).toBe(1);
    });

    it('should throw error if carousel not found', async () => {
      await expect(
        plugin.createSlide('nonexistent', {
          html: '<div>Test</div>',
        })
      ).rejects.toThrow('Carousel nonexistent not found');
    });
  });

  describe('updateSlide', () => {
    let carouselId: string;
    let slideId: string;

    beforeEach(async () => {
      const carousel = await plugin.createCarousel({
        name: 'Test Carousel',
        aspectRatio: '4:5',
      });
      carouselId = carousel.id;

      const slide = await plugin.createSlide(carouselId, {
        html: '<div>Original</div>',
      });
      slideId = slide.id;
    });

    it('should update slide HTML', async () => {
      const updated = await plugin.updateSlide(carouselId, slideId, {
        html: '<div>Updated</div>',
      });

      expect(updated?.html).toBe('<div>Updated</div>');
    });

    it('should update slide notes', async () => {
      const updated = await plugin.updateSlide(carouselId, slideId, {
        html: '<div>Original</div>',
        notes: 'Updated notes',
      });

      expect(updated?.notes).toBe('Updated notes');
    });

    it('should return null if slide not found', async () => {
      const updated = await plugin.updateSlide(carouselId, 'nonexistent', {
        html: '<div>Test</div>',
      });

      expect(updated).toBeNull();
    });
  });

  describe('getCarousel', () => {
    it('should retrieve carousel with slides', async () => {
      const created = await plugin.createCarousel({
        name: 'Test Carousel',
        aspectRatio: '4:5',
      });

      await plugin.createSlide(created.id, {
        html: '<div>Slide 1</div>',
      });

      const retrieved = await plugin.getCarousel(created.id);

      expect(retrieved).not.toBeNull();
      expect(retrieved?.name).toBe('Test Carousel');
      expect(retrieved?.slides.length).toBe(1);
    });

    it('should return null if carousel not found', async () => {
      const carousel = await plugin.getCarousel('nonexistent');
      expect(carousel).toBeNull();
    });
  });

  describe('Templates API', () => {
    it('should list all templates', () => {
      const templates = plugin.getTemplates();
      expect(Object.keys(templates).length).toBe(9);
    });

    it('should get template by ID', () => {
      const template = plugin.getTemplate('dark');
      expect(template).toBeDefined();
      expect(template?.name).toBe('Dark Neon');
      expect(template?.bestFor).toContain('Tech');
    });

    it('should return null for unknown template', () => {
      const template = plugin.getTemplate('nonexistent');
      expect(template).toBeNull();
    });

    it('should have all required template fields', () => {
      const templates = plugin.getTemplates();

      for (const [id, template] of Object.entries(templates)) {
        expect(template.id).toBe(id);
        expect(template.name).toBeDefined();
        expect(template.description).toBeDefined();
        expect(template.fileName).toBeDefined();
        expect(template.colors).toBeDefined();
        expect(template.fonts).toBeDefined();
        expect(template.bestFor).toBeDefined();
      }
    });
  });

  describe('System Prompt', () => {
    it('should generate system prompt with templates', () => {
      const prompt = plugin.getSystemPrompt(mockBrand);

      expect(prompt).toContain('Brand Identity');
      expect(prompt).toContain('Available Design Templates');
      expect(prompt).toContain('Dark Neon');
      expect(prompt).toContain('Elegant Typography');
    });

    it('should include carousel info if provided', async () => {
      const carousel = await plugin.createCarousel({
        name: 'My Carousel',
        aspectRatio: '4:5',
      });

      const prompt = plugin.getSystemPrompt(mockBrand, carousel);

      expect(prompt).toContain('My Carousel');
      expect(prompt).toContain('4:5');
    });
  });

  describe('exportCarousel', () => {
    it('should export carousel with slides', async () => {
      const carousel = await plugin.createCarousel({
        name: 'Export Test',
        aspectRatio: '4:5',
      });

      await plugin.createSlide(carousel.id, {
        html: '<div>Slide 1</div>',
      });

      await plugin.createSlide(carousel.id, {
        html: '<div>Slide 2</div>',
      });

      const result = await plugin.exportCarousel(carousel.id);

      expect(result.slides.length).toBe(2);
      expect(result.count).toBe(2);
    });

    it('should throw error for nonexistent carousel', async () => {
      await expect(plugin.exportCarousel('nonexistent')).rejects.toThrow(
        'Carousel nonexistent not found'
      );
    });
  });

  describe('deleteCarousel', () => {
    it('should delete carousel', async () => {
      const carousel = await plugin.createCarousel({
        name: 'Delete Test',
        aspectRatio: '4:5',
      });

      await plugin.deleteCarousel(carousel.id);

      const retrieved = await plugin.getCarousel(carousel.id);
      expect(retrieved).toBeNull();
    });
  });

  describe('listCarousels', () => {
    it('should list all carousels', async () => {
      await plugin.createCarousel({
        name: 'Carousel 1',
        aspectRatio: '4:5',
      });

      await plugin.createCarousel({
        name: 'Carousel 2',
        aspectRatio: '1:1',
      });

      const carousels = await plugin.listCarousels();

      expect(carousels.length).toBeGreaterThanOrEqual(2);
      expect(carousels.some((c) => c.name === 'Carousel 1')).toBe(true);
      expect(carousels.some((c) => c.name === 'Carousel 2')).toBe(true);
    });
  });
});
