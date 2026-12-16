import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => (
    localStorage.getItem('elithad-language') === 'en' ? 'en' : 'ar'
  ));

  useEffect(() => {
    const isHome = window.location.pathname === '/';
    const isAbout = window.location.pathname === '/about';
    const isPrivateLabel = window.location.pathname === '/private-label';
    const isProducts = window.location.pathname === '/products';
    const isCertificates = window.location.pathname === '/certificates';
    const isContact = window.location.pathname === '/contact';
    const isBilingualPage = isHome || isAbout || isPrivateLabel || isProducts || isCertificates || isContact;
    localStorage.setItem('elithad-language', language);
    document.documentElement.lang = language === 'en' && !isBilingualPage ? 'ar' : language;
    document.documentElement.dir = language === 'en' && isBilingualPage ? 'ltr' : 'rtl';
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
    } else if (isAbout) {
      document.title = language === 'ar'
        ? 'فلاورز للصناعات الغذائية | من نحن'
        : 'Flowers Food Industries | About Us';
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        description.content = language === 'ar'
          ? 'تعرف على فلاورز للصناعات الغذائية، الشركة المصرية المتخصصة في تصنيع وتصدير الشاي والمنقوعات العشبية منذ عام ٢٠١٢.'
          : 'Learn about Flowers Food Industries, founded in Egypt in 2012 to bring exceptional teas and herbal infusions to the world.';
      }
    } else if (isPrivateLabel) {
      document.title = language === 'ar'
        ? 'فلاورز للصناعات الغذائية | تصنيع العلامة الخاصة'
        : 'Flowers Food Industries | Private Label Manufacturing';
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        description.content = language === 'ar'
          ? 'اكتشف حلول تصنيع العلامة الخاصة من فلاورز، من تطوير خلطات الشاي والأعشاب إلى أكياس الشاي والتغليف المخصص.'
          : 'Explore Flowers Food Industries private-label manufacturing, from tea and herbal blend development to tea bags and custom packaging.';
      }
    } else if (isProducts) {
      document.title = language === 'ar'
        ? 'فلاورز للصناعات الغذائية | منتجات الشاي والأعشاب'
        : 'Flowers Food Industries | Tea & Herbal Products';
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        description.content = language === 'ar'
          ? 'تصفح منتجات كينزي وماردين من الشاي والمنقوعات العشبية والأعشاب والخلطات النباتية.'
          : 'Explore Kenzy and Mardin tea and herbal infusions, single herbs, and botanical blends.';
      }
    } else if (isCertificates) {
      document.title = language === 'ar'
        ? 'فلاورز للصناعات الغذائية | شهادات الجودة'
        : 'Flowers Food Industries | Quality Certifications';
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        description.content = language === 'ar'
          ? 'تعرف على شهادات الجودة وسلامة الغذاء والامتثال لدى فلاورز للصناعات الغذائية.'
          : 'Learn about Flowers Food Industries quality, food safety, and compliance certifications.';
      }
    } else if (isContact) {
      document.title = language === 'ar'
        ? 'فلاورز للصناعات الغذائية | اتصل بنا'
        : 'Flowers Food Industries | Contact Us';
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        description.content = language === 'ar'
          ? 'تواصل مع فلاورز للصناعات الغذائية للاستفسار عن منتجاتنا وحلول تصنيع العلامة الخاصة وفرص الشراكة.'
          : 'Contact Flowers Food Industries about our products, private-label manufacturing, and partnership opportunities.';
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
  return ['/', '/about', '/private-label', '/products', '/certificates', '/contact'].includes(window.location.pathname) ? language : 'ar';
}
