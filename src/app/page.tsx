import CosmicCanvas from '@/components/cosmic/CosmicCanvas';
import CosmicNav from '@/components/cosmic/CosmicNav';
import CursorGlow from '@/components/cosmic/CursorGlow';
import AboutSection from '@/components/sections/AboutSection';
import ContactSection from '@/components/sections/ContactSection';
import CoordinatesSection from '@/components/sections/CoordinatesSection';
import CredentialsSection from '@/components/sections/CredentialsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';

export default function HomePage() {
  return (
    <>
      <CosmicCanvas />
      <CursorGlow />
      <CosmicNav />
      <main id="main-content" className="main-shell">
        <HeroSection />
        <CoordinatesSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CredentialsSection />
        <ContactSection />
      </main>
    </>
  );
}
