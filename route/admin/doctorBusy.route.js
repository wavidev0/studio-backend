const express = require("express");
const route = express.Router();

const holidayController = require("../../controller/admin/doctorBusy.controller");
const checkAccess = require('../../middleware/checkAccess')


route.get("/getHoliday", checkAccess(), holidayController.doctorHoliday);

route.delete("/delete", checkAccess(), holidayController.delete);


module.exports = route;
