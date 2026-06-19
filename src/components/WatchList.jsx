function Watchlist({
  watchlist,
  removeFromWatchlist,
}) {
  return (
    <div className="watchlist">
      <h2>⭐ My Watchlist</h2>

      {watchlist.length === 0 ? (
        <p>No movies added yet.</p>
      ) : (
        watchlist.map((movie) => (
          <div
            key={movie.imdbID}
            className="watchlist-item"
          >
            <span>
              {movie.Title} ({movie.Year})
            </span>

            <button
              onClick={() =>
                removeFromWatchlist(
                  movie.imdbID
                )
              }
            >
              ❌ Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Watchlist;