import React from "react";
import VideoPlayer from "../components/VideoPlayer";

function WatchMovie() {

  const videoUrl =
    "https://videos.pexels.com/video-files/855345/855345-hd_1920_1080_25fps.mp4";

  return (

    <VideoPlayer
      title="Beyond the Mountains"
      videoUrl={videoUrl}
    />

  );
}

export default WatchMovie;