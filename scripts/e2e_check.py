"""Desktop browser-interaction test suite for aditya-ola-portfolio.

Serves dist/ locally on an ephemeral port and verifies:
  1. Primary section navigation (#about, #skills, #projects, #labs, #credentials, #contact)
  2. Dark <-> Light theme switching
  3. Skill-domain ARIA tab/tabpanel + ArrowRight keyboard navigation
  4. Project detail modal open, Tab/Shift+Tab focus trap, and Escape close
  5. Media gallery lightbox open, Next/Previous navigation, and Escape close
  6. Credential filter tabs (exact category counts + ArrowRight keyboard nav)
  7. Hero Download CV PDF HTTP 200 availability and checkmark morph cycle
  8. Zero uncaught JavaScript page errors
"""

import functools
import http.server
import os
import shutil
import socketserver
import threading
import urllib.request
from pathlib import Path

try:
    from playwright.sync_api import sync_playwright
except ImportError as exc:
    raise SystemExit(
        "Python Playwright is required for `npm run test:e2e`.\n"
        "Install with: pip install -r requirements-e2e.txt && python -m playwright install chromium"
    ) from exc


def find_browser_executable():
    """Resolve optional CHROME_PATH or system Chrome; otherwise return None to use Playwright Chromium."""
    env_path = os.environ.get("CHROME_PATH")
    if env_path and Path(env_path).is_file():
        return env_path
    for name in ("google-chrome", "chromium", "chromium-browser", "chrome"):
        found = shutil.which(name)
        if found:
            return found
    for candidate in (
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
    ):
        if Path(candidate).is_file():
            return candidate
    return None

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class ThreadedServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    assert DIST.is_dir(), "dist/ not found — run `npm run build` first."
    httpd = ThreadedServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(DIST)))
    port = httpd.server_address[1]
    base_url = f"http://127.0.0.1:{port}"
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    errors = []
    try:
        # 7a. CV PDF HTTP check
        with urllib.request.urlopen(f"{base_url}/cv/Aditya_Ola_Cybersecurity_CV.pdf", timeout=10) as resp:
            assert resp.status == 200, f"CV PDF returned HTTP {resp.status}"
            ctype = resp.headers.get("Content-Type", "")
            assert "pdf" in ctype.lower(), f"Unexpected CV Content-Type: {ctype}"
        print("[PASS] CV PDF endpoint returns HTTP 200 (application/pdf)", flush=True)

        with sync_playwright() as p:
            exec_path = find_browser_executable()
            launch_kwargs = {
                "headless": True,
                "args": ["--use-gl=disabled", "--disable-dev-shm-usage"],
            }
            if exec_path:
                launch_kwargs["executable_path"] = exec_path
            browser = p.chromium.launch(**launch_kwargs)
            page = browser.new_context(viewport={"width": 1280, "height": 760}).new_page()
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(f"{base_url}/", wait_until="load", timeout=25000)
            page.wait_for_selector("header.site-header", timeout=15000)

            # 0. The public portfolio must remain read-only (no editor affordances).
            assert page.get_by_role("button", name="Customize").count() == 0
            assert page.locator(
                "[data-edit-label], .is-editable-section, .section-edit-badge, .edit-mode-active"
            ).count() == 0
            print("[PASS] No portfolio editor controls or edit-mode markers", flush=True)

            # 1. Navigation links
            for sec in ("about", "skills", "projects", "labs", "credentials", "contact"):
                page.locator(f"nav.desktop-nav a[href='#{sec}']").click()
                page.wait_for_timeout(120)
                exists = page.locator(f"#{sec}").count() == 1
                assert exists, f"Missing section #{sec}"
            print("[PASS] All 6 desktop navigation links resolve", flush=True)

            # 2. Theme switching
            assert page.evaluate("() => document.documentElement.dataset.theme") == "dark"
            page.locator(".dot-toggle").click()
            page.wait_for_timeout(120)
            assert page.evaluate("() => document.documentElement.dataset.theme") == "light"
            page.locator(".dot-toggle").click()
            page.wait_for_timeout(120)
            assert page.evaluate("() => document.documentElement.dataset.theme") == "dark"
            print("[PASS] Theme toggle switches dark -> light -> dark cleanly", flush=True)

            # 3. Skill-domain ARIA tabs + keyboard ArrowRight
            tab0 = page.locator("#skill-tab-security")
            tab0.scroll_into_view_if_needed()
            tab0.click()
            assert tab0.get_attribute("aria-selected") == "true"
            assert tab0.get_attribute("aria-controls") == "skill-constellation-panel"
            page.keyboard.press("ArrowRight")
            assert page.locator("#skill-tab-development").get_attribute("aria-selected") == "true"
            assert page.locator("#skill-constellation-panel").get_attribute("aria-labelledby") == "skill-tab-development"
            print("[PASS] Skill-domain ARIA tabs + ArrowRight keyboard navigation", flush=True)

            # 4. Project modal open + focus trap + Escape close
            page.locator("#projects .project-card .btn-primary").first.click()
            page.wait_for_timeout(150)
            assert page.evaluate("() => !!document.activeElement?.closest('.modal-panel')")
            page.keyboard.press("Shift+Tab")
            assert page.evaluate("() => !!document.activeElement?.closest('.modal-panel')")
            page.keyboard.press("Escape")
            page.wait_for_timeout(120)
            assert page.locator(".modal-panel").count() == 0
            print("[PASS] Project modal opens, traps focus, and closes on Escape", flush=True)

            # 5. Gallery lightbox open + Next/Prev + Escape close
            page.locator("#projects .project-preview-frame").first.click()
            page.wait_for_timeout(150)
            assert page.locator(".media-lightbox").count() == 1
            first_cap = page.locator(".media-lightbox-head h3").text_content()
            page.get_by_role("button", name="Next").click()
            page.wait_for_timeout(120)
            next_cap = page.locator(".media-lightbox-head h3").text_content()
            assert first_cap != next_cap, "Gallery Next did not advance media item"
            page.get_by_role("button", name="Previous").click()
            page.wait_for_timeout(120)
            assert page.locator(".media-lightbox-head h3").text_content() == first_cap
            page.keyboard.press("Escape")
            page.wait_for_timeout(120)
            assert page.locator(".media-lightbox").count() == 0
            print("[PASS] Media gallery lightbox advances Next/Previous and closes on Escape", flush=True)

            # 6. Credential filter tabs (counts + ArrowRight keyboard nav)
            assert page.locator(".certs-grid--3col .cert-card").count() == 8
            all_tab = page.locator("#cred-tab-all")
            all_tab.scroll_into_view_if_needed()
            all_tab.click()
            page.keyboard.press("ArrowRight")
            assert page.locator("#cred-tab-certification").get_attribute("aria-selected") == "true"
            assert page.locator(".certs-grid--3col .cert-card").count() == 3
            page.locator("#cred-tab-job-simulation").click()
            assert page.locator(".certs-grid--3col .cert-card").count() == 2
            page.locator("#cred-tab-technical-training").click()
            assert page.locator(".certs-grid--3col .cert-card").count() == 2
            page.locator("#cred-tab-award-recognition").click()
            assert page.locator(".certs-grid--3col .cert-card").count() == 1
            page.locator("#cred-tab-all").click()
            assert page.locator(".certs-grid--3col .cert-card").count() == 8
            print("[PASS] Credential filter tabs (8/3/2/2/1) + ArrowRight nav", flush=True)

            # 7b. Hero Download CV checkmark morph
            page.locator(".brand-mark").click()
            page.wait_for_timeout(120)
            cv_btn = page.locator(".hero-cta--cv")
            assert round(cv_btn.bounding_box()["width"]) == 117
            with page.expect_download():
                cv_btn.click()
            page.wait_for_timeout(450)
            assert round(cv_btn.bounding_box()["width"]) == 30
            assert "is-downloaded" in (cv_btn.get_attribute("class") or "")
            page.wait_for_timeout(1750)
            assert round(cv_btn.bounding_box()["width"]) == 117
            print("[PASS] Hero Download CV triggers PDF download and morphs 117 -> 30 -> 117 px", flush=True)

            browser.close()

        assert len(errors) == 0, f"Uncaught JS page errors: {errors}"
        print("[PASS] Zero uncaught JavaScript page errors", flush=True)
    finally:
        httpd.shutdown()
        httpd.server_close()


if __name__ == "__main__":
    main()
