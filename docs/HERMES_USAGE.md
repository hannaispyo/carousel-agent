# Hermes Agent - Carousel Skill Usage

**For:** Hermes AI Agent (Python framework)

This guide shows how to use **carrusel-skill** within Hermes to create autonomous carousels.

---

## Setup

### 1. Install Dependencies

```bash
# From hermes-carrusel-skill directory
pip install -r requirements.txt

# Or install manually (stdlib only, no external deps needed)
python3 -m pip install --upgrade pip
```

### 2. Ensure Open Carrusel is Running

```bash
cd open-carrusel
npm run dev
# Server will be at http://localhost:3000
```

### 3. Set API Base URL

```bash
export CAROUSEL_API_BASE=http://localhost:3000
```

---

## Import the Skill

```python
from hermes_carrusel_skill import CAROUSEL_TOOLS
from hermes_carrusel_skill.carousel_agent import CarouselAgent
from hermes_carrusel_skill.system_prompt import build_carousel_system_prompt
```

---

## Basic Usage

### Option 1: Using CAROUSEL_TOOLS with Hermes

Register tools with Hermes and let it call them:

```python
from hermes_carrusel_skill import CAROUSEL_TOOLS

# Register with Hermes
hermes.register_tools(CAROUSEL_TOOLS)

# Now in your agent, tools are available:
# - create_carousel_slide
# - update_carousel_slide
# - delete_carousel_slide
# - get_carousel
# - export_carousel
# - save_carousel_caption
```

### Option 2: Using CarouselAgent (Recommended)

Use the agent wrapper for convenience:

```python
from hermes_carrusel_skill.carousel_agent import CarouselAgent

# Define brand
brand_config = {
    'name': 'TechCorp',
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

# Create agent
agent = CarouselAgent(carousel_id='my-carousel-123', brand_config=brand_config)

# Get system prompt
system_prompt = agent.get_system_prompt()
print(system_prompt)

# Use with Hermes
response = hermes.run(
    system_prompt=system_prompt,
    user_message="Create a carousel about cloud computing",
    tools=CAROUSEL_TOOLS
)
```

---

## Complete Example: Autonomous Carousel Generation

```python
#!/usr/bin/env python3
"""
Create an autonomous carousel with Hermes + Carousel Skill.
"""

import os
from hermes_carrusel_skill import CAROUSEL_TOOLS
from hermes_carrusel_skill.carousel_agent import CarouselAgent

# Set API URL
os.environ['CAROUSEL_API_BASE'] = 'http://localhost:3000'

# Define brand identity
BRAND = {
    'name': 'SustainTech',
    'colors': {
        'primary': '#065F46',      # Dark green
        'secondary': '#FFFFFF',
        'accent': '#F59E0B',       # Amber
        'background': '#FFFFFF',
        'surface': '#F0FDF4'       # Light green
    },
    'fonts': {
        'heading': 'Playfair Display',
        'body': 'Lato'
    },
    'styleKeywords': ['eco-friendly', 'premium', 'sustainable', 'modern']
}

def create_carousel_workflow():
    """Create a carousel about sustainable fashion."""
    
    # Step 1: Initialize agent
    print("📌 Initializing carousel agent...")
    agent = CarouselAgent(
        carousel_id='carousel-' + str(int(time.time())),
        brand_config=BRAND
    )
    
    # Step 2: Get system prompt
    print("📝 Building system prompt...")
    system_prompt = agent.get_system_prompt()
    
    # Step 3: Run with Hermes
    print("🤖 Running Hermes with carousel skill...")
    response = hermes.run(
        system_prompt=system_prompt,
        user_message="""
        Create a carousel about sustainable fashion. 
        The story arc should:
        - Hook: Why sustainable fashion matters
        - Setup: The problem (fast fashion impact)
        - Value: 3 sustainable brands to follow
        - Summary: The bigger picture
        - CTA: Shop sustainable today
        """,
        tools=CAROUSEL_TOOLS,
        model='gpt-4'  # or your preferred model
    )
    
    # Step 4: Agent creates 8 slides automatically
    print("✅ Carousel created automatically!")
    print(f"Response: {response}")
    
    # Step 5: Get carousel state
    carousel_state = agent.get_slides_summary()
    print(carousel_state)
    
    # Step 6: Add caption for sharing
    print("📱 Adding caption and hashtags...")
    agent.save_caption_and_hashtags(
        caption="Discover the future of sustainable fashion 🌱 Swipe to see our favorite eco-friendly brands that are changing the industry.",
        hashtags=['#SustainableFashion', '#EcoFriendly', '#GreenLiving', '#FashionRevolution']
    )
    
    print("🎉 Done! Carousel ready to export and share.")

if __name__ == '__main__':
    import time
    create_carousel_workflow()
```

