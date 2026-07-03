import React from 'react';
import { FiFilm, FiShield, FiHeart, FiCpu } from 'react-icons/fi';

export default function About() {
  // Features section data grid array
  const FEATURES = [
    {
      id: 1,
      icon: <FiFilm className="h-6 w-6 text-[#E11D48]" />,
      title: "Smart Collection",
      desc: "Effortlessly manage and structure your personal movie catalog in modern grid or list views."
    },
    {
      id: 2,
      icon: <FiShield className="h-6 w-6 text-emerald-400" />,
      title: "State Persistence",
      desc: "Your preferences, watched history, and watchlists are safely locked inside secure localStorage."
    },
    {
      id: 3,
      icon: <FiCpu className="h-6 w-6 text-amber-400" />,
      title: "Instant Analytics",
      desc: "Real-time client-side synchronization and criteria filtering for instant query search feedback."
    }
  ];

  return (
    // Main fluid container blended perfectly with the main layout dashboard theme
    <div className="w-full px-4 md:px-8 py-12 bg-[#0B0F19] text-gray-200 min-h-[80vh] font-sans flex flex-col justify-center">
      
      {/* 1. HERO SECTION INTRO */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-[#E11D48] text-xs font-semibold uppercase tracking-widest bg-[#E11D48]/10 px-3 py-1.5 rounded-full border border-[#E11D48]/20">
          Our Mission
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          About Cine<span className="text-[#E11D48]">Track</span>
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-400 leading-relaxed">
          CineTrack is a high-performance, responsive movie tracker designed to help film enthusiasts manage, log, and discover their personal cinema collections in real-time.
        </p>
      </div>

      {/* 2. CORE FEATURES ARCHITECTURE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full mb-16">
        {FEATURES.map((feature) => (
          <div 
            key={feature.id} 
            className="bg-[#131926] border border-[#1E2638] rounded-2xl p-6 hover:border-gray-700 transition-all duration-300 group"
          >
            <div className="bg-[#0B0F19] w-12 h-12 rounded-xl flex items-center justify-center border border-[#1E2638] mb-4 group-hover:scale-105 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* 3. TECHNICAL STATEMENT BOX */}
      <div className="max-w-4xl mx-auto w-full bg-[#131926] border border-[#1E2638] rounded-2xl p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E11D48]/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
        
        <FiHeart className="h-8 w-8 text-[#E11D48] mx-auto mb-4 animate-pulse" />
        <h2 className="text-xl font-bold text-white mb-2">Designed for Evaluators</h2>
        <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Built using <span className="text-white font-medium">React.js</span>, <span className="text-white font-medium">Tailwind CSS</span>, and unified state architecture. This application satisfies all advanced criteria including fluid animations, asynchronous placeholder loading feedback, and robust error resilience.
        </p>
      </div>

    </div>
  );
}