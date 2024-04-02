const mongoose = require('mongoose');


mongoose.connect("mongodb+srv://bhanudas:obhx373RMoMGj1yR@cluster0.ckelwpk.mongodb.net/doctor").then(() =>{
    console.log("Database connection established")
})