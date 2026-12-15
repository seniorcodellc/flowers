import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import CommitmentSection from '../components/sections/CommitmentSection';
import PrivateLabelSolutionsSection from '../components/sections/PrivateLabelSolutionsSection';
import BrandsSection from '../components/sections/BrandsSection';
import CertificatesSection from '../components/sections/CertificatesSection';
import QuoteForm from '../components/sections/QuoteForm';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage() {
  return <div className="home-page">
    <Hero />
    <AboutSection />
    <CommitmentSection />
    <BrandsSection />
    <PrivateLabelSolutionsSection />
    <CertificatesSection />
    <QuoteForm />
    <ContactSection showMapOnly />
  </div>;
}
