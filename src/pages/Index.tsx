import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import CareerSection from "@/components/CareerSection";
import BehindTheScenesSection from "@/components/BehindTheScenesSection";

import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Grain texture overlay */}
      <div className="grain-overlay" />
      
      <main>
        <HeroSection />
        <ProjectsSection />
        <CareerSection />
        <BehindTheScenesSection />
        <SkillsSection/>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;