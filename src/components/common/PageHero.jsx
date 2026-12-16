export default function PageHero({ index, eyebrow, title, description, image, imageAlt }) {
  return <section className="page-hero">
    <div className="container">
      <div className="page-hero-copy">
        <p className="eyebrow text-green"><span className="page-hero-index">{index}</span>{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="page-hero-description">{description}</p>}
      </div>
    </div>
    {image && <img src={image} alt={imageAlt || ''} loading="eager" decoding="async" fetchPriority="high" />}
    <div className="page-hero-overlay" />
  </section>;
}
