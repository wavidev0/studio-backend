const Notification = require("../../models/notification.model");
const User = require("../../models/user.model");
const Doctor = require("../../models/doctor.model");
const FCM = require("fcm-node");

const fcm = new FCM(process?.env?.SERVER_KEY);

exports.particularUserNotification = async (req, res) => {
  try {
    console.log("req.body", req.body);
    if (!req.query.userId) {
      return res
        .status(200)
        .send({ status: false, message: "Oops! Invalid details!!" });
    }

    const user = await User.findById(req.query.userId);
    if (!user) {
      return res
        .status(200)
        .send({ status: false, message: "User does not exist" });
    }

    const payload = {
      to: user.fcmToken,
      notification: {
        body: req.body.message,
        title: req.body.title,
        image: req.file ? process.env.BASE_URL + req.file.path : "",
      },
    };

    console.log("payload", payload);
    const notification = new Notification();

    notification.user = user._id;
    notification.title = req.body.title;
    notification.image = req.file ? process?.env?.BASE_URL + req.file.path : "";
    notification.message = req.body.message;
    notification.notificationType = 1;
    notification.date = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
    });

    await notification.save();

    await fcm.send(payload, async (error, response) => {
      if (error) {
        console.log("Something has gone wrong: ", error);
      } else {
        console.log("Successfully sent with response: ", response);
      }
    });

    return res.status(200).json({ status: true, message: "Success" ,notification});
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};

exports.particularDoctorNotification = async (req, res) => {
  try {
    if (!req.query.doctorId) {
      return res
        .status(200)
        .send({ status: false, message: "Oops ! Invalid details!!" });
    }
    const doctor = await Doctor.findById(req.query.doctorId);
    if (!doctor) {
      return res
        .status(200)
        .send({ status: false, message: "Doctor does not exist" });
    }

    if (!req.body.message || !req.body.title) {
      return res.status(200).send({
        status: false,
        message: "Missing message or title in the request body.",
      });
    }

    const payload = {
      to: doctor.fcmToken,
      notification: {
        body: req.body.message,
        title: req.body.title,
        image: req.file ? process.env.BASE_URL + req.file.path : "",
      },
    };

    console.log("payload", payload);
    const notification = new Notification();

    notification.doctor = doctor._id;
    notification.title = req.body.title;
    notification.image = req.file ? process?.env?.BASE_URL + req.file.path : "";
    notification.message = req.body.message;
    notification.notificationType = 2;
    notification.date = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
    });

    await notification.save();

    await fcm.send(payload, async (error, response) => {
      if (error) {
        console.log("Something has gone wrong: ", error);
      } else {
        console.log("Successfully sent with response: ", response);
      }
    });

    return res.status(200).json({
      status: true,
      message: "Successfully sent message",
      notification,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};

exports.allUserNotification = async (req, res) => {
  try {
    const userId = await User.find({ isDelete: false ,isBlock:false}).distinct("_id");

    await userId.map(async (data) => {
      const notification = new Notification();

      notification.user = data._id;
      notification.title = req.body.title;
      notification.message = req.body.message;
      notification.image = req.file ? process.env.baseURL + req.file.path : "";
      notification.notificationType = 1;
      notification.date = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Kolkata",
      });
      await notification.save();
    });
    const userFCM = await User.find({ isBlock: false }).distinct("fcmToken");

    const payload = {
      registration_ids: userFCM,
      notification: {
        title: req.body.title,
        body: req.body.message,
      },
    };
    console.log("userFCM", userFCM);
    await fcm.send(payload, async (error, response) => {
      if (error) {
        console.log("Something has gone wrong: ", error);
      } else {
        console.log("Successfully sent with response: ", response);
      }
    });

    return res.status(200).json({ status: true, message: "Success" });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};
