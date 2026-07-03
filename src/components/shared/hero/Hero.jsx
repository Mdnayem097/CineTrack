import { FaPlay } from "react-icons/fa";
import { FiPlusCircle } from "react-icons/fi";
import heroImage from "../../../assets/Banner.png";

const Hero = () => {
  return (
    <section className="bg-[#020617] text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">

        <div className="grid lg:grid-cols-2 items-center gap-14">

          {/* Left */}
          <div>

            <span className="bg-red-500/20 text-red-400 px-4 py-2 rounded-full text-sm font-semibold">
              🎬 Unlimited Movie Collection
            </span>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mt-6">
              Discover
              <span className="text-red-500"> Amazing </span>
              Movies.
            </h1>

            <p className="text-slate-400 text-lg mt-6 leading-8 max-w-xl">
              Track your favorite movies, build your watchlist,
              rate films, and discover trending releases —
              all in one beautiful place.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <button className="bg-red-500 hover:bg-red-600 transition px-8 py-4 rounded-xl font-semibold flex items-center gap-3">
                <FaPlay />
                Explore Movies
              </button>

              <button className="border border-slate-700 hover:border-red-500 hover:text-red-500 transition px-8 py-4 rounded-xl font-semibold flex items-center gap-3">
                <FiPlusCircle />
                Add Movie
              </button>

            </div>

          </div>

          {/* Right */}
          <div className="relative flex justify-center">

            <div className="absolute w-80 h-80 bg-red-500 blur-[120px] opacity-20 rounded-full"></div>

            <img
              src={heroImage}
              alt="Hero Movie"
              className="relative w-full max-w-md drop-shadow-[0_20px_80px_rgba(239,68,68,.4)]"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;