import React from 'react';
import { CheckCircle2, Star, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../src/context/LanguageContext';
import { CONTACT_WHATSAPP } from '../constants';

const TrustSection: React.FC = () => {
    const { t } = useLanguage();
    return (
        <section className="py-24 bg-[#080808] relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute left-0 bottom-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Trusted Dealership Badge/Info */}
                    <div className="relative">
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-sp-accent/10 rounded-full blur-3xl"></div>

                        <h2 className="font-display text-4xl md:text-6xl text-white mb-4 leading-tight">
                            {t('trust.left.title')}
                        </h2>

                        <p className="text-gray-400 text-lg mb-8 max-w-lg">
                            {t('trust.left.subtitle')}
                        </p>

                        <div className="flex items-center gap-6 p-6 border border-sp-accent/20 bg-white/5 backdrop-blur-sm max-w-md">
                            <div className="flex flex-col items-center justify-center p-4 bg-transparent text-sp-accent font-heavy leading-none text-center min-w-[80px]">
                                <div className="flex justify-center gap-1">
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                </div>
                            </div>
                            <div>
                                <p className="font-heavy text-white text-lg leading-tight uppercase">
                                    {t('trust.left.badge_title')} <br />
                                    <span className="text-gray-400 text-sm">{t('trust.left.badge_subtitle')}</span>
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-4 text-gray-400 font-tech text-xs tracking-widest">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="text-sp-accent" size={16} />
                                <span>{t('trust.left.verified')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="text-sp-accent" size={16} />
                                <span>{t('trust.left.secure')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="text-sp-accent" size={16} />
                                <span>{t('trust.left.human')}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: How Easy Is Buying */}
                    <div className="bg-sp-gray-dark border border-white/5 p-10 md:p-14 relative group hover:border-sp-accent/30 transition-colors duration-500">
                        <h3 className="font-display text-3xl md:text-4xl text-white mb-6">
                            {t('trust.right.title')}
                        </h3>
                        <p className="font-sans text-gray-400 leading-relaxed mb-8 text-sm md:text-base whitespace-pre-line">
                            {t('trust.right.description')}
                        </p>

                        <ul className="space-y-4 mb-10">
                            <li className="flex items-center gap-3 text-white font-heavy text-sm">
                                <CheckCircle2 className="text-sp-accent shrink-0" size={20} />
                                <span>{t('trust.right.step1')}</span>
                            </li>
                            <li className="flex items-center gap-3 text-white font-heavy text-sm">
                                <CheckCircle2 className="text-sp-accent shrink-0" size={20} />
                                <span>{t('trust.right.step2')}</span>
                            </li>
                            <li className="flex items-center gap-3 text-white font-heavy text-sm">
                                <CheckCircle2 className="text-sp-accent shrink-0" size={20} />
                                <span>{t('trust.right.step3')}</span>
                            </li>
                            <li className="flex items-center gap-3 text-white font-heavy text-sm">
                                <CheckCircle2 className="text-sp-accent shrink-0" size={20} />
                                <span>{t('trust.right.step4')}</span>
                            </li>
                        </ul>

                        <a
                            href={`https://wa.me/${CONTACT_WHATSAPP}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full md:w-auto bg-sp-accent text-black font-heavy px-8 py-4 uppercase tracking-widest hover:bg-white transition-all duration-300 clip-path-chamfer shadow-neon-orange text-sm inline-flex items-center gap-3 justify-center"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="shrink-0"
                            >
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            {t('trust.right.cta')}
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default TrustSection;