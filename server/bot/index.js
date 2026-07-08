/**
 * bot/index.js - Telegram Bot Setup (Telegraf)
 *
 * Commands:
 *   /start   - Welcome message
 *   /connect - Link user's Telegram account
 *
 * Callback queries handle "Taken", "Skip", and "Remind Later" buttons.
 */

const { Telegraf, Markup } = require("telegraf");
const { v4: uuidv4 } = require("uuid");
const { readData, writeData } = require("../utils/storage");

let bot = null;

/**
 * Initialize and launch the Telegram bot.
 * @param {string} token - Bot token from @BotFather
 */
function initBot(token) {
  if (!token || token === "your_telegram_bot_token_here") {
    console.log("⚠️  No Telegram bot token set. Bot features disabled.");
    console.log("   Set TELEGRAM_BOT_TOKEN in your .env file.");
    return null;
  }

  bot = new Telegraf(token);

  // ---- /start command ----
  bot.start((ctx) => {
    ctx.reply(
      "👋 Welcome to *MediNotify*\\!\n\n" +
        "I'll help you remember to take your medicines on time\\.\n\n" +
        "Use /connect to link your account\\.",
      { parse_mode: "MarkdownV2" }
    );
  });

  // ---- /connect command ----
  bot.command("connect", (ctx) => {
    const chatId = String(ctx.chat.id);
    const username = ctx.from.username || ctx.from.first_name || "Unknown";

    const telegram = {
      chatId,
      username,
      connected: true,
      connectedAt: new Date().toISOString(),
    };

    writeData("telegram.json", telegram);

    ctx.reply(
      `✅ Connected successfully!\n\n` +
        `👤 Username: ${username}\n` +
        `🔑 Chat ID: ${chatId}\n\n` +
        `You will now receive medicine reminders here.`
    );
  });

  // ---- Callback: Taken ----
  bot.action(/taken_(.+)/, (ctx) => {
    const medicineId = ctx.match[1];
    logReminder(medicineId, "Taken");
    ctx.answerCbQuery("✅ Marked as Taken!");
    ctx.editMessageReplyMarkup(undefined); // remove buttons
  });

  // ---- Callback: Skip ----
  bot.action(/skip_(.+)/, (ctx) => {
    const medicineId = ctx.match[1];
    logReminder(medicineId, "Skipped");
    ctx.answerCbQuery("❌ Skipped");
    ctx.editMessageReplyMarkup(undefined);
  });

  // ---- Callback: Remind Later ----
  bot.action(/later_(.+)/, (ctx) => {
    const medicineId = ctx.match[1];
    const settings = readData("settings.json");
    const delayMs = (settings.remindLaterMinutes || 10) * 60 * 1000;

    ctx.answerCbQuery(`⏰ Will remind in ${settings.remindLaterMinutes || 10} min`);
    ctx.editMessageReplyMarkup(undefined);

    // Schedule a follow-up reminder
    setTimeout(() => {
      const medicines = readData("medicines.json");
      const med = medicines.find((m) => m.id === medicineId);
      if (med) {
        sendReminder(med);
      }
    }, delayMs);
  });

  // Launch bot (polling)
  bot
    .launch()
    .then(() => console.log("🤖 Telegram bot is running"))
    .catch((err) => console.error("❌ Bot launch failed:", err.message));

  // Graceful shutdown
  process.once("SIGINT", () => bot.stop("SIGINT"));
  process.once("SIGTERM", () => bot.stop("SIGTERM"));

  return bot;
}

/**
 * Send a medicine reminder message with action buttons.
 * @param {object} medicine - The medicine object
 */
function sendReminder(medicine) {
  if (!bot) return;

  const telegram = readData("telegram.json");
  if (!telegram.connected || !telegram.chatId) return;

  const message =
    `💊 *Medicine Reminder*\n\n` +
    `*Medicine:* ${medicine.name}\n` +
    `*Dosage:* ${medicine.dosage}\n` +
    `${medicine.notes ? `*Notes:* ${medicine.notes}\n` : ""}` +
    `\nTime to take your medicine!`;

  const buttons = Markup.inlineKeyboard([
    [
      Markup.button.callback("✅ Taken", `taken_${medicine.id}`),
      Markup.button.callback("⏰ Remind Later", `later_${medicine.id}`),
      Markup.button.callback("❌ Skip", `skip_${medicine.id}`),
    ],
  ]);

  bot.telegram
    .sendMessage(telegram.chatId, message, {
      parse_mode: "Markdown",
      ...buttons,
    })
    .catch((err) => console.error("❌ Failed to send reminder:", err.message));
}

/**
 * Log a reminder action to history.json.
 * @param {string} medicineId
 * @param {string} status - "Taken" | "Skipped"
 */
function logReminder(medicineId, status) {
  const medicines = readData("medicines.json");
  const medicine = medicines.find((m) => m.id === medicineId);

  const history = readData("history.json");
  history.push({
    id: uuidv4(),
    medicineId,
    medicineName: medicine ? medicine.name : "Unknown",
    dosage: medicine ? medicine.dosage : "",
    date: new Date().toISOString().split("T")[0],
    time: new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }),
    status,
    timestamp: new Date().toISOString(),
  });

  writeData("history.json", history);
}

module.exports = { initBot, sendReminder };
