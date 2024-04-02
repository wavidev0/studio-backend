const express = require("express");
const route = express.Router();


const checkAccessWithSecretKey = require("../../middleware/checkAccess");
const requestController = require('../../controller/doctor/doctorRequest.controller')
const multer = require("multer");
const storage = require("../../middleware/multer");
const upload = multer({
  storage,
});

route.post('/create', upload.single('image'), requestController.createRequest);


module.exports = route;