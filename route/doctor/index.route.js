const express = require("express");
const route = express.Router();

const doctorRequest = require("./doctorRequest.route");
const doctor = require("./doctor.route");
const suggestService = require("./suggestService.route");
const doctorBusy = require("./doctorBusy.route");
const appointment = require("./appointment.route");

route.use('/appointment',appointment)
route.use('/busyDoctor',doctorBusy)
route.use('/suggestService',suggestService)
route.use('/',doctor)
route.use('/request',doctorRequest)
module.exports = route;
