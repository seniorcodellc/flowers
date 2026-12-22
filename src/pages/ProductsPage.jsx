import AesPageHero from '../components/common/AesPageHero';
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
      variant="statement"
      label={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span></>}
      description={copy.heroDescription}
      aside={<ProductShowcase3D />}
    />
    <ProductCatalog3D />
    <HerbalBlendsSection />
    <QuoteForm variant="aes" />
  </div>;
}
