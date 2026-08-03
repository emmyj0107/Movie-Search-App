import { useState } from "react";

import Hero from "../components/Hero";
import Trending from "../components/Trending";


import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <main className="bg-gray-950 min-h-screen text-white">

      <div className="max-w-7xl mx-auto px-6">

        <Hero />
        

        <SearchBar
          setMovies={setMovies}
          loading={loading}
          setLoading={setLoading}
        />

        <Trending />

        <MovieGrid movies={movies} />

      </div>

    </main>
  );
}

export default Home;

