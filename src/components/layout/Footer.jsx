import { businessContact, navItems } from '../../data/siteData';
import { useLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function Footer() {
  const { language } = useLanguage();
  const copy = translations[language].footer;

  return <footer className="site-footer" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <div className="container">
      <div className="row g-5">
        <div className="col-lg-4">
          <a className="brand-mark" href="#top" aria-label={copy.brandAlt}>
            <img className="brand-logo" src="/assets/legacy/brand.png" alt={copy.brandAlt} />
          </a>
          <p>{copy.description}</p>
        </div>
        <div className="col-6 col-lg-3">
          <h4>{copy.company}</h4>
          {navItems.map((item, index) => <a key={item.href} href={item.href}>{translations[language].nav[index]}</a>)}
        </div>
        <div className="col-6 col-lg-2">
          <h4>{copy.contact}</h4>
          <a href={`tel:${businessContact.phoneLink}`} dir="ltr">{businessContact.phone}</a>
          {businessContact.emails.map((email) => <a href={`mailto:${email}`} key={email} dir="ltr">{email}</a>)}
          <a href="https://maps.google.com/?q=Giza%2C+Egypt">{copy.location}</a>
          <a href={businessContact.website} target="_blank" rel="noreferrer" dir="ltr">flowersfoodeg.com</a>
        </div>
        <div className="col-lg-2">
          <h4>{copy.follow}</h4>
          <a href="#contact" dir="ltr">Facebook</a>
          <a href="#contact" dir="ltr">Instagram</a>
          <a href="#contact" dir="ltr">LinkedIn</a>
        </div>
      </div>
      <div className="footer-bottom">{copy.copyright}</div>
    </div>
  </footer>;
}
