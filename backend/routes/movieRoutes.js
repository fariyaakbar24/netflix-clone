const express = require("express");

const router = express.Router();

const {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  searchMovies,
  getMovieDetails,
  getMovieTrailer
} = require("../controllers/movieController");

// Movie categories
router.get("/trending", getTrendingMovies);

router.get("/popular", getPopularMovies);

router.get("/top-rated", getTopRatedMovies);

router.get("/upcoming", getUpcomingMovies);

// Search movies
router.get("/search", searchMovies);

// Movie trailer - NEW ROUTE
router.get("/:id/trailer", getMovieTrailer);

// Movie details
router.get("/:id", getMovieDetails);

module.exports = router;