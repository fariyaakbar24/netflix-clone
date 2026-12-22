require("dotenv").config();

const tmdb = require("./services/tmdb");

console.log("Starting TMDB API Test...");

const testMovies = async () => {
  try {
    console.log("Fetching trending movies...");

    const response = await tmdb.get("/trending/movie/day");

    console.log("TMDB API Connected Successfully");
    console.log("Status Code:", response.status);

    const movies = response.data.results;

    console.log("Total Movies:", movies.length);

    movies.forEach((movie, index) => {
      console.log(`${index + 1}. ${movie.title}`);
    });

  } catch (error) {
    console.error("TMDB Error:", error.message);
    console.error("Status:", error.response?.status);
    console.error("Details:", error.response?.data);
  }
};

testMovies();