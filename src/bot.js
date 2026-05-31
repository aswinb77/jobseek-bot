require("dotenv").config();
const TelegramBot = require('node-telegram-bot-api');

const BOT_TOKEN = process.env.TELEGRAM_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

let bot = null;

if (BOT_TOKEN) {
  // Start polling
  bot = new TelegramBot(BOT_TOKEN, { polling: true });

  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const welcomeMessage = "👋 <b>Welcome to the Job Alert Bot!</b>\n\n" +
      "I will automatically notify you when new Flutter developer jobs are posted.\n\n" +
      "Commands:\n" +
      "/jobs - Check for new jobs immediately";
    bot.sendMessage(chatId, welcomeMessage, { parse_mode: "HTML" });
  });

  bot.onText(/\/jobs/, async (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, "🔍 <i>Checking for new jobs, this might take a minute...</i>", { parse_mode: "HTML" });
    
    // Require here to avoid circular dependency issues at startup
    const { runBot } = require("../index");
    try {
      await runBot();
    } catch (err) {
      bot.sendMessage(chatId, "❌ Error checking for jobs: " + err.message);
    }
  });

  console.log("Telegram Bot ready and listening for commands...");
} else {
  console.log("No TELEGRAM_TOKEN provided. Bot is running in mock mode.");
}

async function sendTelegramMessage(message) {
  if (!bot || !CHAT_ID) {
    console.log("Mock Telegram Message:", message);
    return;
  }
  try {
    await bot.sendMessage(CHAT_ID, message, {
      parse_mode: "HTML",
      disable_web_page_preview: true
    });
    console.log("Message sent to Telegram successfully");
  } catch (error) {
    console.error("Error sending message:", error.response?.body || error.message);
  }
}

async function sendMessage(msg) {
  await sendTelegramMessage(msg);
}

async function sendJobAlert(jobs) {
  if (!jobs || jobs.length === 0) {
    console.log("No new jobs to send.");
    await sendTelegramMessage("✅ Checked for jobs: No new fresh jobs found right now.");
    return;
  }
  
  for (const job of jobs) {
    const message = `🚀 <b>New Job Alert</b>\n\n` +
      `<b>Role:</b> ${job.title}\n` +
      `<b>Company:</b> ${job.company}\n` +
      `<b>Location:</b> ${job.location}\n\n` +
      `<a href="${job.link}">Apply Here</a>`;
    await sendTelegramMessage(message);
    // Wait a bit to avoid hitting rate limits
    await new Promise(res => setTimeout(res, 500));
  }
}

module.exports = { sendMessage, sendJobAlert };