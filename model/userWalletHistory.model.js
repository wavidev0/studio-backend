const mongoose = require("mongoose");

const userWalletHistorySchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        amount: { type: Number, default: null },
        date: { type: String, default: "" },
        paymentGateway: { type: Number, default: null },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

module.exports = new mongoose.model("UserWalletHistory", userWalletHistorySchema);
