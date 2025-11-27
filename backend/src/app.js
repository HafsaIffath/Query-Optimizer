const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

const queryRoutes = require("./routes/queryRoutes");

app.use("/api/query", queryRoutes);

module.exports = app;
