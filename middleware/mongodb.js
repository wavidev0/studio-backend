const mongoose = require("mongoose");
console.log(process.env.MONGODB_CONNECTION_STRING, "Connection")
mongoose.connect(process.env.MONGODB_CONNECTION_STRING).then(() => {
  console.log("Database connection established");
});
