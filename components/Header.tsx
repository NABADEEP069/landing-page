
"use client"; 

import React, { useState } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
    \
      <header className="sticky top-4 z-50 max-w-6xl mx-auto w-[95%]">
        
        <nav className="flex items-center justify-between bg-white/70 backdrop-blur-md p-4 rounded-xl shadow-md">
         
          <div className="text-xl font-bold text-gray-800">HOMESTAY</div>

         
          <div className="hidden md:flex space-x-8 text-gray-600">
            <a href="#" className="hover:text-gray-900">Features</a>
            <a href="#" className="hover:text-gray-900">Benefits</a>
            <a href="#" className="hover:text-gray-900">Pricing</a>
            <a href="#" className="hover:text-gray-900">About</a>
          </div>

          
          <button className="hidden md:block bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-700 transition-colors">
            Get Started
          </button>

         
          <button 
            className="md:hidden p-2 rounded-md text-gray-800 hover:bg-gray-100/50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} 
              />
            </svg>
          </button>
        </nav>
      </header>

      
      {isMobileMenuOpen && (
        <div className="md:hidden sticky top-20 z-40 w-[95%] mx-auto p-4 bg-white/90 backdrop-blur-md rounded-xl shadow-lg mt-2">
          <div className="flex flex-col space-y-4">
            <a href="#" className="text-gray-800 hover:text-blue-600 p-2 text-center font-medium">Features</a>
            <a href="#" className="text-gray-800 hover:text-blue-600 p-2 text-center font-medium">Benefits</a>
            <a href="#" className="text-gray-800 hover:text-blue-600 p-2 text-center font-medium">Pricing</a>
            <a href="#" className="text-gray-800 hover:text-blue-600 p-2 text-center font-medium">About</a>
            <button className="bg-gray-800 text-white px-5 py-3 rounded-lg hover:bg-gray-700 transition-colors w-full font-semibold">
              Get Started
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;