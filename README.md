# Museu da Indústria · Cubatão

Aplicação de mesa/tela de toque em React + JavaScript + Vite, com CSS Modules.
**Todo o conteúdo é de demonstração.** Nenhuma ideia exibida é projeto aprovado.

## Rodar

Requer Node.js recente (testado no 22).

```bash
npm install          # só na primeira vez (precisa de internet)
npm run dev          # desenvolvimento
npm test             # testes (Vitest + React Testing Library)
npm run build        # gera dist/
npm run preview      # serve dist/ em http://localhost:4173
```

O modo offline funciona na versão de build, servida por `localhost` ou HTTPS.
Abrir `index.html` direto do disco (`file://`) não funciona.

## Ajustes por equipamento (sem novo build)

`?inatividade=90&aviso=15&tema=papel`

Padrão: 120 s sem interação, 20 s de aviso, tema Galeria (DS p. 54).
O protótipo usava 60 s, sem aviso. Valores aceitos: 5 a 3600 s.

## Estrutura

```
src/styles/      tokens, temas Galeria/Papel, tipografia, movimento, base
src/data/        temas, pontos, configuração, origem das imagens
src/hooks/       inatividade, decodificação, movimento reduzido, conexão
src/components/  telas e componentes, cada um com seu .module.css
src/sw-template.js + vite.config.ts   service worker gerado no build
```

## Como o design system foi aplicado

- Componentes usam variáveis semânticas (`--color-*`); primitivas ficam em `tokens.css`.
- Raio 0 em fotos; pontos e alternância arredondados, para se distinguirem da imagem; regras de 1–4 px; foco em anel duplo turquesa; seleção em barra âmbar.
- Source Serif 4, IBM Plex Sans e Sans Condensed empacotadas localmente (subconjunto latino).
- Animações só em `transform` e `opacity`, com os tempos e curvas do DS; troca de cena só após
  `img.decode()`; um novo toque substitui o anterior, sem fila.
- `prefers-reduced-motion`: fusões de até 200 ms, sem deslocamento nem pulsação.
- Nenhuma conformidade WCAG é declarada: não houve auditoria.

## Composição e movimento

- **Temas:** parede assimétrica, com três larguras e alturas, e legendas fora da fotografia.
- **Exploração:** a cena sangra à esquerda e embaixo; uma linha fina a separa da margem de leitura.
- **Tema → cena:** a fotografia tocada parte do lugar do ladrilho até o palco (FLIP, escala uniforme).
- **Telas e textos:** `components/Transition.jsx` retira o texto anterior antes de mostrar o novo.
- **Hoje ↔ Possibilidades:** o véu é revelado da esquerda para a direita e os pontos chegam em sequência.
- **Ponto selecionado:** muda de tamanho, ganha anel e etiqueta; a cena se aproxima de leve.
- **Respiro:** ampliação lenta da foto só em "Cubatão hoje" e na tela de atração.

Fotografia e pontos dividem a mesma moldura (`SceneStage.module.css`), que cobre o palco e
pode cortar as bordas. Ao trocar uma imagem, confira os pontos em tela larga e em 4:3.
