export type ProjetoImagem = {
  title: string;
  credit?: string;
  folder: string;
  images: { filename: string; title?: string }[];
};

export type ProjetoVideo = {
  title: string;
  youtubeId: string;
  credit?: string;
};

type SequenceConfig = {
  start: number;
  end: number;
  prefix?: string;
};

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index);

const buildSequence = ({ start, end, prefix = "" }: SequenceConfig) =>
  range(start, end).map((value) => `${prefix}${value}.jpg`);

const buildImageList = ({
  coverFile,
  coverTitle,
  sequences = [],
  extraFiles = [],
}: {
  coverFile: string;
  coverTitle?: string;
  sequences?: SequenceConfig[];
  extraFiles?: string[];
}) => [
  { filename: coverFile, title: coverTitle },
  ...sequences.flatMap(buildSequence).map((filename) => ({ filename })),
  ...extraFiles.map((filename) => ({ filename })),
];

const createImageProject = ({
  title,
  credit,
  folder,
  coverTitle,
  coverFile = "foto1.jpg",
  sequences = [],
  extraFiles = [],
}: {
  title: string;
  credit?: string;
  folder: string;
  coverTitle?: string;
  coverFile?: string;
  sequences?: SequenceConfig[];
  extraFiles?: string[];
}): ProjetoImagem => ({
  title,
  credit,
  folder,
  images: buildImageList({ coverFile, coverTitle, sequences, extraFiles }),
});

export const projetosComImagens: ProjetoImagem[] = [
  createImageProject({
    title: "Aniversário de 15 Anos - Alice",
    folder: "/projetos/15anosAlice/",
    coverTitle: "Aniversário de 15 Anos - Alice",
    coverFile: "Capa.jpg",
    sequences: [{ start: 2, end: 13 }],
  }),
  createImageProject({
    title: "Cobertura de Evento - 80 Anos do SESC",
    folder: "/projetos/sesc-alagoinhas/",
    credit: "Feito para a Wooow Productions",
    coverTitle: "Cobertura de Evento - 80 Anos do SESC",
    coverFile: "Capa.jpg",
    sequences: [{ start: 1, end: 25 }],
  }),
  createImageProject({
    title: "Barber Branding - Mr. Barber",
    folder: "/projetos/MrBarber/",
    coverFile: "Capa.jpg",
    coverTitle: "Barber Branding - Mr. Barber Cabula",
    sequences: [{ start: 2, end: 12 }],
  }),
  createImageProject({
    title: 'Cobertura de Evento - 40 Anos Varejão Autopeças',
    folder: "/projetos/40AnosVarejao/",
    coverFile: "Capa.jpg",
    coverTitle: "Cobertura de Evento - 40 Anos Varejão Autopeças",
    sequences: [{ start: 1, end: 31 }],
  }),
  createImageProject({
    title: "Ensaio de Posicionamento - Dra. Ilser Martinez",
    credit: "Feito para a Wooow Productions",
    folder: "/projetos/ensaioDraIlser/",
    coverFile: "Capa.jpg",
    coverTitle: "Ensaio de Posicionamento - Dra. Ilser Martinez",
    sequences: [{ start: 1, end: 15 }],
  }),
  createImageProject({
    title: 'Ensaio de Moda "Icons" - Acessórios Ninfa',
    folder: "/projetos/Icons-Ninfa/",
    coverFile: "Capa.jpg",
    coverTitle: "Fotografia de Produto - Icons",
    sequences: [{ start: 1, end: 19 }],
  }),
  createImageProject({
    title: "Ensaio em Estúdio - Natalia Loula",
    credit: "Feito para a Wooow Productions",
    folder: "/projetos/Ensaio-Natalia-Loula/",
    coverFile: "Capa.jpg",
    coverTitle: "Ensaio em Estúdio - Natalia Loula",
    sequences: [{ start: 1, end: 13 }],
  }),
  createImageProject({
    title: "Pré Wedding - Ítalo e Lícia",
    folder: "/projetos/pre-wedding-Italo/",
    coverTitle: "Pré-Wedding - Ítalo e Lícia",
    coverFile: "Capa.jpg",
    sequences: [{ start: 2, end: 17, prefix: "foto" }],
  }),
  createImageProject({
    title: "MuzenBela 2026",
    folder: "/projetos/muzenbela2026/",
    coverTitle: "Muzenza - Concurso MuzenBela 2026",
    sequences: [{ start: 2, end: 30, prefix: "foto" }],
  }),
  createImageProject({
    title: "Afrofuturismo 2025",
    folder: "/projetos/afrofuturismo2025/",
    coverTitle: "Afrofuturismo 2025",
    coverFile: "foto3.jpg",
    sequences: [{ start: 2, end: 30, prefix: "foto" }],
  }),
  createImageProject({
    title: "Cobertura de Evento - Design & Dendê 2025",
    folder: "/projetos/design&dende/",
    coverTitle: "Design & Dendê 2025",
    sequences: [{ start: 2, end: 32, prefix: "foto" }],
  }),
  createImageProject({
    title: "Ensaio de Perfil - Yuri Rafael",
    folder: "/projetos/Ensaio-Yuri/",
    coverFile: "Capa.jpg",
    coverTitle: "Ensaio de Perfil - Yuri Rafael",
    sequences: [{ start: 2, end: 20 }],
  }),
  createImageProject({
    title: "Aniversário de 15 Anos - Núbia",
    folder: "/projetos/15anosNubia/",
    coverTitle: "Aniversário de 15 Anos - Núbia",
    sequences: [{ start: 2, end: 23, prefix: "foto" }],
  }),
  createImageProject({
    title: "Fotografia de Produto - Acessórios Ninfa",
    folder: "/projetos/acessoriosninfa/",
    coverTitle: "Fotografia de Produto - Acessórios Ninfa",
    sequences: [{ start: 2, end: 30, prefix: "foto" }],
  }),
  createImageProject({
    title: "RedBull Paranauê 2025",
    folder: "/projetos/redbullparanaue/",
    coverTitle: "RedBull Paranauê 2025",
    sequences: [{ start: 2, end: 12, prefix: "foto" }],
  }),
  createImageProject({
    title: "Ensaio Fotográfico - Álbum de Trap",
    folder: "/projetos/estudioSky/",
    coverTitle: "Ensaio Artístico",
    sequences: [{ start: 2, end: 5, prefix: "foto" }],
  }),
];

