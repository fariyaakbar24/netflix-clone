import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import "./VideoPlayer.css";

function VideoPlayer({ videoUrl, title }) {

  const navigate = useNavigate();

  const [error, setError] = useState(false);

  return (
    <div className="video-player-container">

      <div className="video-top-bar">

        <button
          className="video-back-btn"
          onClick={() => navigate("/home")}
        >
          <ArrowLeft size={22} />
          Back to Home
        </button>

      </div>

      <div className="video-heading">

        <span className="video-label">
          NETFLIX NATURE
        </span>

        <h1>{title}</h1>

        <p>
          Experience the beauty of nature in cinematic quality.
        </p>

      </div>

      <div className="video-wrapper">

        <video
          className="movie-video"
          src={videoUrl}
          controls
          autoPlay
          playsInline
          preload="metadata"
          onError={() => setError(true)}
        >
          Your browser does not support video playback.
        </video>

      </div>

      {error && (
        <p className="video-error">
          Video unavailable. Please check the video URL.
        </p>
      )}

      <div className="video-description">

        <h2>About this video</h2>

        <p>
          Explore breathtaking mountains, peaceful landscapes
          and the extraordinary beauty of nature.
        </p>

      </div>

    </div>
  );
}

export default VideoPlayer;