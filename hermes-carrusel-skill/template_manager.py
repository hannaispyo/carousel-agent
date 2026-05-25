"""
Template Manager for Carousel Skill

Provides API for working with carousel templates:
- List templates
- Get template by ID
- Get template HTML content
- Filter by use case
- Customize with brand colors
"""

from pathlib import Path
from typing import Dict, List, Optional

# Template metadata
CAROUSEL_TEMPLATES: Dict[str, Dict] = {
    "elegant": {
        "id": "elegant",
        "name": "Elegant Typography",
        "description": "Sophisticated design with luxury typography (Playfair Display + Inter)",
        "fileName": "carousel-elegant-typography.html",
        "colors": ["#ffffff", "#000000", "#999999"],
        "fonts": ["Playfair Display", "Inter"],
        "bestFor": ["Portfolio", "Editorial", "Luxury", "Professional"],
        "style": "elegant"
    },
    "dark": {
        "id": "dark",
        "name": "Dark Neon",
        "description": "Futuristic tech design with neon accents (Space Grotesk + IBM Plex Mono)",
        "fileName": "carousel-dark-neon.html",
        "colors": ["#0a0e27", "#00ff99", "#ff007f", "#00d9ff"],
        "fonts": ["Space Grotesk", "IBM Plex Mono"],
        "bestFor": ["Tech", "Startup", "Gaming", "Modern"],
        "style": "modern"
    },
    "colorful": {
        "id": "colorful",
        "name": "Colorful Playful",
        "description": "Vibrant playful design with gradient backgrounds (Fredoka + Syne)",
        "fileName": "carousel-colorful-playful.html",
        "colors": ["#FF6B6B", "#9B59B6", "#20C997"],
        "fonts": ["Fredoka", "Syne"],
        "bestFor": ["SaaS", "Education", "Creative", "Playful"],
        "style": "playful"
    },
    "editorial": {
        "id": "editorial",
        "name": "Editorial Artistic",
        "description": "Sophisticated artistic design for magazines (Playfair Display + EB Garamond)",
        "fileName": "carousel-editorial-artistic.html",
        "colors": ["#faf8f3", "#333333", "#000000"],
        "fonts": ["Playfair Display", "EB Garamond"],
        "bestFor": ["Magazine", "Editorial", "Design", "Artistic"],
        "style": "editorial"
    },
    "minimal": {
        "id": "minimal",
        "name": "Ultra Minimal",
        "description": "Pure, clean minimalist design (Inter only)",
        "fileName": "carousel-ultra-minimal.html",
        "colors": ["#ffffff", "#000000"],
        "fonts": ["Inter"],
        "bestFor": ["Corporate", "Minimal", "B2B", "Professional"],
        "style": "minimal"
    },
    "dynamic": {
        "id": "dynamic",
        "name": "Dynamic Animated",
        "description": "Movement and narrative with transitions (Poppins + Inter)",
        "fileName": "carousel-dynamic-animated.html",
        "colors": ["#1a1a1a", "#ffffff", "#ff0000", "#0066ff"],
        "fonts": ["Poppins", "Inter"],
        "bestFor": ["Narrative", "Interactive", "Story", "Dynamic"],
        "style": "dynamic"
    },
    "typography_real": {
        "id": "typography_real",
        "name": "Typography Real",
        "description": "Educational deep-dive into typography (Playfair Display + Inter)",
        "fileName": "carousel-typography-real.html",
        "colors": ["#ffffff", "#000000", "#cc5500"],
        "fonts": ["Playfair Display", "Inter"],
        "bestFor": ["Typography", "Education", "Design", "Analysis"],
        "style": "educational"
    },
    "typography_showcase": {
        "id": "typography_showcase",
        "name": "Typography Showcase",
        "description": "Font catalog and typographic showcase",
        "fileName": "carousel-typography-showcase.html",
        "colors": ["#ffffff", "#000000", "#0066ff"],
        "fonts": ["Multiple"],
        "bestFor": ["Font Catalog", "Design System", "Typography"],
        "style": "showcase"
    },
    "typography_styles": {
        "id": "typography_styles",
        "name": "Typography Styles",
        "description": "Design system and typography guidelines (Inter + Playfair)",
        "fileName": "carousel-typography-styles.html",
        "colors": ["#ffffff", "#000000", "#0066ff"],
        "fonts": ["Inter", "Playfair Display"],
        "bestFor": ["Design Guide", "Documentation", "System"],
        "style": "system"
    },
}


