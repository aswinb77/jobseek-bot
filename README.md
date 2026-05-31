# Job Alert Bot 🚀

An automated, intelligent Node.js bot that scrapes popular job portals (LinkedIn, Naukri, and Internshala) for specific job openings, filters them based on your preferences, deduplicates them, and sends real-time alerts directly to your Telegram.

Currently configured to hunt down the freshest **fresher jobs** in **Kerala, India**.

## ✨ Features

- **Multi-Source Scraping**: Simultaneously scrapes LinkedIn, Naukri, and Internshala using Puppeteer.
- **Smart Filtering**: 
  - Filters out specific keywords (e.g., "senior", "lead", "5+ years").
  - Ensures the location matches Kerala and its major cities (Kochi, Trivandrum, Kozhikode, etc.).
  - Strictly returns only **freshly posted jobs** (last 3-7 days).
- **Intelligent Deduplication**: Remembers which jobs it has already sent you (saved in `seen_jobs.json`) so you are never spammed with duplicates.
- **Telegram Integration**: Sends clean, HTML-formatted messages with direct application links to your Telegram account.
- **Interactive Bot Commands**: You can talk to the bot directly in Telegram!
  - `/start` - Welcome message.
  - `/jobs` - Forces the bot to scrape and check for new jobs immediately.
- **Automated Scheduling**: Runs continuously in the background and checks for new jobs every 30 minutes.

## 🛠️ Prerequisites

- **Node.js** (v18+)
- A **Telegram Bot Token** (Get this by messaging [@BotFather](https://t.me/BotFather) on Telegram).
- Your **Telegram Chat ID** (Get this by messaging [@userinfobot](https://t.me/userinfobot)).

## 📦 Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd jobalert
   ```

2. Install the necessary dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Telegram credentials:
   ```env
   TELEGRAM_TOKEN=your_bot_token_here
   TELEGRAM_CHAT_ID=your_chat_id_here
   ```

## 🚀 Usage

There are two primary ways to run the bot:

### 1. Continuous Background Service
To start the bot in continuous polling mode (recommended). It will schedule automatic scrapes every 30 minutes, and will constantly listen for your Telegram commands (`/start` and `/jobs`).

```bash
npm start
```

### 2. Single Manual Test
To run a one-off scrape immediately and then exit. Useful for quick debugging.

```bash
npm test
```

## 📁 Project Structure

```text
jobalert/
├── .env                # Secret environment variables (Bot Token, Chat ID)
├── index.js            # Main orchestration logic (parallel scraping)
├── package.json        # Dependencies and scripts
├── src/
│   ├── bot.js          # Telegram bot initialization and message sending logic
│   ├── filter.js       # Keyword filtering and job deduplication logic
│   ├── scheduler.js    # Cron job scheduler
│   ├── seen_jobs.json  # Auto-generated memory of previously sent jobs
│   └── scrapers/       # Puppeteer web scrapers
│       ├── internshala.js
│       ├── linkedin.js
│       └── naukri.js
```

## ⚙️ Customization

If you want to hunt for a different role (e.g., React Developer in Mumbai), you will need to update:
1. The URLs in the `src/scrapers/` files.
2. The `REQUIRED_KEYWORDS`, `EXCLUDE_KEYWORDS`, and `KERALA_LOCATIONS` variables inside `src/filter.js`.

## 🤖 Built With

- [Puppeteer](https://pptr.dev/) - Headless browser automation.
- [Node Telegram Bot API](https://github.com/yagop/node-telegram-bot-api) - Telegram integration.
- [Node Cron](https://github.com/node-cron/node-cron) - Task scheduling.
# jobseek-bot
