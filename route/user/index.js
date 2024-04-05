const express = require("express");
const route = express.Router();

const user = require("./user.route");
const setting = require("./setting.route");
const doctor = require("./doctor.route");
const subPatient = require("./subPatient.route");
const wallet = require("./wallet.route");
const appointment = require("./appointment.route");
const coupon = require("./coupon.route");
const review = require("./review.route");

route.use('/review',review)
route.use('/coupon',coupon)
route.use("/appointment", appointment);
route.use("/wallet", wallet);
route.use("/subPatient", subPatient);
route.use("/doctor", doctor);
route.use("/", user);
route.use("/setting", setting);

module.exports = route;
