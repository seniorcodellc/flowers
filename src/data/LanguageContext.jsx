import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => (
    localStorage.getItem('elithad-language') === 'en' ? 'en' : 'ar'
  ));

  useEffect(() => {
    const isHome = window.location.pathname === '/';
    localStorage.setItem('elithad-language', language);
    document.documentElement.lang = language === 'en' && !isHome ? 'ar' : language;
    document.documentElement.dir = language === 'en' && isHome ? 'ltr' : 'rtl';
    if (isHome) {
      document.title = language === 'ar'
        ? 'فلاورز للصناعات الغذائية | شاي ومنقوعات عشبية'
        : 'Flowers Food Industries | Tea & Herbal Infusions';
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        description.content = language === 'ar'
          ? 'فلاورز للصناعات الغذائية — شاي ومنقوعات عشبية مصنوعة في مصر للأسواق العالمية.'
          : 'Flowers Food Industries — premium tea and herbal infusions crafted in Egypt for global markets.';
      }
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((current) => current === 'ar' ? 'en' : 'ar');
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function useContentLanguage() {
  const { language } = useLanguage();
  return window.location.pathname === '/' ? language : 'ar';
}
