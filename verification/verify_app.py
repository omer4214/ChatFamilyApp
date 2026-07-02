from playwright.sync_api import Page, expect, sync_playwright
import time
import os

def test_family_chat(page: Page):
    # Go to the login page
    page.goto("http://localhost:3000")

    # Wait for the login screen
    expect(page.get_by_text("Aile Sohbeti")).to_be_visible()

    # Login
    page.get_by_placeholder("Adınızı girin...").fill("Jules")
    page.click("button:has-text('SOHBETE BAŞLA')")

    # Wait for the sidebar to appear
    expect(page.get_by_text("Aile Grubu 🏠")).to_be_visible()

    # Select a chat
    page.get_by_text("Annem ❤️").click()

    # Verify Chat Window
    expect(page.get_by_text("çevrimiçi")).to_be_visible()

    # Send a message
    page.get_by_placeholder("Bir mesaj yazın").fill("Selam anne!")
    page.get_by_placeholder("Bir mesaj yazın").press("Enter")

    # Check if message is sent
    expect(page.get_by_role("paragraph").filter(has_text="Selam anne!")).to_be_visible()

    # Mock Call
    page.get_by_role("button", name="Sesli Ara").click()
    expect(page.get_by_text("Sesli arama...")).to_be_visible()
    page.screenshot(path="verification/call_overlay.png")
    # Using button with aria-label Kapat
    page.get_by_role("button", name="Kapat").click()

    # Search
    page.get_by_role("button", name="Ara", exact=True).click()
    page.get_by_placeholder("Mesajlarda ara").fill("Selam")
    expect(page.get_by_text("KAPAT")).to_be_visible()
    page.get_by_text("KAPAT").click()

    # Status View
    page.get_by_role("button", name="Durum").click()
    expect(page.get_by_text("Durum", exact=True)).to_be_visible()

    # Add Status
    page.locator("div").filter(has=page.locator("svg.lucide-type")).last.click()
    page.get_by_placeholder("Bir durum yazın").fill("Harika bir gün!")
    page.locator("button").filter(has=page.locator("svg.lucide-send")).click()

    # View Status
    page.get_by_text("Durumum").click()
    expect(page.get_by_text("Harika bir gün!")).to_be_visible()
    page.screenshot(path="verification/status_viewer.png")
    # Close story viewer
    page.locator("svg.lucide-x").first.click()

    # Profile View
    page.locator("svg.lucide-arrow-left").first.click() # Go back to chats
    # Wait for sidebar avatar
    page.wait_for_selector("div.w-10.h-10.bg-gray-200.rounded-full")
    page.locator("div.w-10.h-10.bg-gray-200.rounded-full").click()
    expect(page.get_by_text("Profil", exact=True)).to_be_visible()

    # Change Avatar
    page.get_by_text("Profil fotoğrafını değiştir").click()
    page.get_by_text("🐶").click()
    page.screenshot(path="verification/profile_avatar.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            test_family_chat(page)
        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()
