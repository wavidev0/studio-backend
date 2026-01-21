const express = require("express");
const route = express.Router();

const addonController = require("../../controller/user/addon.controller");
const checkAccess = require("../../middleware/checkAccess");
const admin = require("../../middleware/admin");


// Apply middlewares globally
route.use(admin);
route.use(checkAccess());

// Create Addon (Single Image Upload)
route.post("/", upload.single("addonImage"), addonController.createAddon);

// Get All Addons
route.get("/getaddons", addonController.getAllAddons);

// Get Addon by ID
route.get("/addons/:id", addonController.getAddonById);


module.exports = route;
