#!/usr/bin/env python3
"""
Simple test runner for HermesCarouselPlugin (no pytest dependency)
"""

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


def test(name, fn):
    """Simple test runner"""
    try:
        fn()
        print(f"✅ {name}")
        return True
    except AssertionError as e:
        print(f"❌ {name}: {e}")
        return False
    except Exception as e:
        print(f"❌ {name}: {type(e).__name__}: {e}")
        return False


# Tests
passed = 0
total = 0


def test_init():
    plugin = HermesCarouselPlugin("test-carousel-001", MOCK_BRAND)
    assert plugin.carousel_id == "test-carousel-001"
    assert plugin.carousel["name"] == "New Carousel"
    assert plugin.carousel["aspectRatio"] == "4:5"
    assert plugin.carousel["slides"] == []


def test_get_carousel():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    carousel = plugin.get_carousel()
    assert carousel["id"] == "test-carousel"
    assert carousel["name"] == "New Carousel"


def test_create_slide():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    slide = plugin.create_slide(
        html="<div>Test Slide</div>",
        notes="Test notes",
    )
    assert slide["id"] is not None
    assert slide["html"] == "<div>Test Slide</div>"
    assert slide["notes"] == "Test notes"
    assert slide["order"] == 0


def test_create_multiple_slides():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    slide1 = plugin.create_slide(html="<div>Slide 1</div>")
    slide2 = plugin.create_slide(html="<div>Slide 2</div>")
    slide3 = plugin.create_slide(html="<div>Slide 3</div>")

    carousel = plugin.get_carousel()
    assert len(carousel["slides"]) == 3
    assert slide1["order"] == 0
    assert slide2["order"] == 1
    assert slide3["order"] == 2


def test_update_slide():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    slide = plugin.create_slide(html="<div>Original</div>")

    updated = plugin.update_slide(
        slide_id=slide["id"],
        html="<div>Updated</div>",
        notes="New notes",
    )

    assert updated is not None
    assert updated["html"] == "<div>Updated</div>"
    assert updated["notes"] == "New notes"


def test_update_nonexistent_slide():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    updated = plugin.update_slide(
        slide_id="nonexistent",
        html="<div>Test</div>",
    )
    assert updated is None


def test_get_slides_summary():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    plugin.create_slide(html="<div>1</div>", notes="Hook")
    plugin.create_slide(html="<div>2</div>", notes="Setup")

    summary = plugin.get_slides_summary()
    assert "2 slides" in summary
    assert "Hook" in summary
    assert "Setup" in summary


def test_get_templates():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    templates = plugin.get_templates()
    assert len(templates) == 9
    assert "dark" in templates
    assert "elegant" in templates


def test_get_template():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    template = plugin.get_template("dark")
    assert template is not None
    assert template["name"] == "Dark Neon"
    assert "Tech" in template["bestFor"]


def test_get_template_nonexistent():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    template = plugin.get_template("nonexistent")
    assert template is None


def test_get_system_prompt():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    prompt = plugin.get_system_prompt()
    assert "Test Brand" in prompt
    assert "Available Design Templates" in prompt
    assert "Dark Neon" in prompt


def test_export():
    plugin = HermesCarouselPlugin("test-carousel", MOCK_BRAND)
    plugin.create_slide(html="<div>Slide 1</div>")
    plugin.create_slide(html="<div>Slide 2</div>")

    result = plugin.export()
    assert result["count"] == 2
    assert len(result["slides"]) == 2
    assert "exportedAt" in result


def test_templates_have_required_fields():
    for template_id, template in CAROUSEL_TEMPLATES.items():
        assert template["id"] == template_id
        assert "name" in template
        assert "description" in template
        assert "fileName" in template
        assert "colors" in template
        assert "fonts" in template
        assert "bestFor" in template


# Run all tests
if __name__ == "__main__":
    tests = [
        ("Init", test_init),
        ("Get carousel", test_get_carousel),
        ("Create slide", test_create_slide),
        ("Create multiple slides", test_create_multiple_slides),
        ("Update slide", test_update_slide),
        ("Update nonexistent slide", test_update_nonexistent_slide),
        ("Get slides summary", test_get_slides_summary),
        ("Get templates", test_get_templates),
        ("Get template", test_get_template),
        ("Get template nonexistent", test_get_template_nonexistent),
        ("Get system prompt", test_get_system_prompt),
        ("Export", test_export),
        ("Templates have required fields", test_templates_have_required_fields),
    ]

    passed = 0
    failed = 0

    print("\n🧪 Running HermesCarouselPlugin Tests\n")

    for name, fn in tests:
        if test(name, fn):
            passed += 1
        else:
            failed += 1

    total = passed + failed
    print(f"\n📊 Results: {passed}/{total} passed")

    if failed == 0:
        print("✅ All tests passed!")
        exit(0)
    else:
        print(f"❌ {failed} test(s) failed")
        exit(1)
