const Request = require("../../model/doctorRequest.model");
const { deleteFile } = require("../../middleware/deleteFile");
exports.createRequest = async (req, res) => {
  try {
    console.log('req.body', req.body)
    const {
      name,
      email,
      password,
      age,
      mobile,
      gender,
      dob,
      country,
      service,
      designation,
      degree,
      language,
      experience,
      charge,
      type,
      clinicName,
      address,
      awards,
      yourSelf,
      education,
      experienceDetails,
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !age ||
      !mobile ||
      !gender ||
      !dob ||
      !country ||
      
      !service ||
      !designation ||
      !language ||
      !degree ||
      !experience ||
      !charge ||
      !type ||
      !yourSelf ||
      !req.file
    ) {
      if (req.file) {
        deleteFile(req.file);
      }
      return res
        .status(201)
        .send({ status: false, message: "Invalid Details" });
    }

    if (type === 1 || type === 2 &&( !clinicName || !address) ) {
        if (req.file) {
          deleteFile(req.file);
        }
        return res
          .status(201)
          .send({ status: false, message: "Invalid Details" });
    }

    const request = new Request();
    request.name = name;
    request.email = email;
    request.password = password;
    request.age = age;
    request.mobile = mobile;
    request.gender = gender;
    request.dob = dob;
    request.country = country;
    request.designation = designation;
    request.dob = dob.split;
    request.service = service.split(",");
    request.degree = degree.split(",");
    request.language = language.split(",");
    request.experience = experience;
    request.charge = charge;
    request.type = type;
    if (type === 1 || type === 2) {
      request.clinicName = clinicName;
      request.address = address;
    }
    request.awards = awards.split(",");
    request.yourSelf = yourSelf;
    request.education = education;
    request.experienceDetails = experienceDetails;

    request.image = req.file ? process.env.BASE_URL + req.file.path : "";
    await request.save()

    return res.status(200).send({status:true,message:"Request send to admin successfully",request});
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Sever Error!!",
    });
  }
};


