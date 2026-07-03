import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiSearch, FiMoon, FiPlus } from "react-icons/fi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-red-500 font-semibold"
            : "text-slate-300 hover:text-red-500 transition"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/movies"
        className={({ isActive }) =>
          isActive
            ? "text-red-500 font-semibold"
            : "text-slate-300 hover:text-red-500 transition"
        }
      >
        Movies
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive
            ? "text-red-500 font-semibold"
            : "text-slate-300 hover:text-red-500 transition"
        }
      >
        About
      </NavLink>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl">🎬</span>

          <h1 className="text-2xl font-extrabold">
            <span className="text-white">Cine</span>
            <span className="text-red-500">Track</span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-sm">
          {navLinks}
        </nav>

        {/* Desktop Right */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-white transition">
            <FiSearch size={18} />
          </button>

          <button className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-white transition">
            <FiMoon size={18} />
          </button>

          <Link
            to="/add-movie"
            className="bg-red-500 hover:bg-red-600 transition text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-medium"
          >
            <FiPlus />
            Add Movie
          </Link>

          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="avatar"
            className="w-11 h-11 rounded-full border-2 border-red-500 object-cover"
          />
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white"
        >
          {menuOpen ? <FiX size={30} /> : <FiMenu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-950 border-t border-slate-800 px-6 py-6">
          <div className="flex flex-col gap-5 text-slate-200">
            {navLinks}

            <Link
              to="/add-movie"
              className="bg-red-500 py-3 rounded-xl text-center font-semibold text-white mt-3"
            >
              + Add Movie
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
