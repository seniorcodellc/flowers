import PageHero from '../components/common/PageHero';
import CertificatesSection from '../components/sections/CertificatesSection';

export default function CertificatesPage() {
  return <>
    <PageHero
      index="04"
      eyebrow="الجودة والامتثال"
      title={<>سلامة وجودة<br /><span>في كل خطوة.</span></>}
      image="/assets/certificates/packaging-line.jpeg"
      imageAlt="خط تعبئة في منشأة فلاورز للصناعات الغذائية"
    />
    <CertificatesSection />
  </>;
}
