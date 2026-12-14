import PageHero from '../components/common/PageHero';
import ContactSection from '../components/sections/ContactSection';
import QuoteForm from '../components/sections/QuoteForm';

export default function ContactPage() {
  return <>
    <PageHero
      index="05"
      eyebrow="اتصل بنا"
      title={<>فرص جديدة،<br /><span>وشراكات ناجحة.</span></>}
      image="/assets/home/hero-tea.jpeg"
      imageAlt="شاي وأعشاب طبيعية من فلاورز"
    />
    <ContactSection />
    <QuoteForm />
  </>;
}
