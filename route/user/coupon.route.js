const express = require("express");
const route = express.Router();

const couponController = require("../../controller/user/coupon.controller");
const checkAccess = require("../../middleware/checkAccess");
const coupon = require("./coupon.route");


route.get("/get", checkAccess(), couponController.getCoupon);

module.exports = route;
