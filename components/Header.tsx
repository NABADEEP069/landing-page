"use client";

import React, { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
        <nav className="flex items-center justify-between bg-white/70 backdrop-blur-md p-4 rounded-xl shadow-md">
          
          <div className="text-xl font-bold text-gray-800">theannexehomestay</div>

          
          <div className="hidden md:flex space-x-8 text-gray-600">
            <a href="#" className="hover:text-gray-900">
              Features
            </a>
            <a href="#" className="hover:text-gray-900">
              Benefits
            </a>
            <a href="#" className="hover:text-gray-900">
              Pricing
            </a>
            <a href="#" className="hover:text-gray-900">
              About
            </a>
          </div>

         
          

          
          <button
            className="md:hidden p-0.5 rounded-md text-gray-800 hover:bg-gray-100/50"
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
                d={
                  isMobileMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16m-7 6h7"
                }
              />
            </svg>
          </button>
        </nav>
      </header>

     
      {isMobileMenuOpen && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-6xl p-4 bg-white/90 backdrop-blur-md rounded-xl shadow-lg">
          <div className="flex flex-col space-y-4">
            <a className="text-gray-800 hover:text-blue-600 p-2 text-center font-medium" href="#">
              Features
            </a>
            <a className="text-gray-800 hover:text-blue-600 p-2 text-center font-medium" href="#">
              Benefits
            </a>
            <a className="text-gray-800 hover:text-blue-600 p-2 text-center font-medium" href="#">
              Pricing
            </a>
            <a className="text-gray-800 hover:text-blue-600 p-2 text-center font-medium" href="#">
              About
            </a>
           
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
