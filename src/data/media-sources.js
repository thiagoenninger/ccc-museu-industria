import data from "./media-alternatives.json";

const origin =
  "Extraída do protótipo mesa-touch-cubatao-possibilidades.html (JPEG em base64, sem metadados EXIF).";
const rights =
  "Autoria e licença desconhecidas: confirmar antes de exibir ao público.";
const credit = "Imagem do protótipo · crédito a definir pela curadoria";

export const ACTIVE_IMAGES = {
  turismo: {
    src: "./images/turismo.png",
    width: 1535,
    height: 510,
    credit,
    origin,
    rights,
    alt: "Calçadão curvo à beira d’água, com bancos e guarda-corpo, e montanhas ao fundo.",
  },
  negocios: {
    src: "./images/negocios.jpg",
    width: 1200,
    height: 800,
    credit,
    origin,
    rights,
    alt: "Vista aérea de um grande complexo industrial, com galpões, chaminés e tanques.",
  },
  "meio-ambiente": {
    src: "./images/meio_ambiente.png",
    width: 896,
    height: 504,
    credit,
    origin,
    rights,
    alt: "Torres industriais atrás de mata densa refletida na água, com serra ao fundo.",
  },
};

export const ALTERNATIVES = data;

/** Lacunas e fontes que exigem autorização ou compra. */
export const PENDING_SOURCES = [
  {
    slot: "turismo",
    description:
      "Nenhuma foto livre do calçadão/píer foi encontrada. A identificação como Píer do Jardim Casqueiro é uma inferência visual.",
    pageUrl:
      "https://cubatao.sp.gov.br/obras-do-pier-do-casqueiro-seguem-em-ritmo-acelerado/",
    rights:
      "Fotos de divulgação da Prefeitura, sem licença livre indicada: pedir autorização.",
  },
  {
    slot: "negocios",
    description:
      "Banco pago Pulsar Imagens lista fotos aéreas do polo industrial (ex.: códigos 41DM337 e 41DM362; visto só em resultado de busca).",
    pageUrl: "https://www.pulsarimagens.com.br/",
    rights: "Licença comercial paga.",
  },
];
