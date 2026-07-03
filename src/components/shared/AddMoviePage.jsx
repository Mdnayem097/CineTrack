import React from "react";
import { useNavigate } from "react-router-dom";
import AddMovieForm from "./AddMovieForm";

export default function AddMoviePage() {
  const navigate = useNavigate();

  // Handler to sync data and safely redirect
  const handleAddMovie = (newMovie) => {
    const savedMovies = localStorage.getItem("cinetrack_movies");
    const currentMovies = savedMovies ? JSON.parse(savedMovies) : [];
    const filteredCurrent = currentMovies.filter((m) => m.id !== newMovie.id);
    const updatedMovies = [newMovie, ...filteredCurrent];

    localStorage.setItem("cinetrack_movies", JSON.stringify(updatedMovies));
    navigate("/");
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 bg-[#0B0F19] text-gray-200 min-h-[85vh] font-sans">
      {/* Dynamic Navigation Fallback Link */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/")}
          className="text-xs font-semibold text-gray-400 hover:text-[#E11D48] transition-colors cursor-pointer"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Integrated Structured Form View */}
      <AddMovieForm onAddMovie={handleAddMovie} />
    </div>
  );
}
