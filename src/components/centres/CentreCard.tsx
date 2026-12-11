

import { ArrowUpRight, MapPin, BadgeCheck, Leaf, Link as LinkIcon} from "lucide-react";
import type { Centre } from "@/types";
import { Card } from "../ui/card";
import { SetStateAction } from "react";
import Link from "next/link";


type CentreCardProps = {
  centre: Centre
  setSelectedCentre: React.Dispatch<SetStateAction<Centre | null>>
}

export function CentreCard({ centre, setSelectedCentre }: CentreCardProps) {
  return (
    <Link
    href={`/centres/${centre.id}`}
    >
    <Card className="centre-card hover:-translate-y-1 duration-300 border hover:border-zinc-400 "
    onClick={() => setSelectedCentre(centre)}
    >
      
      <div className="centre-photo-wrap">
        {
          centre.images?.map((centreImg, index) => (
            <img 
            key={index}
            src={centreImg} alt={`${centre.name} sample wellness setting`} loading="lazy" />
          ))
        }
        <span className="sample-tag">SAMPLE LISTING</span>
        {centre.verified && <span className="verified-tag"><BadgeCheck size={13} /> Verified</span>}
      </div>
      <div className="centre-info">
        <div className="centre-location"><MapPin size={13} /> {centre.city}, {centre.state}</div>
        <h3>{centre.name}</h3>
        <div className="service-list">{centre.services.map((service) => <span key={service}>{service}</span>)}</div>
        <div className="centre-card-bottom">
          <div className="price-info">{centre.priceFrom ? <><small>INDICATIVE PRICING FROM</small><strong>₹{centre.priceFrom.toLocaleString("en-IN")}<small> / session</small></strong></> : <strong>Contact for pricing</strong>}</div>
          <a href={`mailto:hello@ayursetu.in?subject=${encodeURIComponent("Enquiry about " + centre.name)}`} className="details-link">Enquire <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </Card>
    </Link>
  );
}
