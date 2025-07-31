require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 5047;
const moment = require("moment");
var logger = require("morgan");
const path = require("path");
const cron = require("node-cron");

app.use(express.json());
app.use(cors());
app.use(logger("dev"));

const fs = require("fs");

const Setting = require("./models/setting.model");

//Declare global variable
global.settingJSON = {};

//handle global.settingJSON when pm2 restart
async function initializeSettings() {
  try {
    const setting = await Setting.findOne().sort({ createdAt: -1 });
    if (setting) {
      console.log("In setting initialize Settings");
      global.settingJSON = setting.toObject();
    } else {
      global.settingJSON = require("./setting");
    }
  } catch (error) {
    console.error("Failed to initialize settings:", error);
  }
}

module.exports = initializeSettings();

//Declare the function as a global variable to update the setting.js file
global.updateSettingFile = (settingData) => {
  const settingJSON = JSON.stringify(settingData, null, 2);
  fs.writeFileSync("setting.js", `module.exports = ${settingJSON};`, "utf8");

  global.settingJSON = settingData; // Update global variable
  console.log("Settings file updated.");
};

async function startServer() {
  try {
    // Connect to MongoDB
    require("./middleware/mongodb");

    await initializeSettings(); // <-- wait until settings are loaded

    // Load routes
    const indexRoute = require("./route/index");
    app.use(indexRoute);

    // Setup socket
    const http = require("http");
    const server = http.createServer(app);
    global.io = require("socket.io")(server);
    require("./socket");

    app.use("/storage", express.static(path.join(__dirname, "storage")));

    server.listen(port, () => {
      console.log(`magic happen on ${port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
  }
}

startServer();

const Doctor = require("./models/doctor.model");
const User = require("./models/user.model");
const Appointment = require("./models/appointment.model");
const CallHistory = require("./models/callHistory.model");
const Chat = require("./models/chat.model");
const ChatBoat = require("./models/chatBoat.model");
const ChatTopic = require("./models/chatTopic.model");
const Complain = require("./models/complain.model");
const Coupon = require("./models/coupon.model");
const LikeHistoryOfvideo = require("./models/likeHistoryOfvideo.model");
const Notification = require("./models/notification.model");
const Review = require("./models/review.model");
const SubPatient = require("./models/subPatient.model");
const UserWallet = require("./models/userWallet.model");
const UserWalletHistory = require("./models/userWalletHistory.model");
const VideoComment = require("./models/videoComment.model");
const WatchHistory = require("./models/watchHistory.model");
const Attendance = require("./models/attendance.model");
const DoctorBusy = require("./models/doctorBusy.model");
const Holiday = require("./models/doctorHoliday.model");
const DoctorWalletHistory = require("./models/doctorWalletHistory.model");
const DoctorWithdrawMethod = require("./models/doctorWithdrawMethod.model");
const DoctorRequest = require("./models/doctorRequest.model");
const SuggestedService = require("./models/suggestedService.model");
const Video = require("./models/video.model");
const WithdrawRequest = require("./models/withdrawRequest.model");
const Service = require("./models/service.model");

const mongoose = require("mongoose");

async function updateAttendance(doctorId, action) {
  try {
    const todayDate = moment().format("YYYY-MM-DD");

    let attendanceRecord = await Attendance.findOne({
      doctor: doctorId,
      month: moment().format("YYYY-MM"),
    }).populate("doctor");

    const doctor = await Doctor.findById(doctorId);

    let savedAttendance;

    if (!attendanceRecord) {
      attendanceRecord = new Attendance();
      attendanceRecord.doctor = doctor._id;
      attendanceRecord.month = moment().format("YYYY-MM");
    }

    const dateIndex = attendanceRecord.attendDates.indexOf(todayDate);
    const absentIndex = attendanceRecord.absentDates.indexOf(todayDate);

    if (action == 2) {
      if (absentIndex !== -1 || dateIndex !== -1) {
        console.log(`Attendance for today has already been marked for ${doctor.name}`);
        return;
      }

      if (dateIndex !== -1) {
        attendanceRecord.attendCount -= 1;
        attendanceRecord.attendDates.splice(dateIndex, 1);
      }

      attendanceRecord.absentCount += 1;
      attendanceRecord.absentDates.push(todayDate);
    }

    attendanceRecord.totalDays = attendanceRecord.attendCount + attendanceRecord.absentCount;

    doctor.isAttend = false;

    await doctor.save();

    savedAttendance = await attendanceRecord.save();

    console.log(
      `Absent
       marked successfully for ${doctor.name}`
    );
  } catch (error) {
    console.log("error", error);
  }
}

//expert who are not attend are count as absent for the day
cron.schedule("50 23 * * *", async () => {
  try {
    const allDoctors = await Doctor.find({ isDelete: false });

    // Iterate through each expertId and call the API with action 'absent'
    for (const doctor of allDoctors) {
      const doctorId = doctor._id;

      // Call the API for each expert with action 'absent'
      await updateAttendance(doctorId, 2);
    }

    const doctor = await Doctor.updateMany({ isAttend: false });

    console.log("Cron job executed successfully.");
  } catch (error) {
    console.error("Error executing cron job:", error);
  }
});

//-------------------------------Remove----------------------------------
async function generateUniqueBookingId() {
  let newAppointmentId;

  do {
    newAppointmentId = Math.floor(Math.random() * 1000000 + 999999);
  } while (await Appointment.exists({ appointmentId: newAppointmentId }));

  return newAppointmentId;
}

const createBooking = async () => {
  try {
    const demoUser = await User.findOne({
      _id: new mongoose.Types.ObjectId("68393db4e5317554125832a1"),
    });

    const demoDoctor = await Doctor.findOne({
      _id: new mongoose.Types.ObjectId("683942f2e531755412583500"),
    });

    await Appointment.deleteMany({
      user: demoUser._id,
      doctor: demoDoctor._id,
    });

    const bookings = [];
    const usedServiceIndices = [];
    const usedTimeIndices = [];

    const detailsOptions = ["Follow-up visit", "Initial consultation", "Routine checkup", "Urgent care", "Therapy session", "Prescription renewal"];

    for (let i = 0; i < 6; i++) {
      const serviceIds = [
        "66f68f348ab7dad086ecdc99",
        "66f68f478ab7dad086ecdc9d",
        "66f68f578ab7dad086ecdcbc",
        "66f68f8d8ab7dad086ecdcd8",
        "66f68fb28ab7dad086ecdce6",
        "66f68fbd8ab7dad086ecdcea",
        "66f68fc98ab7dad086ecdcee",
        "66f692688ab7dad086ecdd90",
      ];

      let randomServiceIndex;
      do {
        randomServiceIndex = Math.floor(Math.random() * serviceIds.length);
      } while (usedServiceIndices.includes(randomServiceIndex));
      usedServiceIndices.push(randomServiceIndex);

      const service = await Service.findOne({
        _id: new mongoose.Types.ObjectId(serviceIds[randomServiceIndex]),
      });

      const timeArray = ["04:15 PM", "04:30 PM", "04:45 PM", "05:00 PM", "05:15 PM", "05:30 PM", "06:00 PM", "06:30 PM"];

      let randomTimeIndex;
      do {
        randomTimeIndex = Math.floor(Math.random() * timeArray.length);
      } while (usedTimeIndices.includes(randomTimeIndex));
      usedTimeIndices.push(randomTimeIndex);

      const randomDetailIndex = Math.floor(Math.random() * detailsOptions.length);
      const randomDetail = detailsOptions[randomDetailIndex];

      const withoutTax = demoDoctor.charge;
      const tax = parseFloat(((settingJSON.tax * withoutTax) / 100).toFixed(2));
      const totalAmount = parseFloat(demoDoctor.charge) + tax;
      const doctorEarning = parseFloat((demoDoctor.charge - (demoDoctor.commission * demoDoctor.charge) / 100).toFixed(2));
      const adminEarning = parseFloat(((demoDoctor.commission * demoDoctor.charge) / 100).toFixed(2));
      const adminCommissionPercent = demoDoctor.commission;

      const booking = new Appointment({
        user: demoUser._id,
        doctor: demoDoctor._id,
        service: service._id,
        date: moment().format("YYYY-MM-DD"),
        time: timeArray[randomTimeIndex],
        details: randomDetail,
        type: 2,
        duration: 15,
        amount: totalAmount,
        tax: tax,
        withoutTax: withoutTax,
        doctorEarning,
        adminEarning,
        adminCommissionPercent,
        appointmentId: await generateUniqueBookingId(),
      });

      bookings.push(booking);
    }

    await Appointment.insertMany(bookings);
    console.log("Bookings created successfully");
  } catch (error) {
    console.error("Error creating bookings:", error);
  }
};

//schedule session for create demo user's booking with status "pending"
// cron.schedule("0 * * * *", async () => {
//   await createBooking();
//   console.log("Batch of bookings created at every 1 hours:", new Date());
// });

//schedule a task to run at 12 AM every day
cron.schedule("0 0 * * *", async () => {
  try {
    console.log("Running cron job every night at 12:00 AM (midnight)...");

    const deleteFileIfExists = (fullPath) => {
      try {
        if (!fullPath || typeof fullPath !== "string") return;

        const resolvedPath = path.resolve(fullPath);

        const fileName = path.basename(resolvedPath).toLowerCase();
        if (fileName === "male.png" || fileName === "female.png") {
          console.warn(`Skipped deletion for protected file: ${fileName}`);
          return;
        }

        if (fs.existsSync(resolvedPath)) {
          fs.unlinkSync(resolvedPath);
          console.log(`Deleted file: ${resolvedPath}`);
        } else {
          console.warn(`File not found: ${resolvedPath}`);
        }
      } catch (err) {
        console.error("File delete error:", err);
      }
    };

    async function deleteUser() {
      const excludeIds = ["6875fb2a5c0f4ca35575eb70", "6875fadb5c0f4ca35575eb1c", "68393db4e5317554125832a1"].map((id) => new mongoose.Types.ObjectId(id));

      const users = await User.find({
        _id: { $nin: excludeIds },
      });

      for (const user of users) {
        deleteFileIfExists(user?.image);

        const [appointments, chats, notifications, subPatients, complains] = await Promise.all([
          Appointment.find({ user: user._id }),
          Chat.find({ user: user._id }),
          Notification.find({ user: user._id }),
          SubPatient.find({ user: user._id }),
          Complain.find({ user: user._id }),
        ]);

        for (const appointment of appointments) {
          deleteFileIfExists(appointment?.image);
        }

        for (const chat of chats) {
          await Promise.all([deleteFileIfExists(chat?.image), deleteFileIfExists(chat?.video), deleteFileIfExists(chat?.thumbnail)]);
        }

        for (const notification of notifications) {
          deleteFileIfExists(notification?.image);
        }

        for (const sp of subPatients) {
          deleteFileIfExists(sp?.image);
        }

        for (const complain of complains) {
          deleteFileIfExists(complain?.image);
        }

        await Promise.all([
          Appointment.deleteMany({ user: user._id }),
          CallHistory.deleteMany({ user: user._id }),
          ChatBoat.deleteMany({ user: user._id }),
          ChatTopic.deleteMany({ user: user._id }),
          Complain.deleteMany({ user: user._id }),
          Coupon.updateMany({ user: user._id }, { $pull: { user: user._id } }),
          LikeHistoryOfvideo.deleteMany({ user: user._id }),
          Review.deleteMany({ user: user._id }),
          Chat.deleteMany({ user: user._id }),
          Notification.deleteMany({ user: user._id }),
          SubPatient.deleteMany({ user: user._id }),
          UserWallet.deleteMany({ user: user._id }),
          UserWalletHistory.deleteMany({ user: user._id }),
          VideoComment.deleteMany({ user: user._id }),
          WatchHistory.deleteMany({ user: user._id }),
          User.deleteOne({ _id: user._id }),
        ]);

        console.log(`Deleted user: ${user._id}`);
      }
    }

    async function deleteDoctor() {
      const excludeIds = [
        "683942f2e531755412583500",
        "6875f8955c0f4ca35575e95e",
        "6875f8ca5c0f4ca35575e972",
        "6875f8e15c0f4ca35575e986",
        "6875f9025c0f4ca35575e9a0",
        "6875f91a5c0f4ca35575e9b4",
        "6875f9305c0f4ca35575e9d1",
        "6875f94a5c0f4ca35575e9e5",
        "6875f96d5c0f4ca35575e9f9",
        "6875f9985c0f4ca35575ea5a",
        "6875f9e65c0f4ca35575ea7e",
        "6875f9e85c0f4ca35575ea8a",
        "6875f9ea5c0f4ca35575ea96",
        "6875f9ec5c0f4ca35575eaa2",
        "6875f9ed5c0f4ca35575eaae",
      ].map((id) => new mongoose.Types.ObjectId(id));

      const doctors = await Doctor.find({
        _id: { $nin: excludeIds },
      });

      for (const doctor of doctors) {
        deleteFileIfExists(doctor?.image);

        const [appointments, chats, notifications, complains, videos] = await Promise.all([
          Appointment.find({ doctor: doctor._id }),
          Chat.find({ doctor: doctor._id }),
          Notification.find({ doctor: doctor._id }),
          Complain.find({ doctor: doctor._id }),
          Video.find({ doctor: doctor._id }),
        ]);

        for (const appointment of appointments) {
          deleteFileIfExists(appointment?.image);
        }

        for (const chat of chats) {
          await Promise.all([deleteFileIfExists(chat?.image), deleteFileIfExists(chat?.video), deleteFileIfExists(chat?.thumbnail)]);
        }

        for (const n of notifications) {
          deleteFileIfExists(n?.image);
        }

        for (const c of complains) {
          deleteFileIfExists(c?.image);
        }

        for (const v of videos) {
          await Promise.all([deleteFileIfExists(v?.videoUrl), deleteFileIfExists(v?.videoImage)]);
        }

        await Promise.all([
          Appointment.deleteMany({ doctor: doctor._id }),
          Attendance.deleteMany({ doctor: doctor._id }),
          CallHistory.deleteMany({ doctor: doctor._id }),
          ChatTopic.deleteMany({ doctor: doctor._id }),
          Complain.deleteMany({ doctor: doctor._id }),
          DoctorBusy.deleteMany({ doctor: doctor._id }),
          Holiday.deleteMany({ doctor: doctor._id }),
          DoctorWalletHistory.deleteMany({ doctor: doctor._id }),
          DoctorWithdrawMethod.deleteMany({ doctor: doctor._id }),
          Notification.deleteMany({ doctor: doctor._id }),
          Review.deleteMany({ doctor: doctor._id }),
          Chat.deleteMany({ doctor: doctor._id }),
          SuggestedService.deleteMany({}),
          DoctorRequest.deleteMany({}),
          User.updateMany({ doctors: doctor._id }, { $pull: { doctors: doctor._id } }),
          WithdrawRequest.deleteMany({ doctor: doctor._id }),
          Doctor.deleteOne({ _id: doctor._id }),
        ]);

        console.log(`Deleted doctor: ${doctor._id}`);
      }
    }

    await Promise.all([deleteUser(), deleteDoctor()]);
  } catch (error) {
    console.error("Cron job error:", error);
  }
});

const AppTesting = require("./models/appTesting.model");
app.post("/api/testing-history", async (req, res) => {
  try {
    const { plateformType, deviceName, identity, user } = req.body;

    if (!plateformType || !deviceName || !identity) {
      return res.status(200).json({ status: false, message: "Oops! Invalid details!" });
    }

    const currentDate = new Date().toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    }); // 'MM/DD/YYYY'

    const date = new Date();
    const dateWithTime = date.toLocaleString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true, // For AM/PM format
    }); // 'MM/DD/YYYY, HH:MM:SS AM/PM'

    let appTesting = await AppTesting.findOne({ plateformType, deviceName, identity });

    if (appTesting) {
      console.log("If the current date is not already saved, add it to the date array");

      if (!appTesting.date.some((date) => date.startsWith(currentDate))) {
        appTesting.user = user ? user : "";
        appTesting.date.push(dateWithTime);
        await appTesting.save();
      } else {
        console.log("Date already exists, not adding:", currentDate);
        appTesting.user = user ? user : "";
      }
    } else {
      console.log("Create a new entry with the current date if none exists");

      const newAppTesting = new AppTesting({
        user,
        plateformType,
        deviceName,
        identity,
        date: [dateWithTime],
      });
      await newAppTesting.save();
    }

    return res.status(200).json({ status: true, message: "Success" });
  } catch (error) {
    console.error("Error in appTestingHistory:", error);
    return res.status(500).json({ status: false, error: error.message || "Internal Server Error" });
  }
});

app.get("/app-testing-history", async (req, res) => {
  try {
    const appTesting = await AppTesting.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ status: true, message: "Success", data: appTesting });
  } catch (error) {
    console.error("Error in retrieveTestingHistory:", error);
    return res.status(500).json({ status: false, error: error.message || "Internal Server Error" });
  }
});
