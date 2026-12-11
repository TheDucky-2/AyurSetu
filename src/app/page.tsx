import { Header } from "@/components/layout/Header";
import { SearchPanel } from "@/components/search/SearchPanel";
import { Hero } from "@/components/home/Hero";
import { CategorySection } from "@/components/home/CategorySection";
import { DestinationSection } from "@/components/home/DestinationSection";
import { RecommendedSection } from "@/components/home/RecommendedSection";
import { WhyAyurSetu } from "@/components/home/WhyAyurSetu";
import { PartnerBanner } from "@/components/home/PartnerBanner";
import { BottomNav } from "@/components/layout/BottomNav";
import { Brand } from "@/components/brand/Brand";

export default function HomePage() {
  return (
    <main className="app-shell">
      <div className="page-container">
        <Header />
        <SearchPanel />
        <Hero />
        <div id="categories"><CategorySection /></div>
        <DestinationSection />
        <RecommendedSection />
        <WhyAyurSetu />
        <PartnerBanner />
        <footer className="footer">
          <Brand />
          <p>Discover. Compare. Connect.</p>
          <small>© {new Date().getFullYear()} AyurSetu. A more thoughtful path to wellness.</small>
        </footer>
      </div>
      <BottomNav />
    </main>
  );
}
