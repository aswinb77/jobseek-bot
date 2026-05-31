const puppeteer = require('puppeteer');
const scrapeLinkedIn = async () => {
    const browser = await puppeteer.launch({
        headless: 'new', args: ['--no-sandbox'],
    });
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)');
    // Public jobs search — no login required
    const url = ['https://www.linkedin.com/jobs/search/?', 'keywords=fresher+jobs&location=Kerala%2C+India', '&f_E=1%2C2&f_TPR=r604800'].join('');
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
    await page.waitForSelector('.jobs-search__results-list', { timeout: 15000 })
        .catch(() => { });
    const jobs = await page.$$eval('.jobs-search__results-list li', (items) =>
        items.slice(0, 15).map((item) => ({
            title: item.querySelector('.base-search-card__title')?.innerText.trim() || 'N/A',
            company: item.querySelector('.base-search-card__subtitle')?.innerText.trim() || 'N/A',
            location: item.querySelector('.job-search-card__location')?.innerText.trim() || 'N/A',
            link: item.querySelector('a.base-card__full-link')?.href || 'N/A'
        }))
    );
    await browser.close();
    return jobs;
};
module.exports = { scrapeLinkedIn };