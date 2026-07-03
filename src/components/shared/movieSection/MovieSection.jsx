import React, { useState, useEffect } from "react";
import {
  FiSearch,
  FiChevronDown,
  FiGrid,
  FiList,
  FiTrash2,
  FiCheck,
} from "react-icons/fi";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";

// Initial Mock Data to use if localStorage is empty
// 10 Initial Mock Movies Array for CineTrack
const INITIAL_MOVIES = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    duration: "2h 28m",
    rating: 8.8,
    status: "Watched",
    liked: true,
    genre: "Sci-Fi",
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80",
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    duration: "2h 49m",
    rating: 8.6,
    status: "Unwatched",
    liked: false,
    genre: "Sci-Fi",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&q=80",
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    duration: "2h 32m",
    rating: 9.0,
    status: "Watched",
    liked: true,
    genre: "Action",
    image:
      "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500&q=80",
  },
  {
    id: 4,
    title: "Avatar: The Way of Water",
    year: 2022,
    duration: "3h 12m",
    rating: 7.6,
    status: "Unwatched",
    liked: true,
    genre: "Sci-Fi",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80",
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    year: 1994,
    duration: "2h 22m",
    rating: 9.3,
    status: "Watched",
    liked: false,
    genre: "Drama",
    image:
      "https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=500&q=80",
  },
  {
    id: 6,
    title: "Pulp Fiction",
    year: 1994,
    duration: "2h 34m",
    rating: 8.9,
    status: "Unwatched",
    liked: false,
    genre: "Crime",
    image:
      "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&q=80",
  },
  {
    id: 7,
    title: "The Matrix",
    year: 1999,
    duration: "2h 16m",
    rating: 8.7,
    status: "Watched",
    liked: true,
    genre: "Sci-Fi",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&q=80",
  },
  {
    id: 8,
    title: "Gladiator",
    year: 2000,
    duration: "2h 35m",
    rating: 8.5,
    status: "Watched",
    liked: false,
    genre: "Action",
    image:
      "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=500&q=80",
  },
  {
    id: 9,
    title: "Spiderman: Into the Spiderverse",
    year: 2018,
    duration: "1h 57m",
    rating: 8.4,
    status: "Unwatched",
    liked: true,
    genre: "Animation",
    image:
      "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&q=80",
  },
  {
    id: 10,
    title: "The Godfather",
    year: 1972,
    duration: "2h 55m",
    rating: 9.2,
    status: "Watched",
    liked: false,
    genre: "Crime",
    image:
      "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=500&q=80",
  },
];

