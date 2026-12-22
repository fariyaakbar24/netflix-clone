import React from "react";
import { X } from "lucide-react";
import "./TrailerPlayer.css";

function TrailerPlayer({ videoKey, onClose }) {

  if (!videoKey || !/^[a-zA-Z0-9_-]{11}$/.test(videoKey)) {
    return null;
  }

  const videoUrl =
    `https://www.youtube.com/embed/${videoKey}?autoplay=1`;

  return (

    <div className="trailer-overlay">

      <div className="trailer-container">

        <div className="trailer-header">

          <h2>Movie Trailer</h2>

          <button
            className="trailer-close-btn"
            onClick={onClose}
            aria-label="Close trailer"
          >
            <X size={28} />
          </button>

        </div>

        <div className="trailer-video">

          <iframe
            src={videoUrl}
            title="Movie Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />

        </div>

        <a
          className="trailer-youtube-link"
          href={`https://www.youtube.com/watch?v=${videoKey}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on YouTube
        </a>

      </div>

    </div>

  );
}

export default TrailerPlayer;