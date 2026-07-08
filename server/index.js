/**
 * index.js - MediNotify Express Server
 *
 * Entry point: wires up routes, initializes storage,
 * starts the Telegram bot, and launches the cron scheduler.
 */

require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const express = require("express");
const cors = require("cors");
const { initStorage } = require("./utils/storage");
const { initBot } = require("./bot");
const { startScheduler } = require("./scheduler");

// ---- Import route modules ----
const medicineRoutes = require("./routes/medicines");
const historyRoutes = require("./routes/history");
const telegramRoutes = require("./routes/telegram");

const app = express();
const PORT = process.env.PORT || 5000;

// ---- Middleware ----
app.use(cors());
app.use(express.json());

// ---- API Routes ----
app.use("/api/medicines", medicineRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/telegram", telegramRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ---- Startup sequence ----
async function start() {
  // 1. Ensure data files exist
  initStorage();

  // 2. Start Telegram bot
  initBot(process.env.TELEGRAM_BOT_TOKEN);

  // 3. Start cron scheduler
  startScheduler();

  // 4. Listen
  app.listen(PORT, () => {
    console.log(`\n🚀 MediNotify server running on http://localhost:${PORT}`);
    console.log(`   API base: http://localhost:${PORT}/api\n`);
  });
}

start();
