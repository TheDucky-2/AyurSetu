import { destinations } from "@/data/homepage";
import { SectionHeading } from "./SectionHeading";

export function DestinationSection() {
  return (
    <section className="content-section destination-section">
      <SectionHeading eyebrow="A JOURNEY THAT FEELS LIKE YOU" title="Popular destinations" link="Explore India" />
      <div className="destination-list">
        {destinations.map((place) => (
          <a href="#recommended-centres" className="destination-card" key={place.name}>
            <img src={place.image} alt={`${place.name} landscape`} loading="lazy" />
            <span className="destination-overlay" />
            <span className="destination-copy"><strong>{place.name}</strong><small>{place.region}</small></span>
          </a>
        ))}
      </div>
    </section>
  );
}
