const puppeteer = require("puppeteer");

const ScrapeNaukri = async () => {
  console.log("searching in naukri for jobs...");
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  );

  const url = "https://www.naukri.com/fresher-jobs-in-kerala?jobAge=3";
  await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });

  await page
    .waitForSelector("article.jobTuple", { timeout: 20000 })
    .catch(() =>
      console.log("[Naukri] Selector timeout — site may have changed"),
    );

  const jobs = await page.$$eval("article.jobTuple", (cards) =>
    cards.slice(0, 20).map((card) => ({
      title: card.querySelector("a.title")?.innerText.trim() || "N/A",
      company: card.querySelector("a.subTitle")?.innerText.trim() || "N/A",
      location: card.querySelector(".location")?.innerText.trim() || "N/A",
      link: card.querySelector("a.title")?.href || "N/A",
    })),
  );

  await browser.close();
  console.log(`found ${jobs.length} jobs in naukri`);
  return jobs;
};

module.exports = { ScrapeNaukri };
