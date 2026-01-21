const express = require("express");
const route = express.Router();

const doctorController = require("../../controller/admin/doctor.controller");
const multer = require("multer");
const storage = require("../../middleware/multer");
const checkAccess = require("../../middleware/checkAccess");

const upload = multer({
  storage,
});
const admin = require('../../middleware/admin');

route.use(admin);
route.use(checkAccess());

route.get("/",  doctorController.getAllDoctors);
route.get(
  "/getDoctorDropDown",
  
  doctorController.getDoctorDropDown
);

route.get("/profile",  doctorController.getDoctorDetails);

route.patch("/blockUnblock",  doctorController.blockUnblock);

route.patch("/delete",  doctorController.delete);
route.post("/createProfile",  doctorController.createProfile);

route.patch("/updateProfile", checkAccess(),upload.fields([
    { name: "image", maxCount: 1 }, // Main profile image
    { name: "additionalProfileImages", maxCount: 5 }, // Supports up to 5 additional images
  ]), doctorController.updateProfile);


// route.patch(
//   "/updateProfile",
  
//   // Handle a single profile image
//   upload.single("image"),// 'image' is the key for the profile image
  
//   // Handle multiple additional images (up to 5 images)
//   // upload.array("additionalProfileImages", 5),  // 'additional_images' is the key for the additional images
  
//   doctorController.updateProfile
// );
route.patch(
  "/updateMultiImage",
  
  upload.array("additionalProfileImages",5),// 'image' is the key for the profile image

  doctorController.updateMultiImage
);

module.exports = route;
