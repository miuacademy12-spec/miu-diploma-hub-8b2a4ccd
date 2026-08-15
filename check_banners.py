import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        # Listen for console logs
        page.on("console", lambda msg: print(f"CONSOLE: {msg.text}"))
        
        # Enable network tracing
        async def handle_request(request):
            if "hero_banners" in request.url:
                print(f"REQUEST: {request.url}")
        page.on("request", handle_request)

        await page.goto("http://localhost:8080")
        await asyncio.sleep(2)  # Wait for data fetching
        
        # Check if the banner image is present in DOM
        banners = await page.query_selector_all("section img")
        print(f"Found {len(banners)} images in sections.")
        
        # Take a screenshot of the hero section
        hero = await page.query_selector("section.relative.w-full.bg-brand.block.leading-none")
        if hero:
            await hero.screenshot(path="/tmp/browser/hero_section.png")
            print("Hero section screenshot saved.")
        else:
            print("Hero section not found.")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
