"""Integratietests voor de statische website. Start met python tests/browser.py."""
import json
import shutil
import unittest
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PAGES = ["index.html", "uurtarief-bepalen.html", "zzp-belasting-2027.html"]


class CalculatorBrowserTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        handler = partial(SimpleHTTPRequestHandler, directory=ROOT)
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.base_url = f"http://127.0.0.1:{cls.server.server_port}"
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)
        cls.driver = sync_playwright().start()
        cls.browser = cls.driver.chromium.launch(executable_path=shutil.which("chromium"))

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.driver.stop()

    def setUp(self):
        self.page = self.browser.new_page()
        self.errors = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))

    def tearDown(self):
        self.page.close()
        self.assertEqual(self.errors, [])

    def open(self, name):
        self.page.goto(f"{self.base_url}/{name}")

    def amount(self, selector):
        text = self.page.locator(selector).inner_text()
        return float(text.replace("€", "").strip().replace(".", "").replace(",", "."))

    def test_navigation_layout_and_sources(self):
        for width in [320, 375, 1280]:
            self.page.set_viewport_size({"width": width, "height": 850})
            self.open(PAGES[0])
            for name in PAGES:
                with self.subTest(name=name, width=width):
                    nav = self.page.locator("nav")
                    self.assertEqual(nav.locator("a").evaluate_all(
                        "(links) => links.map(link => link.getAttribute('href'))"), PAGES)
                    nav.locator(f'a[href="{name}"]').click()
                    self.assertEqual(nav.locator('[aria-current="page"]').get_attribute("href"), name)
                    self.assertLessEqual(self.page.evaluate("document.documentElement.scrollWidth"), width)
                    self.assertEqual(self.page.locator(".partners article").count(), 3)
                    self.assertTrue(self.page.locator("footer details").count())
                    self.assertIn("30 november 2026", self.page.locator(".fiscal-sources summary").inner_text())
                    self.assertGreater(self.page.locator(".fiscal-sources a[href^='https://']").count(), 2)

    def test_forward_and_industry(self):
        self.open(PAGES[0])
        p = self.page
        self.assertEqual(self.amount("#net-month"), 5635.95)
        self.assertEqual(self.amount("#revenue"), 110400)
        self.assertEqual(self.amount("#profit"), 107400)
        p.locator("#industry-select").select_option("care")
        p.locator("#use-industry-rate").click()
        self.assertEqual(p.locator("#rate").input_value(), "55")
        self.assertEqual(self.amount("#revenue"), 80960)
        p.locator("#vat").select_option("reduced")
        self.assertEqual(self.amount("#inclusive"), 59.95)
        p.locator("#eligible").uncheck()
        self.assertTrue(p.locator("#starter").is_disabled())
        p.locator("#rate").fill("")
        self.assertEqual(p.locator("#net-month").inner_text(), "—")
        self.assertTrue(p.locator("#error").is_visible())
        p.locator("#rate").fill("0")
        self.assertEqual(self.amount("#net-year"), -3000)
        self.assertTrue(p.locator("#distribution-note").is_visible())
        self.assertEqual(p.locator('meta[name="daisycon-verification"]').get_attribute("content"), "450854")
        faq = json.loads(p.locator('script[type="application/ld+json"]').inner_text())
        self.assertEqual([q["name"] for q in faq["mainEntity"]], p.locator(".faq summary").all_inner_texts())
        self.assertEqual([q["acceptedAnswer"]["text"] for q in faq["mainEntity"]], p.locator(".faq details p").all_text_contents())

    def test_inverse(self):
        self.open(PAGES[1])
        p = self.page
        self.assertEqual(self.amount("#rate"), 46.10)
        self.assertTrue(p.locator("#scenario-field").is_hidden())
        p.locator('input[name="year"][value="2027"]').check()
        self.assertTrue(p.locator("#scenario-field").is_visible())
        p.locator("#starter").check()
        proposal = self.amount("#rate")
        p.locator("#scenario").select_option("baseline")
        self.assertLess(self.amount("#rate"), proposal)
        for regime in ["zero", "exempt"]:
            p.locator("#vat").select_option(regime)
            self.assertEqual(self.amount("#rate"), self.amount("#with-vat"))
        p.locator("#goal").fill("1000")
        self.assertTrue(p.locator("#warning").is_visible())
        p.locator("#hours").fill("0")
        self.assertEqual(p.locator("#rate").inner_text(), "—")
        p.locator("#hours").fill("24")
        self.assertGreater(self.amount("#rate"), 0)

    def test_comparison(self):
        self.open(PAGES[2])
        p = self.page
        default = self.amount("#difference")
        self.assertGreater(default, 0)
        p.locator("#starter").check()
        self.assertGreater(self.amount("#difference"), default)
        p.locator("#scenario").select_option("baseline")
        p.locator("#starter").uncheck()
        self.assertEqual(self.amount("#difference"), default)
        p.locator("#mode").select_option("years")
        self.assertLess(self.amount("#difference"), 0)
        self.assertEqual(self.amount("#increase"), 0)
        p.locator("#profit").fill("-2000")
        self.assertEqual(self.amount("#difference"), 0)
        p.locator("#hours").fill("")
        self.assertTrue(p.locator("#error").is_visible())
        p.locator("#hours").fill("1000")
        self.assertEqual(self.amount("#increase"), 0)


if __name__ == "__main__":
    unittest.main(verbosity=2)
