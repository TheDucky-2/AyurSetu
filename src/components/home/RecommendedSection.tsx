'use client'

import { centres } from "@/data/homepage";
import { CentreCard } from "@/components/centres/CentreCard";
import { SectionHeading } from "./SectionHeading";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Centre } from "@/types";

export function RecommendedSection() {
  const [selectedCentre, setSelectedCentre] = useState<Centre | null>(null)

  return (
    <section className="content-section recommended-section" id="recommended-centres">
      <SectionHeading eyebrow="A PLACE TO BEGIN" title="Centres to discover" link="See all" />
      <p className="section-intro">Explore example listings to see how participating centres will appear on AyurSetu.</p>
      <div className="centre-list">{centres.map((centre) => <CentreCard setSelectedCentre={setSelectedCentre}
      
      key={centre.id} centre={centre} />)}</div>
    </section>
  );
}
