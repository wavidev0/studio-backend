const jwt = require("jsonwebtoken");

const Admin = require("../controller/admin/admin.controller");

module.exports = async (req, res, next) => {
  try {
    const Authorization = req.get("Authorization");

    if (!Authorization) {
      return res
        .status(403)
        .json({ status: false, message: "Oops ! You are not Authorized" });
    }

    const decodeToken = await jwt.verify(Authorization, process.env.JWT_SECRET);

    console.log('decodeToken', decodeToken)

    const admin = await Admin.findById(decodeToken?._id);

    req.admin = admin;

    next();
  } catch (error) {
    console.log("error", error);
    return res
      .status(500)
      .send({
        status: false,
        message: error.message || "Internal server error",
      });
  }
};
