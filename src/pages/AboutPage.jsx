import AnimatedStat from '../components/common/AnimatedStat';
import AnimatedImage from '../components/common/AnimatedImage';
import AesPageHero from '../components/common/AesPageHero';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

// Mission / vision / values imagery — HD crops of the site photography,
// each shown at or below its natural size.
const valueImages = {
  quality: '/assets/about/hd/value-quality.webp',
  innovation: '/assets/about/hd/value-innovation.webp',
  integrity: '/assets/about/hd/value-integrity.webp',
  leaf: '/assets/about/hd/value-authenticity.webp',
  reliability: '/assets/about/hd/value-reliability.webp',
  excellence: '/assets/about/hd/value-excellence.webp',
};

const valueIcons = {
  quality: <><circle cx="24" cy="19" r="12" /><path d="m24 12.8 2 4.1 4.5.6-3.3 3.1.8 4.5L24 23l-4 2.1.8-4.5-3.3-3.1 4.5-.6ZM16.5 28.5 13 42l6.5-3.2L24 44M31.5 28.5 35 42l-6.5-3.2L24 44" /></>,
  innovation: <><path d="M18 34h12M19.5 39h9M24 6a12 12 0 0 0-7 21.7c1.3 1 2 2.3 2 3.8V34h10v-2.5c0-1.5.7-2.8 2-3.8A12 12 0 0 0 24 6Z" /><path d="m21 20 3 4 3-4" /></>,
  integrity: <><path d="M24 5 9 10.5v11.2C9 31.6 15.4 39.7 24 43c8.6-3.3 15-11.4 15-21.3V10.5Z" /><path d="m17.5 24 4.6 4.6 8.4-9.2" /></>,
  leaf: <><path d="M8 40c0-16 9-26 30-30 0 19-10 28-23 28-2.6 0-4.9-.5-7-1.4" /><path d="M8 40c6-9 12-15 21-21" /></>,
  reliability: <><path d="m4 20 7-7 7 3 6-3 6 3 7-3 7 7" /><path d="m11 13-7 11 4 4M37 13l7 11-4 4" /><path d="m18 16-5 6a2.5 2.5 0 0 0 3.6 3.4L22 21l9.5 9.5a2.4 2.4 0 0 1-3.4 3.4l-4.6-4.6M31.5 30.5l1.1 1.1a2.4 2.4 0 0 1-3.4 3.4l-3.9-3.9M29.2 35l.4.4a2.4 2.4 0 0 1-3.4 3.4l-3.4-3.4" /></>,
  excellence: <><path d="M24 6 28.6 17.4 41 18.3l-9.5 7.9 3 12.1L24 31.7l-10.5 6.6 3-12.1L7 18.3l12.4-.9Z" /></>,
};

