import { CarouselAPI, BrandConfig, Carousel } from 'carrusel-skill';

export interface PaperclipPluginConfig {
  carouselApiBase: string;
  brandConfig: BrandConfig;
}

export class CarouselPlugin {
  private api: CarouselAPI;
  private brandConfig: BrandConfig;

  constructor(config: PaperclipPluginConfig) {
    this.api = new CarouselAPI(config.carouselApiBase);
    this.brandConfig = config.brandConfig;
  }

  async createCarousel(name: string, aspectRatio: '1:1' | '4:5' | '9:16'): Promise<Carousel> {
    return this.api.createCarousel(name, aspectRatio);
  }

  async getCarousel(id: string): Promise<Carousel> {
    return this.api.getCarousel(id);
  }

  async listCarousels(): Promise<Carousel[]> {
    return this.api.listCarousels();
  }

  getBrandConfig(): BrandConfig {
    return this.brandConfig;
  }
}

export * from 'carrusel-skill';
