# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright"]
# ///
"""Makes the README pictures in docs/ and the store screenshot in store/.

It loads the extension from this repository into Chromium and opens the public
test issue, so it needs a network connection. It also prints the text of the
issue in each mode, which shows if the extension still works.

Run: uv run scripts/screenshots.py
First time: uv run --with playwright playwright install chromium
"""
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).parent.parent
TEST_ISSUE = "https://github.com/akselerando/github-explicit-ref-unfurl/issues/2"
BROWSER = {"channel": "chromium", "headless": True, "viewport": {"width": 1100, "height": 900}}
EXTENSION_ID = """document.querySelector('extensions-manager').shadowRoot
    .querySelector('extensions-item-list').shadowRoot.querySelector('extensions-item').id"""


def shoot(page, name):
    page.goto(TEST_ISSUE, wait_until="networkidle")
    page.wait_for_timeout(4000)
    body = page.locator(".markdown-body").first
    print(f"{name}: {body.inner_text().replace(chr(10), ' / ')}")
    body.screenshot(path=str(ROOT / "docs" / f"{name}.png"))


with sync_playwright() as p:
    context = p.chromium.launch_persistent_context(tempfile.mkdtemp(), device_scale_factor=2, **BROWSER)
    shoot(context.new_page(), "without")
    context.close()

    context = p.chromium.launch_persistent_context(
        tempfile.mkdtemp(),
        device_scale_factor=2,
        args=[f"--disable-extensions-except={ROOT}", f"--load-extension={ROOT}"],
        **BROWSER,
    )
    page = context.new_page()
    shoot(page, "default")
    page.goto("chrome://extensions")
    page.wait_for_timeout(1000)
    page.goto(f"chrome-extension://{page.evaluate(EXTENSION_ID)}/options.html")
    page.check("#keepNative")
    page.wait_for_timeout(500)
    shoot(page, "option")
    context.close()

    # The store screenshot uses the pictures made above
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1280, "height": 800})
    page.goto((Path(__file__).parent / "store.html").as_uri())
    page.wait_for_timeout(500)
    page.screenshot(path=str(ROOT / "store" / "screenshot-1280x800.png"))
    browser.close()
