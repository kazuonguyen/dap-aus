import HeroSection from "@/components/HeroSection";
import StatsGrid from "@/components/StatsGrid";
import AboutSection from "@/components/AboutSection";
import ForecastWindows from "@/components/ForecastWindows";
import ModelOverview from "@/components/ModelOverview";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <StatsGrid />
      <AboutSection />
      <ForecastWindows />
      <ModelOverview />
      <Footer />
    </main>
  );
}
