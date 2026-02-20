import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../src/context/LanguageContext';

const Newsletter: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="py-32 bg-sp-obsidian relative border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-display text-5xl md:text-7xl text-white mb-6">
          {t('newsletter.title_prefix')} <span className="text-sp-accent">{t('newsletter.title_highlight')}</span>
        </h2>
        <p className="font-sans text-gray-400 max-w-xl mx-auto mb-12">
          {t('newsletter.description')}
        </p>

        <form className="max-w-md mx-auto relative group">
          <input
            type="email"
            placeholder={t('newsletter.placeholder') as string}
            className="w-full bg-transparent border-b border-white/20 text-white font-heavy text-lg py-4 px-2 outline-none focus:border-sp-accent transition-colors placeholder-white/20 text-center"
          />
          <button
            type="submit"
            className="absolute right-0 top-1/2 -translate-y-1/2 text-sp-accent opacity-50 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300"
          >
            <ArrowRight size={28} />
          </button>
        </form>

        <p className="mt-8 font-tech text-[10px] text-gray-600 tracking-widest uppercase">
          {t('newsletter.disclaimer')}
        </p>
      </div>
    </section>
  );
};

export default Newsletter;