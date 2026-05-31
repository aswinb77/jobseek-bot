const cron = require("node-cron");
const { runBot } = require("../index");
console.log("Scheduler started. Bot will run every 6 hours.");
console.log("Next runs at: 00:00, 06:00, 12:00, 18:00 (server time)");
// Run once immediately on startup
runBot();
// Then schedule every 30 minutes
cron.schedule("*/30 * * * *", () => {
  console.log("\n[Cron] Triggered at", new Date().toISOString());
  runBot();
});
