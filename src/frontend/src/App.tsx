import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { BackToTop } from "@/components/ui/BackToTop";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <ParticleBackground />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />

        {/* About */}
        <AboutSection />

        {/* Services */}
        <ServicesSection />

        {/* Industries / Solutions */}
        <IndustriesSection />

        {/* Portfolio */}
        <PortfolioSection />

        {/* Technologies */}
        <TechStackSection />

        {/* Why Choose Us */}
        <WhyUsSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Process */}
        <ProcessSection />

        {/* Contact */}
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
