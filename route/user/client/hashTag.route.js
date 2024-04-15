//express
const express = require("express");
const route = express.Router();

const checkAccessWithSecretKey = require("../../checkAccess");

//controller
const HashTagController = require("../../controllers/client/hashTag.controller");

//follow or unfollow the user
route.get("/videosOfHashTag", checkAccessWithSecretKey(), HashTagController.videosOfHashTag);

module.exports = route;
