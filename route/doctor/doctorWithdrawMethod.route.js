const express = require("express");
const route = express.Router();

const checkAccess = require("../../middleware/checkAccess");
const doctorWithdrawMethodController = require("../../controller/doctor/doctorWithdrawMethod.controller");

//update payment method details by doctor
route.post("/updateDetailsOfPaymentMethods", checkAccess(), doctorWithdrawMethodController.updateDetailsOfPaymentMethods);

module.exports = route;
