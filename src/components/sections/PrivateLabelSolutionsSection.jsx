import SectionIntro from '../common/SectionIntro';
import HomeSectionHeading from '../common/HomeSectionHeading';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function PrivateLabelSolutionsSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.privateSolutions;

  return <section className="private-solutions-section section-pad">
    <div className="container">
      <HomeSectionHeading title={copy.eyebrow} />
      <SectionIntro
        hideEyebrow
        title={<>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></>}
        copy={copy.description}
      />
      <div className="private-solutions-grid">
        {copy.cards.map((card, index) => <article key={card.title}>
          <span className="solution-index">0{index + 1}</span>
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
