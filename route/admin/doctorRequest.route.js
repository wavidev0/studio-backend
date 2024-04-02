const express = require("express");
const route = express.Router();

const admin = require("../../middleware/admin");
const requestController = require("../../controller/admin/doctorRequest.controller");
const multer = require("multer");
const storage = require("../../middleware/multer");

route.get("/", requestController.getAll);

module.exports = route;
