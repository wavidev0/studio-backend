//express
const express = require("express");
const route = express.Router();

const checkAccessWithSecretKey = require("../../checkAccess");

//controller
const GiftController = require("../../controllers/client/gift.controller");

//get all giftCategory
route.get("/getGiftCategory", checkAccessWithSecretKey(), GiftController.getGiftCategory);

//get category wise gifts (when view live of another user)
route.get("/categoryWiseGift", checkAccessWithSecretKey(), GiftController.categoryWiseGift);

module.exports = route;
