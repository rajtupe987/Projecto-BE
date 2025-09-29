// server.js
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const itemRoutes = require("./routes/itemRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(express.json()); // to parse JSON bodies
app.use("/api/items", itemRoutes);

const PORT =  5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
