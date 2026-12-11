"use client";

import { useMemo, useState } from "react";
import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";

const suggestions = ["Panchakarma", "Ayurveda consultation", "Wellness retreats", "Abhyanga"];

export function SearchPanel() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("Anywhere in India");
  const [submitted, setSubmitted] = useState(false);
  const matches = useMemo(() => suggestions.filter((s) => s.toLowerCase().includes(query.toLowerCase())), [query]);

  function submit() {
    setSubmitted(true);
    document.getElementById("recommended-centres")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="search-section" aria-label="Find Ayurveda experiences">
      <div className="search-box">
        <div className="search-input-row">
          <Search size={21} />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSubmitted(false); }}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Search centres, therapies or destinations"
            aria-label="Search centres, therapies or destinations"
          />
          {query && <button className="clear-button" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}
        </div>
        {query && matches.length > 0 && (
          <div className="suggestions">
            {matches.map((item) => <button key={item} onClick={() => setQuery(item)}>{item}</button>)}
          </div>
        )}
        <div className="search-bottom">
          <label className="search-location"><MapPin size={16} /><select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Choose destination">
            {["Anywhere in India", "Dehradun", "Rishikesh", "Kerala", "Jaipur", "Bengaluru", "Kochi"].map((c) => <option key={c}>{c}</option>)}
          </select></label>
          <button className="search-submit" onClick={submit}><Search size={17} /><span>Search</span></button>
        </div>
      </div>
      {submitted && <p className="search-feedback">Showing discovery options for <strong>{query || "all experiences"}</strong> in <strong>{location}</strong>. Listings below are illustrative.</p>}
    </section>
  );
}
