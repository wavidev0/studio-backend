const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");

const Appointment = require("../models/appointment.model");
const AppointmentAddon = require("../models/appointmentAddon.model");
const Addon = require("../models/addon.model");

const {
  CANCEL_BY,
  PAYMENT_GATEWAY,
  APPOINTMENT_STATUS,
  APPOINTMENT_TYPE,
} = require("../types/constant");

const mongoURI = "mongodb://localhost:27017/studio";

async function seedAppointments(count = 5) {
  const appointments = [];

  for (let i = 0; i < count; i++) {
    appointments.push({
      user: new mongoose.Types.ObjectId(),
      doctor: new mongoose.Types.ObjectId(),
      service: new mongoose.Types.ObjectId(),
      patient: new mongoose.Types.ObjectId(),
      time: faker.helpers.arrayElement(["10:00 AM", "2:00 PM", "5:00 PM"]),
      status: faker.helpers.arrayElement(APPOINTMENT_STATUS),
      appointmentId: faker.string.uuid(),
      date: faker.date.future().toISOString().split("T")[0],
      isReviewed: faker.datatype.boolean(),
      type: faker.helpers.arrayElement(APPOINTMENT_TYPE),
      paymentGateway: faker.helpers.arrayElement(PAYMENT_GATEWAY),
      duration: faker.number.int({ min: 15, max: 60 }),
      amount: faker.number.int({ min: 500, max: 2000 }),
      tax: faker.number.int({ min: 10, max: 200 }),
      withoutTax: faker.number.int({ min: 400, max: 1800 }),
      discount: faker.number.int({ min: 0, max: 200 }),
      coupon: faker.helpers.arrayElement(["", "WELCOME10", "DISCOUNT20"]),
      adminEarning: faker.number.int({ min: 100, max: 500 }),
      adminCommissionPercent: faker.number.int({ min: 10, max: 30 }),
      doctorEarning: faker.number.int({ min: 300, max: 1500 }),
      isSettle: faker.datatype.boolean(),
      cancel: {
        reason: faker.lorem.sentence(),
        person: faker.helpers.arrayElement(CANCEL_BY),
        time: faker.helpers.arrayElement(["11:00 AM", "1:30 PM"]),
        date: faker.date.recent().toISOString().split("T")[0],
      },
      checkInTime: "10:00 AM",
      checkOutTime: "10:45 AM",
      details: faker.lorem.paragraph(),
      image: faker.image.avatar(),
    });
  }

  return await Appointment.insertMany(appointments);
}

async function seedAppointmentAddons() {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected...");

    // Seed appointments first
    const appointments = await seedAppointments(5);
    console.log(`✅ ${appointments.length} Appointments seeded.`);

    // Then get addons
    const addons = await Addon.find().limit(3);

    if (addons.length === 0) {
      console.log("❌ No addons found. Please seed addon data first.");
      return;
    }

    const appointmentAddons = [];

    appointments.forEach((appointment) => {
      addons.forEach((addon) => {
        appointmentAddons.push({
          appointmentId: appointment._id,
          addonId: addon._id,
          addonName: addon.addonName || faker.commerce.productName(),
          price: addon.price || faker.number.int({ min: 100, max: 500 }),
          description: addon.description || faker.commerce.productDescription(),
        });
      });
    });

    await AppointmentAddon.insertMany(appointmentAddons);
    console.log(`✅ ${appointmentAddons.length} Appointment Addons Seeded Successfully`);
  } catch (error) {
    console.error("❌ Error seeding Appointment Addons:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB disconnected.");
  }
}

seedAppointmentAddons();
