const express = require("express");
const route = express.Router();

const checkAccess = require("../../middleware/checkAccess");
const appointmentController = require("../../controller/doctor/appointment.controller");

route.get("/get",checkAccess(),appointmentController.appointMentForDoctor);
route.get("/typeStatusWise",checkAccess(),appointmentController.appointmentTypeStatusWise);
route.put("/checkIn",checkAccess(),appointmentController.confirmAppointment);
route.put("/checkOut",checkAccess(),appointmentController.completeAppointment);
route.put("/cancel",checkAccess(),appointmentController.cancelAppointmentByUser);

module.exports = route;
