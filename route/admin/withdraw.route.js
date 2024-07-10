//express
const express = require("express");
const route = express.Router();

//multer
const multer = require("multer");
const storage = require("../../middleware/multer");
const upload = multer({ storage });

const checkAccess = require("../../middleware/checkAccess");

//controller
const WithdrawController = require("../../controller/admin/withdraw.controller");

//store Withdraw
route.post("/create", upload.single("image"), checkAccess(), WithdrawController.store);

//update Withdraw
route.patch("/update", upload.single("image"), checkAccess(), WithdrawController.update);

//get Withdraw
route.get("/getMethods", checkAccess(), WithdrawController.getMethods);

//delete Withdraw
route.delete("/delete", checkAccess(), WithdrawController.delete);

//handle isActive switch
route.patch("/handleSwitch", checkAccess(), WithdrawController.handleSwitch);

module.exports = route;
