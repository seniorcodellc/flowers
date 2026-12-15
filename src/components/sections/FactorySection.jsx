import Button from '../common/Button';
import SectionIntro from '../common/SectionIntro';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function FactorySection() {
  const language = useContentLanguage();
  const copy = translations[language].home.factory;
  return <section className="factory-section section-pad">
    <div className="container">
      <div className="factory-layout">
        <div className="factory-copy" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <SectionIntro
            hideEyebrow
            title={<>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></>}
            copy={copy.description}
          />
          <Button href="/private-label" variant="light">{copy.cta}</Button>
          <ul className="factory-features">
            {copy.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
        <img src="/assets/about/packaging-line.jpeg" alt={copy.imageAlt} />
      </div>
    </div>
  </section>;
}
