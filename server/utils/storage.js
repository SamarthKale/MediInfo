/**
 * storage.js - JSON File Storage Utility
 *
 * Abstracts all read/write operations to local JSON files.
 * This module is the ONLY place that touches the filesystem for data.
 * To migrate to a database later, replace the functions in this file.
 */

const fs = require("fs");
const path = require("path");

// Base directory for all data files
const DATA_DIR = path.join(__dirname, "..", "..", "data");

// Default content for each data file (auto-created if missing)
const DEFAULTS = {
  "medicines.json": [],
  "history.json": [],
  "telegram.json": {
    chatId: null,
    username: null,
    connected: false,
    connectedAt: null,
  },
  "settings.json": {
    remindLaterMinutes: 10,
    timezone: "Asia/Kolkata",
  },
};

/**
 * Ensures the data directory and all required JSON files exist.
 * Called once at server startup.
 */
function initStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  for (const [filename, defaultContent] of Object.entries(DEFAULTS)) {
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultContent, null, 2));
      console.log(`📁 Created ${filename}`);
    }
  }
}

/**
 * Reads and parses a JSON data file.
 * @param {string} filename - e.g. "medicines.json"
 * @returns {any} Parsed JSON content
 */
function readData(filename) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error(`❌ Error reading ${filename}:`, err.message);
    // Return the default if the file is corrupted
    return DEFAULTS[filename] ?? null;
  }
}

/**
 * Writes data to a JSON file (overwrites entire file).
 * @param {string} filename - e.g. "medicines.json"
 * @param {any} data - The data to write
 */
function writeData(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(`❌ Error writing ${filename}:`, err.message);
    throw err;
  }
}

module.exports = { initStorage, readData, writeData };
