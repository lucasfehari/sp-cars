import React from 'react';
import { useLanguage } from '../src/context/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useLanguage();

    return (
        <button
            onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
            className="flex items-center gap-2 font-heavy text-xs px-4 py-2 bg-white/5 hover:bg-white/10 transition-colors rounded-sm text-gray-300 hover:text-white border border-white/10"
            aria-label="Switch Language"
        >
            <Globe size={14} />
            <span>{language.toUpperCase()}</span>
        </button>
    );
};

export default LanguageSwitcher;
