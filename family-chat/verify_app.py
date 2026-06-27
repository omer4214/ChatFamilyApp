from playwright.sync_api import sync_playwright
import os

def run_cuj(page):
    page.goto("http://localhost:3000")
    page.wait_for_timeout(3000)

    # Login
    page.get_by_placeholder("Adınızı girin...").fill("Jules")
    page.wait_for_timeout(500)
    page.get_by_role("button", name="SOHBETE BAŞLA").click()
    page.wait_for_timeout(3000)

    # Profile: Change Avatar
    page.locator("div.h-\\[60px\\] div.w-10.h-10").click()
    page.wait_for_timeout(1000)
    page.get_by_text("Profil fotoğrafını değiştir").click()
    page.wait_for_timeout(1000)
    # Clicking an emoji in the picker
    page.get_by_role("button", name="🦁").click()
    page.wait_for_timeout(1000)
    # Back to chats
    page.locator("svg.lucide-arrow-left").click()
    page.wait_for_timeout(1000)

    # Status: Add Status
    page.locator("button[title='Durum']").click()
    page.wait_for_timeout(1000)
    # Just click "Durumum" to open editor if no stories
    page.get_by_text("Durumum").click()
    page.wait_for_timeout(500)
    page.get_by_placeholder("Bir durum yazın").fill("Selam ailem! 🦁")
    page.wait_for_timeout(500)
    page.locator("button:has(svg.lucide-check)").click()
    page.wait_for_timeout(1000)

    # View Status
    page.get_by_text("Durumum").click()
    page.wait_for_timeout(3000)
    # Close story
    page.locator(".lucide-x").click()
    page.wait_for_timeout(500)
    page.locator("svg.lucide-arrow-left").click() # Back to chats
    page.wait_for_timeout(500)

    # Chat: Send Message & Search
    page.get_by_text("Annem ❤️").click()
    page.wait_for_timeout(500)
    page.get_by_placeholder("Bir mesaj yazın").fill("Nasılsın anne?")
    page.wait_for_timeout(500)
    page.locator("svg.lucide-send").click()
    page.wait_for_timeout(2000)

    # Search in chat
    page.locator("svg.lucide-search").nth(1).click() # Header search
    page.wait_for_timeout(500)
    page.get_by_placeholder("Mesajlarda ara...").fill("anne")
    page.wait_for_timeout(1000)
    # Close search - use a more specific selector if possible or just click X
    page.locator(".lucide-x").click()
    page.wait_for_timeout(500)

    # Mock Call
    page.locator("svg.lucide-phone").click()
    page.wait_for_timeout(2000)
    page.locator("button.bg-red-500").click()
    page.wait_for_timeout(1000)

    # Take final screenshot
    page.screenshot(path="/home/jules/verification/screenshots/full_cuj.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/home/jules/verification/videos",
            viewport={'width': 1280, 'height': 720}
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
