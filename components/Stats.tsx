import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../src/context/LanguageContext';

const Stats: React.FC = () => {
    const { t } = useLanguage();
    const containerRef = useRef<HTMLDivElement>(null);
    const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

    const stats = [
        { label: t('stats.sold'), value: 850, suffix: "+" },
        { label: t('stats.satisfaction'), value: 100, suffix: "%" },
        { label: t('stats.legacy'), value: 12, suffix: "" },
    ];

    useEffect(() => {
        // @ts-ignore
        const gsap = window.gsap;
        // @ts-ignore
        const ScrollTrigger = window.ScrollTrigger;

        const elements = containerRef.current?.querySelectorAll('.stat-item');

        if (elements) {
            // Fade in animation
            gsap.fromTo(elements,
                { y: 50, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out"
                }
            );
        }

        // Counting animation
        stats.forEach((stat, index) => {
            const counter = { val: 0 };
            gsap.to(counter, {
                val: stat.value,
                duration: 2.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
                onUpdate: () => {
                    if (numberRefs.current[index]) {
                        numberRefs.current[index].textContent = Math.ceil(counter.val).toString();
                    }
                }
            });
        });

    }, []);

    return (
        <section className="py-20 bg-sp-accent text-black relative overflow-hidden">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                <div className="absolute -top-1/2 -left-1/4 w-[100vw] h-[100vw] bg-black rounded-full mix-blend-overlay filter blur-3xl"></div>
            </div>

            <div ref={containerRef} className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-center divide-x divide-black/10">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-item flex flex-col items-center">
                            <span className="font-display text-6xl md:text-8xl leading-none mb-2 tabular-nums">
                                <span ref={el => numberRefs.current[index] = el}>0</span>
                                <span className="text-4xl align-top opacity-50 ml-1">{stat.suffix}</span>
                            </span>
                            <span className="font-heavy text-xs tracking-[0.2em] border-t border-black/20 pt-4 w-full max-w-[100px]">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;