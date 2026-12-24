import { motion } from "framer-motion";
import { Code2, Globe, LayoutGrid, Workflow, ShieldCheck, Bug, FileSearch, Lock } from "lucide-react";
import { reveal } from "@/lib/motion";

const pillars = [
  {
    label: "Desenvolvimento",
    title: "Software feito a partir do seu processo",
    desc: "Primeiro entendemos como a sua empresa trabalha. Depois definimos o que precisa ser construído, sem obrigar a operação a se adaptar a uma ferramenta genérica.",
    items: [
      { icon: Code2, title: "Sistemas sob medida", desc: "Sistemas de gestão, ferramentas internas e controles operacionais desenhados para o fluxo da empresa." },
      { icon: Globe, title: "Sites profissionais", desc: "Sites institucionais rápidos, responsivos e fáceis de manter, alinhados à identidade da marca." },
      { icon: LayoutGrid, title: "Aplicações web", desc: "Portais de clientes, painéis administrativos e plataformas acessadas direto pelo navegador." },
      { icon: Workflow, title: "Automação de processos", desc: "Integração entre sistemas e rotinas automatizadas para reduzir retrabalho e tarefas manuais." },
    ],
  },
  {
    label: "Cibersegurança",
    title: "Segurança avaliada com método",
    desc: "Analisamos sistemas, aplicações e redes para encontrar falhas, explicar o risco de cada uma e orientar a correção.",
    items: [
      { icon: Bug, title: "Pentest", desc: "Testes de intrusão autorizados, que simulam ataques reais para revelar falhas exploráveis." },
      { icon: FileSearch, title: "Análise de vulnerabilidades", desc: "Diagnóstico técnico de aplicações, sistemas e redes para identificar pontos fracos e priorizar correções." },
      { icon: ShieldCheck, title: "Consultoria em segurança", desc: "Apoio para definir prioridades, políticas de acesso e práticas adequadas ao porte da empresa." },
      { icon: Lock, title: "Proteção digital", desc: "Hardening de servidores e aplicações, revisão de acessos e configuração segura do ambiente." },
    ],
  },
];

const BenefitsSection = () => (
  <section id="servicos" className="relative py-24 lg:py-28">
    <div className="container mx-auto px-5 sm:px-6">
      <motion.div {...reveal()} className="mb-14 max-w-2xl">
        <p className="eyebrow">Serviços</p>
        <h2 className="section-title mb-5">
          Desenvolvimento e cibersegurança <span className="purple-text">no mesmo time</span>.
        </h2>
        <p className="section-lead">
          Atuamos em duas frentes complementares: construímos o software de que a sua empresa precisa e avaliamos a
          segurança dos sistemas que ela já usa.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {pillars.map((pillar, pi) => (
          <motion.article key={pillar.label} {...reveal(pi * 0.08)} className="premium-border rounded-2xl p-6 sm:p-8">
            <p className="eyebrow !mb-3">{pillar.label}</p>
            <h3 className="mb-3 text-2xl font-bold">{pillar.title}</h3>
            <p className="mb-8 text-[0.9375rem] leading-relaxed text-muted-foreground">{pillar.desc}</p>

            <ul className="grid gap-4 sm:grid-cols-2">
              {pillar.items.map((s) => (
                <li key={s.title} className="glass-card-hover p-5">
                  <div className="icon-tile mb-4">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="mb-1.5 text-base font-semibold">{s.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
