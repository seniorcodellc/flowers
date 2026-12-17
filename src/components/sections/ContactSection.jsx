import SectionIntro from '../common/SectionIntro';
import { businessContact } from '../../data/siteData';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function ContactSection({ showMapOnly = false }) {
  const language = useContentLanguage();
  const copy = translations[language].home.contact;
  const mapLink = businessContact.mapUrl;
  const map = <div className={`contact-map${showMapOnly ? ' contact-map--full' : ''}`}>
    <div className="contact-map-header">
      <span>{copy.findUs}</span>
      <a className="contact-map-open" href={mapLink} target="_blank" rel="noreferrer">
        {copy.openMap}<span aria-hidden="true">↗</span>
      </a>
    </div>
    <iframe
      className="contact-map-frame"
      title={copy.map}
      src={businessContact.mapEmbedUrl}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
    <div className="contact-map-card" dir="ltr">
      <strong>Flowers Food Industries</strong>
      <span>{copy.map}</span>
      <a href={mapLink} target="_blank" rel="noreferrer">
        <span aria-hidden="true">{copy.openMapsShort}</span>
        <span className="contact-map-card-arrow" aria-hidden="true">↗</span>
      </a>
    </div>
  </div>;

  return <section className="contact-section section-pad" id="contact">
    <div className="container">
      {showMapOnly ? map : (
        <div className="row g-0 contact-card">
          <div className="col-lg-6 contact-details" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <SectionIntro hideEyebrow title={<>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></>} copy={copy.description} />
            <div className="contact-list">
              <div><b>{copy.phone}</b><a href={`tel:${businessContact.phoneLink}`}>{businessContact.phone}</a></div>
              <div><b>{copy.email}</b>{businessContact.emails.map((email) => <a href={`mailto:${email}`} key={email}>{email}</a>)}</div>
              <div><b>{copy.location}</b><a href={mapLink}>{copy.map}</a></div>
              <div><b>{copy.website}</b><a href={businessContact.website} target="_blank" rel="noreferrer">flowersfoodeg.com</a></div>
            </div>
          </div>
          <div className="col-lg-6 map-column">{map}</div>
        </div>
      )}
    </div>
  </section>;
}
