const express = require("express");
const route = express.Router();

const checkAccess = require("../../middleware/checkAccess");
const videoController = require("../../controller/admin/video.controller");

//get particular doctor's videos
route.get("/doctorVideosByadmin", checkAccess(), videoController.doctorVideosByadmin);

//delete video by admin
route.delete("/deleteVideoByadmin", checkAccess(), videoController.deleteVideoByadmin);

module.exports = route;
