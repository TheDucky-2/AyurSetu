export function SectionHeading({ eyebrow, title, link }: { eyebrow?: string; title: string; link?: string }) {
  return (
    <div className="section-heading">
      <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>
      {link && <a href="#recommended-centres">{link} <span>↗</span></a>}
    </div>
  );
}
