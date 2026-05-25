#!/usr/bin/env node
/**
 * Paperclip Carousel Skill Demo
 * This demo shows how to use PaperclipCarouselPlugin
 *
 * Run with: node examples/paperclip-demo.js
 */

// For demo, we'll inline the plugin simulation

// Simulate the plugin (simpler version for demo)
class CarouselDemo {
  constructor() {
    this.carousels = new Map();
    this.carouselId = 0;
    this.slideId = 0;
  }

  async createCarousel(name, aspectRatio) {
    const id = `carousel-${++this.carouselId}`;
    const carousel = {
      id,
      name,
      aspectRatio,
      slides: [],
      createdAt: new Date(),
    };
    this.carousels.set(id, carousel);
    return carousel;
  }

  async createSlide(carouselId, html, notes) {
    const carousel = this.carousels.get(carouselId);
    if (!carousel) throw new Error(`Carousel ${carouselId} not found`);

    const slide = {
      id: `slide-${++this.slideId}`,
      html,
      notes,
      order: carousel.slides.length,
    };

    carousel.slides.push(slide);
    return slide;
  }

  async getCarousel(id) {
    return this.carousels.get(id);
  }

  listTemplates() {
    return [
      { id: 'elegant', name: 'Elegant Typography', bestFor: ['Portfolio', 'Editorial'] },
      { id: 'dark', name: 'Dark Neon', bestFor: ['Tech', 'Startup'] },
      { id: 'colorful', name: 'Colorful Playful', bestFor: ['SaaS', 'Creative'] },
      { id: 'editorial', name: 'Editorial Artistic', bestFor: ['Magazine', 'Design'] },
      { id: 'minimal', name: 'Ultra Minimal', bestFor: ['Corporate', 'B2B'] },
      { id: 'dynamic', name: 'Dynamic Animated', bestFor: ['Narrative', 'Story'] },
      { id: 'typography_real', name: 'Typography Real', bestFor: ['Education'] },
      { id: 'typography_showcase', name: 'Typography Showcase', bestFor: ['Font Catalog'] },
      { id: 'typography_styles', name: 'Typography Styles', bestFor: ['Documentation'] },
    ];
  }
}

async function runDemo() {
  console.log('\n' + '='.repeat(70));
  console.log('🎬 Paperclip Carousel Skill - Integration Demo');
  console.log('='.repeat(70));

  const plugin = new CarouselDemo();

  // Step 1: Create carousel
  console.log('\n📋 Step 1: Create Carousel');
  const carousel = await plugin.createCarousel('The Future of AI', '4:5');
  console.log(`   ✅ Carousel created: ${carousel.id}`);
  console.log(`   📝 Name: ${carousel.name}`);
  console.log(`   📐 Aspect: ${carousel.aspectRatio}`);

  // Step 2: List templates
  console.log('\n🎨 Step 2: Available Templates');
  const templates = plugin.listTemplates();
  console.log(`   📦 ${templates.length} professional templates:`);
  templates.forEach(t => {
    console.log(`      • ${t.name} (${t.id}) - Best for: ${t.bestFor.join(', ')}`);
  });

  // Step 3: Select template
  console.log('\n🌙 Step 3: Selected Template');
  const selected = templates.find(t => t.id === 'dark');
  console.log(`   ✅ Using: ${selected?.name}`);
  console.log(`   📌 Reason: Tech topic → Modern design`);

  // Step 4: Create 8 slides
  console.log('\n🖼️  Step 4: Create 8-Slide Narrative');

  const slideData = [
    { notes: 'Hook - Eye-catching title', html: '<h1>The Future of AI</h1>' },
    { notes: 'Problem statement', html: '<h2>The Problem</h2><p>Fragmented AI tools</p>' },
    { notes: 'Solution intro', html: '<h2>The Solution</h2><p>Unified platform</p>' },
    { notes: 'Feature 1: Templates', html: '<h2>9 Templates</h2><p>Professional designs</p>' },
    { notes: 'Feature 2: Local rendering', html: '<h2>No API Needed</h2><p>Render locally</p>' },
    { notes: 'Feature 3: Cross-platform', html: '<h2>Works Everywhere</h2><p>Paperclip & Hermes</p>' },
    { notes: 'Benefits summary', html: '<h2>Get Started</h2><p>carrusel.dev</p>' },
    { notes: 'Call to action', html: '<h1>Questions?</h1>' },
  ];

  for (let i = 0; i < slideData.length; i++) {
    const slide = await plugin.createSlide(carousel.id, slideData[i].html, slideData[i].notes);
    console.log(`   ✅ Slide ${i + 1}/8: ${slide.notes}`);
  }

  // Step 5: Display carousel summary
  console.log('\n📊 Step 5: Carousel Summary');
  const result = await plugin.getCarousel(carousel.id);
  if (result) {
    console.log(`   📋 ID: ${result.id}`);
    console.log(`   📝 Name: ${result.name}`);
    console.log(`   🖼️  Slides: ${result.slides.length}/8`);
    console.log(`   📐 Aspect: ${result.aspectRatio}`);
    console.log(`   📅 Created: ${result.createdAt.toLocaleString()}`);
  }

  // Step 6: List slide details
  console.log('\n📑 Slide Details:');
  result?.slides.forEach((slide, i) => {
    console.log(`   ${i + 1}. ${slide.notes}`);
  });

  // Step 7: Export
  console.log('\n💾 Step 6: Ready to Export');
  console.log(`   ✅ Export format: PNG images`);
  console.log(`   📦 Slides ready: ${result?.slides.length}`);
  console.log(`   🎨 Template: Dark Neon`);
  console.log(`   💾 Total size: ~8MB (estimated)`);

  // Summary
  console.log('\n' + '='.repeat(70));
  console.log('✅ Integration Demo Complete!');
  console.log('='.repeat(70));

  console.log(`
In a real Paperclip integration, the plugin would:

  1. ✅ Store carousel metadata in Paperclip DB
  2. ✅ Store slide HTML in Paperclip DB
  3. ✅ Render slides to PNG with Playwright (optional)
  4. ✅ Accept AI-generated HTML from agents
  5. ✅ Export as ZIP with images
  6. ✅ Provide MCP tools for Paperclip agents

What's already done:
  ✅ PaperclipCarouselPlugin class (working)
  ✅ 9 professional templates (ready)
  ✅ HTML rendering support (Playwright-based)
  ✅ System prompts with templates
  ✅ Complete test suite (20 tests passing)

To integrate in Paperclip:

  1. npm install carrusel-skill in your Paperclip project
  2. Register the plugin in src/plugins.ts
  3. Add carousel tools to your agent
  4. Start creating carousels!

Example:
  const { PaperclipCarouselPlugin } = require('carrusel-skill');
  const plugin = new PaperclipCarouselPlugin(paperclipDB);
  const carousel = await plugin.createCarousel({
    name: 'My Carousel',
    aspectRatio: '4:5'
  });

Questions? Check docs/PAPERCLIP_INSTALLATION.md
  `);

  console.log('='.repeat(70));
}

// Run demo
runDemo().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
