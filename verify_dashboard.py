import asyncio
from playwright.async_api import async_playwright
import os

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Navigate to dashboard
        try:
            print("Navigating to Dashboard...")
            await page.goto("http://localhost:3000/dashboard", timeout=60000)
            await asyncio.sleep(5)
            await page.screenshot(path="/home/jules/verification/dashboard.png", full_page=True)
            print("Dashboard screenshot saved.")
        except Exception as e:
            print(f"Error: {e}")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())
