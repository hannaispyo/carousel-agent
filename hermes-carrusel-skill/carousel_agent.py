"""Carousel agent for Hermes."""

import os
from typing import Optional
from .carousel_tool import (
    create_carousel_slide,
    update_carousel_slide,
    get_carousel,
    save_carousel_caption,
)
from .system_prompt import build_carousel_system_prompt


class CarouselAgent:
    """Autonomous carousel agent that runs in Hermes."""

    def __init__(self, carousel_id: str, brand_config: dict):
        """
        Initialize carousel agent.

        Args:
            carousel_id: ID of carousel to work with
            brand_config: Brand configuration dict
        """
        self.carousel_id = carousel_id
        self.brand_config = brand_config
        self.carousel = get_carousel(carousel_id)

    def get_system_prompt(self) -> str:
        """Get system prompt for this carousel."""
        return build_carousel_system_prompt(self.brand_config, self.carousel)

    def create_slide(self, html: str, notes: str = "") -> dict:
        """Create a new slide."""
        result = create_carousel_slide(self.carousel_id, html, notes)
        if "error" not in result:
            self.carousel = get_carousel(self.carousel_id)
        return result

    def update_slide(self, slide_id: str, html: str) -> dict:
        """Update a slide."""
        result = update_carousel_slide(self.carousel_id, slide_id, html)
        if "error" not in result:
            self.carousel = get_carousel(self.carousel_id)
        return result

    def save_caption_and_hashtags(self, caption: str, hashtags: list) -> dict:
        """Save caption and hashtags."""
        return save_carousel_caption(self.carousel_id, caption, hashtags)

    def get_slides_summary(self) -> str:
        """Get a summary of current slides."""
        slides = self.carousel.get('slides', [])
        if not slides:
            return "No slides yet."

        summary = f"Current carousel: {len(slides)} slides\n"
        for slide in slides:
            summary += f"- Slide {slide['order'] + 1}: {slide.get('notes', 'No notes')}\n"
        return summary
