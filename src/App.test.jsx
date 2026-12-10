import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

const config = {
  idleSeconds: 30,
  warningSeconds: 10,
  defaultAppearance: "galeria",
};
const click = (name) => fireEvent.click(screen.getByRole("button", { name }));
const advance = (ms) => act(() => vi.advanceTimersByTimeAsync(ms));

async function openTourism() {
  render(<App config={config} />);
  click("Toque para começar");
  click(/Tema 01\s*Turismo/);
  await advance(500);
}

async function openPossibilities() {
  await openTourism();
  click(/^Possibilidades/);
  await advance(0);
}

describe("fluxo principal", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('abre o tema em "Cubatão hoje", sem pontos e sem botão no painel', async () => {
    await openTourism();
    expect(
      screen.getByRole("button", { name: /^Cubatão hoje/ }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.queryByRole("button", { name: /^Ponto 1:/ }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Ver possibilidades/ }),
    ).not.toBeInTheDocument();
  });

  it('mostra os pontos em "Possibilidades"', async () => {
    await openPossibilities();
    expect(
      screen.getByRole("button", { name: "Ponto 1: Orla como palco" }),
    ).toBeInTheDocument();
  });

  it("abre o detalhe de um ponto e avança para a próxima ideia", async () => {
    await openPossibilities();
    click("Ponto 2: Passeios pela água");
    expect(
      screen.getByRole("heading", { name: "Passeios pela água" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Quem pode fazer acontecer")).toBeInTheDocument();
    click(/Próxima ideia/);
    expect(
      screen.getByRole("heading", { name: "Mirantes e trilhas" }),
    ).toBeInTheDocument();
  });

  it('volta a "Cubatão hoje" ao trocar de tema pelas abas', async () => {
    await openPossibilities();
    fireEvent.click(screen.getByRole("tab", { name: /Negócios/ }));
    expect(
      screen.getByRole("button", { name: /^Cubatão hoje/ }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("troca de tema pelas abas com o teclado", async () => {
    await openTourism();
    fireEvent.keyDown(screen.getByRole("tab", { name: /Turismo/ }), {
      key: "ArrowRight",
    });
    expect(screen.getByRole("tab", { name: /Negócios/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("alterna para o tema Papel e restaura o padrão ao voltar ao início", async () => {
    await openTourism();
    click("Mudar para o tema Papel");
    expect(document.documentElement.dataset.theme).toBe("papel");
    click("Voltar ao início");
    expect(document.documentElement.dataset.theme).toBe("galeria");
  });

  it("avisa antes de reiniciar e um toque cancela", async () => {
    await openTourism();
    await advance(31_000);
    expect(screen.getByRole("alertdialog")).toHaveTextContent(
      "Você ainda está aí?",
    );
    click("Continuar explorando");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Turismo/ })).toBeInTheDocument();
  });

  it("volta à atração quando o aviso termina", async () => {
    await openTourism();
    await advance(41_000);
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Toque para começar" }),
    ).toBeInTheDocument();
  });

  it("mantém a tela anterior só durante a transição, fora da leitura", async () => {
    await openTourism();
    click("Voltar ao início");
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    await advance(700);
    expect(document.querySelector('[role="tab"]')).toBeNull();
  });
});
