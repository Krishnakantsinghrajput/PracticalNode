

const express = require("express");
const mongoose = require("mongoose");
const urlRoutes = require("./routes/url");
const connectDB = require("./config/db");

const app = express();
const PORT = 8000;

 
app.use(express.json());

 
connectDB();

 
app.use("/", urlRoutes);

 
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
 