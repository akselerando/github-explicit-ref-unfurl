# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright"]
# ///
"""Renders icons/icon.svg to the PNG sizes that the manifest lists.

Run: uv run scripts/icons.py
First time: uv run --with playwright playwright install chromium
"""
from pathlib import Path

from playwright.sync_api import sync_playwright

ICONS = Path(__file__).parent.parent / "icons"
svg = (ICONS / "icon.svg").read_text()

with sync_playwright() as p:
    browser = p.chromium.launch()
    for size in (16, 32, 48, 128):
        page = browser.new_page(viewport={"width": size, "height": size})
        page.set_content(
            "<style>html,body{margin:0;background:transparent}"
            f"svg{{display:block;width:{size}px;height:{size}px}}</style>{svg}"
        )
        page.screenshot(path=str(ICONS / f"icon-{size}.png"), omit_background=True)
        page.close()
    browser.close()
