const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: String,
  punchIn: Date,
  punchOut: Date,
  locationType: String,
  totalHours: Number
});

module.exports = mongoose.model("Attendance", attendanceSchema);
