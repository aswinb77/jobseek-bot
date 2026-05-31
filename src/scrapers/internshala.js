const puppeteer = require("puppeteer");

const scrapeInternshala = async () => {
  console.log("searching in internshala for jobs...");

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();

  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  );

  try {
    await page.goto(
      "https://internshala.com/jobs/fresher-jobs-in-kerala/",
      { waitUntil: "domcontentloaded", timeout: 60000 },
    );
    await page.waitForSelector(".individual_internship", { timeout: 20000 });

    const jobs = await page.$$eval(".individual_internship", (cards) =>
      cards
        .map((card) => ({
          title: card.querySelector("a.job-title-href")?.innerText.trim() || "N/A",
          company: card.querySelector(".company-name")?.innerText.trim() || "N/A",
          location: card.querySelector("p.row-1-item.locations")?.innerText.trim() || "N/A",
          link: card.querySelector("a.job-title-href")?.href || "N/A",
          postedAt: card.querySelector(".status, .status-success, .status-inactive, .status-info")?.innerText.trim().toLowerCase() || ""
        }))
        .filter((job) => {
          if (job.title === "N/A" || job.link === "N/A") return false;
          // Filter out jobs older than 1 week
          if (job.postedAt.includes('weeks') || job.postedAt.includes('month') || job.postedAt.includes('3 weeks')) {
            return false;
          }
          return true;
        })
    );

    console.log(`found ${jobs.length} jobs in internshala`);
    return jobs;
  } catch (error) {
    console.error('[Internshala] Scrape failed:', error.message || error);
    throw error;
  } finally {
    await browser.close();
  }
};

module.exports = { scrapeInternshala };
