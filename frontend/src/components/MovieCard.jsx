import React from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie }) {

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (

    <Link
      to={`/movie/${movie.id}`}
      className="movie-card"
      style={{
        textDecoration: "none",
        color: "inherit"
      }}
    >

      {imageUrl ? (

        <img
          src={imageUrl}
          alt={movie.title}
          className="movie-poster"
          loading="lazy"
        />

      ) : (

        <div className="no-poster">
          No Poster Available
        </div>

      )}

      <div className="movie-info">

        <h3>{movie.title}</h3>

        <p>
          ⭐ {movie.vote_average?.toFixed(1) ?? "N/A"}
        </p>

        <p>
          {movie.release_date?.slice(0, 4) || "N/A"}
        </p>

      </div>

    </Link>

  );
}

export default MovieCard;