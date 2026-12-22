import React, { useEffect, useState } from "react";

import { useParams, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Play,
  Star,
  Clock
} from "lucide-react";

import {
  getMovieDetails,
  getMovieTrailer
} from "../services/api";

import TrailerPlayer from "../components/TrailerPlayer";

import "./MovieDetails.css";

function MovieDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Trailer states
  const [trailerKey, setTrailerKey] = useState("");

  const [trailerLoading, setTrailerLoading] = useState(false);

  const [trailerError, setTrailerError] = useState("");

  // Fetch movie details
  useEffect(() => {

    let active = true;

    const fetchMovie = async () => {

      setLoading(true);
      setError("");
      setMovie(null);
      setTrailerKey("");
      setTrailerError("");

      try {

        const data = await getMovieDetails(id);

        if (active) {
          setMovie(data);
        }

      } catch (err) {

        console.error("Movie Details Error:", err);

        if (active) {
          setError("Failed to load movie details");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    };

    fetchMovie();

    return () => {
      active = false;
    };

  }, [id]);

  // Fetch movie trailer
  const handleWatchTrailer = async () => {

    setTrailerLoading(true);

    setTrailerError("");

    try {

      const trailer = await getMovieTrailer(id);

      if (
        trailer?.key &&
        /^[a-zA-Z0-9_-]{11}$/.test(trailer.key)
      ) {

        setTrailerKey(trailer.key);

      } else {

        setTrailerError("Trailer not available");

      }

    } catch (err) {

      console.error("Trailer Error:", err);

      setTrailerError(
        err.response?.status === 404
          ? "Trailer not available for this movie"
          : "Failed to load trailer. Please try again."
      );

    } finally {

      setTrailerLoading(false);

    }
  };

  // Loading screen
  if (loading) {

    return (
      <div className="details-message">
        Loading movie details...
      </div>
    );

  }

  // Error screen
  if (error || !movie) {

    return (
      <div className="details-message">
        {error || "Movie not found"}
      </div>
    );

  }

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "";

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (

    <div
      className="movie-details-page"
      style={{
        backgroundImage: backdropUrl
          ? `url("${backdropUrl}")`
          : "none"
      }}
    >

      <div className="details-overlay">

        <button
          className="back-btn"
          onClick={() => navigate("/home")}
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>

        <div className="details-container">

          {posterUrl && (

            <img
              src={posterUrl}
              alt={movie.title}
              className="details-poster"
            />

          )}

          <div className="details-content">

            <h1>{movie.title}</h1>

            <div className="details-meta">

              <span>
                <Star size={18} />
                {movie.vote_average?.toFixed(1) ?? "N/A"}
              </span>

              <span>
                {movie.release_date?.slice(0, 4)}
              </span>

              <span>
                <Clock size={18} />
                {movie.runtime || "N/A"} min
              </span>

            </div>

            <div className="movie-genres">

              {movie.genres?.map((genre) => (

                <span key={genre.id}>
                  {genre.name}
                </span>

              ))}

            </div>

            <h2>Overview</h2>

            <p>{movie.overview}</p>

            {/* Watch Trailer Button */}

            <button
              className="details-play-btn"
              onClick={handleWatchTrailer}
              disabled={trailerLoading}
            >

              <Play size={22} />

              {trailerLoading
                ? "Loading Trailer..."
                : "Watch Trailer"}

            </button>

            {/* Trailer Error */}

            {trailerError && (

              <p className="trailer-error">
                {trailerError}
              </p>

            )}

          </div>

        </div>

      </div>

      {/* Trailer Player Popup */}

      {trailerKey && (

        <TrailerPlayer
          videoKey={trailerKey}
          onClose={() => setTrailerKey("")}
        />

      )}

    </div>

  );
}

export default MovieDetails;