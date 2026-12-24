import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { reveal } from "@/lib/motion";
import { EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

const WHATSAPP = whatsappLink("Olá! Gostaria de conversar com a Patronix.");

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  message: z.string().trim().min(10, "Mensagem muito curta").max(1000),
});

const fieldClass =
  "w-full rounded-lg border border-input bg-muted/50 px-4 py-3 text-[0.9375rem] text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";

const CTASection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      toast({ title: "Verifique os campos", description: r.error.issues[0].message, variant: "destructive" });
      return;
    }
    setSending(true);
    const text = `Olá Patronix! Sou ${r.data.name} (${r.data.email}).\n\n${r.data.message}`;
    window.open(whatsappLink(text), "_blank");
    setTimeout(() => setSending(false), 600);
  };

  return (
    <section id="contato" className="relative overflow-hidden py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.07] blur-[160px]"
      />

      <div className="container relative z-10 mx-auto px-5 sm:px-6">
        <motion.div {...reveal()} className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow">Contato</p>
          <h2 className="section-title mb-5">
            Conte o que a sua empresa <span className="purple-text">precisa</span>.
          </h2>
          <p className="section-lead">
            Um sistema, um site, uma automação ou uma avaliação de segurança. Descreva a demanda e a conversa segue
            diretamente com a nossa equipe técnica.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-5">
          <motion.form
            onSubmit={submit}
            noValidate
            {...reveal()}
            className="premium-border space-y-5 rounded-2xl p-6 sm:p-8 lg:col-span-3"
          >
            <div>
              <label htmlFor="contato-nome" className="mb-2 block text-sm font-medium text-foreground/85">
                Nome
              </label>
              <input
                id="contato-nome"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className={fieldClass}
                placeholder="Seu nome completo"
              />
            </div>
            <div>
              <label htmlFor="contato-email" className="mb-2 block text-sm font-medium text-foreground/85">
                E-mail
              </label>
              <input
                id="contato-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                className={fieldClass}
                placeholder="voce@empresa.com"
              />
            </div>
            <div>
              <label htmlFor="contato-mensagem" className="mb-2 block text-sm font-medium text-foreground/85">
                Mensagem
              </label>
              <textarea
                id="contato-mensagem"
                name="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={1000}
                rows={5}
                className={`${fieldClass} resize-none`}
                placeholder="O que você precisa, para quando e qual o contexto do projeto."
              />
            </div>
            <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
              {sending ? (
                "Abrindo o WhatsApp..."
              ) : (
                <>
                  Enviar pelo WhatsApp <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </motion.form>

          <motion.div {...reveal(0.08)} className="space-y-4 lg:col-span-2">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card-hover flex items-start gap-4 p-6"
            >
              <div className="icon-tile h-11 w-11 rounded-xl">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="mb-1 font-display font-semibold">WhatsApp</p>
                <p className="mb-2 text-sm text-muted-foreground">{WHATSAPP_DISPLAY}</p>
                <span className="text-sm font-medium text-primary-soft">Iniciar conversa →</span>
              </div>
            </a>

            <a href={`mailto:${EMAIL}`} className="glass-card-hover flex items-start gap-4 p-6">
              <div className="icon-tile h-11 w-11 rounded-xl">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="mb-1 font-display font-semibold">E-mail</p>
                <p className="mb-2 break-all text-sm text-muted-foreground">{EMAIL}</p>
                <span className="text-sm font-medium text-primary-soft">Enviar e-mail →</span>
              </div>
            </a>

            <div className="glass-card p-6">
              <p className="eyebrow !mb-2">Como funciona</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ao enviar o formulário, o WhatsApp abre com a sua mensagem já preenchida. Basta revisar e confirmar o
                envio.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
