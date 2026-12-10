import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Media } from "./Media";

describe("Media", () => {
  it("só mostra a imagem depois de decodificar", async () => {
    render(<Media src="a.jpg" alt="Cena" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(await screen.findByRole("img", { name: "Cena" })).toHaveAttribute(
      "src",
      "a.jpg",
    );
  });

  it("mostra o estado sóbrio quando a imagem falha", async () => {
    HTMLImageElement.prototype.decode = () =>
      Promise.reject(new Error("falha"));
    render(<Media src="b.jpg" alt="Cena ausente" />);
    expect(await screen.findByText("Imagem indisponível")).toBeInTheDocument();
  });
});
