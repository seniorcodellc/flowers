import AesPageHero from '../components/common/AesPageHero';
import CertificatesSection from '../components/sections/CertificatesSection';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

export default function CertificatesPage() {
  const language = useContentLanguage();
  const copy = translations[language].certificatesPage;

  return <div className="aes-page certificates-page-aes" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <AesPageHero
      variant="statement"
      image="/assets/home/hd/hero-packaging-2560.webp"
      imageAlt={copy.heroImageAlt}
      label={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span></>}
    />
    <CertificatesSection variant="aes" />
    <QuoteForm variant="aes" />
  </div>;
}
