import SectionIntro from '../common/SectionIntro';
import HomeSectionHeading from '../common/HomeSectionHeading';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function AboutSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.story;
  return <section className="about-section section-pad" id="about">
    <div className="container">
      <HomeSectionHeading title={copy.eyebrow} />
      <div className="about-story-grid">
        <div className="about-story-copy" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <SectionIntro
            hideEyebrow
            title={<>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></>}
          />
          <p className="large-copy">{copy.description}</p>
          <p className="about-story-goal">{copy.goal}</p>
        </div>
        <div className="about-story-images">
          <img src="/assets/about/packaging-line.jpeg" alt={copy.factoryAlt} />
          <img src="/assets/about/about-field.jpeg" alt={copy.fieldAlt} />
        </div>
      </div>
      <div className="about-stat-grid">
        {copy.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
      </div>
    </div>
  </section>;
}
