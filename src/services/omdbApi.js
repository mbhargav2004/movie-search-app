import { API_KEY } from "../config/config";

export const searchMovies = async (
  query,
  page = 1
) => {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&page=${page}`
  );

  return response.json();
};

export const getMovieDetails =
  async (imdbID) => {
    const response =
      await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`
      );

    return response.json();
  };