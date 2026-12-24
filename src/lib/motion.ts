// Animação de entrada padrão das seções: curta, discreta e executada uma vez.
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -80px 0px" },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});
