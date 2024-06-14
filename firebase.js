// firebase.js
const admin = require("firebase-admin");
const setting = require("./setting");

admin.initializeApp({
  credential: admin.credential.cert(setting.firebaseKey),
});

module.exports = admin;
