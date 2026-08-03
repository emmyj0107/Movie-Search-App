import { useState } from "react";
import { searchMovies } from "../services/movieService";

function SearchBar({ setMovies, loading, setLoading }) {
  const [searchTerm, setSearchTerm] = useState("");

  async function handleSearch() {
  if (!searchTerm.trim()) return;

  setLoading(true);

  try {
    const data = await searchMovies(searchTerm);

    if (data.Response === "True") {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  } catch (error) {
    console.error(error);
    setMovies([]);
  } finally {
    setLoading(false);
  }

  }

  return (
    <>
      <div className="mt-10 w-full max-w-2xl flex">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-5 py-4 rounded-l-xl bg-gray-800 text-white outline-none"
        />

        <button
        onClick={handleSearch}
        disabled={loading}
        className="bg-red-500 hover:bg-red-600 disabled:bg-gray-600 px-8 rounded-r-xl font-semibold transition"
        >
        {loading ? "Searching..." : "Search"}
        </button>
      </div>
    </>
  );
}

export default SearchBar;