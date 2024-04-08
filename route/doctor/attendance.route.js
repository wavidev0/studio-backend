const express = require('express');
const route = express.Router()
const attendanceController = require('../../controller/doctor/attendance.controller')

route.post('/postAttendance', attendanceController.postAttendance);
route.get('/get', attendanceController.getAttendanceForDoctor);

module.exports = route
