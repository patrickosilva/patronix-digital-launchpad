// Contatos, links oficiais e navegação compartilhados entre os componentes.

export const WHATSAPP_NUMBER = "5521920086201";
export const WHATSAPP_DISPLAY = "(21) 92008-6201";
export const EMAIL = "cyberpatronix@gmail.com";
export const INSTAGRAM_HANDLE = "cyberpatronix";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const SITE_URL = "https://www.cyberpatronix.com";
export const PATRONIX_ONE_URL = "https://one.cyberpatronix.com";

export const whatsappLink = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const WHATSAPP_QUOTE = whatsappLink("Olá! Gostaria de solicitar um orçamento com a Patronix.");

export const NAV_LINKS = [
  { label: "Início", id: "inicio" },
  { label: "Serviços", id: "servicos" },
  { label: "Patronix One", id: "patronix-one" },
  { label: "Diferenciais", id: "solucoes" },
  { label: "Sobre", id: "sobre" },
  { label: "Contato", id: "contato" },
] as const;
