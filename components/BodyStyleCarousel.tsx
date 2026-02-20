import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import sedan from '../src/assets/images/sedan.png';
import supercar from '../src/assets/images/supercar.png';

const BODY_STYLES = [
    { label: "CONVERTIBLE", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop" },
    { label: "COUPE", image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=800&auto=format&fit=crop" },
    { label: "HATCHBACK", image: "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?q=80&w=800&auto=format&fit=crop" },
    { label: "SUV", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop" },
    { label: "SEDAN", image: sedan },
    { label: "SUPERCAR", image: supercar },
];

const BodyStyleCarousel: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 300;
            current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section className="py-24 bg-sp-obsidian border-t border-white/5">
            <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
                <div>
                    <h2 className="font-display text-4xl md:text-6xl text-white uppercase mb-2">
                        Shop By <span className="text-sp-accent">Body Style</span>
                    </h2>
                    <div className="w-16 h-1 bg-sp-accent"></div>
                </div>

                {/* Navigation Arrows */}
                <div className="flex gap-4">
                    <button onClick={() => scroll('left')} className="p-3 border border-white/10 hover:border-sp-accent hover:text-sp-accent transition-colors">
                        <ChevronLeft size={24} />
                    </button>
                    <button onClick={() => scroll('right')} className="p-3 border border-white/10 hover:border-sp-accent hover:text-sp-accent transition-colors">
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            {/* Carousel */}
            <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-6 px-6 pb-8 snap-x snap-mandatory scrollbar-hide no-scrollbar"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {BODY_STYLES.map((style, index) => (
                    <div key={index} className="flex-none w-[280px] md:w-[350px] snap-center group cursor-default">
                        <div className="relative aspect-[16/10] overflow-hidden mb-6 border border-white/5 group-hover:border-sp-accent/50 transition-colors">
                            <img
                                src={style.image}
                                alt={style.label}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        </div>
                        <div className="text-center">
                            <h3 className="font-heavy text-white text-xl tracking-widest group-hover:text-sp-accent transition-colors">
                                {style.label}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BodyStyleCarousel;