const express = require("express");
const route = express.Router();

const doctorController = require("../../controller/user/doctor.controller");
const checkAccess = require('../../middleware/checkAccess')

route.get("/", checkAccess(), doctorController.getAllDoctors);
route.get("/getFilteredDoctors", checkAccess(), doctorController.getFilteredDoctors);


module.exports = route;
