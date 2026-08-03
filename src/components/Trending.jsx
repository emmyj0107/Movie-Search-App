import { searchMovies } from "../services/movieService";
const trending = [
  "Batman",
  "Interstellar",
  "Avengers",
  "Joker",
  "Avatar",
  "Inception",
];

function Trending() {
  return (
    <div className="mt-10">

      <h2 className="text-xl font-bold mb-4 text-white">
        🔥 Trending Searches
      </h2>

      <div className="flex flex-wrap gap-4">

        {trending.map((movie) => (
          <button
            key={movie}
            className="bg-gray-800 hover:bg-red-500 transition px-5 py-2 rounded-full"
          >
            {movie}
          </button>
        ))}

      </div>

    </div>
  );
}

export default Trending;