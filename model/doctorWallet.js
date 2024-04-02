const mongoose = require("mongoose");

const doctorWalletSchema = new mongoose.Schema(
  {
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    amount: { type: Number, default: null },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = new mongoose.model("DoctorWallet", doctorWalletSchema);
