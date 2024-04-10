const express = require("express");
const route = express.Router();

const checkAccess = require("../../middleware/checkAccess");
const appointmentController = require("../../controller/admin/appointment.controller");


route.get("/get", checkAccess(), appointmentController.getAppointMent);
route.get("/getParticularDoctor", checkAccess(), appointmentController.getParticularDoctor);
route.patch("/cancelAppointment", checkAccess(), appointmentController.cancelAppointment);

module.exports = route;
