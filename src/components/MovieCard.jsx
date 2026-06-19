function MovieCard({
  movie,
  onSelect,
  inWatchlist,
}) {
  const poster =
    movie.Poster &&
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Poster";

  return (
    <div
      className="movie-card"
      onClick={() =>
        onSelect(movie.imdbID)
      }
    >
      {inWatchlist && (
        <span className="badge">
          ⭐ Added
        </span>
      )}

      <img
        src={poster}
        alt={movie.Title}
      />

      <h3>{movie.Title}</h3>

      <p>{movie.Year}</p>
    </div>
  );
}

export default MovieCard;