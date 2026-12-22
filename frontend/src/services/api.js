import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
  withCredentials: true,
});

// Trending Movies
export const getTrendingMovies = async () => {
  const response = await api.get("/movies/trending");
  return response.data.movies;
};

// Popular Movies
export const getPopularMovies = async () => {
  const response = await api.get("/movies/popular");
  return response.data.movies;
};

// Top Rated Movies
export const getTopRatedMovies = async () => {
  const response = await api.get("/movies/top-rated");
  return response.data.movies;
};

// Upcoming Movies
export const getUpcomingMovies = async () => {
  const response = await api.get("/movies/upcoming");
  return response.data.movies;
};

// Search Movies
export const searchMovies = async (query) => {
  const response = await api.get("/movies/search", {
    params: { query },
  });

  return response.data.movies;
};

// Movie Details
export const getMovieDetails = async (id) => {
  const response = await api.get(`/movies/${id}`);
  return response.data.movie;
};

// Movie Trailer
export const getMovieTrailer = async (id) => {
  const response = await api.get(`/movies/${id}/trailer`);
  return response.data.trailer;
};

// Default Export
export default api;