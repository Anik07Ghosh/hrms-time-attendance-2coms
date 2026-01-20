const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["SUPER_ADMIN", "ADMIN", "EMPLOYEE"],
    default: "EMPLOYEE"
  },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Client" }
});

module.exports = mongoose.model("User", userSchema);
