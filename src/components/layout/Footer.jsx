import { businessContact, navItems } from '../../data/siteData';
import { useLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const socials = [
  { label: 'Facebook', href: '#contact' },
  { label: 'Instagram', href: '#contact' },
  { label: 'LinkedIn', href: '#contact' },
];

const Chevron = () => <svg className="aes-footer-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" /></svg>;
const External = () => <svg className="aes-footer-external" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.5h5.5V8M9.5 2.5 2.5 9.5" /></svg>;
const PhoneIcon = () => <svg className="aes-footer-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 1.8h2.4l1.2 3-1.5 1a8 8 0 0 0 4.7 4.7l1-1.5 3 1.2v2.4a1.4 1.4 0 0 1-1.5 1.4A12.6 12.6 0 0 1 1.8 3.3a1.4 1.4 0 0 1 1.4-1.5Z" /></svg>;
const MailIcon = () => <svg className="aes-footer-icon" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.8" y="3.2" width="12.4" height="9.6" rx="1" /><path d="m2.2 4 5.8 4.6L13.8 4" /></svg>;
const PinIcon = () => <svg className="aes-footer-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.5s4.8-4.4 4.8-8.1a4.8 4.8 0 0 0-9.6 0c0 3.7 4.8 8.1 4.8 8.1Z" /><circle cx="8" cy="6.4" r="1.7" /></svg>;
const GlobeIcon = () => <svg className="aes-footer-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" /><path d="M1.8 8h12.4M8 1.8c1.7 1.7 2.5 3.8 2.5 6.2S9.7 12.5 8 14.2C6.3 12.5 5.5 10.4 5.5 8S6.3 3.5 8 1.8Z" /></svg>;

function AesFooter({ language }) {
  const copy = translations[language].footer;
  const contactCopy = translations[language].home.contact;
  const year = new Date().getFullYear();
  const copyright = copy.copyright.replace(/\d{4}/, String(year));

  return <footer className="aes-footer" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <div className="aes-footer-grid">
      <div>
        <a className="aes-footer-logo" href="/" aria-label={translations[language].header.brandHome}>
          <img src="/assets/legacy/brand.png" alt={copy.brandAlt} width="325" height="145" loading="lazy" />
        </a>
        <p className="aes-footer-tagline">{copy.description}</p>
      </div>
      <div>
        <p className="aes-label">{copy.company}</p>
        <ul>
          {navItems.map((item, index) => <li key={item.href}>
            <a className="aes-footer-link aes-footer-link--caps" href={item.href}><Chevron />{translations[language].nav[index]}</a>
          </li>)}
        </ul>
      </div>
      <div>
        <p className="aes-label">{copy.contact}</p>
        <ul>
          <li><a className="aes-footer-link" href={`tel:${businessContact.phoneLink}`}><PhoneIcon /><span dir="ltr">{businessContact.phone}</span></a></li>
          {businessContact.emails.map((email) => <li key={email}>
            <a className="aes-footer-link" href={`mailto:${email}`}><MailIcon /><span dir="ltr">{email}</span></a>
          </li>)}
          <li><a className="aes-footer-link" href={businessContact.mapUrl} target="_blank" rel="noreferrer"><PinIcon /><address>{copy.location}</address></a></li>
          <li><a className="aes-footer-link" href={businessContact.website} target="_blank" rel="noreferrer"><GlobeIcon /><span dir="ltr">flowersfoodeg.com</span></a></li>
        </ul>
      </div>
      <div>
        <p className="aes-label">{copy.follow}</p>
        <ul>
          {socials.map((social) => <li key={social.label}>
            <a className="aes-footer-link aes-footer-link--caps aes-footer-link--social" href={social.href} dir="ltr">{social.label}<External /></a>
          </li>)}
        </ul>
      </div>
    </div>

    <div className="aes-footer-map-block">
      <div className="aes-footer-map-head">
        <p className="aes-label">{contactCopy.findUs}</p>
        <a className="aes-label aes-footer-map-open" href={businessContact.mapUrl} target="_blank" rel="noreferrer">{contactCopy.openMap}<External /></a>
      </div>
      <div className="aes-footer-map">
        <iframe
          title={contactCopy.map}
          src={businessContact.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        {/* Place card over the map, in the style of Google's embedded place card */}
        <div className="aes-map-card">
          <p className="aes-map-card-title">{contactCopy.placeName}</p>
          <p className="aes-map-card-address">
            {copy.location}
            <span dir="ltr">{businessContact.coordinates}</span>
          </p>
          <div className="aes-map-card-actions">
            <a className="aes-map-card-open" href={businessContact.mapUrl} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7ZM14 3v2h3.6l-9.8 9.8 1.4 1.4L19 6.4V10h2V3h-7Z" /></svg>
              {contactCopy.openMapsShort}
            </a>
            <a className="aes-map-card-directions" href={businessContact.directionsUrl} target="_blank" rel="noreferrer" aria-label={contactCopy.directions} title={contactCopy.directions}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.7 11.3 12.7 2.3a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4ZM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5-3.5 3.5Z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div className="aes-footer-bottom">
      <p className="aes-label">{copyright}</p>
    </div>
  </footer>;
}

export default function Footer({ variant = 'default' }) {
  const { language } = useLanguage();
  if (variant === 'aes') return <AesFooter language={language} />;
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
          <a href={businessContact.mapUrl}>{copy.location}</a>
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
