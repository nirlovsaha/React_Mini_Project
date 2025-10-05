import React from "react";
import "./App.css";
import MovieCard from "./components/MovieCard.jsx";

const App = () => {
  const movies = [
    { id: 1, title: "Inception" },
    { id: 2, title: "Interstellar" },
    { id: 3, title: "The Dark Knight" },
    { id: 4, title: "Avengers: Endgame" },
    { id: 5, title: "Spider-Man: No Way Home" },
  ];

  return (
    <div className="app-container">
      <h1 className="heading">🎬 React Mini Project - Movie Likes</h1>
      <div className="card-list">
        {movies.map((movie) => (
          <MovieCard key={movie.id} title={movie.title} />
        ))}
      </div>
    </div>
  );
};

export default App;
