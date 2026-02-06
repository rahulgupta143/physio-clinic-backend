const express = require("express");
const Appointment = require("../models/Appointment");
const router = express.Router();

// POST: book appointment
router.post("/book", async (req, res) => {
  console.log("BODY DATA 👉", req.body);

  const { name, phone, date } = req.body;
  if (!name || !phone || !date) {
    console.log("Missing required fields!");
    return res.status(400).json({ error: "Name, Phone & Date required" });
  }

  try {
    const appointment = new Appointment(req.body);
    const saved = await appointment.save();
    console.log("SAVED DATA 👉", saved);
    res.status(201).json({ message: "Appointment Booked Successfully" });
  } catch (error) {
    console.log("SAVE ERROR 👉", error);
    res.status(500).json({ error: "Failed to book appointment" });
  }
});

// GET: get all appointments (for testing)
router.get("/all", async (req, res) => {
  try {
    const data = await Appointment.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
});

module.exports = router;
