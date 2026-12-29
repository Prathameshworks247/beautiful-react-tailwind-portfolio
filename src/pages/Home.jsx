import { Ticker } from "../components/Ticker";
import { ResumeRibbons } from "../components/ResumeRibbons";
import { ThemeToggle } from "../components/ThemeToggle";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { Duck } from "../components/Duck";
import { Footer } from "../components/Footer";

export const Home = () => {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Ticker />
      <ResumeRibbons />
      <ThemeToggle />
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
      </main>
      <Footer />
      <Duck />
    </div>
  );
};
