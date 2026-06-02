const mongoose = require("mongoose");


async function connectDB(){

    await mongoose.connect("mongodb+srv://yt:2Zhy6P2l8T7Qpdsh@yt-complete-backend.nkhubnt.mongodb.net/notes")

    console.log("Connected to DB")

}

module.exports = connectDB