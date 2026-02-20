import React, { useEffect, useRef } from 'react';

// Import client photos directly
import client01 from '../src/assets/clientes/01.jpeg';
import client02 from '../src/assets/clientes/02.jpeg';
import client03 from '../src/assets/clientes/03.jpeg';
import client04 from '../src/assets/clientes/04.jpeg';
import client05 from '../src/assets/clientes/05.jpeg';
import client06 from '../src/assets/clientes/06.jpeg';
import client07 from '../src/assets/clientes/07.jpeg';
import client08 from '../src/assets/clientes/08.jpeg';
import client09 from '../src/assets/clientes/09.jpeg';
import client10 from '../src/assets/clientes/10.jpeg';

const CLIENT_IMAGES = [
    client01, client02, client03, client04, client05,
    client06, client07, client08, client09, client10
];

const Gallery: React.FC = () => {
    const rowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // @ts-ignore
        const gsap = window.gsap;

        if (!rowRef.current) return;

        // Clear any existing animations
        gsap.killTweensOf(rowRef.current);

        // Infinite Marquee Animation
        // We have 2 sets of images. To loop seamlessly, we translate from 0% to -50%.
        gsap.to(rowRef.current, {
            xPercent: -50,
            repeat: -1,
            duration: 25, // Adjust speed here (higher = slower)
            ease: "none",
        });

    }, []);

    return (
        <section className="py-24 bg-sp-obsidian relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-tech-grid opacity-10 pointer-events-none" />

            <div className="container mx-auto px-6 mb-12 relative z-10 text-center">
                <h2 className="font-display text-5xl md:text-8xl text-transparent text-stroke-white opacity-20 uppercase tracking-tighter mb-4">
                    Client <span className="text-stroke-accent opacity-100">Gallery</span>
                </h2>
                <p className="font-tech text-sp-accent text-sm tracking-[0.5em] uppercase">
                    Join the Elite
                </p>
            </div>

            {/* Carousel Container */}
            <div className="relative w-full overflow-hidden py-8">
                {/* 
                    Wrapper that holds 2 mapping sets of images. 
                    We animate this wrapper's xPercent. 
                    flex-nowrap ensures they stay in a single row.
                */}
                <div ref={rowRef} className="flex flex-nowrap gap-4 w-max">
                    {/* First Set */}
                    {CLIENT_IMAGES.map((src, i) => (
                        <div key={`set1-${i}`} className="relative w-[300px] md:w-[400px] aspect-[4/3] flex-shrink-0 overflow-hidden group border border-white/10 rounded-sm">
                            <img
                                src={src}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-out"
                                alt={`Client ${i + 1}`}
                            />
                            <div className="absolute inset-0 bg-sp-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
                        </div>
                    ))}

                    {/* Second Set (Duplicate for Loop) */}
                    {CLIENT_IMAGES.map((src, i) => (
                        <div key={`set2-${i}`} className="relative w-[300px] md:w-[400px] aspect-[4/3] flex-shrink-0 overflow-hidden group border border-white/10 rounded-sm">
                            <img
                                src={src}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-out"
                                alt={`Client ${i + 1} (Copy)`}
                            />
                            <div className="absolute inset-0 bg-sp-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
                        </div>
                    ))}
                </div>

                {/* Left/Right Fade Safe Guards */}
                <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-sp-obsidian to-transparent z-10 pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-sp-obsidian to-transparent z-10 pointer-events-none"></div>
            </div>
        </section>
    );
};

export default Gallery;