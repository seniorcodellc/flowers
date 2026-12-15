import { useState } from 'react';
import Button from '../common/Button';
import SectionIntro from '../common/SectionIntro';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function PrivateLabelSolutionsSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.privateSolutions;
  const [activeIndex, setActiveIndex] = useState(0);

  return <section className="private-solutions-section section-pad">
    <div className="container">
      <SectionIntro
        hideEyebrow
        title={<>{copy.titleFirst} <span>{copy.titleSecond}</span></>}
        copy={copy.description}
      />
      <div className="private-solutions-layout">
        <div className="private-solutions-list">
          {copy.cards.map((card, index) => {
            const isActive = activeIndex === index;
            return <button
              className={`private-solution-item${isActive ? ' is-active' : ''}`}
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              type="button"
              aria-pressed={isActive}
              key={card.title}
              onPointerEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
            >
              <span className="solution-index">0{index + 1}.</span>
              <span className="private-solution-content">
                <h3>{card.title}</h3>
                <span>{card.text}</span>
              </span>
              <span className="solution-arrow" aria-hidden="true">→</span>
            </button>;
          })}
          <Button href="/private-label" variant="green" className="private-solutions-cta">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4C11 4 5 7 5 14c0 3 2 5 5 5 7 0 10-6 10-15Z" /><path d="M4 21c3-5 7-9 12-12" /></svg>
            {copy.cta}
          </Button>
        </div>
        <div className="private-solutions-visual" role="img" aria-label={copy.cards[activeIndex].imageAlt}>
          {copy.cards.map((card, index) => <img
            className={`private-solutions-image${activeIndex === index ? ' is-active' : ''}`}
            src={encodeURI(card.image)}
            alt=""
            aria-hidden="true"
            loading={index === 0 ? 'eager' : 'lazy'}
            key={card.image}
          />)}
        </div>
      </div>
    </div>
  </section>;
}
