
"use client";
import "./Centres.css"
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  ArrowUpRight,
  Leaf,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  X,
} from "lucide-react";

import type { Centre } from "@/types";
import { CentreCard } from "@/components/centres/CentreCard";
import { BottomNav } from "@/features/navbar/components/BottomNav";
import { Brand } from "../brand/Brand";
import { Header } from "../layout/Header";

type CentresPageProps = {
  centres: Centre[];
};

export function CentresPage({ centres }: CentresPageProps) {
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [selectedCentre, setSelectedCentre] = useState<Centre | null>(null)
  const [selectedService, setSelectedService] = useState("All Services");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");

  const cities = useMemo(
    () => [
      "All Cities",
      ...new Set(centres.map((centre) => centre.city)),
    ],
    [centres]
  );

  const services = useMemo(
    () => [
      "All Services",
      ...new Set(centres.flatMap((centre) => centre.services)),
    ],
    [centres]
  );

  const filteredCentres = useMemo(() => {
    let result = centres.filter((centre) => {
      const query = search.toLowerCase();

      const matchesSearch =
        centre.name.toLowerCase().includes(query) ||
        centre.city.toLowerCase().includes(query) ||
        centre.state.toLowerCase().includes(query) ||
        centre.services.some((service) =>
          service.toLowerCase().includes(query)
        );

      const matchesCity =
        selectedCity === "All Cities" ||
        centre.city === selectedCity;

      const matchesService =
        selectedService === "All Services" ||
        centre.services.includes(selectedService);

      const matchesVerified =
        !verifiedOnly || centre.verified;

      return (
        matchesSearch &&
        matchesCity &&
        matchesService &&
        matchesVerified
      );
    });

    if (sortBy === "price-low") {
      result = [...result].sort(
        (a, b) =>
          (a.priceFrom ?? Infinity) -
          (b.priceFrom ?? Infinity)
      );
    }

    if (sortBy === "price-high") {
      result = [...result].sort(
        (a, b) =>
          (b.priceFrom ?? -Infinity) -
          (a.priceFrom ?? -Infinity)
      );
    }

    return result;
  }, [
    centres,
    search,
    selectedCity,
    selectedService,
    verifiedOnly,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCity("All Cities");
    setSelectedService("All Services");
    setVerifiedOnly(false);
    setSortBy("recommended");
  };

  const hasFilters =
    search ||
    selectedCity !== "All Cities" ||
    selectedService !== "All Services" ||
    verifiedOnly;

  return (
    <main className="app-shell">

      <div className="page-container">
        <Header/>

        {/* Intro */}
        <section className="centres-hero">
          <div className="centres-hero-content">
            <p className="eyebrow">
              YOUR WELLNESS JOURNEY STARTS HERE
            </p>

            <h1>
              Discover trusted <em>Ayurveda</em> centres.
            </h1>

            <p className="centres-hero-description">
              Explore our partner Panchakarma and Ayurvedic
              wellness centres. Find a place that aligns with
              your wellness needs.
            </p>

            <div className="centres-stats">
              <div>
                <strong>{centres.length}+</strong>
                <small>Partner Centres</small>
              </div>

              <div>
                <strong>
                  {new Set(centres.map((c) => c.city)).size}+
                </strong>
                <small>Locations</small>
              </div>

              <div>
                <strong>
                  {new Set(centres.flatMap((c) => c.services)).size}+
                </strong>
                <small>Services</small>
              </div>
            </div>
          </div>

          <div className="centres-hero-image">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1000&q=85"
              alt="Ayurvedic wellness retreat"
            />
            <div className="centres-image-caption">
              <Leaf size={15} />
              <span>Traditional wellness, thoughtfully discovered.</span>
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="centres-search-section">
          <div className="centres-search-heading">
            <div>
              <p className="eyebrow">FIND YOUR CENTRE</p>
              <h2>Explore partner centres</h2>
            </div>

            <span className="centres-count">
              {filteredCentres.length} results
            </span>
          </div>

          <div className="centres-filter-panel">

            <div className="centres-search-input">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search centre, city or therapy..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="centres-filter-row">

              <label className="centre-filter">
                <MapPin size={15} />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  {cities.map((city) => (
                    <option key={city}>{city}</option>
                  ))}
                </select>
                <ChevronDown size={13} />
              </label>

              <label className="centre-filter">
                <Leaf size={15} />
                <select
                  value={selectedService}
                  onChange={(e) =>
                    setSelectedService(e.target.value)
                  }
                >
                  {services.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
                <ChevronDown size={13} />
              </label>

              <label className="centre-filter">
                <SlidersHorizontal size={15} />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown size={13} />
              </label>

            </div>

            <div className="centres-filter-footer">
              <label className="verified-filter">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) =>
                    setVerifiedOnly(e.target.checked)
                  }
                />
                <ShieldCheck size={15} />
                Verified centres only
              </label>

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="clear-filters"
                >
                  Clear filters <X size={13} />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Centre listing */}
        <section className="content-section centres-results">

          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR PARTNER NETWORK</p>
              <h2>
                Ayurvedic centres <em>for you.</em>
              </h2>
            </div>
          </div>

          {filteredCentres.length > 0 ? (
            <div className="centre-list">
              {filteredCentres.map((centre) => (
                <CentreCard
                setSelectedCentre={setSelectedCentre}
                  key={centre.id}
                  centre={centre}
                />
              ))}
            </div>
          ) : (
            <div className="centres-empty">
              <Leaf size={30} />
              <h3>No centres found</h3>
              <p>
                Try changing your search or removing some filters.
              </p>
              <button onClick={clearFilters}>
                Clear all filters
              </button>
            </div>
          )}

          <p className="demo-disclaimer">
            Centre information and indicative pricing should be
            confirmed directly with the respective partner.
          </p>
        </section>

        {/* Trust section */}
        <section className="centres-trust">
          <div className="centres-trust-heading">
            <p className="eyebrow">THE AYURSETU APPROACH</p>
            <h2>
              Discover wellness with <em>confidence.</em>
            </h2>
            <p>
              We help you explore partner centres with transparent
              information and a simpler discovery experience.
            </p>
          </div>

          <div className="centres-trust-grid">
            <div>
              <ShieldCheck size={23} />
              <h3>Verified Listings</h3>
              <p>
                Identify partner centres that have completed
                AyurSetu's verification process.
              </p>
            </div>

            <div>
              <Leaf size={23} />
              <h3>Explore Therapies</h3>
              <p>
                Discover available Panchakarma and Ayurvedic
                wellness services.
              </p>
            </div>

            <div>
              <Sparkles size={23} />
              <h3>Easy Enquiries</h3>
              <p>
                Connect with our team to learn about centres
                and their offerings.
              </p>
            </div>
          </div>
        </section>

        {/* Partner CTA */}
        <section className="partner-banner">
          <Leaf size={24} className="partner-mark" />

          <p className="eyebrow">
            GROW WITH AYURSETU
          </p>

          <h2>Are you an Ayurvedic centre?</h2>

          <p>
            Join our growing network of Ayurveda and Panchakarma
            wellness partners.
          </p>

          <Link href="/partner-with-us" className="partner-button">
            Become a Partner
            <ArrowUpRight size={15} />
          </Link>
        </section>

        {/* Footer */}
        <footer className="footer">
          <Link href="/" className="brand">
            <span className="brand-word">
              AYUR<span>SETU</span>
            </span>
          </Link>
          <p>CONNECTING YOU WITH TRADITIONAL WELLNESS</p>
          <small>© {new Date().getFullYear()} AyurSetu. All rights reserved.</small>
        </footer>

      </div>

        <BottomNav/>
    </main>
  );
}
