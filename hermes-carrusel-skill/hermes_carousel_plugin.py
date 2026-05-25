"""
Hermes Carousel Plugin

Native Hermes plugin that:
- Generates carousel slides as HTML
- Renders HTML to PNG locally (no external API needed)
- Works with Hermes agent tools
"""

from typing import Dict, List, Optional
from datetime import datetime

try:
    from .template_manager import get_template_manager, CAROUSEL_TEMPLATES
    from .system_prompt import build_carousel_system_prompt_with_templates
    from .renderers.playwright_renderer import render_slide_to_png_sync
except ImportError:
    # Fallback for direct script execution
    from template_manager import get_template_manager, CAROUSEL_TEMPLATES
    from system_prompt import build_carousel_system_prompt_with_templates
    try:
        from renderers.playwright_renderer import render_slide_to_png_sync
    except ImportError:
        # Provide a no-op renderer if Playwright not available
        def render_slide_to_png_sync(html, aspect_ratio='4:5'):
            return b'<html>Rendering disabled</html>'


class HermesCarouselPlugin:
    """Hermes-native carousel plugin with local rendering"""

    def __init__(self, carousel_id: str, brand_config: Optional[Dict] = None):
        """
        Initialize carousel plugin

        Args:
            carousel_id: ID of carousel
            brand_config: Brand configuration
        """
        self.carousel_id = carousel_id
        self.brand_config = brand_config or {
            "name": "Default Brand",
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
            "styleKeywords": ["modern", "clean"],
        }

        self.carousel: Dict = {
            "id": carousel_id,
            "name": "New Carousel",
            "aspectRatio": "4:5",
            "slides": [],
            "brand": self.brand_config,
            "createdAt": datetime.now().isoformat(),
            "updatedAt": datetime.now().isoformat(),
        }

        self.template_manager = get_template_manager()

        print(f"✅ HermesCarouselPlugin initialized for carousel {carousel_id}")

    def get_system_prompt(self) -> str:
        """Get system prompt with templates for Hermes"""
        return build_carousel_system_prompt_with_templates(
            self.brand_config,
            self.carousel
        )

    def create_slide(
        self,
        html: str,
        notes: str = "",
        render_to_png: bool = False,
    ) -> Dict:
        """
        Create a new slide

        Args:
            html: Body-level HTML
            notes: Optional notes about the slide
            render_to_png: If True, also render to PNG

        Returns:
            Created slide dict
        """
        slide_id = f"slide-{datetime.now().timestamp()}"
        order = len(self.carousel["slides"])

        slide: Dict = {
            "id": slide_id,
            "html": html,
            "order": order,
            "notes": notes,
            "createdAt": datetime.now().isoformat(),
            "updatedAt": datetime.now().isoformat(),
        }

        # Optional: render to PNG
        if render_to_png:
            try:
                image_bytes = render_slide_to_png_sync(
                    html,
                    aspect_ratio=self.carousel.get("aspectRatio", "4:5"),
                )
                slide["imageDataUrl"] = f"data:image/png;base64,{image_bytes.hex()}"
            except Exception as e:
                print(f"⚠️  Failed to render slide to PNG: {e}")

        self.carousel["slides"].append(slide)
        self.carousel["updatedAt"] = datetime.now().isoformat()

        return slide

    def update_slide(
        self,
        slide_id: str,
        html: str,
        notes: Optional[str] = None,
        re_render: bool = False,
    ) -> Optional[Dict]:
        """
        Update an existing slide

        Args:
            slide_id: ID of slide to update
            html: New HTML content
            notes: Optional new notes
            re_render: If True, re-render to PNG

        Returns:
            Updated slide or None if not found
        """
        for slide in self.carousel["slides"]:
            if slide["id"] == slide_id:
                slide["html"] = html
                if notes is not None:
                    slide["notes"] = notes
                slide["updatedAt"] = datetime.now().isoformat()

                # Re-render if requested
                if re_render:
                    try:
                        image_bytes = render_slide_to_png_sync(
                            html,
                            aspect_ratio=self.carousel.get("aspectRatio", "4:5"),
                        )
                        slide["imageDataUrl"] = f"data:image/png;base64,{image_bytes.hex()}"
                    except Exception as e:
                        print(f"⚠️  Failed to re-render slide: {e}")

                self.carousel["updatedAt"] = datetime.now().isoformat()
                return slide

        return None

    def get_carousel(self) -> Dict:
        """Get current carousel"""
        return self.carousel

    def get_slides_summary(self) -> str:
        """Get human-readable summary of slides"""
        slides = self.carousel.get("slides", [])
        if not slides:
            return "No slides yet."

        summary = f"📋 Carousel: {len(slides)} slides\n"
        for slide in slides:
            summary += f"  {slide['order'] + 1}. {slide.get('notes', 'Untitled')}\n"

        return summary

    def export(self) -> Dict:
        """
        Export carousel data

        Returns:
            Dict with carousel metadata and slide content
        """
        return {
            "carousel": self.carousel,
            "slides": self.carousel.get("slides", []),
            "count": len(self.carousel.get("slides", [])),
            "exportedAt": datetime.now().isoformat(),
        }

    # Template API

    def get_templates(self) -> Dict:
        """Get all available templates"""
        return CAROUSEL_TEMPLATES

    def get_template(self, template_id: str) -> Optional[Dict]:
        """Get specific template metadata"""
        return self.template_manager.get_template(template_id)

    def get_template_content(self, template_id: str) -> Optional[str]:
        """Get template HTML content"""
        return self.template_manager.get_template_content(template_id)

    def get_templates_by_use_case(self, use_case: str) -> List[Dict]:
        """Get templates matching use case"""
        return self.template_manager.get_templates_by_use_case(use_case)

    def customize_template(
        self,
        template_id: str,
        colors: Optional[Dict[str, str]] = None,
        fonts: Optional[Dict[str, str]] = None,
    ) -> Optional[str]:
        """Customize template with brand colors and fonts"""
        return self.template_manager.customize_template(template_id, colors, fonts)


__all__ = ["HermesCarouselPlugin"]
