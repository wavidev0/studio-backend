const Doctor = require("../../models/doctor.model");

const { deleteFile } = require("../../middleware/deleteFile");

exports.getAllDoctors = async (req, res) => {
  try {
    const start = parseInt(req?.query?.start) || 0;
    const limit = parseInt(req?.query?.limit) || 25;
    const skipAmount = start * limit;

    let matchQuery;
    const searchString = req.query.search || "";
    if (req.query.search !== "ALL" && req.query.search !== "") {
      const searchRegex = new RegExp(searchString, "i");
      matchQuery = {
        $or: [
          { name: { $regex: searchString, $options: "i" } },
          { designation: { $regex: searchString, $options: "i" } },
          { email: { $regex: searchString, $options: "i" } },
          { clinicName: { $regex: searchString, $options: "i" } },
          {
            $expr: {
              $regexMatch: {
                input: { $toString: "$mobile" },
                regex: searchRegex,
              },
            },
          },
          {
            $expr: {
              $regexMatch: {
                input: { $toString: "$uniqueId" },
                regex: searchRegex,
              },
            },
          },
        ],
      };
    }

    const [data, total] = await Promise.all([
      Doctor.aggregate([
        {
          $match: { isDelete: false, ...matchQuery },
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
          $sort: { createdAt: 1 },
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
        ...matchQuery,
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

exports.getDoctorDropDown = async (req, res) => {
  try {
    const data = await Doctor.find({ isDelete: false }).select("_id name");
    return res.status(200).json({ status: true, message: "Success", data });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};

exports.getDoctorDetails = async (req, res) => {
  try {
    if (!req.query.doctorId) {
      return res
        .status(200)
        .send({ status: false, message: "DoctorId is required" });
    }
    const doctor = await Doctor.findOne({
      _id: req.query.doctorId,
      isDelete: false,
    }).populate("service");
    if (!doctor) {
      return res
        .status(200)
        .send({ status: false, message: "Doctor not found" });
    }

    return res.status(200).send({
      status: true,
      message: "Doctor found successfully",
      data: doctor,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};

exports.blockUnblock = async (req, res) => {
  try {
    if (!req.query.doctorId) {
      return res
        .status(200)
        .send({ status: false, message: "DoctorId is required" });
    }
    const doctor = await Doctor.findOne({
      _id: req.query.doctorId,
      isDelete: false,
    }).populate("service");
    if (!doctor) {
      return res
        .status(200)
        .send({ status: false, message: "Doctor not found" });
    }

    doctor.isBlock = !doctor.isBlock;
    await doctor.save();
    return res.status(200).send({
      status: true,
      message: "Doctor update successfully",
      data: doctor,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};

exports.delete = async (req, res) => {
  try {
    if (!req.query.doctorId) {
      return res
        .status(200)
        .send({ status: false, message: "DoctorId is required" });
    }
    const doctor = await Doctor.findOne({
      _id: req.query.doctorId,
      isDelete: false,
    }).populate("service");
    if (!doctor) {
      return res
        .status(200)
        .send({ status: false, message: "Doctor not found" });
    }

    doctor.isDelete = true;
    await doctor.save();
    return res.status(200).send({
      status: true,
      message: "Doctor delete successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    if (!req.query.doctorId) {
      if (req.file) deleteFile(req.file);
      return res
        .status(200)
        .send({ status: false, message: "DoctorId is required" });
    }

    const doctor = await Doctor.findOne({
      _id: req.query.doctorId,
      isDelete: false,
    }).populate("service");

    if (!doctor) {
      if (req.file) deleteFile(req.file);
      return res
        .status(200)
        .send({ status: false, message: "Doctor not found" });
    }

    if (doctor.isBlock) {
      if (req.file) deleteFile(req.file);
      return res.status(200).send({
        status: false,
        message: "Your are blocked by admin,contact admin for further details",
      });
    }

    doctor.name = req.body.name ? req.body.name : doctor.name;
    doctor.email = req.body.email ? req.body.email : doctor.email;
    doctor.password = req.body.password ? req.body.password : doctor.password;
    doctor.age = req.body.age ? req.body.age : doctor.age;
    doctor.mobile = req.body.mobile ? req.body.mobile : doctor.mobile;
    doctor.gender = req.body.gender ? req.body.gender : doctor.gender;
    doctor.dob = req.body.dob ? req.body.dob : doctor.dob;
    doctor.country = req.body.country ? req.body.country : doctor.country;
    doctor.designation = req.body.designation
      ? req.body.designation
      : doctor.designation;
    doctor.service = req.body.service
      ? req.body.service.split(",")
      : doctor.service;
    doctor.degree = req.body.degree
      ? req.body.degree.split(",")
      : doctor.degree;
    doctor.language = req.body.language
      ? req.body.language.split(",")
      : doctor.language;
    doctor.experience = req.body.experience
      ? req.body.experience
      : doctor.experience;
    doctor.charge = req.body.charge ? req.body.charge : doctor.charge;
    doctor.type = req.body.type ? req.body.type : doctor.type;
    doctor.clinicName = req.body.clinicName
      ? req.body.clinicName
      : doctor.clinicName;
    doctor.address = req.body.address ? req.body.address : doctor.address;
    doctor.awards = req.body.awards
      ? req.body.awards.split(",")
      : doctor.awards;
    doctor.yourSelf = req.body.yourSelf ? req.body.yourSelf : doctor.yourSelf;
    doctor.education = req.body.education
      ? req.body.education
      : doctor.education;
    doctor.experienceDetails = req.body.experienceDetails
      ? req.body.experienceDetails.split(",")
      : doctor.experienceDetails;
    doctor.image = req.file
      ? process.env.baseURL + req.file.path
      : doctor.image;
    // console.log(doctor.image,req.file,"doctorimage")
    doctor.commission = req.body.commission
      ? req.body.commission
      : doctor.commission;
    // if (req.files && req.files.additionalProfileImages) {
    //   const additionalImages = req.files.additionalProfileImages.map(file => process.env.baseURL + file.path);
    //   doctor.additionalProfileImages = additionalImages; // Store as an array of image URLs
    // }
    await doctor.save();

    return res.status(200).send({
      status: true,
      message: "Doctor update successfully",
      data: doctor,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};
exports.updateMultiImage = async (req, res) => {
  try {
    if (!req.query.doctorId) {
      return res
        .status(400)
        .json({ status: false, message: "DoctorId is required" });
    }

    const doctor = await Doctor.findOne({
      _id: req.query.doctorId,
      isDelete: false,
    }).populate("service");

    if (!doctor) {
      return res
        .status(404)
        .json({ status: false, message: "Doctor not found" });
    }

    if (doctor.isBlock) {
      return res.status(403).json({
        status: false,
        message: "You are blocked by admin, contact admin for further details",
      });
    }

    // Process uploaded images
    if (req.files && req.files.length > 0) {
      const additionalImages = req.files.map(
        (file) => process.env.baseURL + file.path
      );
      doctor.additionalProfileImages = [
        ...doctor.additionalProfileImages,
        ...additionalImages,
      ];
    }

    await doctor.save();

    return res.status(200).json({
      status: true,
      message: "Doctor updated successfully",
      data: doctor,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};
exports.createProfile = async (req, res) => {
  try {
    // Check if required fields are provided
    if (!req.body.name || !req.body.mobile || !req.body.service) {
      if (req.file) deleteFile(req.file); // Delete file if exists
      return res
        .status(200)
        .send({ status: false, message: "Name, mobile, and service are required" });
    }

    // Create a new doctor object
    const newDoctor = new Doctor({
      name: req.body.name,
      age: req.body.age || null,
      mobile: req.body.mobile,
      gender: req.body.gender || null,
      dob: req.body.dob || null,
      country: req.body.country || null,
      designation: req.body.designation || null,
      service: req.body.service.split(","),
      degree: req.body.degree ? req.body.degree.split(",") : [],
      language: req.body.language ? req.body.language.split(",") : [],
      experience: req.body.experience || null,
      charge: req.body.charge || null,
      type: req.body.type || null,
      clinicName: req.body.clinicName || null,
      address: req.body.address || null,
      awards: req.body.awards ? req.body.awards.split(",") : [],
      yourSelf: req.body.yourSelf || null,
      education: req.body.education || null,
      experienceDetails: req.body.experienceDetails ? req.body.experienceDetails.split(",") : [],
      image: req.file ? process.env.baseURL + req.file.path : null,
      commission: req.body.commission || null,
      isDelete: false, // Assuming the doctor is not deleted by default
      isBlock: false,  // Assuming the doctor is not blocked by default
    });

    // Save the doctor to the database
    await newDoctor.save();

    return res.status(201).send({
      status: true,
      message: "Doctor created successfully",
      data: newDoctor,
    });
  } catch (error) {
    console.error(error);
    if (req.file) deleteFile(req.file); // Delete the file if error occurs
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};
