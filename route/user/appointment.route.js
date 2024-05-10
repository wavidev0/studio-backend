const express = require("express");
const route = express.Router();


const storage = require("./../../middleware/multer");
const multer = require("multer");

const upload = multer({
    storage,
});
const appointmentController = require("../../controller/user/appointment.controller");
const checkAccess = require('../../middleware/checkAccess')

route.get("/checkDate", checkAccess(), appointmentController.checkDates);
route.get("/checkSlot", checkAccess(), appointmentController.checkSlot);
route.post("/newAppointment", checkAccess(), upload.fields([{ name: "image", maxCount: 10 }]), appointmentController.bookAppointment);
route.patch("/rescheduleAppointment", checkAccess(), appointmentController.rescheduleAppointment);
route.patch("/cancelAppointment", checkAccess(), appointmentController.cancelAppointment);
route.get("/isCallEnableForUser", checkAccess(), appointmentController.isCallEnableForUser);
route.get("/getTax", checkAccess(), appointmentController.getTax);
route.get("/getAppointment", checkAccess(), appointmentController.getAppointment);
route.get("/getUserAppointment", checkAccess(), appointmentController.getParticularUser);


module.exports = route;
