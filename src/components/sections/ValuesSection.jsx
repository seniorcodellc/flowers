import SectionIntro from '../common/SectionIntro';
import HomeSectionHeading from '../common/HomeSectionHeading';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

function ValueIcon({ type }) {
  if (type === 'leaf') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4C11 4 5 7 5 14c0 3 2 5 5 5 7 0 10-6 10-15Z" /><path d="M4 21c3-5 7-9 12-12" /></svg>;
  }
  if (type === 'quality') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 6v5c0 5-3 8-8 10-5-2-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></svg>;
  }
  if (type === 'innovation') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6m-5 3h4m-5-6a7 7 0 1 1 6 0c-.8.5-1 1.2-1 3h-4c0-1.8-.2-2.5-1-3Z" /></svg>;
  }
  if (type === 'integrity') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 12 4-4 5 1 5-1 4 4-7 7-4-1-7-6Z" /><path d="m8 13 3 2 5-5" /></svg>;
  }
  if (type === 'reliability') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 6v5c0 5-3 8-8 10-5-2-8-5-8-10V6l8-3Z" /><path d="m8 12 2.5 2.5L16 9" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></svg>;
}

export default function ValuesSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.values;
  return <section className="values-section section-pad">
    <div className="container">
      <HomeSectionHeading title={copy.eyebrow} />
      <SectionIntro
        hideEyebrow
        title={<>{copy.titleFirst} <span>{copy.titleSecond}</span></>}
        copy={copy.description}
      />
      <div className="values-grid">
        {copy.cards.map((card) => <article className="value-card" key={card.title}>
          <ValueIcon type={card.icon} />
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
