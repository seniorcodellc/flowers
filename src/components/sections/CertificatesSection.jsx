import SectionIntro from '../common/SectionIntro';
import HomeSectionHeading from '../common/HomeSectionHeading';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function CertificatesSection() {
  const language = useContentLanguage();
  const copy = translations[language].home.certificates;
  return <section className="certificates-section section-pad" id="certificates">
    <div className="container">
      <HomeSectionHeading title={copy.eyebrow} />
      <div className="row g-5 align-items-center">
        <div className="col-lg-5">
          <SectionIntro
            hideEyebrow
            title={<>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></>}
            copy={copy.description}
          />
        </div>
        <div className="col-lg-6 offset-lg-1">
            <div className="certificate-list">
              {copy.items.map((item) => <article className="certificate-item" key={item.mark}>
                <span className="certificate-mark">{item.mark}</span>
                <div><h3>{item.title}</h3><p>{item.description}</p></div>
              </article>)}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
