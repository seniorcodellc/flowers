import AnimatedStat from '../components/common/AnimatedStat';
import AnimatedImage from '../components/common/AnimatedImage';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

export default function AboutPage() {
  const language = useContentLanguage();
  const copy = translations[language].aboutPage;
  const values = translations[language].home.values.cards;

  return <div className="about-page about-aes" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <section className="about-aes-hero" aria-labelledby="about-aes-title">
      <img src="/assets/about/about-field.jpeg" alt={copy.heroImageAlt} />
      <div className="about-aes-hero-overlay" />
      <div className="container about-aes-hero-content">
        <h1 id="about-aes-title">{copy.titleFirst} <span>{copy.titleSecond}</span></h1>
      </div>
    </section>

    <section className="about-aes-story">
      <div className="container">
        <p className="about-aes-kicker">{copy.storyEyebrow}</p>
        <div className="about-aes-story-grid">
          <AnimatedImage frameClassName="about-aes-image-frame" imageClassName="about-aes-image" src="/assets/about/about-tea-cup.png" alt={copy.storyImageAlt} />
          <div className="about-aes-story-copy">
            <h2>{copy.storyTitleFirst} <span>{copy.storyTitleSecond}</span></h2>
            <div className="about-aes-story-text">
              {copy.storyParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="about-aes-stats" aria-label={copy.statsLabel}>
      <div className="container about-aes-stats-grid">
        {copy.stats.map((stat, index) => <AnimatedStat
          key={stat.label}
          className="about-aes-stat"
          animate={index >= 2}
          useGrouping={index === 1}
          {...stat}
        />)}
      </div>
    </section>

    <section className="about-aes-manufacturing">
      <div className="container">
        <p className="about-aes-kicker">{copy.manufacturingEyebrow}</p>
        <div className="about-aes-manufacturing-grid">
          <AnimatedImage frameClassName="about-aes-image-frame" imageClassName="about-aes-image" src="/assets/about/packaging-line.jpeg" alt={copy.manufacturingImageAlt} />
          <div className="about-aes-manufacturing-copy">
            <h2>{copy.manufacturingTitleFirst} <span>{copy.manufacturingTitleSecond}</span></h2>
            <div className="about-aes-manufacturing-text">
              {copy.manufacturingParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <ul className="about-aes-disciplines">
              {copy.disciplines.map((discipline) => <li key={discipline}>{discipline}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="about-aes-expertise">
      <div className="container">
        <p className="about-aes-kicker">{copy.expertiseEyebrow}</p>
        <h2>{copy.expertiseTitleFirst} <span>{copy.expertiseTitleSecond}</span></h2>
        <div className="about-aes-expertise-grid">
          {copy.expertiseCards.map((card, index) => <article key={card.title}>
            <AnimatedImage
              frameClassName="about-aes-image-frame"
              imageClassName="about-aes-image"
              src={index === 0 ? '/assets/about/about-field.jpeg' : '/assets/about/packaging-line.jpeg'}
              alt={card.imageAlt}
            />
            <div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="about-aes-world">
      <div className="container">
        <p className="about-aes-kicker">{copy.reachEyebrow}</p>
        <h2>{copy.reachTitleFirst} <span>{copy.reachTitleSecond}</span></h2>
        <p>{copy.reachDescription}</p>
      </div>
    </section>

    <section className="about-aes-purpose">
      <div className="container">
        <p className="about-aes-kicker">{copy.purposeEyebrow}</p>
        <div className="about-aes-purpose-grid">
          <article>
            <h2>{copy.missionTitle}</h2>
            <p>{copy.missionDescription}</p>
          </article>
          <article>
            <h2>{copy.visionTitle}</h2>
            <p>{copy.visionDescription}</p>
          </article>
        </div>
        <div className="about-aes-values">
          <p className="about-aes-kicker">{copy.valuesEyebrow}</p>
          <ul>
            {values.map((value) => <li key={value.title}>{value.title}</li>)}
          </ul>
        </div>
      </div>
    </section>

    <QuoteForm />
  </div>;
}
