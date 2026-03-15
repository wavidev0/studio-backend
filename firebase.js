const admin = require("firebase-admin");
const initializeSettings = require("./index");

const initFirebase = async () => {
  try {
    await initializeSettings;

    // Use env variable first, fallback to settingJSON from DB
    let firebaseKey = settingJSON?.firebaseKey;

    if (!firebaseKey || typeof firebaseKey !== "object") {
      console.warn("Firebase: settingJSON.firebaseKey not found, skipping Firebase init");
      return null;
    }

    admin.initializeApp({
      credential: admin.credential.cert(firebaseKey),
    });
    console.log("Firebase Admin SDK initialized successfully");
    return admin;
  } catch (error) {
    console.error("Failed to initialize Firebase Admin SDK:", error);
    return null;
  }
};

module.exports = initFirebase();
