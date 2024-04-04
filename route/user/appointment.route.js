const express = require("express");
const route = express.Router();

const appointmentController = require("../../controller/user/appointment.controller");
const checkAccess = require('../../middleware/checkAccess')

route.get("/checkDate",checkAccess(), appointmentController.checkDates);
route.get("/checkSlot",checkAccess(), appointmentController.checkSlot);
route.post("/newAppointment",checkAccess(), appointmentController.bookAppointment);


module.exports = route;
