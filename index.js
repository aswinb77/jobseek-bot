require("dotenv").config();
const { scrapeInternshala } = require("./src/scrapers/internshala");
const { ScrapeNaukri: scrapeNaukri } = require("./src/scrapers/naukri");
const { scrapeLinkedIn } = require("./src/scrapers/linkedin");
const { filterJobs, deduplicateJobs } = require("./src/filter");
const { sendJobAlert, sendMessage } = require("./src/bot");
const runBot = async () => {
  console.log("\n====== Job Alert Bot Running ======");
  console.log(new Date().toLocaleString());
  try {
    // 1. Scrape all three sources in parallel
    const [intern, naukri, linkedin] = await Promise.allSettled([
      scrapeInternshala(),
      scrapeNaukri(),
      scrapeLinkedIn(),
    ]);
    // Collect results (even if one source failed)
    const all = [
      ...(intern.status === "fulfilled" ? intern.value : []),
      ...(naukri.status === "fulfilled" ? naukri.value : []),
      ...(linkedin.status === "fulfilled" ? linkedin.value : []),
    ];
    console.log(`Total raw results: ${all.length}`);
    const filtered = filterJobs(all);
    console.log(`Filtered jobs (Kerala & Flutter): ${filtered.length}`);
    
    const deduplicated = deduplicateJobs(filtered); // remove already-seen
    console.log(`Fresh new jobs to send: ${deduplicated.length}`);
    
    // send to Telegram
    await sendJobAlert(deduplicated);
  } catch (err) {
    console.error("Fatal error:", err.message);
    await sendMessage(`Bot error: ${err.message}`);
  }
};
module.exports = { runBot };
if (require.main === module) {
  runBot().then(() => {
    console.log("Single run finished. Exiting...");
    process.exit(0);
  });
}
