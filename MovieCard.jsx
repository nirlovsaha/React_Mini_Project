import React, { useState } from "react";
import "./MovieCard.css";

const MovieCard = ({ title }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className={`movie-card ${liked ? "liked" : ""}`}>
      <h2 className="movie-title">{title}</h2>
      <p className="movie-status">
        Status: <strong>{liked ? "Liked ❤️" : "Not Liked 💔"}</strong>
      </p>
      <button className="like-btn" onClick={() => setLiked(!liked)}>
        {liked ? "Unlike" : "Like"}
      </button>
    </div>
  );
};

export default MovieCard;
