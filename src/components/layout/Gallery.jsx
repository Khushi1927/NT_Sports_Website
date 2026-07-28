import React, { useState } from 'react';

const galleryData = [
  {
    id: 1,
    title: 'Net Practice Sessions',
    category: 'nets',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
    description: 'High-intensity net drills under expert supervision.',
  },
  {
    id: 2,
    title: 'Match Day Experience',
    category: 'matches',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800',
    description: 'Competitive tournament matches for real pressure handling.',
  },
  {
    id: 3,
    title: 'Biomechanics & Fitness',
    category: 'fitness',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=800',
    description: 'Conditioning and strength training specifically for cricketers.',
  },
  {
    id: 4,
    title: 'One-on-One Mentorship',
    category: 'coaching',
    image: 'https://images.unsplash.com/photo-1593766788306-28561086694e?auto=format&fit=crop&q=80&w=800',
    description: 'Personalized batting & bowling technique correction.',
  },
  {
    id: 5,
    title: 'Astro & Turf Pitches',
    category: 'nets',
    image: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&q=80&w=800',
    description: 'World-class pitch quality for all weather practice.',
  },
  {
    id: 6,
    title: 'Team Tactical Sessions',
    category: 'matches',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
    description: 'Video analysis and match strategy planning.',
  },
];

const categories = [
  { label: 'All Action', value: 'all' },
  { label: 'Net Practice', value: 'nets' },
  { label: 'Matches', value: 'matches' },
  { label: 'Fitness', value: 'fitness' },
  { label: 'Coaching', value: 'coaching' },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems = activeFilter === 'all'
    ? galleryData
    : galleryData.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="w-full py-20 px-4 md:px-8 bg-gray-50 flex flex-col items-center">
      <div className="max-w-6xl w-full flex flex-col items-center space-y-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="text-emerald-600 font-bold text-xs md:text-sm uppercase tracking-widest">
            Life at NT Sports
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#031b38] uppercase tracking-wider">
            Academy Gallery
          </h2>
          <p className="text-gray-600 max-w-2xl text-sm md:text-base">
            Take a look inside our world-class facilities, training routines, match action, and player development programs.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 border ${
                activeFilter === cat.value
                  ? 'bg-[#031b38] text-white border-[#031b38] shadow-lg scale-105'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-emerald-500 hover:text-emerald-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="group relative h-72 rounded-2xl overflow-hidden shadow-md border border-gray-200/60 bg-gray-900 cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 group-hover:opacity-40 transition-all duration-500"
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h3 className="text-xl font-extrabold tracking-wide mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-xs line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;