const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    review: { type: String },
    appointmentId:{ type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
    rating: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

reviewSchema.index({ expertId: 1 });
reviewSchema.index({ userId: 1 });
reviewSchema.index({ bookingId: 1 });
module.exports = mongoose.model("Review", reviewSchema);


