import PageHero from '../components/common/PageHero';
import ContactSection from '../components/sections/ContactSection';
import QuoteForm from '../components/sections/QuoteForm';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

export default function ContactPage() {
  const language = useContentLanguage();
  const copy = translations[language].contactPage;

  return <div className="contact-page" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <PageHero
      index="05"
      eyebrow={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span></>}
      image="/assets/home/hero-tea.jpeg"
      imageAlt={copy.heroImageAlt}
    />
    <ContactSection />
    <QuoteForm />
  </div>;
}
