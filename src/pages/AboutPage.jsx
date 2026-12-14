import PageHero from '../components/common/PageHero';
import SectionIntro from '../components/common/SectionIntro';
import ArrowIcon from '../components/common/ArrowIcon';
import QuoteForm from '../components/sections/QuoteForm';

const companyStats = [
  { value: '2012', label: 'تأسست في مصر' },
  { value: '4,500 م²', label: 'منشأة الإنتاج' },
  { value: '50+', label: 'نوعًا من الشاي والأعشاب' },
  { value: '10+', label: 'أسواق تصدير' },
];

const values = ['الجودة', 'الابتكار', 'النزاهة', 'الأصالة', 'الموثوقية', 'التميّز'];

export default function AboutPage() {
  return <>
    <PageHero
      index="01"
      eyebrow="من نحن"
      title={<>تأسسنا على الإيمان<br /><span>بجودة الطبيعة.</span></>}
      image="/assets/about/about-field.jpeg"
      imageAlt="منشأة فلاورز للصناعات الغذائية في مصر"
    />
    <section className="section-pad about-page-content">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <SectionIntro eyebrow="قصتنا" title={<>منذ ٢٠١٢،<br /><span>والطبيعة مصدرنا.</span></>} />
          </div>
          <div className="col-lg-6 offset-lg-1">
            <p className="large-copy">تأسست فلاورز للصناعات الغذائية في مصر عام ٢٠١٢، ونمت لتصبح شركة متخصصة في تصنيع وتصدير الشاي والمنقوعات العشبية الطبيعية.</p>
            <p className="large-copy">نجمع بين المكونات الطبيعية وخبرة التصنيع وتقنيات التعبئة المتقدمة لنقدم منتجات مميزة للأسواق المحلية والدولية، مع التزام راسخ بالجودة والتميّز.</p>
            <a className="text-link" href="/products">اكتشف منتجاتنا <ArrowIcon /></a>
          </div>
        </div>
        <div className="about-stat-grid">
          {companyStats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </div>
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
