const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error", err));

const appointmentSchema = new mongoose.Schema({
  name: String,
  phone: String,
  problem: String,
  date: String,
});

const Appointment = mongoose.model("Appointment", appointmentSchema);

app.post("/api/appointments/book", async (req, res) => {
  console.log("BODY DATA 👉", req.body); // 👈 ADD THIS

  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json({ message: "Appointment Booked Successfully" });
  } catch (error) {
    console.log("SAVE ERROR 👉", error);
    res.status(500).json({ error: "Failed to book appointment" });
  }
});

app.get("/", (req, res) => {
  res.send("Physio Backend Running");
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
