import React from 'react';
import { AcademicCapIcon, ShareIcon, ArrowDownTrayIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="relative text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/library/1600/900"
          alt="Educational background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-blue-950/80 mix-blend-multiply"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <AcademicCapIcon className="h-8 w-8 text-white" />
            <span className="text-xl font-bold tracking-wider">ELC</span>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors">
            <ShareIcon className="h-5 w-5" />
            <span>Share App</span>
          </button>
        </div>
        
        <div className="text-center py-20 md:py-28">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-shadow-lg">
            Emphiglos Learning Center
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-blue-100/90">
            ELC
          </p>
          <div className="mt-10">
            <button className="flex items-center mx-auto space-x-3 px-8 py-4 bg-white text-blue-800 rounded-full text-lg font-semibold shadow-lg hover:bg-blue-50 transition-transform hover:scale-105 transform">
              <ArrowDownTrayIcon className="h-6 w-6" />
              <span>Install App</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;