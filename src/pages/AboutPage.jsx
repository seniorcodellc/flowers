import SectionIntro from '../components/common/SectionIntro';
import AnimatedStat from '../components/common/AnimatedStat';
import QuoteForm from '../components/sections/QuoteForm';

const companyStats = [
  { value: 2012, suffix: '', label: 'تأسست في مصر' },
  { value: 50, suffix: '+', label: 'نوعًا من الشاي والأعشاب' },
  { value: 10, suffix: '+', label: 'أسواق تصدير' },
];

const values = ['الجودة', 'الابتكار', 'النزاهة', 'الأصالة', 'الموثوقية', 'التميّز'];

export default function AboutPage() {
  return <>
    <section className="about-page-intro">
      <div className="container">
        <div className="about-page-overview" dir="rtl">
          <h1 className="about-page-title">عن فلاورز</h1>
          <p className="about-page-description">
            تأسست فلاورز للصناعات الغذائية في مصر عام ٢٠١٢، وهي شركة متخصصة في تصنيع وتصدير الشاي والمنقوعات العشبية الطبيعية. نجمع بين المكونات الطبيعية وخبرة التصنيع وتقنيات التعبئة المتقدمة لنقدم منتجات مميزة للأسواق المحلية والدولية، مع التزام راسخ بالجودة والتميّز.
          </p>
          <span className="about-page-rule" aria-hidden="true" />
        </div>
        <div className="about-page-stat-grid">
          {companyStats.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}
        </div>
        <ul className="about-page-values-strip" aria-label="قيمنا">
          {values.slice(0, 5).map((value) => <li key={value}>{value}</li>)}
        </ul>
      </div>
    </section>
    <section className="mission-vision-section section-pad">
      <div className="container">
        <div className="mission-vision-grid">
          <article>
            <span className="mission-vision-index">01</span>
            <p className="eyebrow text-green">رسالتنا</p>
            <h2>شاي ومنقوعات<br /><span>استثنائية.</span></h2>
            <p>نقدم شايًا ومنقوعات عشبية مميزة، نجمع فيها أجود المكونات الطبيعية مع التميّز في التصنيع والابتكار والجودة التي لا نساوم عليها.</p>
          </article>
          <article>
            <span className="mission-vision-index">02</span>
            <p className="eyebrow text-green">رؤيتنا</p>
            <h2>ريادة عالمية<br /><span>موثوقة.</span></h2>
            <p>أن نصبح اسمًا عالميًا رائدًا في تصنيع الشاي والأعشاب، ونضع معايير جديدة للجودة والابتكار والشراكات الموثوقة.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="about-values-section section-pad">
      <div className="container">
        <SectionIntro eyebrow="مبادئنا" title={<>قيم تقود<br /><span>كل خطوة.</span></>} />
        <ul className="about-values-list" dir="rtl">
          {values.map((value, index) => <li key={value}><span>0{index + 1}</span>{value}</li>)}
        </ul>
      </div>
    </section>
    <QuoteForm />
  </>;
}
