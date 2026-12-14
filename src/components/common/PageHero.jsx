export default function PageHero({ index, eyebrow, title, image, imageAlt }) {
  return <section className="page-hero"><div className="container"><div className="page-hero-copy"><p className="eyebrow text-green"><span className="page-hero-index">{index}</span>{eyebrow}</p><h1>{title}</h1></div></div>{image && <img src={image} alt={imageAlt || ''} />}<div className="page-hero-overlay" /></section>;
}
