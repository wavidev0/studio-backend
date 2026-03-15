const mongoose = require("mongoose");

const { DOCTOR_TYPE } = require("../types/constant");

const doctorSchema = new mongoose.Schema(
  {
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
    countryCode: { type: String, default: "" },

    isBlock: { type: Boolean, default: false },
    fcmToken: { type: String, default: "" },
    webFcmToken: { type: String, default: null },

    isDelete: { type: Boolean, default: false },

    bookingCount: { type: Number, default: 0 },
    currentBookingCount: { type: Number, default: 0 },
    wallet: { type: Number, default: 0 },
    totalWallet: { type: Number, default: 0 },
    creators: { type: Number, default: 0 }, // formerly: patients

    service: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
      },
    ],

    charge: { type: Number, default: 0 },
    commission: { type: Number, default: 0 },
    designation: { type: String, default: "" }, // studio type / role
    degree: [{ type: String, default: "" }],    // certifications
    language: [{ type: String, default: "" }],
    experience: { type: Number, default: 1 },   // years in operation
    studioDescription: { type: String, default: "" }, // about the studio
    pricePerHour: { type: Number, default: 0 },
    type: { type: Number, default: 3, enum: DOCTOR_TYPE }, // online / in-studio / both

    latitude: { type: String, default: "" },
    longitude: { type: String, default: "" },
    country: { type: String, default: "" },
    studioName: { type: String, default: "" },  // formerly: clinicName
    address: { type: String, default: "" },

    awards: [{ type: String, default: "" }],
    equipment: [{ type: String, default: "" }],  // formerly: expertise
    yourSelf: { type: String, default: "" },
    education: { type: String, default: "" },
    experienceDetails: [{ type: String, default: "" }],

    reviewCount: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },

    timeSlot: { type: Number, default: 30 },

    schedule: [
      {
        day: { type: String, default: "" },
        startTime: { type: String, default: "" },
        endTime: { type: String, default: "" },
        breakStartTime: { type: String, default: "" },
        breakEndTime: { type: String, default: "" },
        timeSlot: { type: Number, default: 30 },
        isBreak: { type: Boolean, default: true },
      },
    ],

    isAttend: { type: Boolean, default: false },
    showDialog: { type: Boolean, default: false },

    isBusy: { type: Boolean, default: false },
    isOnline: { type: Boolean, default: false },
    callId: { type: String, default: "" }, //for videoCall

    oneSignalId: { type: String, default: "" },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Doctor", doctorSchema);
