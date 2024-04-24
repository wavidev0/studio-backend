const Doctor = require("../../models/doctor.model");
const Service = require("../../models/service.model");

exports.getAllDoctors = async (req, res) => {
  try {
    const start = parseInt(req?.query?.start) || 0;
    const limit = parseInt(req?.query?.limit) || 10;
    const skipAmount = start * limit;
    const serviceId = req?.query?.serviceId
    const service = await Service.findOne({ _id: serviceId, status: true })
    if (!service) {
      return res.status(200).json({
        status: false,
        message: "Service not available right now",
      });
    }

    const [data, total] = await Promise.all([
      Doctor.aggregate([
        {
          $match: { isDelete: false, isBlock: false, service: { $in: [service._id] }, },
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
        {
          $project:{
            name: 1,
            image: 1,
            service: 1,
            rating: 1,
            degree: 1,
            designation: 1,
            clinicName:1,
            
          }
        }
      ]),
      Doctor.countDocuments({
        isDelete: false, isBlock: false, service: { $in: [service._id] },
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
