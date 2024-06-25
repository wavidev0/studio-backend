const express = require("express");
const route = express.Router();

const admin = require("../../middleware/admin");
const requestController = require("../../controller/admin/doctorRequest.controller");
const multer = require("multer");
const storage = require("../../middleware/multer");

const upload = multer({
    storage,
}) 

route.get("/", requestController.getAll);

route.post('/accept', upload.single('image'), requestController.acceptRequest);

route.post('/decline', upload.single('image'), requestController.rejectRequest);

module.exports = route;
