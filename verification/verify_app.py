import asyncio
from playwright.async_api import async_playwright
import os

async def verify_app():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context(viewport={'width': 1280, 'height': 720})
        page = await context.new_page()

        # Go to the app
        print("Navigating to http://localhost:3000...")
        await page.goto("http://localhost:3000")
        await page.wait_for_timeout(3000)
        await page.screenshot(path="verification/01_login_page.png")

        # Login
        print("Logging in...")
        await page.fill('input[placeholder="Adınızı girin..."]', "Jules")
        await page.click('button:has-text("SOHBETE BAŞLA")')
        await page.wait_for_timeout(2000)
        await page.screenshot(path="verification/02_chat_list.png")

        # Select a chat
        print("Selecting a chat...")
        await page.click('text=Annem ❤️')
        await page.wait_for_timeout(1000)
        await page.screenshot(path="verification/03_chat_window.png")

        # Send a message
        print("Sending a message...")
        await page.fill('input[placeholder="Bir mesaj yazın"]', "Merhaba anne!")
        # Use more robust selector for send button - it's an svg with text-wa-teal
        await page.wait_for_selector('svg.text-wa-teal')
        await page.click('svg.text-wa-teal')
        await page.wait_for_timeout(2000)
        await page.screenshot(path="verification/04_message_sent.png")

        # Status view
        print("Switching to Status view...")
        await page.click('svg[title="Durum"]')
        await page.wait_for_timeout(1000)
        await page.screenshot(path="verification/07_status_view.png")

        # Add status
        print("Adding a status...")
        await page.click('div.w-10.h-10.bg-wa-bg.rounded-full >> svg')
        await page.fill('textarea[placeholder="Durum yazın"]', "Bugün hava çok güzel! ☀️")
        await page.click('button.bg-wa-green')
        await page.wait_for_timeout(1000)
        await page.screenshot(path="verification/08_status_added.png")

        # View status
        print("Viewing status...")
        await page.click('text=Durumum')
        await page.wait_for_timeout(2000)
        await page.screenshot(path="verification/09_story_viewer.png")
        await page.click('svg.text-white.cursor-pointer') # Close story
        await page.wait_for_timeout(500)

        # Profile view
        print("Switching to Profile view...")
        await page.click('h1:has-text("Durum") >> .. >> svg')
        await page.wait_for_timeout(500)
        await page.click('div.h-\\[60px\\].bg-wa-sidebar-header >> div.bg-gray-200.rounded-full')
        await page.wait_for_timeout(1000)
        await page.screenshot(path="verification/10_profile_view.png")

        # Update avatar
        print("Updating avatar...")
        await page.click('div.relative.group.cursor-pointer')
        await page.wait_for_timeout(500)
        await page.click('button:has-text("🦊")')
        await page.wait_for_timeout(1000)
        await page.screenshot(path="verification/11_avatar_updated.png")

        # Mock call
        print("Mocking a call...")
        await page.click('h1:has-text("Profil") >> .. >> svg')
        await page.wait_for_timeout(500)
        await page.click('text=Babam')
        # Video call icon
        await page.click('div.h-\\[60px\\].bg-wa-sidebar-header >> svg.hidden.sm\\:block.cursor-pointer >> nth=0')
        await page.wait_for_timeout(1000)
        await page.screenshot(path="verification/12_video_call.png")
        await page.click('button[aria-label="Kapat"]')
        await page.wait_for_timeout(500)
        await page.screenshot(path="verification/13_call_ended.png")

        await browser.close()
        print("Verification complete. Screenshots saved in verification/ directory.")

if __name__ == "__main__":
    asyncio.run(verify_app())
