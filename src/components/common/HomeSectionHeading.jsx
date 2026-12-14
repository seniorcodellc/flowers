export default function HomeSectionHeading({ title }) {
  return <div className="home-section-heading">
    <img src="/assets/legacy/brand.png" alt="" aria-hidden="true" />
    <p className="eyebrow text-green" dir="auto">{title}</p>
  </div>;
}
