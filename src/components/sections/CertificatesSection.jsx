import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const certificateImages = {
  NFSA: '/assets/certificates/nfsa.png',
  ISO9001: '/assets/certificates/ISO9001.png',
  ISO22000: '/assets/certificates/iso22000.png',
  HALAL: '/assets/certificates/halal.png',
  FDA: '/assets/certificates/fda.png',
};

export default function CertificatesSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.certificates;
  return <section className="certificates-section section-pad" id="certificates">
    <div className="container">
      <div className="certificate-overview" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <h2 className="about-page-title">{copy.title}</h2>
        <p className="about-page-description">{copy.description}</p>
        <span className="about-page-rule" aria-hidden="true" />
      </div>
      <div className="certificate-cards">
        {copy.items.map((item) => {
          const image = certificateImages[item.mark.replace(/\s/g, '')];
          return <article className="certificate-item" key={item.mark}>
            <span className="certificate-mark">
              <img className="certificate-image" src={image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            </span>
            <h3>{item.heading}</h3>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
