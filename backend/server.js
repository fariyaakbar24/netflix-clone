require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

// Routes
const movieRoutes = require("./routes/movieRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true
  })
);

app.use(express.json());
app.use(cookieParser());

// Static video files
app.use(
  "/videos",
  express.static(path.join(__dirname, "videos"))
);

// Home route
app.get("/", (req, res) => {
  res.send("Netflix Backend is Running!");
});

// Movie API
app.use("/api/movies", movieRoutes);

// Authentication API
app.use("/api/auth", authRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {

    await require("./models/User").init();

    console.log("MongoDB Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  })
  .catch((error) => {
    console.error("Database Startup Error:", error.message);
    process.exit(1);
  });