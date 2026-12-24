import { MotionConfig } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import PatronixOneSection from "@/components/PatronixOneSection";
import PlansSection from "@/components/PlansSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import FooterSection from "@/components/FooterSection";

const Index = () => (
  <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <HeroSection />
        <BenefitsSection />
        <PatronixOneSection />
        <PlansSection />
        <AboutSection />
        <CTASection />
      </main>
      <FooterSection />
    </div>
  </MotionConfig>
);

export default Index;
