import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">
         My Favorite Movies
      </h1>

      {favorites.length === 0 ? (
        <p className="text-gray-400 text-lg">
          You haven't added any favorite movies yet.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favorites.map((movie) => (
            <div
              key={movie.imdbID}
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg"
            >
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="w-full h-80 object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-bold">
                  {movie.Title}
                </h2>

                <p className="text-gray-400 mt-1">
                  {movie.Year}
                </p>

                <div className="flex gap-2 mt-4">
                  <Link
                    to={`/movie/${movie.imdbID}`}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-center py-2 rounded-lg"
                  >
                    Details
                  </Link>

                  <button
                    onClick={() => removeFavorite(movie.imdbID)}
                    className="bg-gray-700 hover:bg-gray-600 px-3 rounded-lg"
                  >
                    
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;