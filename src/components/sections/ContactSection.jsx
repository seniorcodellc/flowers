import SectionIntro from '../common/SectionIntro';
import HomeSectionHeading from '../common/HomeSectionHeading';
import { businessContact } from '../../data/siteData';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function ContactSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.contact;
  return <section className="contact-section section-pad" id="contact">
    <div className="container">
      <HomeSectionHeading title={copy.eyebrow} />
      <div className="row g-0 contact-card">
        <div className="col-lg-6 contact-details" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <SectionIntro hideEyebrow title={<>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></>} copy={copy.description} />
          <div className="contact-list">
            <div><b>{copy.phone}</b><a href={`tel:${businessContact.phoneLink}`}>{businessContact.phone}</a></div>
            <div><b>{copy.email}</b>{businessContact.emails.map((email) => <a href={`mailto:${email}`} key={email}>{email}</a>)}</div>
            <div><b>{copy.location}</b><a href="https://maps.google.com/?q=Giza%2C+Egypt">{copy.map}</a></div>
            <div><b>{copy.website}</b><a href={businessContact.website} target="_blank" rel="noreferrer">flowersfoodeg.com</a></div>
          </div>
        </div>
        <a className="col-lg-6 map-placeholder" href="https://maps.google.com/?q=Giza%2C+Egypt" target="_blank" rel="noreferrer" aria-label={copy.map}>
          <div className="map-pin">+</div>
          <span>{copy.map}</span>
        </a>
      </div>
    </div>
  </section>;
}
