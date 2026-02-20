import React from 'react';

const BRANDS = [
  "PORSCHE", "FERRARI", "LAMBORGHINI", "MERCEDES-AMG", 
  "ROLLS-ROYCE", "BENTLEY", "ASTON MARTIN", "MCLAREN",
  "BUGATTI", "LAND ROVER"
];

const Brands: React.FC = () => {
  return (
    <section className="py-12 bg-sp-obsidian border-y border-white/5 overflow-hidden relative">
      <div className="absolute inset-0 bg-tech-grid opacity-5 pointer-events-none"></div>
      
      <div className="flex overflow-hidden group">
        <div className="flex animate-loop-scroll whitespace-nowrap group-hover:paused">
          {/* Double the list for seamless loop */}
          {[...BRANDS, ...BRANDS, ...BRANDS].map((brand, index) => (
            <div key={index} className="mx-8 md:mx-16 flex items-center gap-4 opacity-40 hover:opacity-100 transition-opacity duration-300">
               <div className="w-2 h-2 bg-sp-accent rotate-45"></div>
               <span className="font-display text-4xl md:text-6xl text-transparent text-stroke-white hover:text-white hover:text-stroke-none transition-all duration-300">
                 {brand}
               </span>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        .text-stroke-white {
            -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
        }
        .hover\\:text-stroke-none:hover {
            -webkit-text-stroke: 0px;
        }
        @keyframes loop-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-100%); }
        }
        .animate-loop-scroll {
            animation: loop-scroll 40s linear infinite;
        }
        .group-hover\\:paused:hover {
            animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Brands;