import { Link } from "react-router-dom";
function MovieCard({ movie }) {
  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className="group bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-red-500/20 transition-all duration-300 hover:-translate-y-2">
      <div className="overflow-hidden">
        <img
          src={poster}
          alt={movie.Title}
          className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      <div className="p-4">
        <h2 className="text-white font-bold text-lg line-clamp-1">
          {movie.Title}
        </h2>

        <p className="text-gray-400 mt-1">
          📅 {movie.Year}
        </p>

       <Link to={`/movie/${movie.imdbID}`}>
            <button className="mt-4 w-full bg-red-500 hover:bg-red-600 py-2 rounded-lg transition">
                View Details
            </button>
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;