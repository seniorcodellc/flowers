import AnimatedImage from '../components/common/AnimatedImage';
import AesPageHero from '../components/common/AesPageHero';
import ArrowIcon from '../components/common/ArrowIcon';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

// Product photography from the Private Label brief (PDF). The brief only holds
// them at ~500–690px, so each is capped at its natural CSS width (never stretched)
// and high-density screens get a 2× Lanczos-enhanced copy via srcset.
const formatImages = [
  { src: '/assets/private-label/pdf/single-chamber', width: 560, height: 580 },
  { src: '/assets/private-label/pdf/double-stapled', width: 500, height: 560 },
  { src: '/assets/private-label/pdf/double-knotted', width: 543, height: 590 },
];
const packagingImage = { src: '/assets/private-label/pdf/packaging', width: 690, height: 522 };

// Process steps: blend → bag format → packaging → manufacturing (3:2 HD crops).
const stepImages = [
  '/assets/private-label/hd/step-blend.webp',
  '/assets/private-label/hd/step-format.webp',
  '/assets/private-label/hd/step-packaging.webp',
  '/assets/private-label/hd/step-manufacturing.webp',
];

const pad = (index) => String(index + 1).padStart(2, '0');

function ProductShot({ image, alt }) {
  return <AnimatedImage
    frameClassName="aes-pl-shot"
    frameStyle={{ '--shot-w': `${image.width}px` }}
    imageClassName="aes-pl-shot-image"
    src={`${image.src}.webp`}
    srcSet={`${image.src}.webp 1x, ${image.src}@2x.webp 2x`}
    width={image.width}
    height={image.height}
    alt={alt}
  />;
}

// Wraps the highlighted phrase (e.g. "retail-ready") in <strong>.
function withHighlight(text, highlight) {
  const at = highlight ? text.indexOf(highlight) : -1;
  if (at < 0) return text;
  return <>{text.slice(0, at)}<strong>{highlight}</strong>{text.slice(at + highlight.length)}</>;
}

export default function PrivateLabelPage() {
  const language = useContentLanguage();
  const copy = translations[language].privateLabelPage;

  return <div className="aes-page private-label-aes" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <AesPageHero
      variant="full"
      image="/assets/private-label/hd/hero-manufacturing-2560.webp"
      imageAlt={copy.heroImageAlt}
      label={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span><br /><small className="aes-pl-hero-sub">{copy.heroTitleThird}</small></>}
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
        <div className="aes-split aes-split--7-5">
          <h2 className="aes-h2">{copy.overviewTitleFirst} <span>{copy.overviewTitleSecond}</span></h2>
          <p className="aes-body">{copy.overviewDescription}</p>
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
        <div className="aes-split aes-split--7-5">
          <h2 className="aes-h2">{copy.formatsTitleFirst} <span>{copy.formatsTitleSecond}</span></h2>
          <p className="aes-body">{copy.formatsDescription}</p>
        </div>
        <div className="aes-format-list">
          {copy.bagFormats.map((format, index) => <article className={`aes-format${index % 2 ? ' is-flipped' : ''}`} key={`${format.title}-${format.subtitle}`}>
            <div className="aes-format-media aes-format-media--shot">
              <ProductShot image={formatImages[index]} alt={format.alt} />
              <span className="aes-format-index" aria-hidden="true">{pad(index)}</span>
            </div>
            <div className="aes-stack">
              <p className="aes-label aes-label--accent"><bdi>{format.weight}</bdi>{format.note && <> · {format.note}</>}</p>
              <h3 className="aes-h2 aes-format-title">{format.title} <span>{format.subtitle}</span></h3>
              <div className="aes-format-text">
                {format.paragraphs.map((paragraph) => <p className="aes-body" key={paragraph}>{paragraph}</p>)}
              </div>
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
        <div className="aes-split aes-split--5-7">
          <div className="aes-stack">
            <h2 className="aes-h2">{copy.packagingTitleFirst} <span>{copy.packagingTitleSecond}</span></h2>
            <p className="aes-body aes-pl-paragraph">{withHighlight(copy.packagingDescription, copy.packagingHighlight)}</p>
            <ol className="aes-option-list">
              {copy.packagingOptions.map((option, index) => <li key={option.title}>
                <span className="aes-label aes-label--accent">{pad(index)}</span>
                <span className="aes-option-text">{option.title}<small>{option.note}</small></span>
              </li>)}
            </ol>
          </div>
          <ProductShot image={packagingImage} alt={copy.packagingImageAlt} />
        </div>
      </div>
    </section>

    <QuoteForm variant="aes" />
  </div>;
}
