import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { defineConfig } from "vite";

function listar(dir) {
  return readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    return statSync(caminho).isDirectory() ? listar(caminho) : [caminho];
  });
}

/**
 * Gera dist/sw.js depois do build, com a lista completa de arquivos a pré-carregar.
 * A versão do cache é o hash do conteúdo: qualquer mudança cria um cache novo (P-11).
 */
function serviceWorker() {
  return {
    name: "sw-offline",
    apply: "build",
    writeBundle(opcoes) {
      const saida = opcoes.dir;
      const arquivos = listar(saida)
        .filter((f) => !f.endsWith("sw.js"))
        .sort();
      const hash = createHash("sha256");
      for (const f of arquivos)
        hash.update(relative(saida, f)).update(readFileSync(f));
      const lista = arquivos.map(
        (f) => "./" + relative(saida, f).split("\\").join("/"),
      );
      const modelo = readFileSync("src/sw-template.js", "utf8")
        .replace("__VERSAO__", hash.digest("hex").slice(0, 12))
        .replace("__ARQUIVOS__", JSON.stringify(["./", ...lista]));
      this.fs.writeFile(join(saida, "sw.js"), modelo);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), serviceWorker()],
  build: { assetsInlineLimit: 0 },
});
