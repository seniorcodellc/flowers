import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import ValuesSection from '../components/sections/ValuesSection';
import FactorySection from '../components/sections/FactorySection';
import ProductsSection from '../components/sections/ProductsSection';
import BrandsSection from '../components/sections/BrandsSection';
import PrivateLabelSection from '../components/sections/PrivateLabelSection';
import PrivateLabelSolutionsSection from '../components/sections/PrivateLabelSolutionsSection';
import CertificatesSection from '../components/sections/CertificatesSection';
import QuoteForm from '../components/sections/QuoteForm';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage() {
  return <div className="home-page">
    <Hero />
    <AboutSection />
    <ValuesSection />
    <FactorySection />
    <ProductsSection />
    <BrandsSection />
    <PrivateLabelSection />
    <PrivateLabelSolutionsSection />
    <CertificatesSection />
    <QuoteForm />
    <ContactSection />
  </div>;
}
