import AnimatedImage from '../components/common/AnimatedImage';
import PageHero from '../components/common/PageHero';
import SectionIntro from '../components/common/SectionIntro';
import Button from '../components/common/Button';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

const bagImages = [
  '/assets/private-label/tea-bag-sealed.webp',
  '/assets/private-label/tea-bag-stapled.webp',
  '/assets/private-label/tea-bag-knotted.webp',
];

export default function PrivateLabelPage() {
  const language = useContentLanguage();
  const copy = translations[language].privateLabelPage;

  return <div className="private-label-page" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <PageHero
      index="02"
      eyebrow={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span></>}
      description={copy.heroDescription}
      image="/assets/private-label/tea-bag-knotted.webp"
      imageAlt={copy.heroImageAlt}
    />

    <section className="section-pad private-page-content">
      <div className="container">
        <div className="row align-items-end g-5">
          <div className="col-lg-5">
            <SectionIntro
              eyebrow={copy.overviewEyebrow}
              title={<>{copy.overviewTitleFirst}<br /><span>{copy.overviewTitleSecond}</span></>}
            />
          </div>
          <div className="col-lg-5 offset-lg-1">
            <p className="large-copy">{copy.overviewDescription}</p>
            <Button href="/contact#quote" variant="green">{copy.quoteButton}</Button>
          </div>
        </div>
        <div className="private-process-grid">
          {copy.processSteps.map((step, index) => <article key={step.title}>
            <span>0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section-pad tea-formats-section">
      <div className="container">
        <SectionIntro
          eyebrow={copy.formatsEyebrow}
          title={<>{copy.formatsTitleFirst}<br /><span>{copy.formatsTitleSecond}</span></>}
          copy={copy.formatsDescription}
        />
        <div className="private-format-list">
          {copy.bagFormats.map((format, index) => <article className="private-format" key={format.title}>
            <div className="private-format-image">
              <AnimatedImage
                frameClassName="private-format-image-frame"
                imageClassName="private-format-product-image"
                src={bagImages[index]}
                alt={format.alt}
              />
              <span>0{index + 1}</span>
            </div>
            <div className="private-format-copy">
              <p className="eyebrow text-green">{format.detail}</p>
              <h3>{format.title}</h3>
              <p className="private-format-description">{format.description}</p>
              <div className="private-format-details">
                <div>
                  <h4>{copy.specificationsTitle}</h4>
                  <ul>{format.specifications.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div>
                  <h4>{copy.customizationTitle}</h4>
                  <ul>{format.customization.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="private-packaging-section section-pad">
      <div className="container">
        <div className="private-packaging-grid">
          <div className="private-packaging-copy">
            <SectionIntro
              eyebrow={copy.packagingEyebrow}
              title={<>{copy.packagingTitleFirst}<br /><span>{copy.packagingTitleSecond}</span></>}
              copy={copy.packagingDescription}
            />
            <ul className="private-packaging-options">
              {copy.packagingOptions.map((option, index) => <li key={option}>
                <span>0{index + 1}</span>{option}
              </li>)}
            </ul>
          </div>
          <AnimatedImage
            frameClassName="private-packaging-image-frame"
            imageClassName="private-packaging-image"
            src="/assets/labels/Custom packaging.jpeg"
            alt={copy.packagingImageAlt}
          />
        </div>
        <div className="private-label-cta">
          <div>
            <p className="eyebrow text-green">{copy.ctaEyebrow}</p>
            <h2>{copy.ctaTitleFirst}<br /><span>{copy.ctaTitleSecond}</span></h2>
          </div>
          <Button href="/contact#quote" variant="green">{copy.ctaButton}</Button>
        </div>
      </div>
    </section>

    <QuoteForm />
  </div>;
}
