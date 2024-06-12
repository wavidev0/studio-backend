const express = require("express");
const route = express.Router();

const holidayController = require("../../controller/admin/doctorBusy.controller");


route.get("/getHoliday", holidayController.doctorHoliday);

module.exports = route;
