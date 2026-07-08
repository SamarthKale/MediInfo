/**
 * history.js - Reminder History Routes
 *
 * GET /api/history - List all reminder logs (newest first)
 */

const express = require("express");
const { readData } = require("../utils/storage");

const router = express.Router();

// ---------- GET all history entries ----------
router.get("/", (req, res) => {
  try {
    const history = readData("history.json");
    // Return newest first
    const sorted = [...history].sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    );
    res.json(sorted);
  } catch (err) {
    res.status(500).json({ error: "Failed to read history" });
  }
});

module.exports = router;
