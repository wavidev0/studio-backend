const DoctorWalletHistory = require('../../models/doctorWalletHistory.model')
const Doctor = require('../../models/doctor.model')

exports.get = async (req, res) => {
    try {
        if (!req.query.doctorId) {
            return res
                .status(201)
                .send({ status: false, message: "DoctorId is required" });
        }
        const startDate = req.query.startDate || "ALL";
        const endDate = req.query.endDate || "ALL";
    
        let dateFilter = {};
        if (startDate != "ALL" && endDate != "ALL") {
          dateFilter = {
            date: {
              $gte: req.query.startDate,
              $lte: req.query.endDate,
            },
          };
        }
    
        const start = parseInt(req.query.start) || 0;
        const limit = parseInt(req.query.limit) || 20;
        const skip = start * limit;
    

        const doctor = await Doctor.findOne({
            _id: req.query.doctorId,
            isDelete: false,
        }).sort({ date: 1 })

        if (!doctor) {
            return res
                .status(201)
                .send({ status: false, message: "Doctor not found" });
        }

        if (doctor.isBlock) {
            return res.status(201).send({
                status: false,
                message: "Your are blocked by admin,contact admin for further details",
            });
        }
        const data = await DoctorWalletHistory.find({ doctor: doctor._id,...dateFilter }).populate({
            path: 'appointment',
            select: 'appointmentId date time '
        }).skip(skip).limit(limit);

        return res.status(200).send({ status: true, message: "Success", data })

    } catch (error) {
        console.log(error);
        return res.status({
            status: false,
            message: error.message || "Internal Server Error!!",
        });
    }
}