const express = require("express");
const route = express.Router();

const doctorController = require("../../controller/user/doctor.controller");
const checkAccess = require('../../middleware/checkAccess')

route.get("/getFilteredDoctors", checkAccess(), doctorController.getFilteredDoctors);
route.get("/getDoctors", checkAccess(), doctorController.getDoctors);
route.get("/saveDoctor", checkAccess(), doctorController.saveDoctor);
route.get("/searchDoctors", checkAccess(), doctorController.searchDoctors);


module.exports = route;
