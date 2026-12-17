import { useState } from 'react';
import ArrowIcon from '../common/ArrowIcon';
import AnimatedImage from '../common/AnimatedImage';
import SectionIntro from '../common/SectionIntro';
import { featuredProducts, products } from '../../data/siteData';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

function ProductCard({ product, index, language, orderLabel, cardLabel }) {
  const name = language === 'ar' ? product.name : product.english;
  const brandName = translations[language].home.products.brandNames[product.brand];
  const pack = language === 'ar'
    ? product.pack.replace('25 tea bags', '٢٥ كيس شاي').replace('20 tea bags', '٢٠ كيس شاي').replace(' g', ' جم')
    : product.pack;
  return <article className={`product-card product-${product.tone}`}>
    <div className="product-number">{String(index + 1).padStart(2, '0')}</div>
    <span className="product-brand">{brandName}</span>
    <AnimatedImage
      frameClassName="product-card-image-frame"
      imageClassName="product-card-image"
      src={product.image}
      alt={`${name} - ${brandName}`}
    />
    <div className="product-info">
      <p>{cardLabel} · {pack}</p>
      <h3>{name}</h3>
      <a href="#quote" aria-label={`${orderLabel} ${name}`}><ArrowIcon /></a>
    </div>
  </article>;
}

export default function ProductsSection({ showCatalog = false, productLimit = null }) {
  const [brandFilter, setBrandFilter] = useState(() => {
    const requestedBrand = new URLSearchParams(window.location.search).get('brand');
    return requestedBrand === 'Kenzy' || requestedBrand === 'Mardin' ? requestedBrand : 'all';
  });
  const language = useContentLanguage();
  const copy = translations[language].home.products;
  const productList = showCatalog
    ? products
    : productLimit
      ? products.slice(0, productLimit)
      : featuredProducts;
  const visibleProducts = productList
    .filter((product) => brandFilter === 'all' || product.brand === brandFilter);
  return <section className="products-section section-pad" id="products">
    <div className="container">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-4 mb-5">
        <SectionIntro
          hideEyebrow={!showCatalog}
          title={<>{copy.titleFirst} <span>{copy.titleSecond}</span></>}
          copy={copy.description}
        />
        <a className="text-link" href="/products">{showCatalog ? copy.all : copy.seeAll} <ArrowIcon /></a>
      </div>
      {showCatalog && <div className="product-filters" role="group" aria-label={copy.filtersLabel}>
        {copy.filters.map((filter) => <button
          className={brandFilter === filter.value ? 'is-active' : ''}
          key={filter.value}
          type="button"
          aria-pressed={brandFilter === filter.value}
          onClick={() => setBrandFilter(filter.value)}
        >{filter.label}</button>)}
      </div>}
      <div className="row g-3">
        {visibleProducts.map((product, index) => <div className="col-sm-6 col-lg-3" key={product.id}>
          <ProductCard product={product} index={index} language={language} orderLabel={copy.order} cardLabel={copy.cardLabel} />
        </div>)}
      </div>
    </div>
  </section>;
}
