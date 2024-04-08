const express = require('express');
const route = express.Router()
const attendanceController = require('../../controller/admin/attendance.controller')


route.get('/', attendanceController.getAttendance);

module.exports = route
