import React from "react";
import MovieCard from "./MovieCard";
import "./MovieRow.css";

const MovieRow = ({ title, movies = [] }) => {
  return (
    <section className="movie-row">

      <h2 className="row-title">{title}</h2>

      <div className="row-movies">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>

    </section>
  );
};

export default MovieRow;