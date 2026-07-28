import React from 'react';
import FeatureCard from '../layout/FeatureCard';

// Import your custom images from assets
import playerHubImg from '../../assets/images/NT_sports_logo.webp'; // Replace with the actual path to your image
import matchCenterImg from '../../assets/images/NT_sports_logo.webp';
import trainerProgramsImg from '../../assets/images/NT_sports_logo.webp';

const FeaturesSection = () => {
  const cardData = [
    {
      id: 1,
      title: 'Player Hub',
      imageSrc: playerHubImg,
      altText: 'Player Hub Image',
    },
    {
      id: 2,
      title: 'Match Center',
      imageSrc: matchCenterImg,
      altText: 'Match Center Image',
    },
    {
      id: 3,
      title: 'Trainer Programs',
      imageSrc: trainerProgramsImg,
      altText: 'Trainer Programs Image',
    },
  ];

  return (
    <section className="w-full py-16 px-6 bg-gray-50 flex flex-col items-center justify-center space-y-10">
      
      {/* Top Decorative Line */}
      <div className="flex items-center justify-center w-full max-w-md space-x-3">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-600 to-emerald-800" />
        <div className="w-4 h-4 rounded-full bg-red-600 shrink-0 shadow-sm border border-white" />
        <div className="h-[2px] w-full bg-gradient-to-l from-transparent via-emerald-600 to-emerald-800" />
      </div>

      {/* Cards Grid Container */}
      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-10">
        {cardData.map((card) => (
          <FeatureCard 
            key={card.id} 
            imageSrc={card.imageSrc} 
            title={card.title} 
            altText={card.altText} 
          />
        ))}
      </div>

      {/* Bottom Decorative Line */}
      <div className="flex items-center justify-center w-full max-w-md space-x-3">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-600 to-emerald-800" />
        <div className="w-4 h-4 rounded-full bg-red-600 shrink-0 shadow-sm border border-white" />
        <div className="h-[2px] w-full bg-gradient-to-l from-transparent via-emerald-600 to-emerald-800" />
      </div>

    </section>
  );
};

export default FeaturesSection;