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

        await page.click('text=Aile Grubu')

        # Search
        await page.click('div.flex.gap-6.text-wa-gray.items-center svg >> nth=2')
        await page.wait_for_selector('input[placeholder="Mesajlarda ara"]')
        await page.fill('input[placeholder="Mesajlarda ara"]', "test")
        await page.screenshot(path="verification/search_active.png")
        await page.click('text=İptal')

        # Video Call
        await page.click('div.flex.gap-6.text-wa-gray.items-center svg >> nth=0')
        await page.wait_for_selector('text=GÖRÜNTÜLÜ ARAMA')
        await page.screenshot(path="verification/video_call_active.png")
        await page.click('button.bg-red-500')

        # Voice Call
        await page.click('div.flex.gap-6.text-wa-gray.items-center svg >> nth=1')
        await page.wait_for_selector('text=SESLİ ARAMA')
        await page.screenshot(path="verification/voice_call_active.png")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify())
