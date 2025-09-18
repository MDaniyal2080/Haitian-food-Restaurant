import Hero from "@/components/hero";
import SpecialsSection from "@/components/specials";
import MenuGrid from "@/components/menu-grid";
import CTA from "@/components/cta";

export default function Home() {
  return (
    <div>
      <Hero />
      <SpecialsSection />
      <MenuGrid />
      <CTA />
    </div>
  );
}
