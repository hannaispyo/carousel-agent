import axios from 'axios';
export class CarouselAPI {
    constructor(baseURL = 'http://localhost:3000') {
        this.baseURL = baseURL;
        this.client = axios.create({
            baseURL: this.baseURL,
            headers: { 'Content-Type': 'application/json' },
        });
    }
    // Carousel operations
    async createCarousel(name, aspectRatio) {
        const res = await this.client.post('/api/carousels', { name, aspectRatio });
        return res.data;
    }
    async getCarousel(id) {
        const res = await this.client.get(`/api/carousels/${id}`);
        return res.data;
    }
    async listCarousels() {
        const res = await this.client.get('/api/carousels');
        return res.data;
    }
    // Slide operations
    async createSlide(carouselId, html, notes) {
        const res = await this.client.post(`/api/carousels/${carouselId}/slides`, { html, notes });
        return res.data;
    }
    async updateSlide(carouselId, slideId, html) {
        const res = await this.client.put(`/api/carousels/${carouselId}/slides/${slideId}`, { html });
        return res.data;
    }
    async deleteSlide(carouselId, slideId) {
        await this.client.delete(`/api/carousels/${carouselId}/slides/${slideId}`);
    }
    async reorderSlides(carouselId, slideIds) {
        const res = await this.client.put(`/api/carousels/${carouselId}/slides/reorder`, { slideIds });
        return res.data;
    }
    // Brand operations
    async getBrand() {
        const res = await this.client.get('/api/brand');
        return res.data;
    }
    async updateBrand(brand) {
        const res = await this.client.put('/api/brand', brand);
        return res.data;
    }
    // Export
    async exportCarousel(carouselId) {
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
    async updateCaption(carouselId, caption, hashtags) {
        await this.client.put(`/api/carousels/${carouselId}/caption`, { caption, hashtags });
    }
}
export default CarouselAPI;
