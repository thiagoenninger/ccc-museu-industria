export const THEMES = [
  {
    id: "turismo",
    name: "Turismo",
    summary: "Orla, cultura e visitação",
    intro:
      "A orla e a Serra do Mar são cenário natural para atrair visitantes.",
    pins: [
      {
        id: "orla-palco",
        x: 60,
        y: 72,
        title: "Orla como palco",
        description:
          "Feiras, música e eventos culturais aproveitando o calçadão e a vista para as montanhas.",
        actors: "Prefeitura, museu e produtores culturais",
      },
      {
        id: "passeios-agua",
        x: 38,
        y: 58,
        title: "Passeios pela água",
        description:
          "Roteiros contemplativos e atividades ao ar livre, com foco em educação ambiental.",
        actors: "Prefeitura, operadores de turismo e escolas",
      },
      {
        id: "mirantes-trilhas",
        x: 48,
        y: 43,
        title: "Mirantes e trilhas",
        description:
          "A Serra do Mar como atração: pontos de observação e trilhas guiadas e seguras.",
        actors: "Órgãos ambientais, guias locais e museu",
      },
    ],
  },

  {
    id: "negocios",
    name: "Negócios",
    summary: "Indústria, empregos e inovação",
    intro:
      "Um território industrial pode se reinventar. Estas ideias mostram caminhos para a economia local.",
    pins: [
      {
        id: "industria-inovadora",
        x: 30,
        y: 50,
        title: "Indústria inovadora",
        description:
          "Laboratórios, parques tecnológicos e parcerias com escolas técnicas e universidades.",
        actors: "Empresas, escolas técnicas e prefeitura",
      },
      {
        id: "energia-limpa",
        x: 46,
        y: 18,
        title: "Energia limpa",
        description:
          "Novas fontes de energia e processos mais eficientes dentro das próprias fábricas.",
        actors: "Empresas do polo e agências de fomento",
      },
      {
        id: "areas-verdes",
        x: 56,
        y: 62,
        title: "Áreas verdes entre as fábricas",
        description:
          "Parques e áreas de convivência que aproximam trabalhadores, moradores e visitantes.",
        actors: "Empresas, prefeitura e comunidade",
      },
    ],
  },

  {
    id: "meio-ambiente",
    name: "Meio ambiente",
    summary: "Rios, mata e qualidade de vida",
    intro:
      "A natureza e a indústria dividem o mesmo horizonte. Veja como essa convivência pode avançar.",
    pins: [
      {
        id: "industria-natureza",
        x: 52,
        y: 36,
        title: "Indústria e natureza juntas",
        description:
          "Painéis públicos mostrando a qualidade do ar e da água, para a cidade acompanhar de perto.",
        actors: "Empresas, órgãos ambientais e museu",
      },
      {
        id: "rios-mangue",
        x: 40,
        y: 80,
        title: "Rios e mangue recuperados",
        description:
          "Recuperação de margens, plantio e observação de aves como atividade educativa.",
        actors: "Prefeitura, ONGs e escolas",
      },
      {
        id: "corredores-mata",
        x: 20,
        y: 46,
        title: "Corredores da Mata Atlântica",
        description:
          "Trilhas educativas e ligação entre áreas de mata para proteger a biodiversidade.",
        actors: "Órgãos ambientais, comunidade e museu",
      },
    ],
  },
];

export const FUTURE_STEPS = [
  "Mapa interativo",
  "Linha do tempo",
  "Indicadores",
  "Projetos em andamento",
];

export const themeById = (id) => THEMES.find((t) => t.id === id);
