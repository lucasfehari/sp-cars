import React, { useEffect, useRef } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const barTopRef = useRef<HTMLDivElement>(null);
  const barBottomRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // @ts-ignore
    const tl = window.gsap.timeline({
      onComplete: onComplete
    });

    // Mechanical Sequence
    tl.set(textRef.current, { y: 20, opacity: 0 })
      .to(textRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power4.out"
      })
      .to(textRef.current, {
        color: '#fc6304',
        duration: 0.1,
        repeat: 3,
        yoyo: true
      })
      .to([barTopRef.current, barBottomRef.current], {
        height: '0%',
        duration: 0.8,
        ease: "power4.inOut",
        delay: 0.4,
        stagger: 0.1
      })
      .to(containerRef.current, {
        display: 'none'
      });

  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none"
    >
      <div ref={barTopRef} className="absolute top-0 left-0 w-full h-[50%] bg-sp-obsidian border-b border-sp-accent/30 z-10" />
      <div ref={barBottomRef} className="absolute bottom-0 left-0 w-full h-[50%] bg-sp-obsidian border-t border-sp-accent/30 z-10" />
      
      <div className="relative z-20 overflow-hidden">
        <h1 
          ref={textRef}
          className="font-display text-8xl md:text-9xl text-sp-titanium tracking-widest"
        >
          SP CARS
        </h1>
      </div>
    </div>
  );
};

export default Preloader;