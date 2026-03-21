const mongoose = require("mongoose");

const uri = "mongodb://localhost:27017/restapi";

const connectDB = async () => {
  try {
    await mongoose.connect(uri);
    console.log("DB Connected");
  } catch (error) {
    console.log("DB Error", error);
  }
};

module.exports = connectDB;