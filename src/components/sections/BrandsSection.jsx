import SectionIntro from '../common/SectionIntro';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

// Brand cards rebuilt from the signature banner design (dark green card, gold
// leaf mark, serif wordmark, pack with floor reflection) — but as live text,
// vector marks and transparent product cutouts, so they stay sharp at any size.

function GoldDefs({ id }) {
  return <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f6dc94" />
      <stop offset=".55" stopColor="#d8ab55" />
      <stop offset="1" stopColor="#a8772a" />
    </linearGradient>
  </defs>;
}

const leaf = 'M0 0 C-15 -14 -15 -38 0 -54 C15 -38 15 -14 0 0Z';

function KenzyMark() {
  return <svg className="aes-sig-mark" viewBox="-60 -62 120 72" aria-hidden="true">
    <GoldDefs id="kenzy-gold" />
    <g fill="url(#kenzy-gold)">
      <path d={leaf} />
      <path d={leaf} transform="translate(-6 2) rotate(-62) scale(.86)" />
      <path d={leaf} transform="translate(6 2) rotate(62) scale(.86)" />
    </g>
    <g fill="none" stroke="#3b2a0c" strokeWidth="1.6" strokeLinecap="round" opacity=".55">
      <path d="M0 -4 V-46" />
      <path d="M-9 -2 L-42 -22" />
      <path d="M9 -2 L42 -22" />
    </g>
  </svg>;
}

function MardinMark() {
  return <svg className="aes-sig-mark" viewBox="-60 -62 120 72" aria-hidden="true">
    <GoldDefs id="mardin-gold" />
    <g fill="url(#mardin-gold)">
      <path d="M-3 4 C-30 2 -50 -18 -52 -52 C-22 -50 -2 -30 -3 4Z" />
      <path d="M3 4 C30 2 50 -18 52 -52 C22 -50 2 -30 3 4Z" />
    </g>
    <g fill="none" stroke="#3b2a0c" strokeWidth="1.6" strokeLinecap="round" opacity=".55">
      <path d="M-5 0 C-18 -14 -30 -28 -44 -44" />
      <path d="M5 0 C18 -14 30 -28 44 -44" />
    </g>
  </svg>;
}

const brands = [
  {
    key: 'kenzy',
    name: 'Kenzy',
    Mark: KenzyMark,
    script: 'Premium Herbs',
    image: '/assets/products/kenzy/chamomile.webp',
    width: 825,
    height: 1400,
  },
  {
    key: 'mardin',
    name: 'Mardin',
    arabicName: 'ماردين',
    Mark: MardinMark,
    image: '/assets/products/mardin/cutout/green-tea-mint.webp',
    width: 953,
    height: 653,
  },
];

export default function BrandsSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.brands;

  return <section className="brands-section section-pad">
    <div className="container">
      <SectionIntro
        hideEyebrow
        title={<>{copy.titleFirst} <span>{copy.titleSecond}</span></>}
        copy={copy.description}
      />
      <div className="aes-sig-grid">
        {brands.map((brand, index) => {
          const brandCopy = copy.cards[index];
          const { Mark } = brand;
          return <a className={`aes-sig-card aes-sig-card--${brand.key}`} href={`/products?brand=${brand.name}#products`} key={brand.key}>
            <div className="aes-sig-copy">
              <div className="aes-sig-brand">
              <div className="aes-sig-lockup" lang="en" dir="ltr">
                <Mark />
                <h3 className="aes-sig-wordmark">{brand.name}<sup>®</sup></h3>
                {brand.script && <span className="aes-sig-script">{brand.script}</span>}
                {brand.arabicName && <span className="aes-sig-arabic" lang="ar" dir="rtl">{brand.arabicName}</span>}
              </div>
              <p className={`aes-sig-tagline aes-sig-tagline--${brand.key}`}>
                <span>{brandCopy.tagline}</span>
              </p>
              </div>
              <p className="aes-sig-description">{brandCopy.description}</p>
              <span className="aes-sig-cta">{copy.cta}<svg className="aes-sig-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </div>
            <div className="aes-sig-stage">
              <div className="aes-sig-pack">
                <img
                  src={brand.image}
                  width={brand.width}
                  height={brand.height}
                  alt={`${brand.name} — ${brandCopy.title}`}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
                <img className="aes-sig-reflection" src={brand.image} width={brand.width} height={brand.height} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable="false" />
              </div>
            </div>
          </a>;
        })}
      </div>
    </div>
  </section>;
}
