import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Palette, Server, SlidersHorizontal } from "lucide-react";
import { reveal } from "@/lib/motion";
import { PATRONIX_ONE_URL } from "@/lib/site";

const features = [
  {
    icon: Palette,
    title: "Identidade visual própria",
    desc: "Cores, logotipo e conteúdo definidos a partir da marca de cada cliente.",
  },
  {
    icon: Globe,
    title: "Domínio próprio",
    desc: "A plataforma é publicada no endereço da sua empresa.",
  },
  {
    icon: Server,
    title: "Hospedagem independente",
    desc: "Cada projeto tem a sua própria hospedagem, separada dos demais clientes.",
  },
  {
    icon: SlidersHorizontal,
    title: "Recursos conforme o plano",
    desc: "Site e ferramentas de gestão são ativados de acordo com o plano contratado.",
  },
];

const PatronixOneSection = () => (
  <section id="patronix-one" aria-labelledby="patronix-one-title" className="relative py-24 lg:py-28">
    <div className="container mx-auto px-5 sm:px-6">
      <motion.div
        {...reveal()}
        className="relative overflow-hidden rounded-3xl border border-champagne/15 bg-[hsl(0_0%_6%)]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-champagne/[0.05] blur-[100px]"
        />

        <div className="relative grid gap-12 p-6 py-10 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:p-14 xl:p-16">
          <div className="flex flex-col">
            <p className="eyebrow !text-champagne">
              Patronix <span className="text-ivory">One</span>
            </p>
            <h2 id="patronix-one-title" className="section-title mb-5">
              Seu negócio. <span className="text-champagne">Sua própria plataforma.</span>
            </h2>
            <p className="section-lead mb-4 max-w-lg text-foreground/80">
              Site personalizado e gestão empresarial em uma estrutura desenvolvida para a realidade do seu negócio.
            </p>
            <p className="mb-10 max-w-lg text-[0.9375rem] leading-relaxed text-muted-foreground">
              A Patronix One é uma solução da Patronix. Em vez de um modelo pronto, igual para todos, cada cliente
              recebe uma plataforma individual, configurada para o seu segmento e a sua forma de trabalhar.
            </p>

            <div className="mt-auto flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a href={PATRONIX_ONE_URL} target="_blank" rel="noopener noreferrer" className="btn-ivory">
                Conheça a Patronix One
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only">(abre em uma nova aba)</span>
              </a>
              <span className="text-sm text-muted-foreground">one.cyberpatronix.com</span>
            </div>
          </div>

          <ul className="divide-y divide-champagne/10 border-y border-champagne/10 lg:self-center">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4 py-5 sm:py-6">
                <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-champagne" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3 className="mb-1 text-base font-semibold text-ivory">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  </section>
);

export default PatronixOneSection;
