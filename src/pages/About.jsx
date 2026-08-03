function About() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold text-red-500">
          About WatchHub
        </h1>

        <p className="mt-8 text-gray-300 text-lg leading-8">
          WatchHub is a movie discovery application built with React,
          React Router, Tailwind CSS, and the OMDb API.
        </p>

        <p className="mt-6 text-gray-400">
          Search movies, view detailed information, and build your own
          list of favorite films.
        </p>

        <p className="mt-10 text-gray-500">
          Built by Emmy J 🚀
        </p>
      </div>
    </div>
  );
}

export default About;