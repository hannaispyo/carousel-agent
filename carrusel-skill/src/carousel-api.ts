import axios, { AxiosInstance } from 'axios';
import { Carousel, Slide, BrandConfig, CarouselExportResult, SlideGenerationResult } from './types';

export class CarouselAPI {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = 'http://localhost:3000') {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Carousel operations
  async createCarousel(name: string, aspectRatio: '1:1' | '4:5' | '9:16'): Promise<Carousel> {
    const res = await this.client.post('/api/carousels', { name, aspectRatio });
    return res.data;
  }

  async getCarousel(id: string): Promise<Carousel> {
    const res = await this.client.get(`/api/carousels/${id}`);
    return res.data;
  }

  async listCarousels(): Promise<Carousel[]> {
    const res = await this.client.get('/api/carousels');
    return res.data;
  }

  // Slide operations
  async createSlide(carouselId: string, html: string, notes?: string): Promise<Slide> {
    const res = await this.client.post(`/api/carousels/${carouselId}/slides`, { html, notes });
    return res.data;
  }

  async updateSlide(carouselId: string, slideId: string, html: string): Promise<Slide> {
    const res = await this.client.put(`/api/carousels/${carouselId}/slides/${slideId}`, { html });
    return res.data;
  }

  async deleteSlide(carouselId: string, slideId: string): Promise<void> {
    await this.client.delete(`/api/carousels/${carouselId}/slides/${slideId}`);
  }

  async reorderSlides(carouselId: string, slideIds: string[]): Promise<Carousel> {
    const res = await this.client.put(`/api/carousels/${carouselId}/slides/reorder`, { slideIds });
    return res.data;
  }

  // Brand operations
  async getBrand(): Promise<BrandConfig> {
    const res = await this.client.get('/api/brand');
    return res.data;
  }

  async updateBrand(brand: BrandConfig): Promise<BrandConfig> {
    const res = await this.client.put('/api/brand', brand);
    return res.data;
  }

  // Export
  async exportCarousel(carouselId: string): Promise<CarouselExportResult> {
    const res = await this.client.post(`/api/carousels/${carouselId}/export`, {}, {
      responseType: 'blob',
    });
    return {
      zipUrl: URL.createObjectURL(res.data),
      slideCount: (await this.getCarousel(carouselId)).slides.length,
      exportedAt: new Date().toISOString(),
    };
  }

  // Caption & hashtags
  async updateCaption(carouselId: string, caption: string, hashtags: string[]): Promise<Carousel> {
    const res = await this.client.put(`/api/carousels/${carouselId}/caption`, { caption, hashtags });
    return res.data;
  }
}

export default CarouselAPI;
