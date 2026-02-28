import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import TrustBadges from "./components/TrustBadges";
import ServicesSection from "./components/ServicesSection";
import ProjectsGallery from "./components/ProjectsGallery";
import CTASection from "./components/CTASection";
import BottomNav from "./components/BottomNav";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <TrustBadges />
      <ServicesSection />
      <ProjectsGallery />
      <CTASection />
      <BottomNav />
    </div>
  );
}