export const projetosComVideos: ProjetoVideo[] = [
  {
    title: "Aftermovie - ADV Grow",
    youtubeId: "fKns_XFVVtE",
  },
  {
    title: "Captação com FX30 pela Wooow Productions - Campeonato Baiano de Jet Ski 2026",
    youtubeId: "vyXRFZtgBn0",
    credit: "Feito para a Wooow Productions",
  },
  {
    title: "Aniversário de 15 Anos de Alice - Aftermovie",
    youtubeId: "HqO2fl3C4j4",
  },
  {
    title: "Cria de Salcity (Clipe Oficial)",
    youtubeId: "6D7sID-bYXc",
  },
  {
    title: "Making Of - Flashback (Clipe Oficial)",
    youtubeId: "d1MHpjXBafc",
  },
  {
    title: "Divas (Clipe Oficial)",
    youtubeId: "6yTcwRyY3lg",
  },
  {
    title: "Color Grading Profissional (Antes/Depois)",
    youtubeId: "mgYjOblMF6I",
  },
  {
    title: "Pivete do Trap (Clipe Oficial)",
    youtubeId: "G4NT8T_BJbs",
  },
];

export const videosVerticais: ProjetoVideo[] = [
  {
    title: "Suporte Técnico para a Wooow Productions",
    youtubeId: "CSuxlv0J4WE",
    credit: "Feito para a Wooow Productions",
  },
  {
    title: "Dicas de Produção de Vídeo para vendas",
    youtubeId: "51UKfREHngc",
  },
  {
    title: "Transtornos Alimentares - Agonorexia",
    youtubeId: "NIhBDN7HtbQ",
  },
  {
    title: "Aftermovie DJ Biarritz - ACE Open 2026",
    youtubeId: "UtW3bUXQDgk",
  },
  {
    title: "Apresentação - Telemedicina da Bahia",
    youtubeId: "wHHyIk5m1Ao",
  },
  {
    title: 'Campanha \"O Peso da Virilidade Vídeo 1\"',
    youtubeId: "M2kMF6042tk",
  },
  {
    title: 'VSL \"Caixinhas de Pergunta\"',
    youtubeId: "ocAllZBHHa8",
  },
  {
    title: 'VSL \"Marcos no desenvolvimento do bebê\"',
    youtubeId: "YP91a-KDHAk",
  },
  {
    title: 'Campanha \"O Peso da Virilidade\" Vídeo 2',
    youtubeId: "A8jYlMXG1AE",
  },
  {
    title: 'VSL \"Plano de tratamento sob medida\"',
    youtubeId: "Yjlxw44mKbs",
  },
  {
    title: "Prévia Pivete do Trap",
    youtubeId: "Iij7XFpMTPY",
  },
];