class TemplateManager:
    """API for working with carousel templates"""

    def __init__(self, templates_dir: Optional[Path] = None):
        """
        Initialize template manager

        Args:
            templates_dir: Path to templates directory
                         Defaults to ./templates/ relative to this file
        """
        if templates_dir is None:
            templates_dir = Path(__file__).parent.parent / "carrusel-skill" / "src" / "templates"

        self.templates_dir = Path(templates_dir)

        if not self.templates_dir.exists():
            print(f"⚠️  Templates directory not found: {self.templates_dir}")
            print("   Templates can still be used from CAROUSEL_TEMPLATES metadata")

    def list_templates(self) -> List[Dict]:
        """
        Get list of all available templates

        Returns:
            List of template metadata dicts
        """
        return list(CAROUSEL_TEMPLATES.values())

    def get_template(self, template_id: str) -> Optional[Dict]:
        """
        Get template metadata by ID

        Args:
            template_id: Template ID (e.g., 'dark', 'elegant')

        Returns:
            Template metadata dict or None if not found
        """
        return CAROUSEL_TEMPLATES.get(template_id)

    def get_template_content(self, template_id: str) -> Optional[str]:
        """
        Get complete HTML content of a template

        Args:
            template_id: Template ID

        Returns:
            HTML content as string or None if not found
        """
        template = self.get_template(template_id)
        if not template:
            return None

        template_file = self.templates_dir / template['fileName']

        try:
            if template_file.exists():
                return template_file.read_text(encoding='utf-8')
            else:
                return None
        except Exception as e:
            print(f"Error reading template {template_id}: {e}")
            return None

    def extract_body_content(self, template_id: str) -> Optional[str]:
        """
        Extract body-level HTML from template (removes html, head, body tags)

        Args:
            template_id: Template ID

        Returns:
            Body HTML or None
        """
        content = self.get_template_content(template_id)
        if not content:
            return None

        # Simple extraction: find content between <body> and </body>
        try:
            start = content.find('<body>') + len('<body>')
            end = content.find('</body>')
            if start > -1 and end > -1:
                return content[start:end].strip()
        except Exception as e:
            print(f"Error extracting body content: {e}")

        return content

    def get_templates_by_use_case(self, use_case: str) -> List[Dict]:
        """
        Get templates that match a use case

        Args:
            use_case: Use case keyword (e.g., 'tech', 'luxury', 'corporate')

        Returns:
            List of matching templates
        """
        use_case_lower = use_case.lower()
        matching = []

        for template in CAROUSEL_TEMPLATES.values():
            if any(use_case_lower in bf.lower() for bf in template.get('bestFor', [])):
                matching.append(template)

        return matching

    def get_templates_by_style(self, style: str) -> List[Dict]:
        """
        Get templates by style category

        Args:
            style: Style category (e.g., 'elegant', 'modern', 'playful')

        Returns:
            List of matching templates
        """
        style_lower = style.lower()
        return [t for t in CAROUSEL_TEMPLATES.values() if t.get('style', '').lower() == style_lower]

    def customize_template(
        self,
        template_id: str,
        colors: Optional[Dict[str, str]] = None,
        fonts: Optional[Dict[str, str]] = None,
    ) -> Optional[str]:
        """
        Customize template with brand colors and fonts

        Args:
            template_id: Template ID
            colors: Dict of color mappings (e.g., {'primary': '#2563EB', 'accent': '#DC2626'})
            fonts: Dict of font mappings (e.g., {'heading': 'Poppins', 'body': 'Inter'})

        Returns:
            Customized HTML or None if template not found
        """
        html = self.get_template_content(template_id)
        if not html:
            return None

        # Replace color variables
        if colors:
            for key, value in colors.items():
                # Replace common placeholder patterns
                html = html.replace(f'{{{{colors.{key}}}}}', value)
                html = html.replace(f'var(--{key})', value)

        # Replace font variables
        if fonts:
            for key, value in fonts.items():
                html = html.replace(f'{{{{fonts.{key}}}}}', value)
                html = html.replace(f'var(--{key}-font)', value)

        return html


# Global instance
_template_manager = None


def get_template_manager(templates_dir: Optional[Path] = None) -> TemplateManager:
    """Get or create global template manager instance"""
    global _template_manager
    if _template_manager is None:
        _template_manager = TemplateManager(templates_dir)
    return _template_manager


# Export template manager API
__all__ = [
    "CAROUSEL_TEMPLATES",
    "TemplateManager",
    "get_template_manager",
]
