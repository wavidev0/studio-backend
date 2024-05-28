const mongoose = require("mongoose");

const callHistorySchema = new mongoose.Schema(
  {
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: "",
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: "" },

    callId: { type: String, default: null },
    callConnect: { type: Boolean, default: false },
    callStartTime: { type: String, default: null },
    callEndTime: { type: String, default: null },
    duration: { type: String, default: "00:00:00" }, 
    role: { type: String, default: "" },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

callHistorySchema.index({ createdAt: -1 });
callHistorySchema.index({ callerId: 1 });
callHistorySchema.index({ doctor: 1 });
callHistorySchema.index({ user: 1 });

module.exports = mongoose.model("CallHistory", callHistorySchema);
