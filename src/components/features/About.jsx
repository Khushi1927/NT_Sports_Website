import React from 'react';
// Replace with your actual image paths in src/assets/images/
import eliteCoachingImg from '../../assets/images/mentor.png'; 
import academyFacilityImg from '../../assets/images/NT_sports_logo.webp'; 

const About = () => {
  return (
    <section id="about" className="w-full py-20 px-4 md:px-8 bg-gray-100 flex flex-col justify-center items-center space-y-12">
      
      {/* 1. Main Banner Card */}
      <div className="max-w-6xl w-full bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-gray-200/80 flex flex-col md:flex-row items-stretch gap-8 md:gap-12">
        
        {/* Left Image Section - Fixed Height issue */}
        <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-md shrink-0 bg-gray-50 flex items-center justify-center">
          <img 
            src={eliteCoachingImg} 
            alt="Elite Cricket Coaching at NT Sports" 
            className="w-full h-full max-h-[420px] object-cover object-top hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right Content Section */}
        <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4">
          <span className="text-emerald-600 font-bold text-xs md:text-sm uppercase tracking-widest">
            Welcome to NT Sports Academy
          </span>

          <h2 className="text-2xl md:text-4xl font-extrabold text-[#031b38] uppercase tracking-wider">
            Building Future Cricket Champions
          </h2>
          
          <p className="text-gray-700 text-sm md:text-base leading-relaxed font-normal">
            NT Sports Academy is dedicated to nurturing young talent and transforming passionate players into professional athletes. With specialized training modules, personal mentorship, and modern practice nets, we prepare cricketers to excel in high-pressure match scenarios.
          </p>

          <p className="text-gray-600 text-xs md:text-sm leading-relaxed hidden sm:block">
            Our holistic framework balances technical biomechanics, fitness conditioning, tactical match strategy, and mental resilience under certified coaches.
          </p>

          {/* Highlights List */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs md:text-sm font-semibold text-[#031b38]">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>BCCI Certified Mentors</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Video Performance Analysis</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Turf & Astro Turf Pitches</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Fitness & Rehab Support</span>
            </div>
          </div>
        </div>

      </div>

      {/* 2. Secondary Info & Stats Grid */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Stat 1 */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200/60 text-center flex flex-col items-center justify-center space-y-2 hover:-translate-y-1 transition-transform duration-300">
          <h3 className="text-3xl md:text-4xl font-black text-emerald-600">10+</h3>
          <p className="text-[#031b38] font-bold text-sm uppercase tracking-wider">Years of Excellence</p>
          <p className="text-gray-500 text-xs">Delivering top-tier athletic guidance and proven results.</p>
        </div>

        {/* Stat 2 */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200/60 text-center flex flex-col items-center justify-center space-y-2 hover:-translate-y-1 transition-transform duration-300">
          <h3 className="text-3xl md:text-4xl font-black text-[#031b38]">500+</h3>
          <p className="text-[#031b38] font-bold text-sm uppercase tracking-wider">Trained Athletes</p>
          <p className="text-gray-500 text-xs">Players selected in district, state, and club tournaments.</p>
        </div>

        {/* Stat 3 */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200/60 text-center flex flex-col items-center justify-center space-y-2 hover:-translate-y-1 transition-transform duration-300">
          <h3 className="text-3xl md:text-4xl font-black text-emerald-600">100%</h3>
          <p className="text-[#031b38] font-bold text-sm uppercase tracking-wider">Dedicated Mentorship</p>
          <p className="text-gray-500 text-xs">Tailored feedback and continuous progress tracking.</p>
        </div>

      </div>

    </section>
  );
};

export default About;