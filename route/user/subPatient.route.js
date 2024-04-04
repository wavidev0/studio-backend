const express = require("express");
const route = express.Router();

const patientController = require("../../controller/user/subPatient.controller");
const checkAccess = require('../../middleware/checkAccess')

route.post("/add",checkAccess(), patientController.addSubPatient);
route.get("/",checkAccess(), patientController.get);


module.exports = route;
