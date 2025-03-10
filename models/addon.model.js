// addon.model.js
const mongoose = require("mongoose");

// Define the schema for Addon
const addonSchema = new mongoose.Schema(
  {
    uniqueId: { type: Number, default: null },
    addonName: { type: String, required: true, default: "" },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    addonImage: { type: String, default: "" }, // URL or path to the image
    doctorId: {
      type: mongoose.Schema.Types.ObjectId, // Reference to Doctor model
      ref: "Doctor",
      required: true,
    },
  },
  {
    timestamps: true, // Automatically adds `createdAt` and `updatedAt` fields
    versionKey: false, // Disables the `__v` field (versioning)
  }
);

// Create and export the model
const Addon = mongoose.model("Addon", addonSchema);

module.exports = Addon;
