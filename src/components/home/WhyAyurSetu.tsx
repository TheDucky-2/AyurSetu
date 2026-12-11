import { Compass, Scale, MessageCircle } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const benefits = [
  { icon: Compass, title: "Discover with clarity", body: "Find participating centres and explore experiences across India." },
  { icon: Scale, title: "Compare what matters", body: "Understand available services, facilities and indicative pricing." },
  { icon: MessageCircle, title: "Connect with ease", body: "Send an enquiry and let our team help coordinate the next step." }
];

export function WhyAyurSetu() {
  return (
    <section className="why-section">
      <div className="why-inner">
        <SectionHeading eyebrow="THE AYURSETU DIFFERENCE" title="A more thoughtful way to find wellness." />
        <div className="benefit-list">{benefits.map(({ icon: Icon, title, body }, i) => (
          <div className="benefit-row" key={title}><span className="benefit-icon"><Icon size={21} strokeWidth={1.6} /></span><div><h3>{title}</h3><p>{body}</p></div><span className="benefit-count">0{i + 1}</span></div>
        ))}</div>
      </div>
    </section>
  );
}
