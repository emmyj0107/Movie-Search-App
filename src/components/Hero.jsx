function Hero() {
  return (
    <section
      className="relative h-[500px] rounded-3xl overflow-hidden flex items-center justify-center text-center mb-16"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold">
          Discover Amazing
          <span className="block text-red-500">
            Movies
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Search thousands of movies, explore ratings,
          discover new releases and build your own
          collection of favorites.
        </p>

        <button className="mt-8 bg-red-500 hover:bg-red-600 px-8 py-4 rounded-full text-lg font-semibold transition">
          Find Movies
        </button>
      </div>
    </section>
  );
}

export default Hero;