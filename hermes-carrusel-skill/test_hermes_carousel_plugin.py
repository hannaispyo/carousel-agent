"""
Tests for HermesCarouselPlugin
"""

import pytest
from hermes_carousel_plugin import HermesCarouselPlugin
from template_manager import CAROUSEL_TEMPLATES


MOCK_BRAND = {
    "name": "Test Brand",
    "colors": {
        "primary": "#2563EB",
        "secondary": "#FFFFFF",
        "accent": "#DC2626",
        "background": "#FFFFFF",
        "surface": "#F3F4F6",
    },
    "fonts": {
        "heading": "Poppins",
        "body": "Inter",
    },
    "styleKeywords": ["modern", "test"],
}


class TestHermesCarouselPlugin:
    """Test suite for HermesCarouselPlugin"""

    def setup_method(self):
        """Set up test fixtures"""
        self.plugin = HermesCarouselPlugin(
            carousel_id="test-carousel-001",
            brand_config=MOCK_BRAND,
        )

    def test_init(self):
        """Test plugin initialization"""
        assert self.plugin.carousel_id == "test-carousel-001"
        assert self.plugin.carousel["name"] == "New Carousel"
        assert self.plugin.carousel["aspectRatio"] == "4:5"
        assert self.plugin.carousel["slides"] == []

    def test_get_carousel(self):
        """Test getting carousel"""
        carousel = self.plugin.get_carousel()
        assert carousel["id"] == "test-carousel-001"
        assert carousel["name"] == "New Carousel"

    def test_create_slide(self):
        """Test creating a slide"""
        slide = self.plugin.create_slide(
            html="<div>Test Slide</div>",
            notes="Test slide notes",
        )

        assert slide["id"] is not None
        assert slide["html"] == "<div>Test Slide</div>"
        assert slide["notes"] == "Test slide notes"
        assert slide["order"] == 0

    def test_create_multiple_slides(self):
        """Test creating multiple slides"""
        slide1 = self.plugin.create_slide(html="<div>Slide 1</div>")
        slide2 = self.plugin.create_slide(html="<div>Slide 2</div>")
        slide3 = self.plugin.create_slide(html="<div>Slide 3</div>")

        carousel = self.plugin.get_carousel()
        assert len(carousel["slides"]) == 3
        assert slide1["order"] == 0
        assert slide2["order"] == 1
        assert slide3["order"] == 2

    def test_update_slide(self):
        """Test updating a slide"""
        slide = self.plugin.create_slide(html="<div>Original</div>")

        updated = self.plugin.update_slide(
            slide_id=slide["id"],
            html="<div>Updated</div>",
            notes="New notes",
        )

        assert updated is not None
        assert updated["html"] == "<div>Updated</div>"
        assert updated["notes"] == "New notes"

    def test_update_nonexistent_slide(self):
        """Test updating a slide that doesn't exist"""
        updated = self.plugin.update_slide(
            slide_id="nonexistent",
            html="<div>Test</div>",
        )

        assert updated is None

    def test_get_slides_summary(self):
        """Test getting slides summary"""
        self.plugin.create_slide(html="<div>1</div>", notes="Hook")
        self.plugin.create_slide(html="<div>2</div>", notes="Setup")

        summary = self.plugin.get_slides_summary()

        assert "2 slides" in summary
        assert "Hook" in summary
        assert "Setup" in summary

    def test_get_templates(self):
        """Test getting all templates"""
        templates = self.plugin.get_templates()

        assert len(templates) == 9
        assert "dark" in templates
        assert "elegant" in templates
        assert "colorful" in templates

    def test_get_template(self):
        """Test getting specific template"""
        template = self.plugin.get_template("dark")

        assert template is not None
        assert template["name"] == "Dark Neon"
        assert "Tech" in template["bestFor"]

    def test_get_template_nonexistent(self):
        """Test getting nonexistent template"""
        template = self.plugin.get_template("nonexistent")
        assert template is None

    def test_get_templates_by_use_case(self):
        """Test filtering templates by use case"""
        tech_templates = self.plugin.get_templates_by_use_case("tech")

        assert len(tech_templates) > 0
        assert any(t["id"] == "dark" for t in tech_templates)

    def test_get_system_prompt(self):
        """Test system prompt generation"""
        prompt = self.plugin.get_system_prompt()

        assert "Test Brand" in prompt
        assert "Available Design Templates" in prompt
        assert "Dark Neon" in prompt
        assert "Elegant Typography" in prompt

    def test_export(self):
        """Test exporting carousel"""
        self.plugin.create_slide(html="<div>Slide 1</div>")
        self.plugin.create_slide(html="<div>Slide 2</div>")

        result = self.plugin.export()

        assert result["count"] == 2
        assert len(result["slides"]) == 2
        assert "exportedAt" in result

    def test_customize_template(self):
        """Test customizing template with brand colors"""
        customized = self.plugin.customize_template(
            template_id="elegant",
            colors={"primary": "#FF0000"},
            fonts={"heading": "Playfair Display"},
        )

        # Customized should be a modified HTML string or similar
        assert customized is not None


