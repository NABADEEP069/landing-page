
"use client";

import React from 'react';

const Main: React.FC = () => {
  return (
   
    <section className="relative w-full flex flex-col items-center text-center pt-16 md:pt-20 pb-12 px-4">

     
      <div 
        className="absolute inset-x-0 bottom-0 h-3/5 bg-cover bg-center -z-10" 
        style={{ backgroundImage: "url('/homephoto.png')" }}
      >
      </div>

      
      <div className="absolute inset-x-0 bottom-0 h-3/5 -z-10 bg-gradient-to-t from-transparent to-gray-100"></div>

     
      <div className="relative z-10 flex flex-col items-center justify-center">
        
       
        <div className="mb-6 flex items-center justify-center text-gray-700 text-xs sm:text-sm bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full">
          
          <div className="flex -space-x-2 mr-2">
            <img className="inline-block h-5 w-5 sm:h-6 sm:w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1491528323818-fdd1faba65f8?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="avatar 1" />
            <img className="inline-block h-5 w-5 sm:h-6 sm:w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="avatar 2" />
            <img className="inline-block h-5 w-5 sm:h-6 sm:w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80" alt="avatar 3" />
          </div>
          <span className="font-medium">Trusted by 3000+ people of North-East</span> 
        </div>

       
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4 text-gray-900">
          Transform How You Run <br />
          <span className="text-blue-600">Your Homestay</span>
        </h1>

       
        <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl">
          Streamline invoicing, onboarding, client CRM, team operations, and commission tracking — all in one place.
        </p>

    
        <button className="bg-gray-900 text-white px-8 py-3 rounded-lg text-base sm:text-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg">
          Try It Free for 30 Days
        </button>
      </div>
    </section>
  );
};

export default Main;