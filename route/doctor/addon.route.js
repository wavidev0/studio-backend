const express = require("express");
const route = express.Router();

const addonController = require("../../controller/doctor/addon.contoller");
const multer = require("multer");
const storage = require("../../middleware/multer");
const checkAccess = require("../../middleware/checkAccess");
const admin = require("../../middleware/admin");

const upload = multer({ storage });

// Apply middlewares globally
route.use(admin);
route.use(checkAccess());

// Create Addon (Single Image Upload)
route.post("/", upload.single("addonImage"), addonController.createAddon);

// Update Addon (Single Image Upload)
route.put(
  "/update/:id",
  upload.single("addonImage"),
  addonController.updateAddon
);

// Get All Addons
route.get("/getaddons", addonController.getAllAddons);

// Get Addon by ID
route.get("/addons/:id", addonController.getAddonById);

// Delete Addon
route.delete("/delete/:id", addonController.deleteAddon);

module.exports = route;
