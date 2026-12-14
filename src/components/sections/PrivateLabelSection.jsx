import Button from '../common/Button';
import SectionIntro from '../common/SectionIntro';
import HomeSectionHeading from '../common/HomeSectionHeading';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function PrivateLabelSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.privateLabel;
  return <section className="private-section section-pad" id="private-label">
    <div className="container">
      <HomeSectionHeading title={copy.eyebrow} />
      <div className="row align-items-center g-5">
        <div className="col-lg-6"><img className="private-image" src="/assets/private-label/tea-bag-knotted.webp" alt={copy.imageAlt} loading="lazy" /></div>
        <div className="col-lg-5 offset-lg-1" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <SectionIntro
            hideEyebrow
            title={<>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></>}
            copy={copy.description}
          />
          <Button href="/contact#quote" variant="green">{copy.cta}</Button>
        </div>
      </div>
    </div>
  </section>;
}
