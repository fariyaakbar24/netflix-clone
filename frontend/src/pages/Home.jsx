import React, { useEffect, useState } from "react";

import HeroBanner from "../components/HeroBanner";
import MovieRow from "../components/MovieRow";

import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from "../services/api";

import "./Home.css";

function Home() {

  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  const [featuredMovie, setFeaturedMovie] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchMovies = async () => {
      try {

        const [
          trendingData,
          popularData,
          topRatedData,
          upcomingData,
        ] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getUpcomingMovies(),
        ]);

        setTrending(trendingData);
        setPopular(popularData);
        setTopRated(topRatedData);
        setUpcoming(upcomingData);

        // Select movies with background images
        const availableMovies = trendingData.filter(
          (movie) => movie.backdrop_path
        );

        // Select a random featured movie
        if (availableMovies.length > 0) {

          const randomIndex = Math.floor(
            Math.random() * availableMovies.length
          );

          setFeaturedMovie(
            availableMovies[randomIndex]
          );
        }

      } catch (err) {

        console.error("Movie API Error:", err);
        setError("Failed to load movies");

      } finally {

        setLoading(false);

      }
    };

    fetchMovies();

  }, []);

  if (loading) {
    return (
      <div className="home-message">
        Loading movies...
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-message">
        {error}
      </div>
    );
  }

  return (
    <div className="home-page">

      <HeroBanner movie={featuredMovie} />

      <MovieRow
        title="Trending Now"
        movies={trending}
      />

      <MovieRow
        title="Popular Movies"
        movies={popular}
      />

      <MovieRow
        title="Top Rated Movies"
        movies={topRated}
      />

      <MovieRow
        title="Upcoming Movies"
        movies={upcoming}
      />

    </div>
  );
}

export default Home;