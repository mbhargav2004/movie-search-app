import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import MovieModal from "./components/MovieModal";
import Watchlist from "./components/Watchlist";

import "./App.css";

import {
  searchMovies,
  getMovieDetails,
} from "./services/omdbApi";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [page, setPage] = useState(1);
  const [showWatchlist, setShowWatchlist] =
    useState(false);

  const [watchlist, setWatchlist] =
    useState(() => {
      const saved =
        localStorage.getItem("watchlist");

      return saved
        ? JSON.parse(saved)
        : [];
    });

  useEffect(() => {
  const fetchMovies = async () => {
    if (!query.trim()) {
      setMovies([]);
      setError("");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await searchMovies(
        query,
        page
      );

      if (data.Response === "False") {
        setMovies([]);
        setError("No movies found");
      } else {
        setMovies(data.Search);
      }
    } catch (error) {
      setMovies([]);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  fetchMovies();
}, [query, page]);
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setSelectedMovie(null);
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "watchlist",
      JSON.stringify(watchlist)
    );
  }, [watchlist]);

  const handleMovieClick = async (
    imdbID
  ) => {
    try {
      const movie =
        await getMovieDetails(imdbID);

      setSelectedMovie(movie);
    } catch (error) {
      console.error(error);
    }
  };

  const addToWatchlist = (movie) => {
  console.log("ADDING:", movie.Title);

  setWatchlist((prev) => [
    ...prev,
    movie,
  ]);
};

 const removeFromWatchlist = (imdbID) => {
  console.log("REMOVING:", imdbID);

  setWatchlist((prev) =>
    prev.filter(
      (movie) =>
        movie.imdbID !== imdbID
    )
  );
};

  const closeModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div>
      <h1>Movie Search App</h1>

      <div className="view-toggle">
        <button
          onClick={() =>
            setShowWatchlist(false)
          }
        >
          Search Movies
        </button>

        <button
          onClick={() =>
            setShowWatchlist(true)
          }
        >
          Watchlist
        </button>
      </div>

      {!showWatchlist && (
        <>
          <SearchBar
            query={query}
            setQuery={setQuery}
          />

          {loading && <Loader />}

          {error && (
            <ErrorMessage
              message={error}
            />
          )}

          {!loading && !error && (
            <MovieGrid
              movies={movies}
              onSelect={
                handleMovieClick
              }
              watchlist={watchlist}
            />
            
          )}
        </>
      )}
<div className="pagination">
  <button
    onClick={() =>
      setPage((prev) =>
        Math.max(prev - 1, 1)
      )
    }
  >
    Previous
  </button>

  <span>Page {page}</span>

  <button
    onClick={() =>
      setPage((prev) => prev + 1)
    }
  >
    Next
  </button>
</div>

      {showWatchlist && (
        <Watchlist
          watchlist={watchlist}
          removeFromWatchlist={
            removeFromWatchlist
          }
        />
      )}

      <MovieModal
        movie={selectedMovie}
        onClose={closeModal}
        addToWatchlist={
          addToWatchlist
        }
      />
    </div>
  );
}

export default App;