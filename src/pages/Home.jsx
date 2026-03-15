import AboutSection from "../componantes/AboutSection";
import ContactSection from "../componantes/ContactSection";
import Footer from "../componantes/Footer";
import HeroSection from "../componantes/HeroSection";
import NavBar from "../componantes/NavBar";
import ProjectsSection from "../componantes/ProjectsSection";
import SkillsSection from "../componantes/SkillsSection";
import StarBackground from "../componantes/StarBackground";
import ThemeToggle from "../componantes/ThemeToggle";
export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <StarBackground />
      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
