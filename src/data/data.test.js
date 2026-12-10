import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { readConfig } from "./config";
import { ACTIVE_IMAGES, ALTERNATIVES } from "./media-sources";
import { THEMES } from "./themes";

describe("dados", () => {
  it("cada tema tem arquivo local e crédito", () => {
    for (const theme of THEMES) {
      const image = ACTIVE_IMAGES[theme.id];
      expect(existsSync(`public/${image.src}`)).toBe(true);
      expect(image.credit).not.toBe("");
    }
  });

  it("pontos ficam dentro da imagem", () => {
    for (const pin of THEMES.flatMap((t) => t.pins)) {
      expect(pin.x).toBeGreaterThanOrEqual(0);
      expect(pin.x).toBeLessThanOrEqual(100);
      expect(pin.y).toBeGreaterThanOrEqual(0);
      expect(pin.y).toBeLessThanOrEqual(100);
    }
  });

  it("toda candidata tem autor, licença e página de origem", () => {
    for (const item of ALTERNATIVES) {
      expect(item.author && item.license && item.pageUrl).toBeTruthy();
    }
  });

  it("aceita ajuste por URL e ignora valores inválidos", () => {
    expect(readConfig("?inatividade=90&aviso=15&tema=papel")).toEqual({
      idleSeconds: 90,
      warningSeconds: 15,
      defaultAppearance: "papel",
    });
    expect(readConfig("?inatividade=1&aviso=abc")).toEqual({
      idleSeconds: 120,
      warningSeconds: 20,
      defaultAppearance: "galeria",
    });
  });
});