export default function AboutPage() {
  const language = useContentLanguage();
  const copy = translations[language].aboutPage;
  const values = translations[language].home.values.cards;

  return <div className="aes-page about-page-aes" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <AesPageHero
      variant="image"
      image="/assets/home/hd/hero-field-2560.webp"
      imageAlt={copy.heroImageAlt}
      title={<>{copy.titleFirst} <span>{copy.titleSecond}</span></>}
    />

    {/* Our story: 5/7 split — portrait image, statement headline, two-column copy */}
    <section className="aes-section">
      <div className="aes-container">
        <p className="aes-label aes-label--accent">{copy.storyEyebrow}</p>
        <div className="aes-split aes-split--5-7">
          <AnimatedImage
            frameClassName="aes-media aes-media--portrait"
            imageClassName="aes-media-image"
            src="/assets/home/hd/about-tea-cup-1200.webp"
            alt={copy.storyImageAlt}
          />
          <div className="aes-stack">
            <h2 className="aes-h2">{copy.storyTitleFirst} <span>{copy.storyTitleSecond}</span></h2>
            <div className="aes-columns">
              {copy.storyParagraphs.map((paragraph) => <p className="aes-body" key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Stats strip */}
    <section className="aes-section aes-section--tight" aria-label={copy.statsLabel}>
      <div className="aes-container">
        <div className="aes-stat-grid">
          {copy.stats.map((stat, index) => <AnimatedStat
            key={stat.label}
            className="aes-stat"
            animate={index >= 2}
            useGrouping={index === 1}
            {...stat}
          />)}
        </div>
      </div>
    </section>

    {/* What we do: copy first, landscape image second */}
    <section className="aes-section">
      <div className="aes-container">
        <p className="aes-label aes-label--accent">{copy.manufacturingEyebrow}</p>
        <div className="aes-split aes-split--7-5">
          <div className="aes-stack">
            <h2 className="aes-h2">{copy.manufacturingTitleFirst} <span>{copy.manufacturingTitleSecond}</span></h2>
            {copy.manufacturingParagraphs.map((paragraph) => <p className="aes-body" key={paragraph}>{paragraph}</p>)}
            <ul className="aes-tags">
              {copy.disciplines.map((discipline) => <li key={discipline}>{discipline}</li>)}
            </ul>
          </div>
          <AnimatedImage
            frameClassName="aes-media aes-media--landscape"
            imageClassName="aes-media-image"
            src="/assets/home/hd/hero-packaging-1376.webp"
            alt={copy.manufacturingImageAlt}
          />
        </div>
      </div>
    </section>

    {/* Expertise: two image cards on a hairline grid */}
    <section className="aes-section">
      <div className="aes-container">
        <p className="aes-label aes-label--accent">{copy.expertiseEyebrow}</p>
        <h2 className="aes-h2 aes-section-title">{copy.expertiseTitleFirst} <span>{copy.expertiseTitleSecond}</span></h2>
        <div className="aes-card-grid">
          {copy.expertiseCards.map((card, index) => <article className="aes-card" key={card.title}>
            <AnimatedImage
              frameClassName="aes-media aes-media--wide"
              imageClassName="aes-media-image"
              src={index === 0 ? '/assets/home/hd/hero-field-1376.webp' : '/assets/home/hd/hero-tea-1376.webp'}
              alt={card.imageAlt}
            />
            <div className="aes-card-body">
              <p className="aes-label aes-label--accent">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="aes-h3">{card.title}</h3>
              <p className="aes-body">{card.description}</p>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    {/* Reach: big statement */}
    <section className="aes-section">
      <div className="aes-container">
        <p className="aes-label aes-label--accent">{copy.reachEyebrow}</p>
        <div className="aes-split aes-split--7-5 aes-split--top">
          <h2 className="aes-h2">{copy.reachTitleFirst} <span>{copy.reachTitleSecond}</span></h2>
          <p className="aes-body">{copy.reachDescription}</p>
        </div>
      </div>
    </section>

    {/* Mission, vision, values — the one raised panel, as on AES */}
    <section className="aes-section aes-section--raised">
      <div className="aes-container">
        <p className="aes-label aes-label--accent">{copy.purposeEyebrow}</p>
        <div className="aes-purpose-grid">
          {[
            { title: copy.missionTitle, text: copy.missionDescription, image: '/assets/about/hd/mission-blends-1536.webp', alt: copy.missionImageAlt, width: 1536, height: 1024 },
            { title: copy.visionTitle, text: copy.visionDescription, image: '/assets/about/hd/vision-field-1600.webp', alt: copy.visionImageAlt, width: 1600, height: 1000 },
          ].map((item, index) => <article className="aes-purpose-card" key={item.title}>
            <AnimatedImage
              frameClassName="aes-media aes-media--wide"
              imageClassName="aes-media-image"
              src={item.image}
              alt={item.alt}
            />
            <div className="aes-purpose-body">
              <span className="aes-label aes-label--accent">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="aes-h3">{item.title}</h3>
              <p className="aes-body">{item.text}</p>
            </div>
          </article>)}
        </div>
        <p className="aes-label aes-label--accent aes-values-label">{copy.valuesEyebrow}</p>
        <ul className="aes-value-cards">
          {values.map((value) => <li className="aes-value-card" key={value.title}>
            <img className="aes-value-photo" src={valueImages[value.icon]} width="800" height="1000" alt="" loading="lazy" decoding="async" draggable="false" />
            <div className="aes-value-content">
              <svg className="aes-value-icon" viewBox="0 0 48 48" aria-hidden="true">{valueIcons[value.icon]}</svg>
              <span className="aes-h3">{value.title}</span>
              <p className="aes-value-text">{value.text}</p>
            </div>
          </li>)}
        </ul>
      </div>
    </section>

    <QuoteForm variant="aes" />
  </div>;
}
