import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/layout/back-to-top";
import { Navbar } from "@/components/navbar";
import { AboutSection } from "@/components/sections/about";
import { CertificationsSection } from "@/components/sections/certifications";
import { ContactSection } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { HeroSection } from "@/components/sections/hero";
import { OperationsSection } from "@/components/sections/operations";
import { ProjectsSection } from "@/components/sections/projects";
import { SkillsSection } from "@/components/sections/skills";
import { SpaceBackground } from "@/components/space-background";

export default function Home() {
  return (
    <>
      <SpaceBackground />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <OperationsSection />
        <SkillsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
