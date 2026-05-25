export type AspectRatio = "1:1" | "4:5" | "9:16";
export interface BrandConfig {
    name: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        surface: string;
    };
    fonts: {
        heading: string;
        body: string;
    };
    logoPath?: string;
    styleKeywords: string[];
}
export interface Slide {
    id: string;
    html: string;
    order: number;
    notes?: string;
    createdAt: string;
    updatedAt: string;
}
export interface Carousel {
    id: string;
    name: string;
    aspectRatio: AspectRatio;
    slides: Slide[];
    brand?: BrandConfig;
    caption?: string;
    hashtags?: string[];
    createdAt: string;
    updatedAt: string;
}
export interface CarouselExportResult {
    zipUrl: string;
    slideCount: number;
    exportedAt: string;
}
export interface SlideGenerationRequest {
    carouselId: string;
    prompt: string;
    brand?: BrandConfig;
    referenceImages?: string[];
}
export interface SlideGenerationResult {
    slideId: string;
    html: string;
    previewUrl?: string;
}
