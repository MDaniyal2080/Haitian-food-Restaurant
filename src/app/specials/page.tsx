import SpecialsSection from "@/components/specials";
import CTA from "@/components/cta";

export const metadata = {
  title: "Specials • Haitian Food Restaurant",
};

export default function SpecialsPage() {
  return (
    <div className="pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">This Week&apos;s Specials</h1>
        <p className="text-foreground/70 mt-2 max-w-2xl">Rotating Haitian favorites every day — check back often for chef highlights.</p>
      </div>
      <SpecialsSection />
      <CTA />
    </div>
  );
}
