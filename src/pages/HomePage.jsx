import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import CommitmentSection from '../components/sections/CommitmentSection';
import PrivateLabelSolutionsSection from '../components/sections/PrivateLabelSolutionsSection';
import ProductsSection from '../components/sections/ProductsSection';
import BrandsSection from '../components/sections/BrandsSection';
import CertificatesSection from '../components/sections/CertificatesSection';
import QuoteForm from '../components/sections/QuoteForm';
import ContactSection from '../components/sections/ContactSection';
import { useContentLanguage } from '../data/LanguageContext';

export default function HomePage() {
  const language = useContentLanguage();

  return <div className="home-page" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <Hero />
    <AboutSection />
    <CommitmentSection />
    <BrandsSection />
    <PrivateLabelSolutionsSection />
    <ProductsSection productLimit={12} />
    <CertificatesSection />
    <QuoteForm />
    <ContactSection showMapOnly />
  </div>;
}
