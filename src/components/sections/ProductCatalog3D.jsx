import { useRef, useState } from 'react';
import ArrowIcon from '../common/ArrowIcon';
import { products } from '../../data/siteData';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Pointer-driven 3D tilt: the card rotates toward the cursor while the pack
// floats on its own plane (translateZ) above a soft floor shadow.
export function Tilt3D({ className = '', children, max = 14 }) {
  const ref = useRef(null);
  const frame = useRef(0);

  const update = (event) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const node = ref.current;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      node.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`);
      node.style.setProperty('--ry', `${(x * max * 1.25).toFixed(2)}deg`);
      node.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
      node.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
      node.classList.add('is-tilting');
    });
  };

  const reset = () => {
    const node = ref.current;
    cancelAnimationFrame(frame.current);
    node.classList.remove('is-tilting');
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
  };

  return <div className={`aes-tilt ${className}`} ref={ref} onPointerMove={update} onPointerLeave={reset}>
    <div className="aes-tilt-inner">{children}</div>
  </div>;
}

function ProductCard3D({ product, index, language, copy }) {
  const name = language === 'ar' ? product.name : product.english;
  const brandName = copy.brandNames[product.brand];
  const pack = language === 'ar'
    ? product.pack.replace('25 tea bags', '٢٥ كيس شاي').replace('20 tea bags', '٢٠ كيس شاي').replace(' g', ' جم')
    : product.pack;
  const isTall = product.brand === 'Kenzy';

  return <li className="aes-product-item" style={{ '--i': index % 8 }}>
    <Tilt3D className="aes-product3d">
      <div className="aes-product3d-top">
        <span className="aes-label aes-label--accent">{String(index + 1).padStart(2, '0')}</span>
        <span className="aes-label">{brandName}</span>
      </div>
      <div className={`aes-product3d-stage${isTall ? ' is-tall' : ' is-wide'}`}>
        <span className="aes-product3d-floor" aria-hidden="true" />
        <img
          className="aes-product3d-pack"
          src={product.image}
          alt={`${name} — ${brandName}`}
          loading={index < 8 ? 'eager' : 'lazy'}
          decoding="async"
          draggable="false"
        />
      </div>
      <div className="aes-product3d-info">
        <p className="aes-label">{copy.cardLabel} · <bdi>{pack}</bdi></p>
        <h3 className="aes-h3">{name}</h3>
        <a className="aes-product3d-link" href="#quote" aria-label={`${copy.order} ${name}`}>
          {copy.order}<ArrowIcon />
        </a>
      </div>
      <span className="aes-product3d-glare" aria-hidden="true" />
    </Tilt3D>
  </li>;
}

export default function ProductCatalog3D() {
  const language = useContentLanguage();
  const copy = translations[language].home.products;
  const catalogLabel = translations[language].productsPage.catalogLabel;
  const [brandFilter, setBrandFilter] = useState(() => {
    const requested = new URLSearchParams(window.location.search).get('brand');
    return requested === 'Kenzy' || requested === 'Mardin' ? requested : 'all';
  });
  const visible = products.filter((product) => brandFilter === 'all' || product.brand === brandFilter);

  return <section className="aes-section aes-section--flush" id="products">
    <div className="aes-container">
      <div className="aes-catalog-head">
        <div className="aes-stack">
          <p className="aes-label aes-label--accent">{catalogLabel}</p>
          <h2 className="aes-h2">{copy.titleFirst} <span>{copy.titleSecond}</span></h2>
          <p className="aes-body">{copy.description}</p>
        </div>
        <div className="aes-chips aes-catalog-filters" role="group" aria-label={copy.filtersLabel}>
          <div>
            {copy.filters.map((filter) => <label key={filter.value}>
              <input
                type="radio"
                name="brand-filter"
                value={filter.value}
                checked={brandFilter === filter.value}
                onChange={() => setBrandFilter(filter.value)}
              />
              <span>{filter.label}<b className="aes-chip-count">{filter.value === 'all' ? products.length : products.filter((p) => p.brand === filter.value).length}</b></span>
            </label>)}
          </div>
        </div>
      </div>
      <ul className="aes-product-grid" key={brandFilter}>
        {visible.map((product, index) => <ProductCard3D
          key={product.id}
          product={product}
          index={index}
          language={language}
          copy={copy}
        />)}
      </ul>
    </div>
  </section>;
}

// Hero visual: three packs stacked in depth.
export function ProductShowcase3D() {
  const picks = ['mardin-lemon-ginger', 'kenzy-chamomile', 'mardin-green-tea-mint']
    .map((id) => products.find((product) => product.id === id));
  return <Tilt3D className="aes-showcase" max={10}>
    <span className="aes-showcase-floor" aria-hidden="true" />
    {picks.map((product, index) => <img
      key={product.id}
      className={`aes-showcase-pack aes-showcase-pack--${index}`}
      src={product.image}
      alt=""
      aria-hidden="true"
      decoding="async"
      draggable="false"
    />)}
  </Tilt3D>;
}
