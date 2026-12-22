import { useEffect, useState } from 'react';
import Button from '../common/Button';
import ArrowIcon from '../common/ArrowIcon';
import { navItems } from '../../data/siteData';
import { useLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

function AesHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const copy = translations[language];

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const switchTo = (target) => { if (target !== language) toggleLanguage(); };

  return <header
    className={`aes-header${scrolled || open ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
    dir={language === 'ar' ? 'rtl' : 'ltr'}
    lang={language}
  >
    <nav className="aes-header-bar" aria-label={copy.header.navigation}>
      <a className="aes-header-logo" href="/" aria-label={copy.header.brandHome}>
        <img src="/assets/legacy/brand.png" alt={copy.footer.brandAlt} width="325" height="145" />
      </a>
      <ul id="primary-navigation" className="aes-header-links">
        {navItems.map((item, index) => <li key={item.href}>
          <a
            href={item.href}
            aria-current={window.location.pathname === item.href ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >{copy.nav[index]}</a>
        </li>)}
      </ul>
      <div className="aes-header-actions">
        <div className="aes-lang" role="group" aria-label={copy.header.switchAriaLabel}>
          <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => switchTo('en')}>EN</button>
          <i aria-hidden="true" />
          <button type="button" lang="ar" aria-pressed={language === 'ar'} onClick={() => switchTo('ar')}>العربية</button>
        </div>
        <a className="aes-btn aes-btn--outline aes-header-cta" href="/contact#quote">{copy.header.quote}</a>
        <button
          className="aes-menu-toggle"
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
    </nav>
    {open && <div className="aes-mobile-cta"><a className="aes-btn aes-btn--solid" href="/contact#quote">{copy.header.quote}<ArrowIcon /></a></div>}
  </header>;
}

export default function Header({ variant = 'default' }) {
  return variant === 'aes' ? <AesHeader /> : <DefaultHeader />;
}

function DefaultHeader() {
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
