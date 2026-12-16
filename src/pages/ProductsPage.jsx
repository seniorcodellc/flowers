import PageHero from '../components/common/PageHero';
import ProductsSection from '../components/sections/ProductsSection';
import HerbalBlendsSection from '../components/sections/HerbalBlendsSection';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

export default function ProductsPage() {
  const language = useContentLanguage();
  const copy = translations[language].productsPage;

  return <div className="products-page" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <PageHero
      index="03"
      eyebrow={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span></>}
      description={copy.heroDescription}
      image="/assets/products/export.webp"
      imageAlt={copy.heroImageAlt}
    />
    <ProductsSection showCatalog />
    <HerbalBlendsSection />
    <QuoteForm />
  </div>;
}
