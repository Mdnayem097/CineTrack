import { FaPlay } from "react-icons/fa";
import { FiPlusCircle } from "react-icons/fi";
import heroImage from "../../../assets/Banner.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="bg-[#020617] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-28">
        {/* Changed layout to flex-col-reverse for small screens so the image moves to the top */}
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center gap-14">
          
          {/* Left Side (Text & Buttons) */}
          <div className="w-full">
            <span className="bg-red-500/20 text-red-400 px-4 py-2 rounded-full text-sm font-semibold">
              🎬 Unlimited Movie Collection
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mt-6">
              Discover
              <span className="text-red-500"> Amazing </span>
              Movies.
            </h1>

            <p className="text-slate-400 text-base sm:text-lg mt-6 leading-8 max-w-xl">
              Track your favorite movies, build your watchlist, rate films, and
              discover trending releases — all in one beautiful place.
            </p>

            <div className="flex flex-wrap gap-4 sm:gap-5 mt-10">
              <Link to="/movies" className="w-full sm:w-auto">
                <button className="w-full justify-center bg-red-500 hover:bg-red-600 transition px-8 py-4 rounded-xl font-semibold flex items-center gap-3">
                  <FaPlay />
                  Explore Movies
                </button>
              </Link>

              <Link to="/add-movie" className="w-full sm:w-auto">
                <button className="w-full justify-center border border-slate-700 hover:border-red-500 hover:text-red-500 transition px-8 py-4 rounded-xl font-semibold flex items-center gap-3">
                  <FiPlusCircle />
                  Add Movie
                </button>
              </Link>
            </div>
          </div>

          {/* Right Side (Image Section - Displays on top for mobile views) */}
          <div className="relative flex justify-center w-full mb-6 lg:mb-0">
            {/* 3D Oval/Egg shaped background glow effect with 60% height */}
            <div className="absolute bg-red-500 blur-[130px] opacity-30 rounded-[50%_50%_50%_50%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

            <img
              src={heroImage}
              alt="Hero Movie"
              className="relative w-full max-w-xs sm:max-w-md drop-shadow-[0_20px_80px_rgba(239,68,68,.4)] object-contain z-10"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;