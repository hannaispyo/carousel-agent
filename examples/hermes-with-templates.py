#!/usr/bin/env python3
"""
Example: Using Carousel Templates with Hermes Agent

This shows how to:
1. List available templates
2. Choose a template based on topic
3. Create a carousel using the template as base
4. Customize colors and fonts
"""

import os
from hermes_carrusel_skill.carousel_agent import CarouselAgent
from hermes_carrusel_skill.system_prompt import build_carousel_system_prompt

# Set API URL
os.environ['CAROUSEL_API_BASE'] = 'http://localhost:3000'


# Define brand
BRAND_TECH_STARTUP = {
    'name': 'TechFlow',
    'colors': {
        'primary': '#1E40AF',
        'secondary': '#FFFFFF',
        'accent': '#DC2626',
        'background': '#FFFFFF',
        'surface': '#F3F4F6'
    },
    'fonts': {
        'heading': 'Poppins',
        'body': 'Inter'
    },
    'styleKeywords': ['modern', 'tech-forward', 'bold']
}

BRAND_LUXURY = {
    'name': 'Luxe & Co',
    'colors': {
        'primary': '#000000',
        'secondary': '#FFFFFF',
        'accent': '#D4AF37',  # Gold
        'background': '#FFFFFF',
        'surface': '#F5F5F5'
    },
    'fonts': {
        'heading': 'Playfair Display',
        'body': 'Inter'
    },
    'styleKeywords': ['elegant', 'premium', 'sophisticated']
}

BRAND_PLAYFUL = {
    'name': 'ColoredBox',
    'colors': {
        'primary': '#FF6B6B',
        'secondary': '#9B59B6',
        'accent': '#20C997',
        'background': '#FFFFFF',
        'surface': '#F0FFF4'
    },
    'fonts': {
        'heading': 'Fredoka',
        'body': 'Syne'
    },
    'styleKeywords': ['playful', 'creative', 'fun']
}


def example_tech_startup():
    """
    Example 1: Tech startup carousel using Dark Neon template
    """
    print("\n" + "="*60)
    print("EXAMPLE 1: Tech Startup Carousel (Dark Neon Template)")
    print("="*60)

    # Create agent
    agent = CarouselAgent(
        carousel_id='carousel-tech-001',
        brand_config=BRAND_TECH_STARTUP
    )

    # Get system prompt
    system_prompt = agent.get_system_prompt()

    # The prompt now includes:
    # - Brand identity
    # - Available templates (9 of them)
    # - Instructions to choose a template
    # - Slide rules and design guidelines

    print("\n📋 System Prompt Snippet:")
    print(system_prompt[:500] + "...\n")

    print("🎨 Recommended Template for TechFlow: dark (Dark Neon)")
    print("   Reasons:")
    print("   - Tech startup brand")
    print("   - Modern, cutting-edge vibe")
    print("   - Neon colors match startup aesthetic")
    print("   - Perfect for SaaS positioning")

    # Simulate what Hermes would do:
    print("\n🤖 Hermes would:")
    print("   1. Analyze the topic: 'Create a carousel about cloud infrastructure'")
    print("   2. Look at available templates")
    print("   3. Select 'dark' (Dark Neon) as best match")
    print("   4. Request template content")
    print("   5. Create 8 slides from template")
    print("   6. Customize colors to match TechFlow brand")
    print("   7. Add content about cloud infrastructure")
    print("\n✅ Result: Professional carousel ready in seconds")


def example_luxury_brand():
    """
    Example 2: Luxury brand carousel using Elegant Typography template
    """
    print("\n" + "="*60)
    print("EXAMPLE 2: Luxury Brand Carousel (Elegant Template)")
    print("="*60)

    # Create agent
    agent = CarouselAgent(
        carousel_id='carousel-luxury-001',
        brand_config=BRAND_LUXURY
    )

    print("\n🎨 Recommended Template for Luxe & Co: elegant (Elegant Typography)")
    print("   Reasons:")
    print("   - Sophisticated, high-end aesthetic")
    print("   - Playfair Display serif fonts (luxury)")
    print("   - Generously spaced layouts")
    print("   - Perfect for fashion/luxury brands")

    print("\n📱 Carousel Application:")
    print("   Topic: 'Introduce our new 2026 collection'")
    print("   Slides would be:")
    print("   1. Hook: 'Elegance Redefined' (single word + meaning)")
    print("   2. Setup: Brand heritage and philosophy")
    print("   3. Setup: Design philosophy")
    print("   4. Value: Collection highlights")
    print("   5. Value: Key pieces showcase")
    print("   6. Value: Sustainability commitment")
    print("   7. Summary: The new era of luxury")
    print("   8. CTA: 'Explore the collection' link")


