import MovieCard from "./MovieCard";

function MovieGrid({
  movies,
  onSelect,
  watchlist,
}) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          onSelect={onSelect}
          inWatchlist={watchlist.some(
            (item) =>
              item.imdbID === movie.imdbID
          )}
        />
      ))}
    </div>
  );
}

export default MovieGrid;