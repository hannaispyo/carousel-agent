"""Carousel skill for Hermes Agent."""

from .carousel_tool import CAROUSEL_TOOLS
from .carousel_agent import CarouselAgent
from .system_prompt import build_carousel_system_prompt, build_carousel_system_prompt_with_templates
from .template_manager import CAROUSEL_TEMPLATES, TemplateManager, get_template_manager
from .hermes_carousel_plugin import HermesCarouselPlugin
from .renderers import render_slide_to_png, render_slide_to_png_sync

__all__ = [
    "CAROUSEL_TOOLS",
    "CarouselAgent",
    "build_carousel_system_prompt",
    "build_carousel_system_prompt_with_templates",
    "CAROUSEL_TEMPLATES",
    "TemplateManager",
    "get_template_manager",
    "HermesCarouselPlugin",
    "render_slide_to_png",
    "render_slide_to_png_sync",
]
