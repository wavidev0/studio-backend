const Doctor = require("../../models/doctor.model");

exports.getAllDoctors = async (req, res) => {
  try {
    const start = parseInt(req?.query?.start) || 0;
    const limit = parseInt(req?.query?.limit) || 10;
    const skipAmount = start * limit;

    const [data, total] = await Promise.all([
      Doctor.aggregate([
        {
          $match: { isDelete: false ,isBlock:false},
        },
        {
          $lookup: {
            from: "services",
            localField: "service",
            foreignField: "_id",
            as: "service",
          },
        },
        {
          $sort: { rating: -1 }, 
        },
        {
          $skip: skipAmount,
        },
        {
          $limit: limit,
        },
      ]),
      Doctor.countDocuments({
        isDelete: false,
      }),
    ]);

    return res.status(200).json({
        status: true,
        message: "Data found",
        total,
        data,
      });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};
