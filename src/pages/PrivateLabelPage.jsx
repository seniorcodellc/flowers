import PageHero from '../components/common/PageHero';
import SectionIntro from '../components/common/SectionIntro';
import Button from '../components/common/Button';
import QuoteForm from '../components/sections/QuoteForm';

const processSteps = [
  { title: 'تطوير الخلطة', description: 'نختار أو نطور وصفة الشاي والأعشاب المناسبة لعلامتك.' },
  { title: 'تصميم العبوة', description: 'نجهز العلب والأظرف والبطاقات بهوية علامتك التجارية.' },
  { title: 'التصنيع والتعبئة', description: 'إنتاج عالي الجودة مع مراقبة دقيقة لكل مرحلة.' },
  { title: 'جاهز للسوق', description: 'منتجات نهائية مستعدة للتوزيع والتصدير.' },
];

const bagFormats = [
  {
    title: 'كيس شاي أحادي الحجرة',
    detail: '١٫٥ أو ٢ جم',
    image: '/assets/private-label/tea-bag-sealed.webp',
    alt: 'أكياس شاي أحادية الحجرة مغلّفة بأظرف',
    description: 'كيس شاي مغلق حراريًا مع خيط وبطاقة، خيار عملي دون تدبيس.',
  },
  {
    title: 'كيس شاي مزدوج ومدبّس',
    detail: '١٫٥–٣ جم',
    image: '/assets/private-label/tea-bag-stapled.webp',
    alt: 'كيس شاي مزدوج الحجرة مع خيط وبطاقة',
    description: 'تصميم مزدوج الحجرة يساعد الماء على الدوران حول المكونات أثناء التحضير.',
  },
  {
    title: 'كيس شاي مزدوج ومعقود',
    detail: '١٫٥–٣ جم',
    image: '/assets/private-label/tea-bag-knotted.webp',
    alt: 'كيس شاي مزدوج الحجرة معقود دون تدبيس',
    description: 'تقنية ربط دون تدبيس، مع إمكانية إضافة أظرف مطبوعة وبطاقات مخصصة.',
  },
];

export default function PrivateLabelPage() {
  return <>
    <PageHero
      index="02"
      eyebrow="تصنيع العلامة الخاصة"
      title={<>علامتك التجارية،<br /><span>خبرتنا في التصنيع.</span></>}
      image="/assets/private-label/tea-bag-knotted.webp"
      imageAlt="كيس شاي مخصص لتصنيع العلامات الخاصة"
    />
    <section className="section-pad private-page-content">
      <div className="container">
        <div className="row align-items-end g-5">
          <div className="col-lg-5"><SectionIntro eyebrow="حل متكامل" title={<>من الفكرة<br /><span>إلى الرف.</span></>} /></div>
          <div className="col-lg-5 offset-lg-1">
            <p className="large-copy">نحوّل أفكار الشاي والأعشاب إلى منتجات جاهزة للسوق. نعمل معك من تطوير الخلطة واختيار شكل كيس الشاي إلى تصميم العبوة والتصنيع والتعبئة.</p>
            <Button href="/contact#quote" variant="green">اطلب عرض سعر</Button>
          </div>
        </div>
        <div className="private-process-grid">
          {processSteps.map((step, index) => <article key={step.title}>
            <span>0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>)}
        </div>
      </div>
    </section>
    <section className="section-pad tea-formats-section">
      <div className="container">
        <SectionIntro
          eyebrow="أشكال أكياس الشاي"
          title={<>التنسيق المناسب<br /><span>لمنتجك.</span></>}
          copy="اختَر شكل الكيس ووزن التعبئة وخيارات التغليف التي تناسب خلطتك وسوقك."
        />
        <div className="tea-formats-grid">
          {bagFormats.map((format) => <article className="tea-format-card" key={format.title}>
            <img src={format.image} alt={format.alt} loading="lazy" />
            <div>
              <span>{format.detail}</span>
              <h3>{format.title}</h3>
              <p>{format.description}</p>
            </div>
          </article>)}
        </div>
        <div className="packaging-options">
          <p className="eyebrow text-green">خيارات التغليف</p>
          <ul>
            <li>علب بيع بالتجزئة مخصصة</li>
            <li>أظرف مطبوعة</li>
            <li>بطاقات أكياس الشاي</li>
            <li>كراتين شحن بمواصفات علامتك</li>
          </ul>
        </div>
      </div>
    </section>
    <QuoteForm />
  </>;
}
