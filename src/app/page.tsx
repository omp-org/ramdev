import Hero from "@/components/Hero";
import SpecialSection from "@/components/SpecialSection";
import MenuSection from "@/components/MenuSection";
import BusinessInfo from "@/components/BusinessInfo";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <SpecialSection />
      <MenuSection />
      <BusinessInfo />
    </main>
  );
}