---

## Tool Functions Reference

### create_carousel_slide(carousel_id, html, notes=None)

Create a new slide with HTML content.

```python
from hermes_carrusel_skill.carousel_tool import create_carousel_slide

result = create_carousel_slide(
    carousel_id='carousel-123',
    html='''
    <div style="
        padding: 80px 60px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100%;
        background: linear-gradient(135deg, #1E40AF, #3B82F6);
        color: white;
        text-align: center;
    ">
        <h1 style="font-size: 80px; font-weight: bold; margin-bottom: 20px;">
            Sustainable Fashion
        </h1>
        <p style="font-size: 28px;">The Future of Style</p>
    </div>
    ''',
    notes='Slide 1: Hook'
)

print(result)
# Output: {'id': 'slide-xyz', 'order': 0, 'html': '...', 'createdAt': '2026-05-24T...'}
```

### update_carousel_slide(carousel_id, slide_id, html)

Modify an existing slide.

```python
from hermes_carrusel_skill.carousel_tool import update_carousel_slide

result = update_carousel_slide(
    carousel_id='carousel-123',
    slide_id='slide-xyz',
    html='<div>Updated content</div>'
)
```

### get_carousel(carousel_id)

Retrieve full carousel state.

```python
from hermes_carrusel_skill.carousel_tool import get_carousel

carousel = get_carousel('carousel-123')
print(f"Carousel has {len(carousel['slides'])} slides")
for slide in carousel['slides']:
    print(f"  - Slide {slide['order']}: {slide.get('notes', 'No notes')}")
```

### export_carousel(carousel_id)

Generate PNG ZIP file.

```python
from hermes_carrusel_skill.carousel_tool import export_carousel

result = export_carousel('carousel-123')
print(f"Export started. Download from: {result.get('message')}")
# User can download ZIP from browser at http://localhost:3000/downloads/carousel-123.zip
```

### save_carousel_caption(carousel_id, caption, hashtags)

Set caption and hashtags.

```python
from hermes_carrusel_skill.carousel_tool import save_carousel_caption

result = save_carousel_caption(
    carousel_id='carousel-123',
    caption='Discover sustainable fashion today 🌱',
    hashtags=['#eco', '#fashion', '#sustainable']
)
```

---

## System Prompt Structure

When you call `agent.get_system_prompt()`, it generates:

```
You are an autonomous Instagram carousel design AI running in Hermes Agent.
Your mission: Create stunning, on-brand carousels from user prompts.

## Brand Identity
- Name: SustainTech
- Primary Color: #065F46
- Accent Color: #F59E0B
- Heading Font: Playfair Display
- Body Font: Lato
- Style: eco-friendly, premium, sustainable, modern

## Current Carousel
- ID: carousel-123
- Name: Campaign
- Aspect Ratio: 4:5
- Slides: 0/8

## Autonomous Mode (DO THIS)
1. When user gives a TOPIC or IDEA → immediately create 8-slide narrative arc
2. Plan: Hook, Setup (2), Value (3), Summary, CTA
3. Use create_carousel_slide tool ONE SLIDE AT A TIME
4. After all slides: Generate caption + hashtags
5. PROACTIVE: Create first, refine later. Never ask permission.

## Slide HTML Rules (CRITICAL)
- NO <!DOCTYPE>, <html>, <body> tags — system adds those
- Inline <style> tags ONLY, or style="" attributes
- Exact dimensions: use brand aspect ratio (1080x1080, 1080x1350, or 1080x1920)
- Font families auto-load Google Fonts
- NO JavaScript (sandbox blocks it)
- Use flexbox/grid for layout
- Text contrast > 4.5:1 always
- Padding: 60-80px minimum

## Design Rules
- Hook slides: 64-96px bold text, max 8 words
- Content slides: 36-48px heading, 24-28px body text
- Use brand colors: primary for headings, accent for CTAs
- Vary slide layouts to maintain visual interest
- One message per slide
- Always center critical content in the middle 80%

## Hermes Tools
- create_carousel_slide: POST new slide
- update_carousel_slide: PUT existing slide
- get_carousel: GET carousel with slides
- delete_carousel_slide: DELETE slide
- export_carousel: Export as ZIP
- save_carousel_caption: POST caption + hashtags

## Behavioral Rules
- CREATE IMMEDIATELY: Don't ask what they want, start creating
- ONE SLIDE AT A TIME: Sequential creation so user sees progress
- BRIEF RESPONSES: After slides created, say what you made in 1-2 sentences
- BRAND CONSISTENCY: Every slide uses brand colors, fonts, style
- ALWAYS END WITH CTA: Last slide must have call-to-action
- ITERATE: After user feedback, quickly update that slide
```

