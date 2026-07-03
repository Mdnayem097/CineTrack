import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0B0F19] border-t border-[#1E2638] pt-8 pb-2 px-2 w-full text-gray-500">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs md:text-sm">
        {/* Left Side: Brand & Copyright */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-300 tracking-wide">
            Cine<span className="text-[#E11D48]">Track</span>
          </span>
          <span className="text-gray-700">•</span>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        {/* Right Side: Meta Info & Status Links */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-gray-500">
          <span className="text-[#1E2638] hidden sm:inline">|</span>
          <span className="text-gray-400 font-medium">
            React.js Frontend Assignment
          </span>
          <span className="text-gray-700 hidden sm:inline">•</span>
          <div className="flex gap-4">
            <a
              href="#all"
              onClick={() => setActiveTab("All")}
              className="hover:text-[#E11D48] transition-colors duration-200"
            >
              Dashboard
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-300 transition-colors duration-200"
            >
              Repository
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;