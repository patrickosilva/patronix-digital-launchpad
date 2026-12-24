import { Instagram, MessageCircle, Mail, Globe, ArrowUpRight } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import {
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  PATRONIX_ONE_URL,
  SITE_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/site";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

const contacts = [
  { icon: MessageCircle, label: WHATSAPP_DISPLAY, href: whatsappLink(), external: true },
  { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { icon: Instagram, label: `@${INSTAGRAM_HANDLE}`, href: INSTAGRAM_URL, external: true },
  { icon: Globe, label: "cyberpatronix.com", href: SITE_URL, external: true },
];

const FooterSection = () => (
  <footer className="relative border-t border-border pb-8 pt-16 lg:pt-20">
    <div className="container mx-auto px-5 sm:px-6">
      <div className="mb-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-12">
        <div className="sm:col-span-2">
          <a href="#inicio" aria-label="Patronix — voltar ao início" className="mb-5 inline-flex rounded-md">
            <BrandLogo />
          </a>
          <p className="mb-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Desenvolvimento de software, sites, aplicações web, automação de processos e cibersegurança para
            empresas.
          </p>
          <p className="max-w-sm font-display text-sm leading-relaxed text-foreground/85">
            Desenvolvemos soluções. Protegemos operações.
          </p>
        </div>

        <nav aria-labelledby="rodape-navegacao">
          <h2 id="rodape-navegacao" className="mb-4 text-sm font-semibold">
            Navegação
          </h2>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} className={linkClass}>
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold">Contato</h2>
          <ul className="space-y-3">
            {contacts.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`flex items-center gap-2.5 break-all ${linkClass}`}
                >
                  <c.icon className="h-4 w-4 shrink-0" aria-hidden="true" /> {c.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={PATRONIX_ONE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-champagne transition-colors hover:text-ivory"
              >
                Patronix One <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(abre em uma nova aba)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="section-divider mb-6" />
      <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Patronix. Todos os direitos reservados.</p>
        <p className="text-xs text-muted-foreground">Desenvolvimento · Cibersegurança · Automação</p>
      </div>
    </div>
  </footer>
);

export default FooterSection;
