const mongoose = require("mongoose");

const doctorWalletHistorySchema = new mongoose.Schema(
    {
        doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
        amount: { type: Number, default: null },
        date: { type: String, default: "" },
        paymentGateway: { type: Number, default: null },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

module.exports = new mongoose.model("DoctorWalletHistory", doctorWalletHistorySchema);
