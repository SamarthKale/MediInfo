/**
 * medicines.js - Medicine CRUD Routes
 *
 * GET    /api/medicines       - List all medicines
 * POST   /api/medicines       - Add a new medicine
 * PUT    /api/medicines/:id   - Update a medicine
 * DELETE /api/medicines/:id   - Delete a medicine
 */

const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { readData, writeData } = require("../utils/storage");

const router = express.Router();

// ---------- GET all medicines ----------
router.get("/", (req, res) => {
  try {
    const medicines = readData("medicines.json");
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: "Failed to read medicines" });
  }
});

// ---------- POST a new medicine ----------
router.post("/", (req, res) => {
  try {
    const { name, dosage, notes, reminderTime, startDate, endDate } = req.body;

    // Basic validation
    if (!name || !dosage || !reminderTime || !startDate) {
      return res
        .status(400)
        .json({ error: "Name, dosage, reminderTime, and startDate are required" });
    }

    const medicines = readData("medicines.json");

    const newMedicine = {
      id: uuidv4(),
      name,
      dosage,
      notes: notes || "",
      reminderTime, // "HH:MM"
      startDate,    // "YYYY-MM-DD"
      endDate: endDate || null,
      active: true,
      createdAt: new Date().toISOString(),
    };

    medicines.push(newMedicine);
    writeData("medicines.json", medicines);

    res.status(201).json(newMedicine);
  } catch (err) {
    res.status(500).json({ error: "Failed to add medicine" });
  }
});

// ---------- PUT (update) a medicine ----------
router.put("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const medicines = readData("medicines.json");
    const index = medicines.findIndex((m) => m.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Medicine not found" });
    }

    // Merge existing fields with updates
    const updated = {
      ...medicines[index],
      ...req.body,
      id, // prevent ID change
      updatedAt: new Date().toISOString(),
    };

    medicines[index] = updated;
    writeData("medicines.json", medicines);

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update medicine" });
  }
});

// ---------- DELETE a medicine ----------
router.delete("/:id", (req, res) => {
  try {
    const { id } = req.params;
    let medicines = readData("medicines.json");
    const exists = medicines.some((m) => m.id === id);

    if (!exists) {
      return res.status(404).json({ error: "Medicine not found" });
    }

    medicines = medicines.filter((m) => m.id !== id);
    writeData("medicines.json", medicines);

    res.json({ message: "Medicine deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete medicine" });
  }
});

module.exports = router;
