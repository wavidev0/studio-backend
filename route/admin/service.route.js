const express = require("express");
const route = express.Router();

const admin = require("../../middleware/admin");
const serviceController = require("../../controller/admin/service.controller");
const multer = require("multer");
const storage = require("../../middleware/multer");
const upload = multer({
  storage,
});
route.get("/", serviceController.getAll);
route.post("/create", upload.single("image"), serviceController.create);

module.exports = route;
