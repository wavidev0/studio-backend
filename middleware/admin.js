// JWT Token
const jwt = require('jsonwebtoken');

// Admin
const Admin = require('../models/admin.model');

module.exports = async (req, res, next) => {
  try {
    const token = req.get('Authorization');

    if (!token) {
      return res
        .status(403)
        .json({ status: false, message: 'Oops ! You are not Authorized' });
    }
    jwt.verify(token,  process?.env?.JWT_SECRET??'JWT_SECRET', async (err, decodeToken) => {
      console.log(decodeToken)
      const admin = await Admin.findById(decodeToken._id);
      req.admin = admin;
      next();
    })
    



  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: false,
      error: error.message || 'Internal Server Error !',
    });
  }
};
