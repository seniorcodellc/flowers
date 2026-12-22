import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

// Vector icons keep the cards sharp at any size or pixel density; the original
// 200px artwork is only used (upscaled + masked) for the photo strip at the bottom.
const icons = {
  'advanced-manufacturing.png': <><circle cx="24" cy="24" r="6" /><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M11.3 36.7l3.5-3.5M33.2 14.8l3.5-3.5" /><circle cx="24" cy="24" r="12.5" /></>,
  'food-safety.png': <><path d="M24 5 9 10.5v11.2C9 31.6 15.4 39.7 24 43c8.6-3.3 15-11.4 15-21.3V10.5Z" /><path d="m17.5 24 4.6 4.6 8.4-9.2" /></>,
  'international-standards.png': <><circle cx="24" cy="24" r="17" /><path d="M7 24h34M24 7c4.6 4.6 7 10.3 7 17s-2.4 12.4-7 17c-4.6-4.6-7-10.3-7-17s2.4-12.4 7-17ZM9.5 15h29M9.5 33h29" /></>,
  'long-term-partnerships.png': <><path d="m4 20 7-7 7 3 6-3 6 3 7-3 7 7" /><path d="m11 13-7 11 4 4M37 13l7 11-4 4" /><path d="m18 16-5 6a2.5 2.5 0 0 0 3.6 3.4L22 21l9.5 9.5a2.4 2.4 0 0 1-3.4 3.4l-4.6-4.6M31.5 30.5l1.1 1.1a2.4 2.4 0 0 1-3.4 3.4l-3.9-3.9M29.2 35l.4.4a2.4 2.4 0 0 1-3.4 3.4l-3.4-3.4" /></>,
  'natural-ingredients.png': <><path d="M8 40c0-16 9-26 30-30 0 19-10 28-23 28-2.6 0-4.9-.5-7-1.4" /><path d="M8 40c6-9 12-15 21-21" /></>,
  'quality-excellence.png': <><circle cx="24" cy="19" r="12" /><path d="m24 12.8 2 4.1 4.5.6-3.3 3.1.8 4.5L24 23l-4 2.1.8-4.5-3.3-3.1 4.5-.6ZM16.5 28.5 13 42l6.5-3.2L24 44M31.5 28.5 35 42l-6.5-3.2L24 44" /></>,
};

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
      <ul className="commitment-grid aes-commitment-grid">
        {copy.cards.map((card) => <li className="aes-commitment-card" key={card.title}>
          <img
            className="aes-commitment-photo"
            src={`/assets/home/hd/commitment-${card.image.replace('.png', '.webp')}`}
            alt=""
            aria-hidden="true"
            width="600"
            height="822"
            loading="lazy"
            decoding="async"
          />
          <svg className="aes-commitment-icon" viewBox="0 0 48 48" aria-hidden="true">{icons[card.image]}</svg>
          <h3>{card.title}</h3>
          <i aria-hidden="true" />
        </li>)}
      </ul>
    </div>
  </section>;
}
