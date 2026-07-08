/**
 * telegram.js - Telegram Connection Routes
 *
 * GET  /api/telegram         - Get Telegram connection status
 * POST /api/telegram/connect - Manually connect (for testing)
 */

const express = require("express");
const { readData, writeData } = require("../utils/storage");

const router = express.Router();

// ---------- GET Telegram connection info ----------
router.get("/", (req, res) => {
  try {
    const telegram = readData("telegram.json");
    res.json(telegram);
  } catch (err) {
    res.status(500).json({ error: "Failed to read Telegram config" });
  }
});

// ---------- POST manual connect (testing / override) ----------
router.post("/connect", (req, res) => {
  try {
    const { chatId, username } = req.body;

    if (!chatId) {
      return res.status(400).json({ error: "chatId is required" });
    }

    const telegram = {
      chatId: String(chatId),
      username: username || null,
      connected: true,
      connectedAt: new Date().toISOString(),
    };

    writeData("telegram.json", telegram);
    res.json({ message: "Telegram connected", ...telegram });
  } catch (err) {
    res.status(500).json({ error: "Failed to connect Telegram" });
  }
});

module.exports = router;
