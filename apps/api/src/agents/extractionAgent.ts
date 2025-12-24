import puppeteer from 'puppeteer';

export const extractContent = async (url: string) => {
    try {
        const browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();

        // Set user agent to avoid bot detection
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');

        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });

        const content = await page.evaluate(() => {
            // Remove unwanted elements
            const elementsToRemove = ['nav', 'footer', 'script', 'style', 'iframe', 'ads', '.ad', '.advertisement'];
            elementsToRemove.forEach(selector => {
                document.querySelectorAll(selector).forEach(el => el.remove());
            });

            return document.body.innerText;
        });

        await browser.close();
        return content.replace(/\s+/g, ' ').trim(); // Normalize whitespace
    } catch (error) {
        console.error(`Failed to extract content from ${url}:`, error);
        return null; // Return null if extraction fails, don't crash
    }
};
