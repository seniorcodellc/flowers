import PageHero from '../components/common/PageHero';
import ProductsSection from '../components/sections/ProductsSection';
import HerbalBlendsSection from '../components/sections/HerbalBlendsSection';
import QuoteForm from '../components/sections/QuoteForm';

export default function ProductsPage() {
  return <><PageHero index="03" eyebrow="المنتجات" title={<>شاي وأعشاب<br /><span>من مصر للعالم.</span></>} image="/assets/products/export.png" imageAlt="شاي وأعشاب فلاورز للأسواق العالمية" /><ProductsSection showCatalog /><HerbalBlendsSection /><QuoteForm /></>;
}
