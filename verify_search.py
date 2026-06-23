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

        # Search - Try click specifically on the Search icon by index
        # video, phone, vertical line, search, more
        # Header has 5 icons/elements in that flex group
        await page.click('div.h-\\[60px\\] >> .lucide-search')
        await page.wait_for_selector('input[placeholder="Mesajlarda ara"]')
        await page.screenshot(path="verification/search_active.png")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify())
