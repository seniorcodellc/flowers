import AesPageHero from '../components/common/AesPageHero';
import ArrowIcon from '../components/common/ArrowIcon';
import ProductCatalog3D, { ProductShowcase3D } from '../components/sections/ProductCatalog3D';
import HerbalBlendsSection from '../components/sections/HerbalBlendsSection';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

export default function ProductsPage() {
  const language = useContentLanguage();
  const copy = translations[language].productsPage;

  return <div className="aes-page products-page-aes" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <AesPageHero
      variant="full"
      image="/assets/home/hd/hero-tea-2560.webp"
      imageAlt={copy.heroImageAlt}
      label={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span></>}
      description={copy.heroDescription}
      aside={<ProductShowcase3D />}
      actions={<>
        <a className="aes-btn aes-btn--solid" href="#products">{copy.exploreCta}<ArrowIcon /></a>
        <a className="aes-btn aes-btn--outline" href="#quote">{translations[language].header.quote}</a>
      </>}
    />
    <ProductCatalog3D />
    <HerbalBlendsSection />
    <QuoteForm variant="aes" />
  </div>;
}
