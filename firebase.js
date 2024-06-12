// firebase.js
const admin = require("firebase-admin");
const firebaseJson = require("./firebase.json");

admin.initializeApp({
  credential: admin.credential.cert({
    projectId: firebaseJson.project_id,
    private_key: firebaseJson.private_key.replace(/\\n/g, "\n"),
    client_email: firebaseJson.client_email,
  }),
});

module.exports = admin;
