import React, { useEffect, useRef } from 'react';
import DecryptedText from './ui/DecryptedText';
import { useLanguage } from '../src/context/LanguageContext';
import logo from '../src/assets/logos/logo.png';
import porsche from '../src/assets/images/porsche.jpeg';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // @ts-ignore
    const gsap = window.gsap;
    const tl = gsap.timeline({ delay: 1 });

    // Text Reveal (modified for DecryptedText integration)
    tl.fromTo(".hero-reveal",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
    );

    // Background Movement
    gsap.to(".hero-bg-img", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      },
      scale: 1.1,
      yPercent: 10
    });

  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-sp-obsidian flex items-center justify-center">

      {/* Background with Tech Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-10 z-0"></div>

      {/* Cinematic Background Image/Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <div className="hero-bg-img absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${porsche})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-sp-obsidian via-sp-obsidian/60 to-transparent"></div>
          <div className="absolute inset-0 bg-sp-obsidian/30 mix-blend-multiply"></div>
        </div>
      </div>

      <div ref={textContainerRef} className="relative z-10 container mx-auto px-4 flex flex-col justify-center items-center text-center">



        <div className="flex flex-col items-center hero-reveal mb-8">
          <img
            src={logo}
            alt="SP Cars"
            className="w-[40vw] max-w-[200px] md:max-w-[400px] h-auto object-contain drop-shadow-2xl animate-glow transition-all duration-300"
          />
        </div>

        <div className="hero-reveal text-center max-w-4xl mx-auto mb-12">
          <h2 className="font-display text-2xl md:text-4xl text-white mb-4 leading-tight">
            {t('hero.headline')}
          </h2>

        </div>

        <div className="hero-reveal">
          <a
            href="https://www.spcarssales.com/inventory/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 px-12 py-5 bg-sp-titanium text-sp-obsidian font-heavy tracking-widest uppercase hover:bg-sp-accent transition-all duration-300 clip-path-chamfer shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-neon-orange"
          >
            <span>{t('hero.cta')}</span>
            <div className="w-2 h-2 bg-sp-obsidian group-hover:scale-150 transition-transform"></div>
          </a>
        </div>
      </div>

      {/* Technical Sidebar Decor */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-8 items-center opacity-30">
        <div className="w-[1px] h-32 bg-white"></div>
        <span className="writing-vertical-rl text-xs font-tech tracking-widest text-white rotate-180">
          <DecryptedText text={t('hero.scroll')} speed={30} revealDelay={2000} />
        </span>
      </div>

    </section>
  );
};

export default Hero;