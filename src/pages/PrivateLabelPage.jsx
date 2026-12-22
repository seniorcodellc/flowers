import AnimatedImage from '../components/common/AnimatedImage';
import AesPageHero from '../components/common/AesPageHero';
import ArrowIcon from '../components/common/ArrowIcon';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

// Full-resolution sources only — every image is shown at or below its natural size.
const bagImages = [
  '/assets/private-label/hd/tea-bag-sealed-1024.webp',
  '/assets/private-label/hd/tea-bag-stapled-1024.webp',
  '/assets/private-label/hd/tea-bag-knotted-1024.webp',
];

// Process steps: blend → bag format → packaging → manufacturing (3:2 HD crops).
const stepImages = [
  '/assets/private-label/hd/step-blend.webp',
  '/assets/private-label/hd/step-format.webp',
  '/assets/private-label/hd/step-packaging.webp',
  '/assets/private-label/hd/step-manufacturing.webp',
];

const pad = (index) => String(index + 1).padStart(2, '0');

export default function PrivateLabelPage() {
  const language = useContentLanguage();
  const copy = translations[language].privateLabelPage;

  return <div className="aes-page private-label-aes" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <AesPageHero
      variant="full"
      image="/assets/private-label/hd/hero-manufacturing-2560.webp"
      imageAlt={copy.heroImageAlt}
      label={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst} <span>{copy.heroTitleSecond}</span></>}
      description={copy.heroDescription}
      actions={<>
        <a className="aes-btn aes-btn--solid" href="#quote">{copy.quoteButton}<ArrowIcon /></a>
        <a className="aes-btn aes-btn--outline" href="#formats">{copy.formatsCta}</a>
      </>}
    />

    {/* Overview + four-step process */}
    <section className="aes-section">
      <div className="aes-container">
        <p className="aes-label aes-label--accent">{copy.overviewEyebrow}</p>
        <div className="aes-split aes-split--7-5 aes-split--top">
          <h2 className="aes-h2">{copy.overviewTitleFirst} <span>{copy.overviewTitleSecond}</span></h2>
          <div className="aes-stack">
            <p className="aes-body">{copy.overviewDescription}</p>
            <div><a className="aes-btn aes-btn--solid" href="/contact#quote">{copy.quoteButton}<ArrowIcon /></a></div>
          </div>
        </div>
        <ol className="aes-step-grid">
          {copy.processSteps.map((step, index) => <li key={step.title}>
            <AnimatedImage
              frameClassName="aes-media aes-media--step"
              imageClassName="aes-media-image"
              src={stepImages[index]}
              alt=""
            />
            <div className="aes-step-body">
              <span className="aes-label aes-label--accent">{pad(index)}</span>
              <h3 className="aes-h3">{step.title}</h3>
              <p className="aes-body">{step.description}</p>
            </div>
          </li>)}
        </ol>
      </div>
    </section>

    {/* Tea bag formats: alternating image / spec rows */}
    <section className="aes-section" id="formats">
      <div className="aes-container">
        <p className="aes-label aes-label--accent">{copy.formatsEyebrow}</p>
        <div className="aes-split aes-split--7-5 aes-split--top">
          <h2 className="aes-h2">{copy.formatsTitleFirst} <span>{copy.formatsTitleSecond}</span></h2>
          <p className="aes-body">{copy.formatsDescription}</p>
        </div>
        <div className="aes-format-list">
          {copy.bagFormats.map((format, index) => <article className={`aes-format${index % 2 ? ' is-flipped' : ''}`} key={format.title}>
            <div className="aes-format-media">
              <AnimatedImage
                frameClassName="aes-media aes-media--square"
                imageClassName="aes-media-image"
                src={bagImages[index]}
                alt={format.alt}
              />
              <span className="aes-format-index" aria-hidden="true">{pad(index)}</span>
            </div>
            <div className="aes-stack">
              <p className="aes-label aes-label--accent">{format.detail}</p>
              <h3 className="aes-h2 aes-format-title">{format.title}</h3>
              <p className="aes-body">{format.description}</p>
              <div className="aes-format-specs">
                <div>
                  <h4 className="aes-label">{copy.specificationsTitle}</h4>
                  <ul>{format.specifications.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div>
                  <h4 className="aes-label">{copy.customizationTitle}</h4>
                  <ul>{format.customization.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    {/* Packaging: the one raised panel */}
    <section className="aes-section aes-section--raised">
      <div className="aes-container">
        <p className="aes-label aes-label--accent">{copy.packagingEyebrow}</p>
        <div className="aes-split aes-split--5-7">
          <div className="aes-stack">
            <h2 className="aes-h2">{copy.packagingTitleFirst} <span>{copy.packagingTitleSecond}</span></h2>
            <p className="aes-body">{copy.packagingDescription}</p>
            <ol className="aes-option-list">
              {copy.packagingOptions.map((option, index) => <li key={option}>
                <span className="aes-label aes-label--accent">{pad(index)}</span>{option}
              </li>)}
            </ol>
          </div>
          <AnimatedImage
            frameClassName="aes-media aes-media--landscape"
            imageClassName="aes-media-image"
            src="/assets/private-label/hd/custom-packaging-1536.webp"
            alt={copy.packagingImageAlt}
          />
        </div>
      </div>
    </section>

    <QuoteForm variant="aes" />
  </div>;
}
