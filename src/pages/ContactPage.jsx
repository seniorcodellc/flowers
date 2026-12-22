import AesPageHero from '../components/common/AesPageHero';
import QuoteForm from '../components/sections/QuoteForm';
import { businessContact } from '../data/siteData';
import { useContentLanguage } from '../data/LanguageContext';
import { translations } from '../data/translations';

const socials = ['Facebook', 'Instagram', 'LinkedIn'];

export default function ContactPage() {
  const language = useContentLanguage();
  const copy = translations[language].contactPage;
  const contactCopy = translations[language].home.contact;
  const followLabel = translations[language].footer.follow;

  return <div className="aes-page contact-page-aes" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>
    <AesPageHero
      variant="statement"
      image="/assets/home/hd/hero-tea-2560.webp"
      imageAlt={copy.heroImageAlt}
      label={copy.heroEyebrow}
      title={<>{copy.heroTitleFirst}<br /><span>{copy.heroTitleSecond}</span></>}
    />

    <section className="aes-section aes-section--flush" id="contact">
      <div className="aes-container aes-contact-grid">
        <div className="aes-contact-info">
          <p className="aes-body aes-contact-intro">{copy.intro}</p>

          <dl className="aes-contact-list">
            <div>
              <dt className="aes-action-label">{contactCopy.email}</dt>
              {businessContact.emails.map((email) => <dd key={email}><a href={`mailto:${email}`}><bdi dir="ltr">{email}</bdi></a></dd>)}
            </div>
            <div>
              <dt className="aes-action-label">{contactCopy.phone}</dt>
              <dd><a href={`tel:${businessContact.phoneLink}`}><bdi dir="ltr">{businessContact.phone}</bdi></a></dd>
              <dd>
                <a className="aes-btn aes-btn--whatsapp aes-contact-whatsapp" href={businessContact.whatsapp} target="_blank" rel="noreferrer">{copy.whatsappCta}</a>
              </dd>
            </div>
            <div>
              <dt className="aes-action-label">{contactCopy.location}</dt>
              <dd className="aes-contact-place"><a href={businessContact.mapUrl} target="_blank" rel="noreferrer">{contactCopy.map}</a></dd>
            </div>
            <div>
              <dt className="aes-action-label">{contactCopy.website}</dt>
              <dd><a href={businessContact.website} target="_blank" rel="noreferrer"><bdi dir="ltr">flowersfoodeg.com</bdi></a></dd>
            </div>
          </dl>

          <div>
            <p className="aes-action-label">{followLabel}</p>
            <ul className="aes-contact-social">
              {socials.map((social) => <li key={social}><a href="#contact" dir="ltr">{social} <span aria-hidden="true">↗</span></a></li>)}
            </ul>
          </div>
        </div>

        <div id="quote" className="aes-contact-form">
          <QuoteForm variant="aes" showIntro={false} />
        </div>
      </div>
    </section>
  </div>;
}
