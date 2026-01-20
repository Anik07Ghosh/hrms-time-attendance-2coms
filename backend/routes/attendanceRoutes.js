const express = require("express");
const Attendance = require("../models/Attendance");

const router = express.Router();

// Punch In
router.post("/punch-in", async (req, res) => {
  console.log("👉 PUNCH IN API HIT", req.body);

  try {
    const attendance = await Attendance.create({
      employeeId: req.body.employeeId,
      punchIn: new Date(),
      locationType: req.body.locationType
    });

    console.log("✅ Punch In Saved:", attendance._id);
    res.json(attendance);
  } catch (err) {
    console.log("❌ Punch In Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Punch Out
router.post("/punch-out", async (req, res) => {
  console.log("👉 PUNCH OUT API HIT", req.body);

  try {
    const attendance = await Attendance.findOne({
      employeeId: req.body.employeeId
    }).sort({ punchIn: -1 });

    console.log("🔍 Found attendance:", attendance);

    if (!attendance) {
      console.log("❌ No attendance found");
      return res.status(400).json({ message: "No punch-in found" });
    }

    // prevent double punch-out
    if (attendance.punchOut) {
      return res.status(400).json({ message: "Already punched out" });
    }

    attendance.punchOut = new Date();
    attendance.totalHours =
      (attendance.punchOut - attendance.punchIn) / (1000 * 60 * 60);

    await attendance.save();

    console.log("✅ Punch Out Saved");
    res.json(attendance);
  } catch (err) {
    console.log("❌ Punch Out Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Get all attendance (Admin)
router.get("/all", async (req, res) => {
  try {
    const records = await Attendance.find().sort({ punchIn: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
