import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMovieDetails } from "../services/movieService";
import { useFavorites } from "../context/FavoritesContext";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const {
    addFavorite,
    removeFavorite,
    isFavorite,
  } = useFavorites();

  useEffect(() => {
    async function fetchMovie() {
      setLoading(true);

      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white text-2xl">
        Loading Movie...
      </div>
    );
  }

  if (!movie || movie.Response === "False") {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-red-500 text-2xl">
        Movie not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Buttons */}
        <div className="flex gap-4 mb-10">

          <button
            onClick={() => navigate(-1)}
            className="bg-gray-800 hover:bg-gray-700 px-5 py-3 rounded-lg transition"
          >
            ← Back
          </button>

          <button
            onClick={() =>
              isFavorite(movie.imdbID)
                ? removeFavorite(movie.imdbID)
                : addFavorite(movie)
            }
            className={`px-5 py-3 rounded-lg transition ${
              isFavorite(movie.imdbID)
                ? "bg-red-700 hover:bg-red-800"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {isFavorite(movie.imdbID)
              ? "❤️ Remove Favorite"
              : "🤍 Add Favorite"}
          </button>

        </div>

        {/* Movie Content */}

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Poster */}

          <div>
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/500x700"
              }
              alt={movie.Title}
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>

          {/* Details */}

          <div>

            <h1 className="text-5xl font-bold leading-tight">
              {movie.Title}
            </h1>

            <div className="flex flex-wrap gap-4 mt-6">

              <span className="bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold">
                ⭐ {movie.imdbRating}
              </span>

              <span className="bg-gray-800 px-4 py-2 rounded-full">
                📅 {movie.Year}
              </span>

              <span className="bg-gray-800 px-4 py-2 rounded-full">
                ⏱ {movie.Runtime}
              </span>

            </div>

            <div className="mt-8 space-y-4 text-gray-300">

              <p>
                <span className="text-white font-semibold">
                  Genre:
                </span>{" "}
                {movie.Genre}
              </p>

              <p>
                <span className="text-white font-semibold">
                  Director:
                </span>{" "}
                {movie.Director}
              </p>

              <p>
                <span className="text-white font-semibold">
                  Actors:
                </span>{" "}
                {movie.Actors}
              </p>

              <p>
                <span className="text-white font-semibold">
                  Language:
                </span>{" "}
                {movie.Language}
              </p>

              <p>
                <span className="text-white font-semibold">
                  Country:
                </span>{" "}
                {movie.Country}
              </p>

              <p>
                <span className="text-white font-semibold">
                  Released:
                </span>{" "}
                {movie.Released}
              </p>

            </div>

            <div className="mt-10">

              <h2 className="text-3xl font-bold mb-4">
                Story
              </h2>

              <p className="text-gray-300 leading-8">
                {movie.Plot}
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default MovieDetails;