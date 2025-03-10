const mongoose = require('mongoose');
const Doctor = require('../models/doctor.model'); // Adjust the path based on your file structure
const { faker } = require('@faker-js/faker'); // Use the maintained faker package

// Replace with your MongoDB URI
const mongoURI = 'mongodb://localhost:27017/studio';

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('MongoDB connected...');
    seedDoctors();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// Seeder function to generate fake doctor data
async function seedDoctors() {
  const doctors = [];

  // Create 10 fake doctor records (or adjust as needed)
  for (let i = 0; i < 10; i++) {
    doctors.push({
      uniqueId: faker.number.int(),
      name: faker.person.fullName(),
      image: faker.image.avatar(),
      additionalProfileImages: [faker.image.avatar(), faker.image.avatar()],
      email: faker.internet.email(),
      password: faker.internet.password(),
      age: faker.number.int({ min: 25, max: 65 }),
      mobile: faker.phone.number(),
      gender: faker.helpers.arrayElement(['Male', 'Female']),
      dob: faker.date.past({ years: 50 }).toISOString().split('T')[0], // Date of birth as a string
      countryCode: faker.string.alphanumeric(3),
      isBlock: faker.datatype.boolean(),
      fcmToken: faker.string.uuid(),
      isDelete: faker.datatype.boolean(),
      bookingCount: faker.number.int({ min: 0, max: 100 }),
      currentBookingCount: faker.number.int({ min: 0, max: 50 }),
      wallet: faker.number.int({ min: 0, max: 1000 }),
      totalWallet: faker.number.int({ min: 0, max: 5000 }),
      patients: faker.number.int({ min: 0, max: 200 }),
      service: [], // You can add valid service IDs if required
      charge: faker.number.int({ min: 50, max: 500 }),
      commission: faker.number.int({ min: 5, max: 50 }),
      designation: faker.person.jobTitle(),
      degree: [faker.person.jobTitle(), faker.person.jobTitle()],
      language: [faker.lorem.word(), faker.lorem.word()],
      experience: faker.number.int({ min: 1, max: 30 }),
      type: faker.helpers.arrayElement([1, 2, 3]), // Assuming 1, 2, 3 are valid types
      latitude: faker.location.latitude(),
      longitude: faker.location.longitude(),
      country: faker.location.country(),
      clinicName: faker.company.name(),
      address: faker.location.streetAddress(),
      awards: [faker.lorem.word(), faker.lorem.word()],
      expertise: [faker.lorem.word(), faker.lorem.word()],
      yourSelf: faker.lorem.sentence(),
      education: faker.lorem.word(),
      experienceDetails: [faker.lorem.sentence(), faker.lorem.sentence()],
      reviewCount: faker.number.int({ min: 0, max: 100 }),
      rating: faker.number.int({ min: 1, max: 5 }),
      timeSlot: 30, // You can adjust this as per your requirement
      schedule: [
        {
          day: 'Monday',
          startTime: '09:00 AM',
          endTime: '05:00 PM',
          breakStartTime: '12:00 PM',
          breakEndTime: '01:00 PM',
          timeSlot: 30,
          isBreak: true,
        },
        {
          day: 'Tuesday',
          startTime: '09:00 AM',
          endTime: '05:00 PM',
          breakStartTime: '12:00 PM',
          breakEndTime: '01:00 PM',
          timeSlot: 30,
          isBreak: true,
        },
      ],
      isAttend: true,
      showDialog: true,
      isBusy: false,
      isOnline: true,
      callId: faker.string.uuid(),
      oneSignalId: faker.string.uuid(),
    });
  }

  // Insert doctors into the database
  try {
    await Doctor.insertMany(doctors);
    console.log('Doctors seeded successfully');
    mongoose.connection.close();
  } catch (err) {
    console.error('Error seeding doctors:', err);
    mongoose.connection.close();
  }
}
