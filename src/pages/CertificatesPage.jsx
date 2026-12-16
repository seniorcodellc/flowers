import PageHero from '../components/common/PageHero';
import CertificatesSection from '../components/sections/CertificatesSection';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

export default function CertificatesPage() {
  const language = useContentLanguage();
  const copy = translations[language].certificatesPage;

  return <div className="certificates-page" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <PageHero
      index="04"
      eyebrow={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span></>}
      image="/assets/certificates/packaging-line.jpeg"
      imageAlt={copy.heroImageAlt}
    />
    <CertificatesSection />
  </div>;
}
