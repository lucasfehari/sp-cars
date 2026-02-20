import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../src/context/LanguageContext';

const Experience: React.FC = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(contentRef.current,
      { y: 100, opacity: 0 },
      {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom bottom",
          toggleActions: "play none none reverse"
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out"
      }
    );
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-32 bg-[#080808] relative overflow-hidden border-t border-white/5">
      {/* Background Decor */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-tech-grid opacity-10"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div ref={contentRef} className="max-w-4xl mx-auto text-center">

          <div className="inline-block mb-6 border border-sp-accent/30 px-6 py-2 bg-black/50">
            <span className="font-tech text-sp-accent tracking-[0.3em] text-xs">{t('experience.tag')}</span>
          </div>

          <h2 className="font-display text-4xl md:text-8xl text-white mb-8 leading-[0.9]">
            {t('experience.title')} <br />
            <span className="text-sp-gray-dark text-stroke-white opacity-20">{t('experience.title_highlight')}</span>
          </h2>

          <p className="font-sans text-xl text-gray-400 leading-relaxed mb-12 max-w-2xl mx-auto">
            {t('experience.description')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-16 border-t border-white/10 pt-12">
            <div className="group">
              <h3 className="font-heavy text-xl md:text-2xl text-white mb-2 group-hover:text-sp-accent transition-colors">{t('experience.items.1.title')}</h3>
              <p className="text-sm text-gray-500">{t('experience.items.1.desc')}</p>
            </div>
            <div className="group">
              <h3 className="font-heavy text-xl md:text-2xl text-white mb-2 group-hover:text-sp-accent transition-colors">{t('experience.items.2.title')}</h3>
              <p className="text-sm text-gray-500">{t('experience.items.2.desc')}</p>
            </div>
            <div className="group">
              <h3 className="font-heavy text-xl md:text-2xl text-white mb-2 group-hover:text-sp-accent transition-colors">{t('experience.items.3.title')}</h3>
              <p className="text-sm text-gray-500">{t('experience.items.3.desc')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;