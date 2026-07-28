import React from 'react';
import logo from '../../assets/images/NT_sports_logo.webp';


const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-[#031b38] via-[#052d4c] to-[#0d6e3f] text-white pt-12 pb-6 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
        
        {/* Column 1: Brand & Intro */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-3">
            {/* Replace src with your actual logo image path */}
            <img 
              src={logo} 
              alt="NT Sports Logo" 
              className="h-10 w-auto object-contain" 
            />
            <div className="flex flex-col text-white font-extrabold uppercase tracking-wider text-sm leading-tight">
              <span>NT</span>
              <span>Sports</span>
            </div>
          </div>
          <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
            Empowering future athletic legends through professional coaching, modern facilities, and dedicated mentorship.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-emerald-400 font-bold text-sm uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="flex flex-col space-y-2 text-xs md:text-sm text-gray-200">
            <li>
              <a href="#home" className="hover:text-emerald-300 transition-colors duration-200">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-emerald-300 transition-colors duration-200">
                About Us
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-emerald-300 transition-colors duration-200">
                Gallery
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-emerald-300 transition-colors duration-200">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-emerald-400 font-bold text-sm uppercase tracking-wider">
            Get In Touch
          </h3>
          <div className="flex flex-col space-y-2 text-xs md:text-sm text-gray-200">
            <p className="flex items-start gap-2">
              <span className="font-semibold text-emerald-300 uppercase">Address:</span>
              <span>123 Sports Complex Way, Main Stadium Area, City, India</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="font-semibold text-emerald-300 uppercase">Phone:</span>
              <a href="tel:+919876543210" className="hover:text-emerald-300 transition-colors">
                +91 98765 43210
              </a>
            </p>
            <p className="flex items-center gap-2">
              <span className="font-semibold text-emerald-300 uppercase">Website:</span>
              <a 
                href="https://www.ntsports.com" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-emerald-300 transition-colors"
              >
                www.ntsports.com
              </a>
            </p>
          </div>
        </div>

        {/* Column 4: Social Media Details */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-emerald-400 font-bold text-sm uppercase tracking-wider">
            Follow Us
          </h3>
          <p className="text-gray-300 text-xs leading-relaxed">
            Stay connected with our latest updates, match highlights, and training schedules.
          </p>
          
          <div className="flex flex-col space-y-2 pt-1">
            {/* Instagram Link Button */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg px-3 py-2 text-xs font-medium text-white transition-all duration-200"
            >
              <span className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-[10px] font-black px-1.5 py-0.5 rounded text-white uppercase">
                IG
              </span>
              <span>@ntsports_official</span>
            </a>

            {/* Facebook Link Button */}
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg px-3 py-2 text-xs font-medium text-white transition-all duration-200"
            >
              <span className="bg-blue-600 text-[10px] font-black px-1.5 py-0.5 rounded text-white uppercase">
                FB
              </span>
              <span>/NTSportsAcademy</span>
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-300 gap-3">
        <p>© {new Date().getFullYear()} NT Sports Academy. All rights reserved.</p>
        <p className="text-gray-400">Designed for Excellence in Sports</p>
      </div>
    </footer>
  );
};

export default Footer;