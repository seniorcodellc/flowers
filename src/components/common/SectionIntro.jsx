export default function SectionIntro({ eyebrow, title, copy, id, hideEyebrow = false }) {
  return <div className="section-intro" id={id}>
    {!hideEyebrow && <p className="eyebrow text-green">{eyebrow}</p>}
    <h2>{title}</h2>
    {copy && <p className="section-copy">{copy}</p>}
  </div>;
}