export default function CineTrack() {
  // Load initial data from localStorage or fallback to default mock data
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem("cinetrack_movies");
    return savedMovies ? JSON.parse(savedMovies) : INITIAL_MOVIES;
  });

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [isLoading, setIsLoading] = useState(true);
  
  // 1. Track the active selected genre
  const [selectedGenre, setSelectedGenre] = useState("All Genres");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const genres = [
    "All Genres",
    "Sci-Fi",
    "Action",
    "Drama",
    "Crime",
    "Animation",
    "Horror",
    "Comedy",
  ];


  // Sync movies state with localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cinetrack_movies", JSON.stringify(movies));
  }, [movies]);

  // Simulation of artificial loading delay for assignment requirements
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Handler to toggle watched/unwatched status
  const handleToggleWatched = (id) => {
    setMovies(
      movies.map((m) =>
        m.id === id
          ? { ...m, status: m.status === "Watched" ? "Unwatched" : "Watched" }
          : m,
      ),
    );
  };

  // Handler to delete a movie from state and storage
  const handleDeleteMovie = (id) => {
    setMovies(movies.filter((m) => m.id !== id));
  };

  // Handler to toggle favorite/watchlist status
  const handleToggleLike = (id) => {
    setMovies(movies.map((m) => (m.id === id ? { ...m, liked: !m.liked } : m)));
  };

  // Real-time client-side matching filter
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    // 2. Check if movie genre matches the selected genre dropdown
    const matchesGenre =
      selectedGenre === "All Genres" || movie.genre === selectedGenre;

    // 3. Check if movie status matches the active tab criteria
    let matchesTab = true;
    if (activeTab === "Watchlist") {
      matchesTab = movie.liked;
    } else if (activeTab !== "All") {
      matchesTab = movie.status === activeTab;
    }
    return matchesSearch && matchesGenre && matchesTab;
  });

  return (
    // Fluid full-width container designed for large screen optimizations
    <div className="w-full px-4 md:px-8 py-6 bg-[#0B0F19] text-gray-200 min-h-screen font-sans">
      {/* SEARCH BAR & LAYOUT SWITCHER CONTROLS */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
        <div className="relative w-full md:flex-1">
          <FiSearch className="absolute left-4 top-4 h-5 w-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search movies by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#131926] border border-[#1E2638] rounded-xl py-3 pl-12 pr-4 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#E11D48]"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div className="relative inline-block text-left">
            {/* Trigger Button - This replaces your old static div */}
            <div
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="relative cursor-pointer bg-[#131926] border border-[#1E2638] rounded-xl px-4 py-3 text-sm flex items-center justify-between gap-6 min-w-[140px] md:min-w-[160px] select-none hover:border-[#E11D48] transition-colors"
            >
              <span className="text-gray-300">{selectedGenre}</span>
              {/* Chevron arrow icon turns 180 degrees smoothly when open */}
              <FiChevronDown
                className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </div>

            {/* Dropdown Options Menu - This will display only when isDropdownOpen is true */}
            {isDropdownOpen && (
              <div className="absolute left-0 mt-2 w-full bg-[#131926] border border-[#1E2638] rounded-xl shadow-2xl z-50 py-1.5 max-h-60 overflow-y-auto no-scrollbar">
                {genres.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => {
                      setSelectedGenre(genre);
                      setIsDropdownOpen(false); // Close dropdown menu instantly on click
                    }}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer ${
                      selectedGenre === genre
                        ? "bg-[#E11D48] text-white"
                        : "text-gray-300 hover:bg-[#0B0F19] hover:text-[#E11D48]"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex bg-[#131926] border border-[#1E2638] p-1 rounded-xl">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-[#E11D48] text-white" : "text-gray-500"}`}
            >
              <FiGrid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg ${viewMode === "list" ? "bg-[#E11D48] text-white" : "text-gray-500"}`}
            >
              <FiList className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* INTERACTIVE CRITERIA FILTER TABS */}
      <div className="flex justify-between items-center mb-8 border-b border-[#1E2638] pb-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 whitespace-nowrap">
          {["All", "Watched", "Unwatched", "Watchlist"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 md:px-5 py-2 rounded-xl text-xs md:text-sm font-medium transition-all ${activeTab === tab ? "bg-[#E11D48] text-white shadow-lg" : "bg-[#131926] text-gray-400 border border-[#1E2638]"}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* MODULAR SKELETON LOADER STATE */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="bg-[#131926] border border-[#1E2638] rounded-2xl h-80 animate-pulse p-4"
            >
              <div className="bg-gray-800 rounded-xl h-44 mb-4"></div>
              <div className="h-4 bg-gray-800 rounded w-2/3 mb-3"></div>
              <div className="h-3 bg-gray-800 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        // DYNAMIC MOVIE COLLECTION GRID
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
              : "flex flex-col gap-4"
          }
        >
          {filteredMovies.map((movie) => (
            <div
              key={movie.id}
              className={`bg-[#131926] border border-[#1E2638] rounded-2xl overflow-hidden group hover:border-gray-700 transition-all ${viewMode === "list" ? "flex flex-col sm:flex-row gap-4 p-4 items-center" : ""}`}
            >
              {/* Media Container Box */}
              <div
                className={`relative overflow-hidden bg-gray-900 ${viewMode === "list" ? "w-full sm:w-48 h-44 sm:h-28 rounded-xl" : "w-full aspect-[16/10]"}`}
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                />
                <span
                  className={`absolute top-3 left-3 text-[11px] font-semibold px-2 py-1 rounded-md ${movie.status === "Watched" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-amber-500/20 text-amber-400 border border-amber-500/30"}`}
                >
                  {movie.status}
                </span>
                <button
                  onClick={() => handleToggleLike(movie.id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/40 text-white flex items-center justify-center"
                >
                  {movie.liked ? (
                    <FaHeart className="h-4 w-4 text-[#E11D48]" />
                  ) : (
                    <FaRegHeart className="h-4 w-4 text-gray-300" />
                  )}
                </button>
              </div>

              {/* Data Content Properties */}
              <div className="p-5 flex-1 w-full">
                <h3 className="text-lg font-semibold text-white group-hover:text-[#E11D48] transition-colors line-clamp-1">
                  {movie.title}
                </h3>

                <div className="flex items-center gap-2 text-xs text-gray-400 mt-2">
                  <span>{movie.year}</span>
                  <span>•</span>
                  <span>{movie.duration}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1 text-amber-400 font-medium">
                    <FaStar className="h-3.5 w-3.5 text-amber-400" />
                    <span>{movie.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="mt-3">
                  <span className="bg-[#1E2638] text-gray-400 text-xs px-2.5 py-1 rounded-lg border border-gray-800">
                    {movie.genre}
                  </span>
                </div>

                {/* Operations Control Actions Panel */}
                <div className="flex items-center justify-between mt-5 pt-3 border-t border-gray-800/60">
                  <button
                    onClick={() => handleToggleWatched(movie.id)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                      movie.status === "Watched"
                        ? "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30"
                        : "bg-[#1E2638] text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    <FiCheck className="h-3.5 w-3.5" />{" "}
                    {movie.status === "Watched" ? "Watched" : "Mark Watched"}
                  </button>

                  <button
                    onClick={() => handleDeleteMovie(movie.id)}
                    className="text-gray-500 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-500/10 transition-all"
                  >
                    <FiTrash2 className="h-4 w-4" />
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
