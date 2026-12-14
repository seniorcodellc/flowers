import SectionIntro from '../common/SectionIntro';
import { herbalBlends } from '../../data/siteData';
import { useContentLanguage } from '../../data/LanguageContext';

export default function HerbalBlendsSection() {
  const language = useContentLanguage();
  const isArabic = language === 'ar';

  return <section className="herbal-blends-section section-pad">
    <div className="container">
      <SectionIntro
        eyebrow={isArabic ? 'أعشاب وخلطات نباتية' : 'Herbs & botanicals'}
        title={isArabic ? <>مكونات طبيعية<br /><span>وخلطات متنوعة.</span></> : <>Natural ingredients<br /><span>and herbal blends.</span></>}
        copy={isArabic
          ? 'تشكيلة من الأعشاب المفردة والمنقوعات والخلطات العشبية من كتالوج فلاورز.'
          : 'A selection of single herbs, infusions, and botanical blends from the Flowers catalog.'}
      />
      <ul className="herbal-blends-list" lang={language} dir={isArabic ? 'rtl' : 'ltr'}>
        {herbalBlends.map((blend) => <li key={blend.english}>{isArabic ? blend.name : blend.english}</li>)}
      </ul>
    </div>
  </section>;
}
