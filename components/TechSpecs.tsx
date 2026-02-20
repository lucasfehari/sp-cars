import React, { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../src/context/LanguageContext';

const TechSpecs: React.FC = () => {
    const { t } = useLanguage();
    const containerRef = useRef<HTMLElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // @ts-ignore
        const gsap = window.gsap;
        // @ts-ignore
        const ScrollTrigger = window.ScrollTrigger;

        const cards = containerRef.current?.querySelectorAll('.review-card');

        if (cards) {
            gsap.fromTo(cards,
                { y: 50, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out"
                }
            );
        }

    }, []);

    const reviews = [1, 2, 3];

    return (
        <section ref={containerRef} className="py-24 bg-sp-obsidian relative overflow-hidden border-t border-white/5">

            {/* Decorative Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="font-tech text-sp-accent tracking-[0.5em] text-xs mb-4">{t('reviews.header.tag')}</span>
                    <h2 className="font-display text-4xl md:text-6xl text-white uppercase mb-4">
                        {t('reviews.header.title_prefix')} <span className="text-transparent text-stroke-accent">{t('reviews.header.title_highlight')}</span>
                        <br /><span className="text-2xl md:text-3xl normal-case text-white opacity-80">{t('reviews.header.title_suffix')}</span>
                    </h2>
                    <p className="max-w-2xl text-gray-400 font-tech text-sm md:text-base mt-4">
                        {t('reviews.header.description')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((id) => (
                        <div key={id} className="review-card bg-sp-gray-dark border border-white/5 p-8 relative hover:border-sp-accent/30 transition-colors duration-300 rounded-lg group">
                            <Quote className="absolute top-6 right-6 text-sp-accent opacity-20 w-8 h-8 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center font-bold text-white border border-white/10">
                                    {t(`reviews.items.${id}.name`).charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-heavy text-white text-lg leading-tight">{t(`reviews.items.${id}.name`)}</h4>
                                    <span className="text-xs text-gray-500 font-tech">{t(`reviews.items.${id}.date`)}</span>
                                </div>
                            </div>

                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="#fc6304" className="text-sp-accent" />
                                ))}
                            </div>

                            <p className="text-gray-300 text-sm leading-relaxed font-sans">
                                "{t(`reviews.items.${id}.text`)}"
                            </p>

                            {/* Google Logo Mock */}
                            <div className="mt-6 flex items-center gap-2 opacity-50">
                                <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center p-[2px]">
                                    <svg viewBox="0 0 24 24" className="w-full h-full">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                </div>
                                <span className="text-[10px] font-bold text-white tracking-wider">GOOGLE REVIEWS</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TechSpecs;