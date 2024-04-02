const mongoose = require('mongoose')

const doctorSchema = new mongoose.Schema({
  uniqueId: {
    type: Number,
    default: null,
  },

  name: { type: String, default: "" },
  image: { type: String, default: "" },
  email: { type: String, default: "" },
  password: String,
  age: { type: Number },
  mobile: { type: String, default: "" },
  gender: { type: String, default: "" },
  dob: { type: String, default: "" },

  isBlock: { type: Boolean, default: false },
  fcmToken: { type: String, default: null },
  isDelete: { type: Boolean, default: false },

  latitude: { type: String, default: "" },
  longitude: { type: String, default: "" },
  country: { type: String, default: "" },

  bookingCount: { type: Number, default: null },
  wallet: { type: Number, default: null },

  service: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
    },
  ],

  designation: { type: String, default: "" },
  degree: [{ type: String, default: "" }],
  language: [{ type: String, default: "" }],
  experience: { type: Number, default: null },
  charge: { type: Number, default: null },
  type: { type: Number, default: null }, //offline online both

  clinicName: { type: String, default: "" },
  address: { type: String, default: "" },
  locationCoordinates: {
    latitude: { type: String, default: "" },
    longitude: { type: String, default: "" },
  },

  awards: [{ type: String, default: "" }],
  yourSelf: { type: String, default: "" },
  education: { type: String, default: "" },
  experienceDetails: { type: String, default: "" },
});

module.exports = mongoose.model("Doctor",doctorSchema)