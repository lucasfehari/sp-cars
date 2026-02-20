import React from 'react';
import { NAV_LINKS, APP_NAME, CONTACT_ADDRESS, CONTACT_DISPLAY_PHONE, CONTACT_EMAIL, STORE_HOURS } from '../constants';
import { Hexagon, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLanguage } from '../src/context/LanguageContext';
import logo from '../src/assets/logos/logo.png';
import logoRemo from '../src/assets/logos/logo_remo.png';

const Footer: React.FC = () => {
    const { t } = useLanguage();
    return (
        <footer id="contact" className="relative">
            <div className="bg-sp-obsidian border-t border-white/10 pt-24 pb-12 relative overflow-hidden">
                {/* Background Grid */}
                <div className="absolute inset-0 bg-tech-grid opacity-5 pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">

                        {/* Brand & Address */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center gap-3 mb-6">
                                <img className='w-28 h-auto' src={logo} alt="" srcSet="" />
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3 text-gray-400 group">
                                    <MapPin size={16} className="mt-1 text-sp-accent" />
                                    <span className="font-tech text-xs tracking-wider group-hover:text-white transition-colors uppercase">{CONTACT_ADDRESS}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-400 group">
                                    <Phone size={16} className="text-sp-accent" />
                                    <span className="font-tech text-xs tracking-wider group-hover:text-white transition-colors">{CONTACT_DISPLAY_PHONE}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-400 group">
                                    <Mail size={16} className="text-sp-accent" />
                                    <span className="font-tech text-xs tracking-wider group-hover:text-white transition-colors">{CONTACT_EMAIL}</span>
                                </div>
                            </div>
                        </div>

                        {/* Store Hours */}
                        <div className="lg:col-span-1">
                            <h4 className="font-heavy text-white mb-6 flex items-center gap-2">
                                <Clock size={18} className="text-sp-accent" /> {t('footer.hours')}
                            </h4>
                            <ul className="space-y-4">
                                {STORE_HOURS.map((item, index) => (
                                    <li key={index} className="flex justify-between font-tech text-xs tracking-wider text-gray-400 border-b border-white/5 pb-2">
                                        <span className="text-white">{item.day}</span>
                                        <span>{item.hours}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Sitemap */}
                        <div>
                            <h4 className="font-heavy text-white mb-6">{t('footer.sitemap')}</h4>
                            <ul className="space-y-4">
                                {NAV_LINKS.map(link => {
                                    const isContact = link.label === 'CONTACT';
                                    return (
                                        <li key={link.label}>
                                            <a href={link.href} className={`font-tech text-gray-500 hover:text-sp-accent text-xs tracking-widest transition-colors ${isContact ? 'flex items-center gap-2' : ''}`}>
                                                {isContact && (
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                                    </svg>
                                                )}
                                                {t(`nav.${link.label.toLowerCase()}`)}
                                            </a>
                                        </li>
                                    );
                                })}
                                <li>
                                    <a href="#" className="font-tech text-gray-500 hover:text-sp-accent text-xs tracking-widest transition-colors">{t('footer.privacy')}</a>
                                </li>
                            </ul>
                        </div>

                        {/* Connect */}
                        <div>
                            <h4 className="font-heavy text-white mb-6">{t('footer.connect')}</h4>
                            <ul className="space-y-4">
                                <li>
                                    <a href="#" className="font-tech text-gray-500 hover:text-sp-accent text-xs tracking-widest transition-colors flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                                        INSTAGRAM
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="font-tech text-gray-500 hover:text-sp-accent text-xs tracking-widest transition-colors flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                                        FACEBOOK
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="font-tech text-gray-500 hover:text-sp-accent text-xs tracking-widest transition-colors flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
                                        TIKTOK
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center opacity-40">
                        <p className="font-tech text-[10px] text-gray-400 uppercase">© {new Date().getFullYear()} SP CARS LLC. {t('footer.rights')}</p>
                        <p className="font-tech text-[10px] text-gray-400 uppercase mt-4 md:mt-0">WINTER GARDEN, FL</p>
                    </div>
                </div>
            </div>

            {/* Agency Credit */}
            <div className="bg-white py-2">
                <div className="container mx-auto px-6 flex justify-center items-center">
                    <a href="https://www.instagram.com/remo.company?igsh=MXBsOXo0NGszaDU1MQ==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                        <span className="font-tech text-[10px] text-black tracking-widest uppercase">Created by</span>
                        <img src={logoRemo} alt="Remo Marketing" className="h-14 w-auto object-contain brightness-0" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;