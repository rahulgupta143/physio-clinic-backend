const express = require("express");
const Appointment = require("../models/Appointment");
const router = express.Router();

app.post("/api/appointments/book", async (req, res) => {
  console.log("BODY DATA 👉", req.body); // check kya aa raha hai

  const { name, phone, problem, date } = req.body;
  if (!name || !phone || !date) {
    console.log("Missing required fields!");
    return res.status(400).json({ error: "Name, Phone & Date required" });
  }

  try {
    const appointment = new Appointment({ name, phone, problem, date });
    const saved = await appointment.save();
    console.log("SAVED DATA 👉", saved);
    res.status(201).json({ message: "Appointment Booked Successfully" });
  } catch (error) {
    console.log("SAVE ERROR 👉", error);
    res.status(500).json({ error: "Failed to book appointment" });
  }
});

router.get("/all", async (req, res) => {
  const data = await Appointment.find().sort({ createdAt: -1 });
  res.json(data);
});

module.exports = router;
