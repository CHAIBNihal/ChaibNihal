"use client"
import { stack } from '@/app/constants/constante'
import Image from 'next/image';
import React from 'react'

const MyStack = () => {
  // Dupliquer les éléments pour un défilement infini fluide
  const duplicatedStack = [...stack, ...stack, ...stack];

  return (
    <div className="z-50 bg-black py-6 overflow-hidden relative mb-4">
      <h1 className="text-neutral-200 text-center text-2xl md:text-3xl font-semibold mb-8">
        Passionate about New Technologies as a <span className='bg-linear-to-r from-green-900 via-green-900 to-neutral-700 bg-clip-text text-transparent'>Full Stack Developer</span>
      </h1>
      
      {/* Conteneur avec masque de dégradé */}
      <div className="relative ">
        {/* Masque de dégradé à gauche */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-32 bg-linear-to-r from-black to-transparent z-10"></div>
        
        {/* Masque de dégradé à droite */}
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 bg-linear-to-l from-black to-transparent z-10"></div>
        
        {/* Bande qui défile */}
        <div className="flex  mt-20 animate-infinite-scroll">
          {duplicatedStack.map((item, index) => {
            return (
              <div 
                key={`${item.id}-${index}`} 
                className="shrink-0 mx-3 bg-neutral-900/40 backdrop-blur-lg rounded-xl px-4 py-3 flex items-center gap-3 border border-neutral-800/50 hover:border-neutral-700/70 transition-all duration-300 hover:scale-105 hover:bg-neutral-800/50 group"
              >
                <div className="relative w-8 h-8">
                  <Image 
                 
                    alt={item.name} 
                    src={item.logo}
                    fill
                    className="object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="text-neutral-300 text-sm font-medium whitespace-nowrap group-hover:text-neutral-200 transition-colors">
                  {item.name}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style >{`
        @keyframes infinite-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 3));
          }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
          display: flex;
          width: max-content;
        }
        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

export default MyStack;