class TestTemplateManager:
    """Test template manager"""

    def test_carousel_templates_metadata(self):
        """Test template metadata is complete"""
        for template_id, template in CAROUSEL_TEMPLATES.items():
            assert template["id"] == template_id
            assert "name" in template
            assert "description" in template
            assert "fileName" in template
            assert "colors" in template
            assert "fonts" in template
            assert "bestFor" in template

    def test_all_templates_have_required_fields(self):
        """Test all templates have required structure"""
        required_fields = ["id", "name", "description", "fileName", "colors", "fonts", "bestFor"]

        for template in CAROUSEL_TEMPLATES.values():
            for field in required_fields:
                assert field in template, f"Template missing {field}"

    def test_template_names_are_unique(self):
        """Test all template names are unique"""
        names = [t["name"] for t in CAROUSEL_TEMPLATES.values()]
        assert len(names) == len(set(names))

    def test_template_file_names(self):
        """Test template file names match pattern"""
        for template in CAROUSEL_TEMPLATES.values():
            assert template["fileName"].endswith(".html")
            assert "carousel-" in template["fileName"]


class TestTemplateFiltering:
    """Test template filtering functionality"""

    def test_filter_by_professional(self):
        """Test filtering professional templates"""
        professional = [
            t for t in CAROUSEL_TEMPLATES.values()
            if "Professional" in t.get("bestFor", [])
        ]
        assert len(professional) > 0

    def test_filter_by_modern(self):
        """Test filtering modern/tech templates"""
        modern = [
            t for t in CAROUSEL_TEMPLATES.values()
            if "Tech" in t.get("bestFor", []) or "Modern" in t.get("bestFor", [])
        ]
        assert "dark" in [t["id"] for t in modern]

    def test_filter_by_playful(self):
        """Test filtering playful templates"""
        playful = [
            t for t in CAROUSEL_TEMPLATES.values()
            if "Creative" in t.get("bestFor", []) or "Playful" in t.get("bestFor", [])
        ]
        assert len(playful) > 0


class TestMultipleCarousels:
    """Test working with multiple carousels"""

    def test_separate_carousel_instances(self):
        """Test that multiple plugin instances are independent"""
        plugin1 = HermesCarouselPlugin("carousel-1", MOCK_BRAND)
        plugin2 = HermesCarouselPlugin("carousel-2", MOCK_BRAND)

        plugin1.create_slide(html="<div>Plugin 1</div>")
        plugin2.create_slide(html="<div>Plugin 2</div>")

        carousel1 = plugin1.get_carousel()
        carousel2 = plugin2.get_carousel()

        assert len(carousel1["slides"]) == 1
        assert len(carousel2["slides"]) == 1
        assert carousel1["slides"][0]["html"] == "<div>Plugin 1</div>"
        assert carousel2["slides"][0]["html"] == "<div>Plugin 2</div>"


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
