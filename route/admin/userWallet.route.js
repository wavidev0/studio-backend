const express = require("express");
const route = express.Router();

const admin = require('../../middleware/admin');

const userWalletController = require('../../controller/admin/userWallet.controller')
const checkAccess = require("../../middleware/checkAccess");


route.get('/get', checkAccess(), userWalletController.getWalletHistory);


module.exports = route;