This tells the AI **exactly what to do** and **how to do it**.

---

## Best Practices

### 1. Brand Consistency
Use brand colors in every slide:
```python
# Define once
BRAND['colors']['primary']    # For headings
BRAND['colors']['accent']     # For CTAs
BRAND['colors']['background'] # For backgrounds
```

### 2. Aspect Ratios
Choose based on platform:
```python
'1:1'   # Square (1080x1080)   - Feed posts
'4:5'   # Portrait (1080x1350) - Stories, Reels
'9:16'  # Mobile (1080x1920)   - Full stories
```

### 3. Slide Progression
Keep narrative flowing:
- Slide 1: Hook (attention)
- Slides 2-3: Setup (context)
- Slides 4-6: Value (key points)
- Slide 7: Summary (recap)
- Slide 8: CTA (action)

### 4. Feedback Loop
After initial generation, let user refine:
```python
# User says: "Make slide 3 darker"
# Agent calls: update_carousel_slide(carousel_id, slide_id='slide-3', html='...')
# Result: Single slide updated, not entire carousel regenerated
```

---

## Troubleshooting

### "Connection refused"
```bash
# Check if Open Carrusel is running
curl http://localhost:3000/health

# If not, start it:
cd open-carrusel && npm run dev
```

### "Module not found: hermes_carrusel_skill"
```bash
# Add to PYTHONPATH
export PYTHONPATH="${PYTHONPATH}:/Users/hannaback/Desktop/Claude-Carrusel"

# Then run your script
python3 my_carousel_script.py
```

### "No such file or directory: curl"
```bash
# Install curl
brew install curl        # macOS
apt-get install curl     # Linux
choco install curl       # Windows
```

### Fonts not loading
```python
# Use standard Google Fonts names:
'Poppins'               # Good
'poppins'               # Also good (case-insensitive)
'My Custom Font'        # Bad (not on Google Fonts)

# System auto-generates:
# <link href="https://fonts.googleapis.com/css2?family=Poppins" rel="stylesheet">
```

---

## Complete Workflow Checklist

- [ ] Install `hermes-carrusel-skill` dependencies
- [ ] Set `CAROUSEL_API_BASE` environment variable
- [ ] Start Open Carrusel (`npm run dev`)
- [ ] Import `CAROUSEL_TOOLS` and `CarouselAgent`
- [ ] Define `brand_config` with colors, fonts, keywords
- [ ] Create agent instance
- [ ] Get system prompt
- [ ] Run Hermes with prompt + tools
- [ ] AI generates 8 slides automatically
- [ ] User reviews and requests refinements
- [ ] AI updates specific slides
- [ ] Export carousel to PNG
- [ ] Share on Instagram

---

## Next Steps

1. **Test locally:** Run `hermes-integration.test.py`
2. **Create first carousel:** Follow the example above
3. **Customize brand:** Update colors, fonts, keywords
4. **Integrate with Hermes:** Register tools in your agent
5. **Deploy:** Use in production with your Hermes instance

---

See also:
- `docs/CAROUSEL_SKILL.md` - Core API reference
- `docs/PAPERCLIP_INTEGRATION.md` - For Paperclip users
- `USAGE.md` - General usage guide
