import { categories } from "@/data/homepage";
import { SectionHeading } from "./SectionHeading";

export function CategorySection() {
  return (
    <section className="content-section">
      <SectionHeading eyebrow="FIND YOUR EXPERIENCE" title="Explore by category" link="View all" />
      <div className="category-grid">
        {categories.map((item, index) => (
          <a href="#recommended-centres" className={`category-card category-${index + 1}`} key={item.name} style={{ backgroundImage: `linear-gradient(180deg, transparent 12%, rgba(9,31,23,.78) 100%), url("${item.image}")` }}>
            <span className="category-number">0{index + 1}</span>
            <span className="category-copy"><strong>{item.name}</strong><small>{item.description}</small></span>
          </a>
        ))}
      </div>
    </section>
  );
}
