import Header from './Header';
import Footer from './Footer';
import { businessContact } from '../../data/siteData';
import { LanguageProvider } from '../../data/LanguageContext';

function SiteFrame({ children }) {
  return <>
    <Header />
    <main>{children}</main>
    <Footer />
    <a className="floating-whatsapp" href={businessContact.whatsapp} aria-label="WhatsApp" target="_blank" rel="noreferrer">◔</a>
  </>;
}

export default function SiteLayout({ children }) {
  return <LanguageProvider><SiteFrame>{children}</SiteFrame></LanguageProvider>;
}
