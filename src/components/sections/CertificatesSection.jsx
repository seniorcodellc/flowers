import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const certificateImages = {
  NFSA: '/assets/certificates/nfsa.png',
  ISO9001: '/assets/certificates/ISO9001.png',
  ISO22000: '/assets/certificates/iso22000.png',
  HALAL: '/assets/certificates/halal.png',
  FDA: '/assets/certificates/fda.png',
};

// 4x transparent rebuilds of the logos — crisp on high-density screens.
const certificateLogos = {
  NFSA: { src: '/assets/certificates/hd/nfsa.webp', width: 369, height: 305 },
  ISO9001: { src: '/assets/certificates/hd/iso9001.webp', width: 246, height: 286 },
  ISO22000: { src: '/assets/certificates/hd/iso22000.webp', width: 250, height: 286 },
  HALAL: { src: '/assets/certificates/hd/halal.webp', width: 261, height: 273 },
  FDA: { src: '/assets/certificates/hd/fda.webp', width: 365, height: 148 },
};

function AesCertificates({ language }) {
  const copy = translations[language].home.certificates;
  const pageCopy = translations[language].certificatesPage;
  return <section className="aes-section aes-section--flush" id="certificates">
    <div className="aes-container">
      <p className="aes-label aes-label--accent">{pageCopy.listLabel}</p>
      <div className="aes-split aes-split--7-5 aes-split--top">
        <h2 className="aes-h2">{copy.title}</h2>
        <p className="aes-body">{pageCopy.intro}</p>
      </div>
      <ul className="aes-cert-grid">
        {copy.items.map((item, index) => {
          const logo = certificateLogos[item.mark.replace(/\s/g, '')];
          return <li className="aes-cert" key={item.mark}>
            <div className="aes-cert-top">
              <span className="aes-label aes-label--accent">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="aes-cert-logo">
              <img src={logo.src} width={logo.width} height={logo.height} alt={item.heading} loading="lazy" decoding="async" />
            </div>
            <p className="aes-label aes-label--accent">{item.heading}</p>
            <h3 className="aes-h3">{item.title}</h3>
            <p className="aes-body">{item.description}</p>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}

export default function CertificatesSection({ variant = 'default' }) {
  const language = useContentLanguage();
  if (variant === 'aes') return <AesCertificates language={language} />;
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
