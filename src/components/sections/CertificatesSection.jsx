import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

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
        {copy.items.map((item) => <article className="certificate-item" key={item.mark}>
          <span className="certificate-mark" aria-hidden="true">{item.mark}</span>
          <h3>{item.heading}</h3>
          <h4>{item.title}</h4>
          <p>{item.description}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
