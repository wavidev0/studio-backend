const mongoose = require("mongoose");
const { PAYMENT_GATEWAY } =  require("../types/constant")

const userWalletHistorySchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        wallet: { type: mongoose.Schema.Types.ObjectId, ref: "UserWallet" },
        amount: { type: Number, default: null },
        date: { type: String, default: "" },
        paymentGateway: { type: Number, enum:PAYMENT_GATEWAY },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

module.exports = new mongoose.model("UserWalletHistory", userWalletHistorySchema);
