import { motion } from "framer-motion";
import { ShieldCheck, Gauge, Target, Handshake } from "lucide-react";
import { reveal } from "@/lib/motion";

const principles = [
  {
    icon: ShieldCheck,
    title: "Segurança desde o projeto",
    desc: "Controle de acesso, validação de dados e proteção das informações entram no planejamento, não depois da entrega.",
  },
  {
    icon: Gauge,
    title: "Código leve e organizado",
    desc: "Aplicações que carregam rápido e têm estrutura clara, para evoluir sem retrabalho.",
  },
  {
    icon: Target,
    title: "Escopo sob medida",
    desc: "Entendemos a operação antes de propor a solução. Cada projeto parte de uma necessidade real.",
  },
  {
    icon: Handshake,
    title: "Atendimento próximo",
    desc: "Um profissional responsável acompanha a sua demanda do início ao fim, com comunicação clara e direta.",
  },
];

const PlansSection = () => (
  <section id="solucoes" className="relative overflow-hidden py-24 lg:py-28">
    <div className="container relative z-10 mx-auto px-5 sm:px-6">
      <motion.div {...reveal()} className="mx-auto mb-14 max-w-2xl text-center">
        <p className="eyebrow">Diferenciais</p>
        <h2 className="section-title mb-5">Critérios que seguimos em todo projeto</h2>
        <p className="section-lead">
          Do primeiro contato à entrega, é assim que conduzimos o trabalho.
        </p>
      </motion.div>

      <ul className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <motion.li key={p.title} {...reveal(i * 0.06)} className="glass-card-hover flex h-full flex-col p-6">
            <div className="icon-tile mb-5">
              <p.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mb-2 text-lg font-semibold leading-snug">{p.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

export default PlansSection;
