import asyncio
from playwright.async_api import async_playwright
import os

async def verify():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        await page.goto("http://localhost:3000")
        await page.fill('input[placeholder="Adınızı girin..."]', "Jules")
        await page.click('button:has-text("🐱")')
        await page.click('button:has-text("SOHBETE BAŞLA")')

        await page.wait_for_selector('text=Aile Grubu')
        await page.screenshot(path="verification/logged_in.png")

        # Open Chat
        await page.click('text=Aile Grubu')
        await page.wait_for_selector('div.font-medium:has-text("Aile Grubu")')

        # Send a message - try simpler selector
        await page.fill('input[placeholder="Bir mesaj yazın"]', "Merhaba ailem!")
        await page.keyboard.press("Enter")
        await page.wait_for_selector('text=Merhaba ailem!')
        await page.screenshot(path="verification/message_sent.png")

        # Profile View
        await page.click('div.w-10.h-10.bg-gray-200.rounded-full')
        await page.wait_for_selector('text=Profil')
        await page.screenshot(path="verification/profile_view.png")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify())
