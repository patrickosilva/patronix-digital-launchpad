import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import Index from "@/pages/Index";
import { NAV_LINKS, PATRONIX_ONE_URL } from "@/lib/site";

describe("Página institucional", () => {
  it("todas as âncoras de navegação apontam para seções existentes", () => {
    const { container } = render(<Index />);
    for (const { id } of NAV_LINKS) {
      expect(container.querySelector(`#${id}`), `seção #${id}`).not.toBeNull();
    }
    container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      const id = a.getAttribute("href")!.slice(1);
      expect(container.querySelector(`#${id}`), `âncora ${a.getAttribute("href")}`).not.toBeNull();
    });
  });

  it("exibe a Patronix One no menu e com link para a landing page oficial", () => {
    render(<Index />);
    const nav = screen.getAllByRole("navigation", { name: "Navegação principal" })[0];
    expect(within(nav).getByRole("link", { name: "Patronix One" })).toHaveAttribute("href", "#patronix-one");

    const section = document.getElementById("patronix-one")!;
    expect(within(section).getByRole("heading", { level: 2 })).toHaveTextContent("Seu negócio. Sua própria plataforma.");
    const cta = within(section).getByRole("link", { name: /Conheça a Patronix One/ });
    expect(cta).toHaveAttribute("href", PATRONIX_ONE_URL);
    expect(cta).toHaveAttribute("target", "_blank");
    expect(cta).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(section.textContent).not.toMatch(/R\$/);
  });

  it("links externos abrem em nova aba com rel seguro", () => {
    const { container } = render(<Index />);
    container.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]').forEach((a) => {
      expect(a.rel).toContain("noopener");
    });
  });
});
