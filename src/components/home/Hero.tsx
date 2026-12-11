import { ArrowUpRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="hero-card">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-content">
        <span className="hero-kicker"><Sparkles size={13} /> FIND YOUR NATURAL RHYTHM</span>
        <h2>Discover Ayurveda.<br /><em>Discover Wellness.</em></h2>
        <p>Explore trusted Ayurveda experiences across India.</p>
        <a href="#recommended-centres" className="hero-cta">Explore Centres <ArrowUpRight size={17} /></a>
      </div>
      <span className="hero-index">01 / INDIA</span>
    </section>
  );
}
