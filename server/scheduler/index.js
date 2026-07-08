/**
 * scheduler/index.js - Cron-based Reminder Scheduler
 *
 * Runs every minute, checks if any medicine's reminderTime matches
 * the current time (HH:MM), and sends a Telegram reminder.
 */

const cron = require("node-cron");
const { readData } = require("../utils/storage");
const { sendReminder } = require("../bot");

/**
 * Start the reminder scheduler (runs every minute).
 */
function startScheduler() {
  console.log("⏰ Reminder scheduler started");

  cron.schedule("* * * * *", () => {
    const now = new Date();
    const currentTime = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });

    const today = now.toISOString().split("T")[0]; // "YYYY-MM-DD"

    const medicines = readData("medicines.json");

    medicines.forEach((med) => {
      // Skip inactive medicines
      if (med.active === false) return;

      // Check if today is within the medicine's date range
      if (med.startDate && today < med.startDate) return;
      if (med.endDate && today > med.endDate) return;

      // Compare reminder time (HH:MM) with current time
      if (med.reminderTime === currentTime) {
        console.log(`💊 Sending reminder for: ${med.name}`);
        sendReminder(med);
      }
    });
  });
}

module.exports = { startScheduler };
