import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-3"
        >
          <span className="text-3xl">🎬</span>

          <h1 className="text-3xl font-bold text-red-500">
            M-Explorer
          </h1>
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-medium transition ${
                isActive
                  ? "text-red-500"
                  : "text-white hover:text-red-400"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `font-medium transition ${
                isActive
                  ? "text-red-500"
                  : "text-white hover:text-red-400"
              }`
            }
          >
            ❤️ Favorites
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `font-medium transition ${
                isActive
                  ? "text-red-500"
                  : "text-white hover:text-red-400"
              }`
            }
          >
            About
          </NavLink>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;