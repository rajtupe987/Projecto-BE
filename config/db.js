// config/db.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect('mongodb+srv://rajtupe9876:QT9dBwtQpvlWRq5s@cluster2.0igxl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster2');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // exit on failure
  }
};

module.exports = connectDB;
