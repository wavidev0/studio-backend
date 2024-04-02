const mongoose = require("mongoose");

const suggestServiceSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    description: { type: String, default: "" },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("SuggestService", suggestServiceSchema);
