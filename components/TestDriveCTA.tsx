import React, { useEffect, useRef } from 'react';

const TestDriveCTA: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
         // @ts-ignore
         const gsap = window.gsap;
         // @ts-ignore
         const ScrollTrigger = window.ScrollTrigger;
         
         gsap.to(".cta-bg", {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            },
            y: 50,
            scale: 1.1
         });
    }, []);

  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden flex items-center justify-center">
        {/* Parallax Background */}
        <div className="cta-bg absolute inset-0 w-full h-[120%] -top-[10%] bg-[url('https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale brightness-50 z-0"></div>
        <div className="absolute inset-0 bg-sp-obsidian/60 z-10"></div>
        
        <div className="container mx-auto px-6 relative z-20 text-center">
            <h2 className="font-display text-6xl md:text-8xl text-white mb-6 drop-shadow-2xl">
                SCHEDULE <span className="text-transparent text-stroke-accent">TEST DRIVE</span>
            </h2>
            <p className="font-sans text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                The best way to help make your final decision is to test drive your dream car. 
                Experience the thrill of the vehicle for yourself. Our friendly, experienced staff are here to help!
            </p>
            
            <a href="#contact" className="inline-block border-2 border-sp-accent text-sp-accent hover:bg-sp-accent hover:text-black font-heavy text-lg px-12 py-4 uppercase tracking-widest transition-all duration-300 clip-path-chamfer">
                MAKE AN APPOINTMENT
            </a>
        </div>
    </section>
  );
};

export default TestDriveCTA;