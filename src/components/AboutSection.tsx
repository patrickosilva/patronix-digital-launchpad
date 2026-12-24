import { motion } from "framer-motion";
import { reveal } from "@/lib/motion";

const steps = [
  { title: "Diagnóstico", desc: "Conversamos sobre a operação, o problema e o que já existe hoje." },
  { title: "Proposta", desc: "Escopo, etapas e tecnologia alinhados com você antes de começar." },
  { title: "Desenvolvimento", desc: "Entregas acompanhadas de perto, com validação de segurança no caminho." },
  { title: "Entrega", desc: "Publicação do projeto e orientação para o uso no dia a dia." },
];

const AboutSection = () => (
  <section id="sobre" className="relative py-24 lg:py-28">
    <div className="container mx-auto px-5 sm:px-6">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <motion.div {...reveal()}>
          <p className="eyebrow">Sobre a Patronix</p>
          <h2 className="section-title mb-6">
            Uma empresa de tecnologia que trata a segurança como{" "}
            <span className="purple-text">parte do desenvolvimento</span>.
          </h2>
          <p className="section-lead mb-5">
            A Patronix atua entre a engenharia de software e a cibersegurança. Aplicamos práticas de segurança em todas
            as etapas dos projetos que desenvolvemos e levamos essa mesma análise a empresas que precisam avaliar os
            sistemas que já utilizam.
          </p>
          <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
            O atendimento é técnico e próximo: você fala com quem entende o seu projeto, sem intermediários, e
            acompanha cada etapa com clareza.
          </p>
        </motion.div>

        <motion.div {...reveal(0.1)}>
          <p className="mb-4 text-sm font-medium text-foreground/80">Como conduzimos um projeto</p>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.title} className="glass-card p-6">
                <span className="mb-4 block font-display text-sm font-semibold text-primary-soft" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-1.5 text-base font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
