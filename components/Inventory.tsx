import React, { useState, useEffect, useRef } from 'react';
import { CARS } from '../constants';
import { CarType } from '../types';
import SpotlightCard from './ui/SpotlightCard';
import { Search, Gauge, Zap, Settings } from 'lucide-react';

const Inventory: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CarType>(CarType.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredCars = CARS.filter(car => {
    const matchesType = activeFilter === CarType.ALL || car.type === activeFilter;
    const matchesSearch = car.make.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          car.model.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  useEffect(() => {
    // Heavy Snap Animation
    if (gridRef.current) {
      // @ts-ignore
      window.gsap.fromTo(gridRef.current.children, 
        { y: 100, opacity: 0, scale: 0.95 },
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          duration: 0.6, 
          stagger: 0.05,
          ease: "power4.out",
          overwrite: 'auto'
        }
      );
    }
  }, [activeFilter, searchQuery]);

  return (
    <section id="inventory" className="py-24 bg-sp-obsidian relative min-h-screen">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Control Panel Header */}
        <div className="mb-16 border-b-2 border-sp-gray-dark pb-8">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-sp-accent animate-pulse"></div>
                        <span className="font-tech text-sp-accent text-xs tracking-widest">LIVE INVENTORY SYSTEM</span>
                    </div>
                    <h2 className="font-display text-5xl md:text-6xl text-white">THE VAULT</h2>
                </div>
                
                {/* Tactical Search */}
                <div className="relative w-full lg:w-auto">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-sp-accent" />
                    </div>
                    <input 
                        type="text" 
                        placeholder="SEARCH VIN / MODEL..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full lg:w-80 bg-sp-gray-dark/50 border border-sp-gray-dark text-white font-tech text-sm py-4 pl-12 pr-4 focus:border-sp-accent outline-none transition-colors uppercase tracking-wider placeholder-gray-600"
                    />
                </div>
            </div>

            {/* Tactical Filters */}
            <div className="mt-8 flex flex-wrap gap-2">
                {Object.values(CarType).map((type) => (
                    <button
                        key={type}
                        onClick={() => setActiveFilter(type)}
                        className={`px-4 py-2 font-heavy text-xs uppercase tracking-widest border transition-all duration-200 clip-path-chamfer ${
                            activeFilter === type 
                            ? 'bg-sp-accent text-black border-sp-accent shadow-neon-orange' 
                            : 'bg-transparent text-gray-500 border-gray-800 hover:border-gray-600 hover:text-white'
                        }`}
                    >
                        {type}
                    </button>
                ))}
            </div>
        </div>

        {/* Heavy Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map((car) => (
                <SpotlightCard key={car.id} className="group bg-sp-gray-dark border border-white/5 hover:border-sp-accent/50 transition-colors duration-300">
                    
                    {/* Image Section */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-sp-obsidian to-transparent opacity-60 z-10" />
                        <img 
                            src={car.image} 
                            alt={`${car.make} ${car.model}`}
                            className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute top-4 right-4 z-20">
                            <span className="bg-black/80 backdrop-blur-md border border-sp-accent text-sp-accent text-[10px] font-heavy px-3 py-1 uppercase tracking-widest">
                                {car.status}
                            </span>
                        </div>
                    </div>
                    
                    {/* Content Section */}
                    <div className="p-6 relative z-20">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-heavy text-2xl text-white italic">{car.make}</h3>
                                <p className="font-tech text-sm text-gray-400">{car.model}</p>
                            </div>
                            <p className="font-display text-2xl text-sp-accent tracking-wide">
                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(car.price)}
                            </p>
                        </div>
                        
                        {/* Tech Specs Grid */}
                        <div className="grid grid-cols-3 gap-2 py-4 border-t border-white/10 border-b mb-4">
                            <div className="text-center border-r border-white/10">
                                <div className="flex justify-center mb-1 text-sp-accent"><Zap size={14} /></div>
                                <p className="text-[10px] text-gray-500 uppercase">Power</p>
                                <p className="font-heavy text-white text-sm">{car.specs.hp} HP</p>
                            </div>
                            <div className="text-center border-r border-white/10">
                                <div className="flex justify-center mb-1 text-sp-accent"><Gauge size={14} /></div>
                                <p className="text-[10px] text-gray-500 uppercase">0-100</p>
                                <p className="font-heavy text-white text-sm">{car.specs.acceleration}</p>
                            </div>
                            <div className="text-center">
                                <div className="flex justify-center mb-1 text-sp-accent"><Settings size={14} /></div>
                                <p className="text-[10px] text-gray-500 uppercase">Engine</p>
                                <p className="font-heavy text-white text-sm">{car.specs.engine}</p>
                            </div>
                        </div>

                        <div className="flex justify-between items-center text-xs font-tech text-gray-500 uppercase tracking-wider">
                            <span>{car.year}</span>
                            <span>{car.mileage}</span>
                        </div>
                        
                        {/* CTA */}
                        <button className="w-full mt-6 bg-white text-black font-heavy py-3 uppercase text-xs tracking-[0.2em] hover:bg-sp-accent transition-colors duration-200 clip-path-chamfer">
                            Detalhes Técnicos
                        </button>
                    </div>
                </SpotlightCard>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Inventory;