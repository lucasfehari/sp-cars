import React, { useEffect, useRef } from 'react';
import { UserCheck, Car, FileCheck, Plane, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../src/context/LanguageContext';
import { CONTACT_WHATSAPP } from '../constants';

const AssistedPurchase: React.FC = () => {
    const { t } = useLanguage();
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        // @ts-ignore
        const gsap = window.gsap;
        // @ts-ignore
        const ScrollTrigger = window.ScrollTrigger;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
                end: "bottom bottom",
                toggleActions: "play reverse play reverse"
            }
        });

        tl.fromTo(".process-step",
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
        );

    }, []);

    const steps = [
        {
            icon: <UserCheck size={32} />,
            title: t('assisted.steps.1.title'),
            description: t('assisted.steps.1.desc')
        },
        {
            icon: <Car size={32} />,
            title: t('assisted.steps.2.title'),
            description: t('assisted.steps.2.desc')
        },
        {
            icon: <FileCheck size={32} />,
            title: t('assisted.steps.3.title'),
            description: t('assisted.steps.3.desc')
        },
        {
            icon: <Plane size={32} />,
            title: t('assisted.steps.4.title'),
            description: t('assisted.steps.4.desc')
        }
    ];

    const diffItems = t('assisted.diff.items') as string[];

    return (
        <section ref={sectionRef} className="py-24 bg-[#050505] relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Header */}
                <div className="text-center mb-20 max-w-4xl mx-auto">
                    <span className="font-tech text-sp-accent tracking-[0.3em] text-xs uppercase mb-4 block">{t('assisted.ProcessTag')}</span>
                    <h2 className="font-display text-4xl md:text-5xl text-white mb-6 leading-tight">
                        {t('assisted.Title')} <br /><span className="text-sp-accent">{t('assisted.TitleHighlight')}</span>
                    </h2>
                    <p className="font-sans text-gray-400 text-lg">
                        {t('assisted.Subtitle')}
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {steps.map((step, index) => (
                        <div key={index} className="process-step bg-sp-gray-dark border border-white/5 p-8 hover:border-sp-accent/30 transition-all duration-300 group relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 text-9xl font-display text-white/5 group-hover:text-sp-accent/5 transition-colors select-none">
                                {index + 1}
                            </div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-sp-accent/10 rounded-full flex items-center justify-center text-sp-accent mb-6 group-hover:bg-sp-accent group-hover:text-black transition-colors duration-300">
                                    {step.icon}
                                </div>
                                <h3 className="font-heavy text-xl text-white mb-4">{step.title}</h3>
                                <p className="font-tech text-gray-400 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Section: Differentiators & CTA */}
                <div className="bg-sp-obsidian border border-sp-accent/20 p-8 md:p-12 relative overflow-hidden mb-12">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-sp-accent/5 rounded-full blur-3xl"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                        <div>
                            <h3 className="font-display text-3xl text-white mb-6">{t('assisted.diff.title')}</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                {diffItems.map((item, index) => {
                                    const isService = item.toLowerCase().includes('atendimento') || item.toLowerCase().includes('service');
                                    return (
                                        <div key={index} className="flex items-center gap-3 text-gray-300 text-sm font-heavy">
                                            <CheckCircle2 className="text-sp-accent" size={18} />
                                            <span className="flex items-center gap-2">
                                                {item}
                                                {isService && (
                                                    <div className="flex gap-1">
                                                        <img src="https://flagcdn.com/24x18/br.png" alt="Brasil" className="w-5 h-auto rounded-[2px]" />
                                                        <img src="https://flagcdn.com/24x18/us.png" alt="USA" className="w-5 h-auto rounded-[2px]" />
                                                        <img src="https://flagcdn.com/24x18/es.png" alt="Espanha" className="w-5 h-auto rounded-[2px]" />
                                                    </div>
                                                )}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                            <p className="font-tech text-gray-500 text-sm italic border-l-2 border-sp-accent pl-4">
                                {t('assisted.diff.micro')}
                            </p>
                        </div>

                        <div className="flex flex-col items-center lg:items-end text-center lg:text-right">
                            <a
                                href={`https://wa.me/${CONTACT_WHATSAPP}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex items-center gap-4 px-10 py-5 bg-sp-accent text-black font-heavy tracking-widest uppercase hover:bg-white transition-all duration-300 clip-path-chamfer shadow-[0_0_20px_rgba(252,99,4,0.3)] hover:shadow-neon-orange w-full md:w-auto justify-center"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                <span>{t('assisted.diff.cta')}</span>
                                <div className="w-2 h-2 bg-black group-hover:scale-150 transition-transform"></div>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Google Maps Location */}
                <div className="w-full h-[400px] border border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
                    <iframe
                        src="https://maps.google.com/maps?q=12822+W+Colonial+Dr,+Winter+Garden,+FL+34787&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>

            </div>
        </section>
    );
};

export default AssistedPurchase;
