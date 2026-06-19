function MovieModal({
  movie,
  onClose,
  addToWatchlist,
}) {
  if (!movie) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <button onClick={onClose}>
          ✖ Close
        </button>

        <button
          onClick={() =>
            addToWatchlist(movie)
          }
        >
          ⭐ Add To Watchlist
        </button>

        <img
          src={movie.Poster}
          alt={movie.Title}
        />

        <h2>{movie.Title}</h2>

        <p>
          <strong>Year:</strong>{" "}
          {movie.Year}
        </p>

        <p>
          <strong>Genre:</strong>{" "}
          {movie.Genre}
        </p>

        <p>
          <strong>Runtime:</strong>{" "}
          {movie.Runtime}
        </p>

        <p>
          <strong>IMDb Rating:</strong>{" "}
          {movie.imdbRating}
        </p>

        <p>
          <strong>Director:</strong>{" "}
          {movie.Director}
        </p>

        <p>
          <strong>Actors:</strong>{" "}
          {movie.Actors}
        </p>

        <p>
          <strong>Plot:</strong>{" "}
          {movie.Plot}
        </p>
      </div>
    </div>
  );
}

export default MovieModal;