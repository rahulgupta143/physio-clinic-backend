const express = require("express");
const Appointment = require("../models/Appointment");
const router = express.Router();

router.post("/book", async (req, res) => {
  try {
    const { name, phone, problem, date } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name & Phone required" });
    }

    const appointment = new Appointment({
      name,
      phone,
      problem,
      date,
    });

    await appointment.save();
    res.status(201).json({ message: "Appointment Booked Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/all", async (req, res) => {
  const data = await Appointment.find().sort({ createdAt: -1 });
  res.json(data);
});

module.exports = router;
