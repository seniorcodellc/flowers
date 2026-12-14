import ArrowIcon from '../common/ArrowIcon';
import SectionIntro from '../common/SectionIntro';
import HomeSectionHeading from '../common/HomeSectionHeading';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const brands = [
  { name: 'Kenzy', image: '/assets/products/kenzy/chamomile.webp', alt: 'Kenzy chamomile herbal tea' },
  { name: 'Mardin', image: '/assets/products/mardin/green-tea-mint.webp', alt: 'Mardin green tea and mint' },
];

export default function BrandsSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.brands;

  return <section className="brands-section section-pad">
    <div className="container">
      <HomeSectionHeading title={copy.eyebrow} />
      <SectionIntro
        hideEyebrow
        title={<>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></>}
        copy={copy.description}
      />
      <div className="brands-grid">
        {brands.map((brand, index) => {
          const brandCopy = copy.cards[index];
          return <article className={`brand-card brand-card-${brand.name.toLowerCase()}`} key={brand.name}>
            <div className="brand-card-copy" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              <p>{brandCopy.name}</p>
              <h3>{brandCopy.title}</h3>
              <span>{brandCopy.description}</span>
              <a className="text-link" href={`/products?brand=${brand.name}#products`}>
                {copy.cta} <ArrowIcon />
              </a>
            </div>
            <img src={brand.image} alt={brand.alt} loading="lazy" />
          </article>;
        })}
      </div>
    </div>
  </section>;
}
