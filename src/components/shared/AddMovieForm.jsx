import React, { useState } from "react";
import { FiPlus, FiAlertCircle } from "react-icons/fi";

export default function AddMovieForm({ onAddMovie }) {
  // Input fields states tracking
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [duration, setDuration] = useState("");
  const [rating, setRating] = useState("");
  const [genre, setGenre] = useState("Sci-Fi");
  const [image, setImage] = useState("");

  // Dynamic validation error state dictionary
  const [errors, setErrors] = useState({});

  // Client-side input validation engine
  const validateForm = () => {
    const newErrors = {};
    const currentYear = new Date().getFullYear();

    if (!title.trim()) newErrors.title = "Movie title is required.";

    if (!year) {
      newErrors.year = "Release year is required.";
    } else if (parseInt(year) < 1888 || parseInt(year) > currentYear + 5) {
      newErrors.year = `Enter a valid year (1888 - ${currentYear + 5}).`;
    }

    if (!duration.trim()) {
      newErrors.duration = "Duration is required (e.g., 2h 30m).";
    } else if (
      !/^\d+h\s\d+m$/.test(duration.trim()) &&
      !/^\d+h$/.test(duration.trim())
    ) {
      newErrors.duration = "Format must be '2h 30m' or '2h'.";
    }

    if (!rating) {
      newErrors.rating = "Rating is required.";
    } else if (parseFloat(rating) < 0 || parseFloat(rating) > 10) {
      newErrors.rating = "Rating must be between 0.0 and 10.0.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Build the structural verified movie object
    const newMovie = {
      // Date.now() এর সাথে একটি র‍্যান্ডম নাম্বার যোগ করুন যাতে আইডি কখনোই এক না হয়
      id: Date.now() + Math.floor(Math.random() * 1000),
      title: title.trim(),
      year: parseInt(year),
      duration: duration.trim(),
      rating: parseFloat(rating),
      status: "Unwatched",
      liked: false,
      genre,
      image:
        image.trim() ||
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80",
    };

    if (typeof onAddMovie === "function") {
      onAddMovie(newMovie);
    } else {
      console.error("ভুল: AddMovieForm-এ 'onAddMovie' প্রপ্সটি পাঠানো হয়নি।");
    }

    onAddMovie(newMovie);
  };

  return (
    <div className="bg-[#131926] border border-[#1E2638] rounded-2xl p-6 w-full shadow-2xl">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <FiPlus className="text-[#E11D48]" /> Add New Movie Entry
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        {/* Title Input Grid Line */}
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5 tracking-wider">
            Movie Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Interstellar"
            className={`w-full bg-[#0B0F19] border ${errors.title ? "border-red-500" : "border-[#1E2638]"} rounded-xl py-2.5 px-4 text-sm text-gray-200 focus:outline-none focus:border-[#E11D48] transition-colors`}
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <FiAlertCircle /> {errors.title}
            </p>
          )}
        </div>

        {/* Year Input Entry */}
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5 tracking-wider">
            Release Year *
          </label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="e.g., 2014"
            className={`w-full bg-[#0B0F19] border ${errors.year ? "border-red-500" : "border-[#1E2638]"} rounded-xl py-2.5 px-4 text-sm text-gray-200 focus:outline-none focus:border-[#E11D48] transition-colors`}
          />
          {errors.year && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <FiAlertCircle /> {errors.year}
            </p>
          )}
        </div>

        {/* Duration Input Entry */}
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5 tracking-wider">
            Duration *
          </label>
          <input
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="e.g., 2h 49m"
            className={`w-full bg-[#0B0F19] border ${errors.duration ? "border-red-500" : "border-[#1E2638]"} rounded-xl py-2.5 px-4 text-sm text-gray-200 focus:outline-none focus:border-[#E11D48] transition-colors`}
          />
          {errors.duration && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <FiAlertCircle /> {errors.duration}
            </p>
          )}
        </div>

        {/* Rating Input Entry */}
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5 tracking-wider">
            Rating (0.0 - 10.0) *
          </label>
          <input
            type="number"
            step="0.1"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            placeholder="e.g., 8.6"
            className={`w-full bg-[#0B0F19] border ${errors.rating ? "border-red-500" : "border-[#1E2638]"} rounded-xl py-2.5 px-4 text-sm text-gray-200 focus:outline-none focus:border-[#E11D48] transition-colors`}
          />
          {errors.rating && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <FiAlertCircle /> {errors.rating}
            </p>
          )}
        </div>

        {/* Genre Option Selector */}
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5 tracking-wider">
            Genre
          </label>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="w-full bg-[#0B0F19] border border-[#1E2638] rounded-xl py-2.5 px-4 text-sm text-gray-200 focus:outline-none focus:border-[#E11D48] transition-colors"
          >
            {[
              "Sci-Fi",
              "Action",
              "Drama",
              "Crime",
              "Animation",
              "Horror",
              "Comedy",
            ].map((g) => (
              <option key={g} value={g} className="bg-[#0B0F19]">
                {g}
              </option>
            ))}
          </select>
        </div>

        {/* Image Input Line Entry */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5 tracking-wider">
            Poster Image URL (Optional)
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="w-full bg-[#0B0F19] border border-[#1E2638] rounded-xl py-2.5 px-4 text-sm text-gray-200 focus:outline-none focus:border-[#E11D48] transition-colors"
          />
        </div>

        {/* Submit Execution Action Trigger Button */}
        <div className="md:col-span-3 flex justify-end mt-4">
          <button
            type="submit"
            className="bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg active:scale-95 cursor-pointer"
          >
            <FiPlus className="h-4 w-4" /> Add Movie
          </button>
        </div>
      </form>
    </div>
  );
}
