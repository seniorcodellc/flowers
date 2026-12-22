import { herbalBlends } from '../../data/siteData';
import { useContentLanguage } from '../../data/LanguageContext';

export default function HerbalBlendsSection() {
  const language = useContentLanguage();
  const isArabic = language === 'ar';

  return <section className="aes-section herbal-blends-aes">
    <div className="aes-container">
      <p className="aes-label aes-label--accent">{isArabic ? 'أعشاب وخلطات نباتية' : 'Herbs & botanicals'}</p>
      <div className="aes-split aes-split--7-5 aes-split--top">
        <h2 className="aes-h2">{isArabic ? <>مكونات طبيعية <span>وخلطات متنوعة.</span></> : <>Natural ingredients <span>and herbal blends.</span></>}</h2>
        <p className="aes-body">{isArabic
          ? 'تشكيلة من الأعشاب المفردة والمنقوعات والخلطات العشبية من كتالوج فلاورز.'
          : 'A selection of single herbs, infusions, and botanical blends from the Flowers catalog.'}</p>
      </div>
      <ul className="aes-blend-grid" lang={language}>
        {herbalBlends.map((blend, index) => <li key={blend.english}>
          <span className="aes-label aes-label--accent">{String(index + 1).padStart(2, '0')}</span>
          {isArabic ? blend.name : blend.english}
        </li>)}
      </ul>
    </div>
  </section>;
}
