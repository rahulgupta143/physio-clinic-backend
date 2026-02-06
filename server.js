const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error", err));

// Appointment Schema
const appointmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  problem: String,
  date: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Appointment = mongoose.model("Appointment", appointmentSchema);

// Routes
app.post("/api/appointments/book", async (req, res) => {
  console.log("BODY DATA 👉", req.body);

  try {
    const { name, phone, date, problem } = req.body;
    if (!name || !phone || !date) {
      return res.status(400).json({ error: "Name, Phone & Date required" });
    }

    const appointment = new Appointment({ name, phone, date, problem });
    const saved = await appointment.save();
    console.log("SAVED DATA 👉", saved);
    res.status(201).json({ message: "Appointment Booked Successfully" });
  } catch (error) {
    console.log("SAVE ERROR 👉", error);
    res.status(500).json({ error: "Failed to book appointment" });
  }
});

app.get("/", (req, res) => {
  res.send("Physio Backend Running");
});

// PORT
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
