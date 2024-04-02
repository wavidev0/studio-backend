const express = require("express");
const route = express.Router();

const doctorRequest = require("./doctorRequest.route");

route.use('/request',doctorRequest)
module.exports = route;
