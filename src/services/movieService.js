const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

// Search for movies by title
export async function searchMovies(movieName) {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${movieName}`
  );

  const data = await response.json();

  return data;
}

// Get full details for a single movie
export async function getMovieDetails(imdbID) {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
  );

  const data = await response.json();

  return data;
}