import { ArrowUpRight, Sprout } from "lucide-react";
import Link from "next/link";

export function PartnerBanner() {
  return (
    <section className="partner-banner">
      <div className="partner-mark"><Sprout size={25} /></div>
      <p className="eyebrow">GROW WITH AYURSETU</p>
      <h2>Are you an Ayurveda centre?</h2>
      <p>Join the AyurSetu network and help more people discover your approach to wellbeing.</p>
      <Link
      href="/partner-registration"
      className="partner-button">Become a Partner <ArrowUpRight size={17} /></Link>
    </section>
  );
}
