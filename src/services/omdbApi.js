import { API_KEY } from "../config/config";

export const searchMovies = async (query) => {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
  );

  const data = await response.json();

  return data;
};
export const getMovieDetails = async (
  imdbID
) => {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`
  );

  return response.json();
};