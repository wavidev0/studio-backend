const express = require("express");
const route = express.Router();

const admin = require('../../middleware/admin');
const multer = require('multer');
const storage = require('../../middleware/multer');
const adminController = require('../../controller/admin/admin.controller')

const upload = multer({
    storage,
  });
  
route.get('/profile', admin, adminController.getProfile);
route.post('/login', adminController.adminLogin);
route.post('/create', upload.single('image'), adminController.createAdmin);
route.patch('/update', admin, upload.single('image'), adminController.update);
route.put('/updatePassword', admin, adminController.updateAdminPassword);




module.exports = route;