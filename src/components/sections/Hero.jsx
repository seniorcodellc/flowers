import { useEffect, useState } from 'react';
import Button from '../common/Button';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const heroImages = [
  '/assets/home/hero-tea.jpeg',
  '/assets/about/about-field.jpeg',
  '/assets/about/packaging-line.jpeg',
];

function Marquee() {
  const language = useContentLanguage();
  const words = translations[language].home.hero.marquee;
  return <div className="marquee"><div className="marquee-track">{[...words, ...words, ...words].map((word, index) => <span key={`${word}-${index}`}>{word}<b>·</b></span>)}</div></div>;
}

export default function Hero() {
  const language = useContentLanguage();
  const copy = translations[language].home.hero;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroImages.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, []);

  return <>
    <section className="hero" id="top">
      <div className="hero-images" aria-hidden="true">
        {heroImages.map((image, index) => <img
          className={`hero-image ${index === activeSlide ? 'is-active' : ''}`}
          key={image}
          src={image}
          alt=""
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={index === 0 ? 'high' : 'low'}
        />)}
      </div>
      <div className="hero-overlay" />
      <div className="hero-content container">
        <p className="eyebrow text-green mb-5">{copy.categories.map((category, index) => <span key={category}>{index > 0 && <i />}{category}</span>)}</p>
        <h1>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></h1>
        <div className="hero-bottom row align-items-center g-4">
          <div className="col-lg-auto"><Button href="/products">{copy.cta}</Button></div>
          <p className="hero-copy col-lg">{copy.description}</p>
          <div className="slide-controls col-lg-auto">
            <span>{copy.slide.replace(/^\d+/, String(activeSlide + 1).padStart(2, '0'))}</span>
            {heroImages.map((image, index) => <i className={index === activeSlide ? 'active' : ''} key={image} />)}
          </div>
        </div>
      </div>
      <div className="hero-caption">{copy.caption}</div>
    </section>
    <Marquee />
  </>;
}
