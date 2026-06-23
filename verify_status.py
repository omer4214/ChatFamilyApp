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

        # Status View
        await page.click('svg[title="Durum"]')
        await page.wait_for_selector('text=Durumum')

        # Add Status
        await page.click('svg.lucide-type')
        await page.fill('textarea', "Verifying status!")
        await page.click('button.bg-wa-green.text-white.rounded-full')

        await page.wait_for_selector('text=Verifying status!', state="hidden")
        await page.screenshot(path="verification/status_added.png")

        # Open my status
        await page.click('text=Durumum')
        await page.wait_for_selector('text=Verifying status!')
        await page.screenshot(path="verification/status_viewing.png")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify())
