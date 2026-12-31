"""Run with Python Playwright and Chrome. Pass --engine PATH for an unpublished engine checkout."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright, expect


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verify(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(6000)
    find = page.locator

    def visit(query=""):
        page.goto(url + query, wait_until="domcontentloaded")
        expect(find(".layout-bar:visible").first).to_be_visible()

    def toolbar(section):
        return find(f'.layout-bar[data-section="{section}"]:visible')

    def switch(section, mode):
        button = toolbar(section).locator(f'[data-mode="{mode}"]')
        button.click()
        expect(button).to_have_attribute("aria-pressed", "true")

    def cycle(section):
        for mode in ("grid", "list", "carousel"):
            switch(section, mode)
            slider = toolbar(section).locator("input")
            target = {"catalog": "#ch-home-body .show-tile", "records": "#ch-track .dossier-card"}.get(section)
            dimension = "height" if mode == "list" else "width"
            slider.press("Home")
            expect(slider).to_have_value("0")
            if target:
                small = find(target).first.bounding_box()[dimension]
            slider.press("End")
            expect(slider).to_have_value("100")
            if target:
                assert find(target).first.bounding_box()[dimension] > small, (section, mode)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (section, mode)

    visit()
    covers = find("#ch-home-body .show-tile-cover img")
    assert covers.count() > 10
    assert covers.evaluate_all("els => els.every(el => el.loading === 'lazy')")
    assert covers.evaluate_all("els => els.some(el => !el.complete)")
    grid = find("#ch-home-body .show-grid").first
    slider = toolbar("catalog").locator("input")
    slider.press("Home")
    small = grid.locator("article").first.bounding_box()["width"]
    slider.press("End")
    assert grid.locator("article").first.bounding_box()["width"] > small
    slider.dblclick()
    expect(slider).to_have_value("45")
    cycle("catalog")
    nav = find("#ch-home-body .layout-nav").first
    nav.locator("button").last.click()
    expect(nav.locator("span")).to_have_text(f"2 / {grid.locator('article').count()}")
    assert grid.evaluate("el=>el.scrollLeft") > 0
    find("#ch-home-search").fill("yellowjackets")
    expect(find("#ch-home-body .show-tile")).to_have_count(1)
    switch("catalog", "list")
    expect(find("#ch-home-search")).to_have_value("yellowjackets")
    find("#ch-home-body .show-tile-title").first.click()
    find("[data-intro-seasons]").click()
    cycle("seasons")
    find(".lore-season-rail button").first.press("ArrowRight")
    expect(find(".lore-season-rail button").nth(1)).to_have_attribute("aria-pressed", "true")

    visit("?show=yellowjackets")
    find("#ch-open-picker").click()
    expect(find("#ch-picker-body")).to_have_attribute("data-layout", "list")
    page.keyboard.press("Escape")
    find("#ch-gate-select").select_option("1")
    cycle("records")
    for mode in ("carousel", "list", "grid"):
        switch("records", mode)
        locked = find("#ch-track .is-spoiled")
        assert locked.count() > 0
        expect(locked.locator("img, .card-title, button")).to_have_count(0)
        assert find("#ch-track img").evaluate_all("els => els.length && els.every(el => el.loading === 'lazy')")
    cards = find("#ch-track .dossier-card")
    cards.first.press("ArrowRight")
    expect(cards.nth(1)).to_be_focused()
    switch("records", "list")
    expect(cards.nth(1)).to_have_class("dossier-card is-active")
    cards.first.locator(".board-jump").click()
    expect(find("#ch-board")).to_be_visible()
    expect(find("#ch-board-origin")).to_have_text("List")
    find("#ch-board-origin").click()
    expect(cards.first).to_be_focused()
    cards.first.locator(".card-pin-btn").click()
    find("#ch-btn-pinned").click()
    expect(cards).to_have_count(1)
    switch("records", "carousel")
    expect(cards).to_have_count(1)
    find("#ch-btn-pinned").click()
    find("#ch-next").click()
    expect(cards.nth(1)).to_have_class("dossier-card is-active")
    active = find("#ch-track .is-active")
    expect(active.locator(".card-summary")).to_be_visible()
    card, media = active.bounding_box(), active.locator(".card-media").bounding_box()
    assert card["height"] > card["width"] > media["height"] * .6, "carousel card is not portrait"
    assert active.evaluate("""el => {
        const row = el.querySelector(".card-actions");
        return row.children.length === 2 && row.offsetTop + row.offsetHeight <= el.clientHeight
            && row.offsetTop >= el.querySelector(".card-body").offsetTop + el.querySelector(".card-body").offsetHeight - 1;
    }"""), "carousel buttons overlap the text"
    switch("records", "grid")
    cards.first.press("Enter")
    expect(find("#ch-modal")).to_be_visible()
    for _ in range(40):
        page.keyboard.press("Tab")
        assert page.evaluate("!!document.activeElement.closest('#ch-modal')"), "focus left the dossier"
    page.keyboard.press("Escape")
    expect(cards.first).to_be_focused()
    for view in ("timeline", "board", "episodes"):
        find("#ch-view-" + view).click()
        expect(find("#ch-" + view)).to_be_visible()
    cycle("episodes")
    find("#ch-btn-credits").click()
    cycle("credits")
    visit("?show=yellowjackets")
    expect(find("#ch-stage")).to_have_attribute("data-layout", "grid")
    expect(toolbar("records").locator("input")).to_have_value("100")
    expect(find("#ch-gate-select")).to_have_value("1")
    spoiler = page.evaluate("LORE_SHOWS.yellowjackets.dossiers.find(d => d.minSeason > 1 && !d.variants).id")
    visit(f"?show=yellowjackets&card={spoiler}")
    expect(find("#ch-modal")).to_be_hidden()
    page.evaluate("Object.keys(localStorage).filter(k => k.includes('_spoiler')).forEach(k => localStorage.removeItem(k))")
    visit(f"?show=yellowjackets&card={spoiler}")
    expect(find("#ch-spoiler-ask")).to_be_visible()
    expect(find("#ch-modal")).to_be_hidden()
    page.keyboard.press("Escape")
    expect(find("#ch-gate-select")).to_have_value("1")
    visit("?show=avengers-doomsday&view=episodes")
    cycle("watch-order")
    visit("?show=mcu&view=episodes")
    cycle("installments")
    find("#ch-inst-search").fill("iron")
    count = find("#ch-inst-list .inst-film-card:visible").count()
    assert count > 1
    expect(find("#ch-episodes .layout-nav span")).to_have_text(f"1 / {count}")
    find("#ch-episodes .layout-nav button").last.click()
    expect(find("#ch-episodes .layout-nav span")).to_have_text(f"2 / {count}")
    assert not errors, errors


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--engine", type=Path)
    args = parser.parse_args()
    handler = partial(QuietHandler, directory=str(Path(__file__).resolve().parents[1]))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(channel="chrome")
        for width in (1340, 375):
            page = browser.new_page(viewport={"width": width, "height": 860},
                                    reduced_motion="reduce", service_workers="block")
            if args.engine:
                page.route("**/clock-engine@*/engine.*",
                           lambda route: route.fulfill(path=args.engine / route.request.url.split("/")[-1]))
            verify(page, f"http://127.0.0.1:{server.server_port}/")
            print(f"Layout checks passed at {width}px")
            page.context.close()
        browser.close()
        server.shutdown()
