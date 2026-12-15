import AnimatedStat from '../common/AnimatedStat';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function AboutSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.story;
  const values = translations[language].home.values.cards.slice(0, 5).map((card) => card.title);
  return <section className="about-section section-pad" id="about">
    <div className="container">
      <div className="about-page-overview" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <h2 className="about-page-title">{copy.titleFirst} {copy.titleSecond}</h2>
        <p className="about-page-description">{copy.description}</p>
        <span className="about-page-rule" aria-hidden="true" />
      </div>
      <div className="about-page-stat-grid">
        {copy.stats.map((stat, index) => <AnimatedStat
          key={stat.label}
          className="about-page-stat"
          animate={index > 0}
          {...stat}
        />)}
      </div>
      <ul className="about-page-values-strip" aria-label={language === 'ar' ? 'قيمنا' : 'Our values'}>
        {values.map((value) => <li key={value}>{value}</li>)}
      </ul>
    </div>
  </section>;
}
