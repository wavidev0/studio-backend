const mongoose = require("mongoose");

const appointmentAddonSchema = new mongoose.Schema({
  appointmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Appointment",
    default: null,
  },
  addonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Addon",
    default: null,
  },
  addonName: {
    type: String,
    default: null,
  },
  price: {
    type: Number,
    default: null,
  },
  description: {
    type: String,
    default: null,
  },
}, { timestamps: true });

module.exports = mongoose.model("AppointmentAddon", appointmentAddonSchema);
