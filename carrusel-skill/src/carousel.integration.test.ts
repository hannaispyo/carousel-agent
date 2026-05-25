import { BrandConfig, AspectRatio } from './types';
import CarouselAPIImpl from './carousel-api';

describe('Carousel Skill Integration', () => {
  const apiBase = process.env.CAROUSEL_API_BASE || 'http://localhost:3000';
  const api = new CarouselAPIImpl(apiBase);

  const testBrand: BrandConfig = {
    name: 'Test Brand',
    colors: {
      primary: '#000000',
      secondary: '#FFFFFF',
      accent: '#FF0000',
      background: '#FFFFFF',
      surface: '#F5F5F5',
    },
    fonts: {
      heading: 'Inter',
      body: 'Inter',
    },
    styleKeywords: ['modern', 'clean'],
  };

  describe('Carousel Creation', () => {
    it('should create a carousel with valid aspect ratio', async () => {
      const carousel = await api.createCarousel('Test Carousel', '4:5');
      expect(carousel.id).toBeDefined();
      expect(carousel.name).toBe('Test Carousel');
      expect(carousel.aspectRatio).toBe('4:5');
    });

    it('should support all aspect ratios', async () => {
      const ratios: AspectRatio[] = ['1:1', '4:5', '9:16'];
      for (const ratio of ratios) {
        const carousel = await api.createCarousel(`Test ${ratio}`, ratio);
        expect(carousel.aspectRatio).toBe(ratio);
      }
    });
  });

  describe('Slide Operations', () => {
    let carouselId: string;

    beforeAll(async () => {
      const carousel = await api.createCarousel('Slide Test', '4:5');
      carouselId = carousel.id;
    });

    it('should create a slide with HTML', async () => {
      const html = '<div style="padding: 60px;"><h1>Hook</h1></div>';
      const slide = await api.createSlide(carouselId, html);
      expect(slide.id).toBeDefined();
      expect(slide.order).toBe(0);
    });

    it('should update an existing slide', async () => {
      const carousel = await api.getCarousel(carouselId);
      const slide = carousel.slides[0];
      const newHtml = '<div style="padding: 60px;"><h1>Updated</h1></div>';
      const updated = await api.updateSlide(carouselId, slide.id, newHtml);
      expect(updated.html).toBe(newHtml);
    });

    it('should delete a slide', async () => {
      const carousel = await api.getCarousel(carouselId);
      const slideId = carousel.slides[0].id;
      await api.deleteSlide(carouselId, slideId);
      const updated = await api.getCarousel(carouselId);
      expect(updated.slides.length).toBeLessThan(carousel.slides.length);
    });
  });

  describe('Carousel Metadata', () => {
    let carouselId: string;

    beforeAll(async () => {
      const carousel = await api.createCarousel('Metadata Test', '4:5');
      carouselId = carousel.id;
    });

    it('should set caption and hashtags', async () => {
      const caption = 'Test carousel caption';
      const hashtags = ['#test', '#carousel'];
      await api.updateCaption(carouselId, caption, hashtags);
      const carousel = await api.getCarousel(carouselId);
      expect(carousel.caption).toBe(caption);
      expect(carousel.hashtags).toEqual(hashtags);
    });
  });

  describe('Export', () => {
    it('should export carousel as PNG ZIP', async () => {
      const carousel = await api.createCarousel('Export Test', '4:5');
      const html = '<div style="padding: 60px; text-align: center;"><h1>Export</h1></div>';
      await api.createSlide(carousel.id, html);

      const result = await api.exportCarousel(carousel.id);
      expect(result.zipUrl).toBeDefined();
      expect(result.slideCount).toBeGreaterThan(0);
    });
  });
});
