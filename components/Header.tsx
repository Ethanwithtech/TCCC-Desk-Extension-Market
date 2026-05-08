import React, { useState, useRef, useEffect } from 'react';
import { User, ChevronDown, Globe } from 'lucide-react';
import { useLanguage, Language } from '../i18n/LanguageContext';

export const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setShowLangMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages: { id: Language; label: string }[] = [
    { id: 'zh', label: '中文' },
    { id: 'en', label: 'English' },
  ];

  return (
    <div className="h-16 bg-blue-600 fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 shadow-md">
      <div className="flex items-center">
        <div className="text-white text-lg font-bold flex items-center">
          <div className="p-1 bg-white/20 rounded mr-2">
            <User size={20} className="text-white" />
          </div>
          {t('header.title')}
        </div>
      </div>
      
      <div className="flex items-center space-x-6 text-white/90 text-sm">
        <a href="#" className="hover:text-white transition-colors">{t('header.support')}</a>
        <a href="#" className="hover:text-white transition-colors">{t('header.docs')}</a>
        
        <div className="relative" ref={langRef}>
          <div 
            className="flex items-center cursor-pointer hover:text-white group"
            onClick={() => setShowLangMenu(!showLangMenu)}
          >
            <Globe size={14} className="mr-1" />
            <span>{t('header.lang')}</span>
            <ChevronDown size={14} className="ml-1" />
          </div>
          
          {showLangMenu && (
            <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50 w-32 animate-in fade-in zoom-in-95 duration-100">
              {languages.map(lang => (
                <button
                  key={lang.id}
                  onClick={() => {
                    setLanguage(lang.id);
                    setShowLangMenu(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 transition-colors flex items-center justify-between ${
                    language === lang.id ? 'text-blue-600 bg-blue-50/50 font-medium' : 'text-gray-700'
                  }`}
                >
                  {lang.label}
                  {language === lang.id && <span className="w-2 h-2 rounded-full bg-blue-600"></span>}
                </button>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex items-center cursor-pointer hover:text-white">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-2">
            <User size={16} />
          </div>
          <span>yuchendeng@...</span>
          <ChevronDown size={14} className="ml-1" />
        </div>
      </div>
    </div>
  );
};
