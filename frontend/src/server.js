require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const movieRoutes = require("./routes/movieRoutes");

const app = express();

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true
  })
);

// JSON middleware
app.use(express.json());

// Video streaming middleware
app.use(
  "/videos",
  express.static(path.join(__dirname, "videos"))
);

// Home route
app.get("/", (req, res) => {
  res.send("Netflix Backend is Running!");
});

// Movie API routes
app.use("/api/movies", movieRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  });