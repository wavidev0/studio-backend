const admin = require("firebase-admin");
const settings = require("./setting");

const initFirebase = async () => {
  try {
    const serviceAccount = {
      ...settings.firebaseKey,
      private_key: settings.firebaseKey.private_key.replace(/\\n/g, "\n"),
    };

    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    }

    console.log("Firebase Admin SDK initialized successfully");
    return admin;

  } catch (error) {
    console.error("Failed to initialize Firebase Admin SDK:", error);
    throw error;
  }
};

module.exports = initFirebase;