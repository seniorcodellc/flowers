import { useState } from 'react';
import Button from '../common/Button';
import { navItems } from '../../data/siteData';
import { useLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const copy = translations[language];
  return <header className="site-header fixed-top" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <div className="site-header-inner container-fluid px-4 px-lg-5 d-flex align-items-center justify-content-between gap-4">
      <a className="brand-mark" href="/" aria-label={copy.header.brandHome}>
        <img className="brand-logo" src="/assets/legacy/brand.png" alt={copy.footer.brandAlt} />
      </a>
      <nav id="primary-navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label={copy.header.navigation}>
        {navItems.map((item, index) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{copy.nav[index]}</a>)}
      </nav>
      <div className="header-actions d-flex align-items-center gap-3">
        <button className="language-switch" type="button" onClick={toggleLanguage} aria-label={copy.header.switchAriaLabel}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="M2.8 10h14.4M10 2.5c2 2 3 4.5 3 7.5s-1 5.5-3 7.5c-2-2-3-4.5-3-7.5s1-5.5 3-7.5Z" /></svg>
          <span>{copy.header.switchLabel}</span>
        </button>
        <Button variant="outline" href="/contact#quote">{copy.header.quote}</Button>
        <button
          className="menu-toggle d-lg-none"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? copy.header.closeMenu : copy.header.openMenu}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
        </button>
      </div>
    </div>
  </header>;
}
