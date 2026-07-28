import React from 'react';
import bannerImage from '../../assets/images/Banner.webp'; // Adjust the path as necessary

const Banner = () => {
  return (
    <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden">
      
      {/* 1. Background Image Layer */}
      <img 
        src={bannerImage} 
        alt="Banner Background" 
        className="absolute inset-0 w-full h-full object-cover object-center z-0" 
      />

      {/* 2. Transparent Gradient Overlay Layer */}
      {/* Reduced from black/20 to black/10 for more image visibility, 
          and adjusted from/via/to colors to include alpha (transparency) values */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#031b38e6] via-[#052d4cbf] to-[#0d6e3fbf] bg-black/5 pointer-events-none" />

      {/* 3. Main Centered Content Layer */}
      {/* We increase z-index (z-20) to ensure text is clearly above the image and gradient */}
      <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center justify-center space-y-6 px-6 py-20">
        
        {/* Subtitle Badge */}
        <span className="inline-block bg-emerald-500/20 text-emerald-300 text-xs md:text-sm font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full border border-emerald-500/30 shadow-md">
          Welcome to NT Sports Academy
        </span>

        {/* Main Heading */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight drop-shadow-lg">
          Unleash Your Athletic Potential With <span className="text-emerald-400">NT Sports</span>
        </h1>

        {/* Description Paragraph */}
        <p className="text-gray-100 text-sm md:text-base lg:text-lg max-w-2xl leading-relaxed drop-shadow-md">
          Empowering future champions through world-class training programs, expert coaching, and top-tier facilities designed to bring out your absolute best.
        </p>

      </div>
    </section>
  );
};

export default Banner;