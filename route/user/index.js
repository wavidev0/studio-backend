const express = require("express");
const route = express.Router();

const user = require("./user.route");
const setting = require("./setting.route");


route.use("/", user);
route.use("/setting", setting);

module.exports = route;
