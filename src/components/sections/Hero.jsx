import Button from '../common/Button';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

function Marquee() {
  const language = useContentLanguage();
  const words = translations[language].home.hero.marquee;
  return <div className="marquee"><div className="marquee-track">{[...words, ...words, ...words].map((word, index) => <span key={`${word}-${index}`}>{word}<b>·</b></span>)}</div></div>;
}

export default function Hero() {
  const language = useContentLanguage();
  const copy = translations[language].home.hero;
  return <section className="hero" id="top">
    <img className="hero-image" src="/assets/home/hero-tea.jpeg" alt={copy.imageAlt} />
    <div className="hero-overlay" />
    <div className="hero-content container">
      <p className="eyebrow text-green">{copy.categories.map((category, index) => <span key={category}>{index > 0 && <i />}{category}</span>)}</p>
      <h1>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></h1>
      <div className="hero-bottom row align-items-center g-4">
        <div className="col-lg-auto"><Button href="#products">{copy.cta}</Button></div>
        <p className="hero-copy col-lg">{copy.description}</p>
        <div className="slide-controls col-lg-auto"><span>{copy.slide}</span><i /><i /><i className="active" /></div>
      </div>
    </div>
    <div className="hero-caption">{copy.caption}</div>
    <Marquee />
  </section>;
}
