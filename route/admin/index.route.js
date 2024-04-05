const express = require("express");
const route = express.Router();

const admin = require("./admin.route");
const setting = require("./setting.route");
const user = require("./user.route");
const service = require("./service.route");
const doctorRequest = require("./doctorRequest.route");
const doctor = require("./doctor.route");
const suggestService = require("./suggestService.route");
const coupon = require("./coupon.route");
const review = require("./review.route");

route.use('/review',review)
route.use('/coupon',coupon)
route.use('/suggestService',suggestService)
route.use("/doctor", doctor);
route.use("/doctorRequest", doctorRequest);
route.use("/service", service);
route.use("/", admin);
route.use("/setting", setting);
route.use("/user", user);

module.exports = route;
