import { Carousel, Slide, BrandConfig, CarouselExportResult } from './types';
export declare class CarouselAPI {
    private client;
    private baseURL;
    constructor(baseURL?: string);
    createCarousel(name: string, aspectRatio: '1:1' | '4:5' | '9:16'): Promise<Carousel>;
    getCarousel(id: string): Promise<Carousel>;
    listCarousels(): Promise<Carousel[]>;
    createSlide(carouselId: string, html: string, notes?: string): Promise<Slide>;
    updateSlide(carouselId: string, slideId: string, html: string): Promise<Slide>;
    deleteSlide(carouselId: string, slideId: string): Promise<void>;
    reorderSlides(carouselId: string, slideIds: string[]): Promise<Carousel>;
    getBrand(): Promise<BrandConfig>;
    updateBrand(brand: BrandConfig): Promise<BrandConfig>;
    exportCarousel(carouselId: string): Promise<CarouselExportResult>;
    updateCaption(carouselId: string, caption: string, hashtags: string[]): Promise<void>;
}
export default CarouselAPI;
