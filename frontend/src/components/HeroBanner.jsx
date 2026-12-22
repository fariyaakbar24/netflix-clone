import React from "react";
import { useNavigate } from "react-router-dom";
import { Play, Info, Star } from "lucide-react";
import "./HeroBanner.css";

function HeroBanner({ movie }) {

  const navigate = useNavigate();

  if (!movie) {
    return null;
  }

  const backgroundImage = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "";

  return (

    <section
      className="hero-banner"
      style={{
        backgroundImage: backgroundImage
          ? `url("${backgroundImage}")`
          : "none"
      }}
    >

      <div className="hero-overlay">

        <div className="hero-content">

          <span className="hero-label">
            NETFLIX FEATURED
          </span>

          <h1>{movie.title}</h1>

          <div className="hero-meta">

            <span>
              <Star size={18} />
              {movie.vote_average?.toFixed(1) ?? "N/A"}
            </span>

            <span>
              {movie.release_date?.slice(0, 4)}
            </span>

          </div>

          <p>{movie.overview}</p>

          <div className="hero-buttons">

            <button
              className="hero-play-btn"
              disabled
            >
              <Play size={22} />
              Play
            </button>

            <button
              className="hero-info-btn"
              onClick={() => navigate(`/movie/${movie.id}`)}
            >
              <Info size={22} />
              More Info
            </button>

          </div>

        </div>

      </div>

    </section>

  );
}

export default HeroBanner;