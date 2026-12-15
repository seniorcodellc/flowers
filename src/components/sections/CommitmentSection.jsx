import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function CommitmentSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.commitment;
  return <section className="commitment-section section-pad">
    <div className="container">
      <div className="about-page-overview" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <h2 className="about-page-title">{copy.titleFirst} {copy.titleSecond}</h2>
        <p className="about-page-description">{copy.description}</p>
        <span className="about-page-rule" aria-hidden="true" />
      </div>
      <div className="commitment-grid">
        {copy.cards.map((card) => <figure className="commitment-card" key={card.title}>
          <img
            className="commitment-card-image"
            src={`/assets/commitments/${card.image}`}
            alt={language === 'ar' ? '' : card.title}
            loading="lazy"
          />
          {language === 'ar' && <figcaption className="commitment-card-title">{card.title}</figcaption>}
        </figure>)}
      </div>
    </div>
  </section>;
}
