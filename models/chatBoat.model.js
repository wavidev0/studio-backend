const mongoose = require("mongoose");

const chatBoatSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    message: { type: String, default: "" },
    time: { type: String, default: "" },
    isSendByUser: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

chatBoatSchema.index({ user: 1 });

module.exports = mongoose.model("ChatBoat", chatBoatSchema);
