import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Hexagon } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { useLanguage } from '../src/context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '../src/assets/logos/logo.png';

const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
          ? 'bg-sp-obsidian/95 border-b border-sp-accent/20 py-4 shadow-lg backdrop-blur-md'
          : 'bg-transparent py-6 border-b border-white/5'
          }`}
      >
        <div className="container mx-auto px-3 flex justify-between items-center">

          <img className='w-40 h-auto animate-glow transition-all duration-300' src={logo} alt="SP Cars Logo" />

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative font-heavy text-sm text-sp-gray-cool hover:text-sp-accent transition-colors duration-300 tracking-[0.2em]"
              >
                {t(`nav.${link.label.toLowerCase()}`)}
              </a>
            ))}

            <LanguageSwitcher />

            <a href="https://www.spcarssales.com/inventory/" target="_blank" rel="noopener noreferrer" className="bg-sp-accent text-black font-heavy text-xs px-6 py-3 hover:bg-white transition-all duration-300 clip-path-chamfer shadow-neon-orange">
              {t('nav.catalog')}
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white z-50"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav >

      {/* Mobile Menu Overlay - Heavy Industrial Style */}
      < div
        className={`fixed inset-0 z-40 bg-sp-obsidian transform transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`
        }
      >
        <div className="flex flex-col justify-center items-center h-full space-y-12 relative overflow-hidden">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none"></div>

          {NAV_LINKS.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="font-display text-6xl text-transparent text-stroke-white hover:text-sp-accent hover:text-stroke-accent transition-all duration-300 tracking-wider"
            >
              {t(`nav.${link.label.toLowerCase()}`)}
            </a>
          ))}
        </div>
      </div >
    </>
  );
};

export default Navbar;