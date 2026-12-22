const tmdb = require("../services/tmdb");

// 1. Trending Movies
const getTrendingMovies = async (req, res) => {
  try {
    const response = await tmdb.get(
      "/trending/movie/week"
    );

    res.json({
      success: true,
      movies: response.data.results
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch trending movies"
    });
  }
};

// 2. Popular Movies
const getPopularMovies = async (req, res) => {
  try {
    const response = await tmdb.get("/movie/popular");

    res.json({
      success: true,
      movies: response.data.results
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch popular movies"
    });
  }
};

// 3. Top Rated Movies
const getTopRatedMovies = async (req, res) => {
  try {
    const response = await tmdb.get(
      "/movie/top_rated"
    );

    res.json({
      success: true,
      movies: response.data.results
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch top rated movies"
    });
  }
};

// 4. Upcoming Movies
const getUpcomingMovies = async (req, res) => {
  try {
    const response = await tmdb.get(
      "/movie/upcoming"
    );

    res.json({
      success: true,
      movies: response.data.results
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch upcoming movies"
    });
  }
};

// 5. Search Movies
const searchMovies = async (req, res) => {
  try {

    const { query } = req.query;

    if (typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search query is required"
      });
    }

    const response = await tmdb.get(
      "/search/movie",
      {
        params: {
          query: query.trim(),
          include_adult: false
        }
      }
    );

    res.json({
      success: true,
      movies: response.data.results
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Failed to search movies"
    });
  }
};

// 6. Movie Details
const getMovieDetails = async (req, res) => {
  try {

    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid movie ID"
      });
    }

    const response = await tmdb.get(
      `/movie/${id}`
    );

    res.json({
      success: true,
      movie: response.data
    });

  } catch (error) {
    console.error(error.message);

    const status = error.response?.status === 404
      ? 404
      : 500;

    res.status(status).json({
      success: false,
      message: status === 404
        ? "Movie not found"
        : "Failed to fetch movie details"
    });
  }
};

// 7. Movie Trailer - NEW FUNCTION
const getMovieTrailer = async (req, res) => {
  try {

    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid movie ID"
      });
    }

    const response = await tmdb.get(
      `/movie/${id}/videos`
    );

    const videos = response.data.results || [];

    const trailer = videos.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official === true
    ) || videos.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer"
    );

    if (!trailer) {
      return res.status(404).json({
        success: false,
        message: "Trailer not available"
      });
    }

    res.json({
      success: true,
      trailer: {
        name: trailer.name,
        key: trailer.key,
        site: trailer.site,
        type: trailer.type,
        official: trailer.official
      }
    });

  } catch (error) {
    console.error("Trailer Error:", error.message);

    const status = error.response?.status === 404
      ? 404
      : 500;

    res.status(status).json({
      success: false,
      message: status === 404
        ? "Movie not found"
        : "Failed to fetch movie trailer"
    });
  }
};

// Export all controllers
module.exports = {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  searchMovies,
  getMovieDetails,
  getMovieTrailer
};