require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 5001;
const moment = require("moment");
var logger = require("morgan");
const path = require("path");
app.use(express.json());

app.use(cors());
app.use(logger("dev"));
require("./middleware/mongodb");
const indexRoute = require("./route/index");
app.use(indexRoute);
app.use("storage",express.static(path.join(__dirname,"public")))
app.use(express.static(path.join(__dirname, "public")));

app.get("/*", function (req, res) {
    res.status(200).sendFile(path.join(__dirname, "public", "index.html"));
  });

app.listen(port ,()=>{
    console.log(`magic happen on ${port} `);
})