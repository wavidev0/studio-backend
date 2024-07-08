const express = require("express");
const route = express.Router();

const checkAccess = require("../../middleware/checkAccess");
const videoController = require("../../controller/admin/video.controller");

//get particular doctor's videos
route.get("/doctorVideosByadmin", checkAccess(), videoController.doctorVideosByadmin);

//delete video by admin
route.delete("/deleteVideoByadmin", checkAccess(), videoController.deleteVideoByadmin);

//get all comments for particular video by admin
route.get("/videoComments", checkAccess(), videoController.videoComments);

//delete video comment by admin
route.delete("/deleteVideoComment", checkAccess(), videoController.deleteVideoComment);

module.exports = route;