def example_playful_app():
    """
    Example 3: Playful app carousel using Colorful template
    """
    print("\n" + "="*60)
    print("EXAMPLE 3: Playful App Carousel (Colorful Template)")
    print("="*60)

    # Create agent
    agent = CarouselAgent(
        carousel_id='carousel-playful-001',
        brand_config=BRAND_PLAYFUL
    )

    print("\n🎨 Recommended Template for ColoredBox: colorful (Colorful Playful)")
    print("   Reasons:")
    print("   - Vibrant, fun gradient backgrounds")
    print("   - Playful Fredoka + Syne fonts")
    print("   - Emoji-friendly design")
    print("   - Perfect for SaaS and creative apps")

    print("\n📱 Carousel Application:")
    print("   Topic: 'How to get more creative with ColoredBox'")
    print("   Each slide has different gradient background")
    print("   Slides include emojis and playful language")


def example_template_selection():
    """
    Show how to select templates programmatically
    """
    print("\n" + "="*60)
    print("TEMPLATE SELECTION GUIDE")
    print("="*60)

    templates_by_use_case = {
        'Tech Startup': ['dark', 'dynamic', 'minimal'],
        'Luxury Brand': ['elegant', 'editorial'],
        'SaaS App': ['dark', 'colorful', 'minimal'],
        'Educational Content': ['colorful', 'typography_showcase'],
        'Magazine Article': ['editorial', 'elegant'],
        'Portfolio': ['elegant', 'editorial', 'dark'],
        'Corporate': ['minimal', 'elegant'],
        'Creative Agency': ['editorial', 'dynamic'],
    }

    print("\n📋 Template Selection by Use Case:\n")
    for use_case, templates in templates_by_use_case.items():
        print(f"   {use_case:.<30} {', '.join(templates)}")


def example_code_api():
    """
    Show the actual API for working with templates
    """
    print("\n" + "="*60)
    print("TEMPLATE API REFERENCE")
    print("="*60)

    print("""
# List all templates
from carrusel_skill import templateManager, CAROUSEL_TEMPLATES

templates = templateManager.listTemplates()
for t in templates:
    print(f"{t.name} ({t.id}): {t.description}")

# Get specific template
template = templateManager.getTemplate('dark')
print(template.name)          # "Dark Neon"
print(template.colors)        # ['#0a0e27', '#00ff99', ...]
print(template.fonts)         # ['Space Grotesk', 'IBM Plex Mono']
print(template.bestFor)       # ['Tech', 'Startup', 'Gaming', ...]

# Get template content
html_content = templateManager.getTemplateContent('dark')
# Returns full HTML file as string

# Extract body-level content (ready for slides)
body_only = templateManager.extractBodyContent('dark')
# Returns HTML without <!DOCTYPE>, <html>, <head>, <body>

# Get templates by use case
tech_templates = templateManager.getTemplatesByUseCase('tech')
# Returns: [dark, dynamic templates]

# Customize template with brand colors
customized = templateManager.customizeTemplate(
    'elegant',
    {
        'primary': '#2563EB',
        'accent': '#DC2626',
        'secondary': '#FFFFFF'
    },
    {
        'heading': 'Poppins',
        'body': 'Inter'
    }
)
# Returns customized HTML
    """)


def main():
    """Run all examples"""
    print("\n" + "#"*60)
    print("# Carrusel Skill - Template Usage Examples")
    print("#"*60)

    example_tech_startup()
    example_luxury_brand()
    example_playful_app()
    example_template_selection()
    example_code_api()

    print("\n" + "="*60)
    print("KEY TAKEAWAYS")
    print("="*60)
    print("""
✅ Templates provide instant professional designs
✅ AI can automatically choose the best template
✅ Easy to customize for any brand
✅ Responsive and production-ready
✅ Supports all major use cases

🚀 Next Step: Run this example with Hermes to create actual carousels!

To run a real carousel with Hermes:
  1. Start Open Carrusel: cd open-carrusel && npm run dev
  2. Run Hermes agent with carousel tools
  3. AI will automatically leverage templates
  4. Beautiful carousel created in seconds!
    """)


if __name__ == '__main__':
    main()
