import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";


import {
  searchMovies,
  getMovieDetails,
} from "./services/omdbApi";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

        const data = await searchMovies(query);

        if (data.Response === "False") {
          setError("No movies found");
          setMovies([]);
        } else {
          setMovies(data.Search);
        }
      } catch (err) {
        setError("Something went wrong");
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  const handleMovieClick = async (
    imdbID
  ) => {
    try {
      const movie =
        await getMovieDetails(imdbID);

      setSelectedMovie(movie);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Movie Search App</h1>

      <SearchBar
        query={query}
        setQuery={setQuery}
      />

      {loading && <Loader />}

      {error && (
        <ErrorMessage message={error} />
      )}

      {!loading && !error && (
        <MovieGrid
          movies={movies}
          onSelect={handleMovieClick}
        />
      )}

    </div>
  );
}

export default App;