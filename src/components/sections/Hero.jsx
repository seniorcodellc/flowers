import { useEffect, useState } from 'react';
import ArrowIcon from '../common/ArrowIcon';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

// Each slide ships a 1376px and a 2560px source so full-screen and high-DPI
// screens get enough pixels instead of upscaling a small JPEG.
const heroSlides = [
  { name: 'hero-tea', label: { en: 'Herbal tea', ar: 'شاي أعشاب' } },
  { name: 'hero-field', label: { en: 'Fields', ar: 'الحقول' } },
  { name: 'hero-packaging', label: { en: 'Production', ar: 'الإنتاج' } },
];

const slideSrcSet = (name) => `/assets/home/hd/${name}-1376.webp 1376w, /assets/home/hd/${name}-2560.webp 2560w`;

function Marquee({ words }) {
  const items = [...words, ...words, ...words, ...words];
  return <div className="aes-hero-marquee" aria-hidden="true">
    <div className="aes-hero-marquee-track">
      {items.map((word, index) => <span key={`${word}-${index}`}>{word}<b>·</b></span>)}
    </div>
  </div>;
}

export default function Hero() {
  const language = useContentLanguage();
  const copy = translations[language].home.hero;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(intervalId);
  }, [activeSlide]);

  return <section className="aes-hero" id="top">
    <div className="aes-hero-media" aria-hidden="true">
      {heroSlides.map((slide, index) => <div
        className={`aes-hero-slide${index === activeSlide ? ' is-active' : ''}`}
        key={slide.name}
      >
        <img
          src={`/assets/home/hd/${slide.name}-2560.webp`}
          srcSet={slideSrcSet(slide.name)}
          // object-fit: cover — on tall screens the image is drawn ~1.79× the viewport height wide.
          sizes="(max-aspect-ratio: 16/9) 179vh, 100vw"
          alt=""
          width="2560"
          height="1429"
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={index === 0 ? 'high' : 'low'}
          draggable="false"
        />
      </div>)}
      <div className="aes-hero-shade aes-hero-shade--bottom" />
      <div className="aes-hero-shade aes-hero-shade--side" />
      <div className="aes-hero-shade aes-hero-shade--top" />
    </div>

    <div className="aes-hero-side" aria-hidden="true">
      <span>{copy.caption}</span>
      <i />
    </div>

    <div className="aes-hero-content">
      <p className="aes-label aes-hero-eyebrow aes-rise">{copy.categories.join(' | ')}</p>
      <h1 className="aes-hero-title">
        <span className="aes-rise" style={{ animationDelay: '80ms' }}>{copy.titleFirst}</span>
        <span className="aes-hero-title-accent aes-rise" style={{ animationDelay: '160ms' }}>
          {copy.titleSecond}
          <i className="aes-draw" aria-hidden="true" />
        </span>
      </h1>
      <div className="aes-hero-actions aes-rise" style={{ animationDelay: '240ms' }}>
        <a className="aes-btn aes-btn--solid" href="/products">{copy.cta}<ArrowIcon /></a>
        <p className="aes-hero-copy">{copy.description}</p>
      </div>
    </div>

    <div className="aes-hero-pager">
      <span className="aes-label">{String(activeSlide + 1).padStart(2, '0')} — {heroSlides[activeSlide].label[language]}</span>
      <div>
        {heroSlides.map((slide, index) => <button
          type="button"
          key={slide.name}
          className={index === activeSlide ? 'is-active' : ''}
          aria-label={slide.label[language]}
          aria-pressed={index === activeSlide}
          onClick={() => setActiveSlide(index)}
        />)}
      </div>
    </div>

    <Marquee words={copy.marquee} />
  </section>;
}
