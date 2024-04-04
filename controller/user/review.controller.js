const Review = require("../../model/review.model");
const User = require("../../model/user.model");
const Doctor = require("../../model/doctor.model");
const Appointment = require("../../model/appointment.model");

exports.postReview = async (req, res, next) => {
  try {
    if (!req.body.appointmentId || !req.body.rating) {
      return res
        .status(200)
        .send({ status: false, message: "Oops ! Invalid details!!" });
    }

    const appointment = await Appointment.findOne({
      appointmentId: req.body.appointmentId,
    });
    if (!appointment) {
      return res
        .status(200)
        .send({ status: false, message: "appointment Not Found!!" });
    }

    if (booking.status !== 3) {
      return res.status(200).send({
        status: false,
        message: "This Booking Is Not Completed Yet!!",
      });
    }

    const doctor = await Doctor.findOne({ _id: booking.doctor });

    if (!doctor) {
      return res
        .status(200)
        .send({ status: false, message: "doctor Not Found!!" });
    }

    if (parseInt(req.body.rating) > 5 || req.body.rating < 1) {
      return res
        .status(200)
        .send({ status: false, message: "Invalid Rating!!" });
    }

    const totalExpertReviewAmount = expert.rating * expert.reviewCount;
    expert.reviewCount += 1;
    expert.rating =
      (totalExpertReviewAmount + req.body.rating) / expert.reviewCount;

    const review = new Review();
    review.appointmentId = appointment?._id;
    review.user = appointment.user;
    review.doctor = appointment.doctor;
    review.review = req.body.review ? req.body.review : "";
    review.rating = req.body.rating;

    appointment.isReviewed = true;
    await Promise.all([doctor.save(), appointment.save(), review.save()]);

    const data = await Review.findById(review._id).populate([
      { path: "user", select: "name image" },
      {
        path: "bookingId",
        select: "time serviceId _id isReviewed paymentStatus amount",
      },
      { path: "doctor", select: "name image" },
    ]);

    return res.status(200).send({
      status: true,
      message: "Review Created Successful !!",
      review: data,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error!!",
    });
  }
};
