const express = require("express");
const route = express.Router();

const checkAccess = require("../../middleware/checkAccess");
const doctorController = require("../../controller/doctor/doctor.controller");
const multer = require("multer");
const storage = require("../../middleware/multer");
const upload = multer({ storage });

route.post("/login", checkAccess(), doctorController.login);
route.get("/profile", checkAccess(), doctorController.getDoctorDetails);
route.patch("/updateTime", checkAccess(), doctorController.updateTime);
route.patch("/updateProfile", checkAccess(),upload.fields([
    { name: "image", maxCount: 1 }, // Main profile image
    { name: "additionalProfileImages", maxCount: 5 }, // Supports up to 5 additional images
  ]), doctorController.updateProfile);
route.get("/getSchedule", checkAccess(), doctorController.getSchedule);

module.exports = route;
