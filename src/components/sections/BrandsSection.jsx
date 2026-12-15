import SectionIntro from '../common/SectionIntro';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const brands = [
  { name: 'Kenzy', image: '/assets/brands/kenzy-signature.png' },
  { name: 'Mardin', image: '/assets/brands/mardin-signature.png' },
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
      <div className="brands-grid">
        {brands.map((brand, index) => {
          const brandCopy = copy.cards[index];
          return <a className="brand-card" href={`/products?brand=${brand.name}#products`} key={brand.name}>
            <img src={brand.image} alt={`${brandCopy.name}. ${brandCopy.title}. ${brandCopy.description}`} loading="lazy" />
          </a>;
        })}
      </div>
    </div>
  </section>;
}
