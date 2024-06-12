const Complain = require("../../models/complain.model");
const Appointment = require("../../models/appointment.model");
const Doctor = require("../../models/doctor.model");
const FCM = require("fcm-node");
const fcm = new FCM(process?.env?.SERVER_KEY);

exports.raiseComplain = async (req, res) => {
  try {
    if (!req.body.details || !req.body.doctorId || !req.body.isComplain) {
      return res
        .status(200)
        .send({ status: false, message: "Invalid Details!!" });
    }

    const doctor = await Doctor.findById(req.body.doctorId);

    if (!doctor) {
      return res
        .status(200)
        .send({ status: false, message: "doctor Not Found!!" });
    }

    let appointment = {};
    let complain = new Complain();
    if (req.body.appointmentId){

       appointment = await Appointment.findOne({ appointmentId: req.body.appointmentId });
  
      if (!appointment) {
        return res
          .status(200)
          .send({ status: false, message: "appointment Not Found!!" });
      }
      complain.appointmentId = req.body.appointmentId;
      complain.appointment = appointment._id;
    }



    

    complain.doctor = doctor._id;
    complain.person = 1;
    complain.isComplain = req.body.isComplain;
    complain.details = req.body.details;
    // payload = {
    //   to: doctor?.fcmToken,
    //   notification: {
    //     body: `Dear ${doctor?.name ? doctor.name : "Dear doctor"
    //       } Your Complain for appointment Id ${appointment.appointmentId
    //       } is raise Successfully.Your feedback is crucial, and we're here to assist you.Thank you`,
    //     title: "Raise complain successfully",
    //   },
    // };


    

    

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
    const {type ,doctorId} = req.query
    if(!type || !doctorId){
      return res
      .status(200)
      .send({ status: false, message: "Invalid Details!!" });

    }
    const user = await Doctor.findById(doctorId)
    
   if(!user){
    return res
    .status(200)
    .send({ status: false, message: "Doctor Not Found!!" });
   }

    if (type != 1 && type != 2 && type != 3) {
      return res
        .status(200)
        .send({ status: false, message: "Invalid type!!" });
    }
    let query = {};


    let result
    let total

    if (type == 3) {
      result = await Complain.find({ person: 1 })
        .populate({
          path: "appointment",
          select: "appointmentId",
        })
        .sort({ createdAt: -1 })
        .skip(skipAmount)
        .limit(limit)
        .exec();
    } else {
      result = await Complain.find({ person: 1, type })
        .populate({
          path: "appointment",
          select: "appointmentId",
        })
        .sort({ createdAt: -1 })
        .skip(skipAmount)
        .limit(limit)
        .exec();

    }

    
    if (type == 3) {
      total = await Complain.countDocuments({ person: 1});
    } else {
      total = await Complain.countDocuments({person: 1, type });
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


