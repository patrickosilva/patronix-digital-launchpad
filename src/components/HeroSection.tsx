import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/patronix-hero-bg.jpg";
import { WHATSAPP_QUOTE } from "@/lib/site";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const HeroSection = () => (
  <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-hidden">
    <div className="absolute inset-0" aria-hidden="true">
      <img src={heroBg} alt="" className="h-full w-full object-cover object-center opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
      <div className="absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/15 blur-[140px]" />
    </div>

    <div className="container relative z-10 mx-auto px-5 pb-20 pt-32 sm:px-6 lg:pt-36">
      <div className="max-w-3xl">
        <motion.p
          {...fadeUp(0)}
          className="premium-border mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-foreground/80"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          Desenvolvimento de software · Cibersegurança · Automação
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="mb-6 text-balance font-display text-[2.5rem] font-bold leading-[1.05] sm:text-5xl lg:text-[4rem]"
        >
          Software <span className="purple-text">sob medida</span>, com a segurança pensada desde o projeto.
        </motion.h1>

        <motion.p {...fadeUp(0.16)} className="mb-10 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Desenvolvemos sistemas, sites, aplicações web e automações ajustados à rotina da sua empresa. E avaliamos
          a segurança do que você já utiliza, com pentest e análise de vulnerabilidades.
        </motion.p>

        <motion.div {...fadeUp(0.24)} className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a href="#contato" className="btn-primary">
            Solicitar orçamento <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href={WHATSAPP_QUOTE} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Falar no WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
