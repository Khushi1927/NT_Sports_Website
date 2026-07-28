import React from 'react';

const FeatureCard = ({ imageSrc, title, altText }) => {
  return (
    <div className="group relative cursor-pointer transition-transform duration-300 hover:-translate-y-2">
      {/* Outer Curved Border with Gradient */}
      <div className="w-64 h-64 md:w-72 md:h-72 p-1.5 rounded-3xl bg-gradient-to-tr from-[#031b38] via-[#052d4c] to-[#0d6e3f] shadow-xl">
        
        {/* Inner White Container */}
        <div className="w-full h-full bg-white rounded-[22px] flex flex-col items-center justify-center p-6 space-y-4">
          
          {/* Image Container */}
          <div className="h-24 w-24 flex items-center justify-center">
            <img 
              src={imageSrc} 
              alt={altText || title} 
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Title Text */}
          <h3 className="text-[#031b38] font-extrabold text-xl md:text-2xl text-center uppercase tracking-wider leading-tight">
            {title}
          </h3>

        </div>
      </div>
    </div>
  );
};

export default FeatureCard;