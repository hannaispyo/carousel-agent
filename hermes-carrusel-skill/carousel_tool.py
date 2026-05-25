"""
Carousel tools for Hermes Agent.
Exposes carousel creation, editing, and export functionality.
"""

import json
import subprocess
from typing import Optional, Dict, Any, List
import os

CAROUSEL_API_BASE = os.environ.get('CAROUSEL_API_BASE', 'http://localhost:3000')

def create_carousel_slide(
    carousel_id: str,
    html: str,
    notes: Optional[str] = None,
) -> Dict[str, Any]:
    """Create a new slide in a carousel."""
    data = {
        "html": html,
        "notes": notes or "",
    }

    cmd = [
        "curl", "-s", "-X", "POST",
        f"{CAROUSEL_API_BASE}/api/carousels/{carousel_id}/slides",
        "-H", "Content-Type: application/json",
        "-d", json.dumps(data)
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return {"error": f"Failed to create slide: {result.stderr}"}

    return json.loads(result.stdout)


def update_carousel_slide(
    carousel_id: str,
    slide_id: str,
    html: str,
) -> Dict[str, Any]:
    """Update an existing slide."""
    data = {"html": html}

    cmd = [
        "curl", "-s", "-X", "PUT",
        f"{CAROUSEL_API_BASE}/api/carousels/{carousel_id}/slides/{slide_id}",
        "-H", "Content-Type: application/json",
        "-d", json.dumps(data)
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return {"error": f"Failed to update slide: {result.stderr}"}

    return json.loads(result.stdout)


def delete_carousel_slide(carousel_id: str, slide_id: str) -> Dict[str, Any]:
    """Delete a slide from a carousel."""
    cmd = [
        "curl", "-s", "-X", "DELETE",
        f"{CAROUSEL_API_BASE}/api/carousels/{carousel_id}/slides/{slide_id}",
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return {"error": f"Failed to delete slide: {result.stderr}"}

    return {"success": True, "deleted_slide_id": slide_id}


def get_carousel(carousel_id: str) -> Dict[str, Any]:
    """Get carousel with all slides."""
    cmd = [
        "curl", "-s", "-X", "GET",
        f"{CAROUSEL_API_BASE}/api/carousels/{carousel_id}",
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return {"error": f"Failed to get carousel: {result.stderr}"}

    return json.loads(result.stdout)


def export_carousel(carousel_id: str) -> Dict[str, Any]:
    """Export carousel as ZIP of PNG images."""
    cmd = [
        "curl", "-s", "-X", "POST",
        f"{CAROUSEL_API_BASE}/api/carousels/{carousel_id}/export",
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return {"error": f"Failed to export carousel: {result.stderr}"}

    return {"success": True, "message": "Carousel exported. Download via browser."}


def save_carousel_caption(
    carousel_id: str,
    caption: str,
    hashtags: List[str],
) -> Dict[str, Any]:
    """Save caption and hashtags for carousel."""
    data = {"caption": caption, "hashtags": hashtags}

    cmd = [
        "curl", "-s", "-X", "PUT",
        f"{CAROUSEL_API_BASE}/api/carousels/{carousel_id}/caption",
        "-H", "Content-Type: application/json",
        "-d", json.dumps(data)
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return {"error": f"Failed to save caption: {result.stderr}"}

    return {"success": True, "caption": caption, "hashtags": hashtags}


# Hermes tool registration
CAROUSEL_TOOLS = {
    "create_carousel_slide": {
        "description": "Create a new slide in a carousel with HTML",
        "callable": create_carousel_slide,
        "parameters": {
            "carousel_id": {"type": "string", "description": "Carousel ID"},
            "html": {"type": "string", "description": "Body-level HTML for slide"},
            "notes": {"type": "string", "description": "Optional notes"},
        },
    },
    "update_carousel_slide": {
        "description": "Update an existing carousel slide",
        "callable": update_carousel_slide,
        "parameters": {
            "carousel_id": {"type": "string"},
            "slide_id": {"type": "string"},
            "html": {"type": "string"},
        },
    },
    "delete_carousel_slide": {
        "description": "Delete a slide from carousel",
        "callable": delete_carousel_slide,
        "parameters": {
            "carousel_id": {"type": "string"},
            "slide_id": {"type": "string"},
        },
    },
    "get_carousel": {
        "description": "Get carousel with all slides",
        "callable": get_carousel,
        "parameters": {
            "carousel_id": {"type": "string"},
        },
    },
    "export_carousel": {
        "description": "Export carousel as ZIP of PNG images",
        "callable": export_carousel,
        "parameters": {
            "carousel_id": {"type": "string"},
        },
    },
    "save_carousel_caption": {
        "description": "Save caption and hashtags for carousel",
        "callable": save_carousel_caption,
        "parameters": {
            "carousel_id": {"type": "string"},
            "caption": {"type": "string"},
            "hashtags": {"type": "array", "items": {"type": "string"}},
        },
    },
}
