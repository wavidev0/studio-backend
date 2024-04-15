const Appointment = require("../../models/appointment.model");
const User = require("../../models/user.model");
const Complain = require("../../models/complain.model");
const FCM = require("fcm-node");
const { deleteFile } = require("../../middleware/deleteFile");
const fcm = new FCM(process?.env?.SERVER_KEY);

exports.raiseComplain = async (req, res) => {
  try {
    if (!req.body.details || !req.body.appointmentId || !req.body.userId) {
      return res
        .status(200)
        .send({ status: false, message: "Invalid Details!!" });
    }

    const user = await User.findById(req.body.userId);

    if (!user) {
      if (req.file) deleteFile(req.file)
      return res
        .status(200)
        .send({ status: false, message: "User Not Found!!" });
    }


    const appointment = await Appointment.findOne({ appointmentId: req.body.appointmentId });

    if (!appointment) {
      if (req.file) deleteFile(req.file)

      return res
        .status(200)
        .send({ status: false, message: "appointment Not Found!!" });
    }


    let payload;
    let complain = new Complain();

    complain.user = user._id;
    complain.person = 1;


    // payload = {
    //   to: user?.fcmToken,
    //   notification: {
    //     body: `Dear ${
    //       user?.name ? user.name: "Dear User"
    //     } Your Complain for appointment Id ${
    //       appointment.appointmentId
    //     } is raise Successfully.Your feedback is crucial, and we're here to assist you.Thank you`,
    //     title: "Raise complain successfully",
    //   },
    // };


    complain.details = req.body.details;
    complain.appointmentId = req.body.appointmentId;
    complain.appointment = appointment._id
    if (req.file) {
      complain.image = req.file ? process.env.BASE_URL + req.file.path : "";
    }
    await complain.save();

    // await fcm.send(payload, async function (err, response) {
    //   if (err) {
    //     console.log("error", err);
    //   } else {
    //     console.log("Notification Send Successfully", response);
    //   }
    // });

    return res
      .status(200)
      .send({
        status: true,
        message: "Your Complain Have Been Raised Successfully",
        complain,
      });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};


exports.pendingSolvedComplains = async (req, res) => {
  try {
    const start = req.query.start || 0;
    const limit = req.query.limit || 10;
    const skipAmount = start * limit;

    const { type, userId } = req.query
    if (!type || !userId) {
      return res
        .status(200)
        .send({ status: false, message: "Invalid Details!!" });

    }
    const user = await User.findById(userId)

    if (!user) {
      return res
        .status(200)
        .send({ status: false, message: "User Not Found!!" });
    }

    if (type != 1 && type != 2 && type != 3) {
      return res
        .status(200)
        .send({ status: false, message: "Invalid type!!" });
    }
    let result
    let total
    if (type == 3) {

      result = await Complain.find({ person: 1, user: user._id })
        .populate("user appointment")
        .sort({ createdAt: -1 })
        .skip(skipAmount)
        .limit(limit)
        .exec();
    } else {
      result = await Complain.find({ person: 1, type, user: user._id })
        .populate("user appointment")
        .sort({ createdAt: -1 })
        .skip(skipAmount)
        .limit(limit)
        .exec();
    }


    if (type == 3) {
      total = await Complain.countDocuments({ person: 1 });
    } else {
      total = await Complain.countDocuments({ person: 1, type });
    }


    return res
      .status(200)
      .send({ status: true, message: "success", total, data: result });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};
