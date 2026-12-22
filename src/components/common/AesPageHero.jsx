// AES-style inner-page hero.
//   variant="image"     — 70vh photo, title pinned to the bottom corner (About).
//   variant="full"      — full-screen photo hero with CTAs, like the Home hero (Products, Private Label).
//   variant="statement" — label + large title over a darkened photo (Contact, Certifications)
//                         or over a lime glow when no image is given (Products).
// `aside` renders a visual next to the copy (e.g. the 3D product stack).
export default function AesPageHero({ variant = 'image', label, title, description, image, imageAlt = '', aside, actions }) {
  const base = image ? image.replace(/-2560\.webp$/, '') : null;
  return <section className={`aes-page-hero aes-page-hero--${variant}${aside ? ' aes-page-hero--with-aside' : ''}${image ? '' : ' aes-page-hero--glow'}`}>
    {image && <div className="aes-page-hero-media">
      <img
        src={image}
        srcSet={`${base}-1376.webp 1376w, ${base}-2560.webp 2560w`}
        sizes="(max-aspect-ratio: 16/9) 179vh, 100vw"
        width="2560"
        height="1429"
        alt={imageAlt}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        draggable="false"
      />
    </div>}
    <div className="aes-page-hero-shade" aria-hidden="true" />
    <div className="aes-container aes-page-hero-content">
      <div className="aes-page-hero-copy">
        {label && <p className="aes-label aes-label--accent aes-rise">{label}</p>}
        <h1 className="aes-display aes-rise" style={{ animationDelay: '80ms' }}>{title}</h1>
        {description && <p className="aes-body aes-page-hero-description aes-rise" style={{ animationDelay: '160ms' }}>{description}</p>}
        {actions && <div className="aes-hero-actions aes-page-hero-actions aes-rise" style={{ animationDelay: '220ms' }}>{actions}</div>}
      </div>
      {aside && <div className="aes-page-hero-aside aes-rise" style={{ animationDelay: '240ms' }}>{aside}</div>}
    </div>
  </section>;
}
