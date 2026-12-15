import type { Locale } from "./projects";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portifolio-marcos-cordeiro.vercel.app")
).replace(/\/$/, "");

export const person = {
  name: "Marcos Pires",
  fullName: "Marcos Vinicios Cordeiro Pires Junior",
  email: "marcos@badrng.net",
  whatsapp: "https://wa.me/5531997594945",
  phone: "+55 31 99759-4945",
  linkedin: "https://www.linkedin.com/in/marcos-vinicios-cordeiro-pires-junior",
  city: "Belo Horizonte",
  region: "MG",
  country: "BR",
  since: 2011,
  stack: ["Unity", "C#", "Quest 3", "Spatial Anchors", "Leap Motion", "EasyAR", "WebAR", "PlayCanvas", "OpenCV", "PHP", "JavaScript", "MySQL"],
  resumePdf: { pt: "/documents/resume-PT.pdf", en: "/documents/resume-EN.pdf" },
};

export const experience = [
  {
    org: "Freelance", from: "2016", to: null,
    pt: "Apps de realidade aumentada e virtual, módulos de treinamento e ferramentas promocionais para clientes variados.",
    en: "AR and VR apps, training modules and promotional tools for a range of clients.",
  },
  {
    org: "Kriativar", from: "2019", to: "2022",
    pt: "Apps mobile e web em Unity3D, com foco em soluções educacionais.",
    en: "Mobile and web apps in Unity3D, mostly educational.",
  },
  {
    org: "WinWin", from: "2017", to: "2019",
    pt: "Apps Android e iOS de marketing em Unity3D, com realidade aumentada e geolocalização.",
    en: "Marketing apps for Android and iOS in Unity3D, with augmented reality and geolocation.",
  },
];

export const education = [
  { pt: "Técnico em Planejamento e Gestão em TI, CEFET-MG Divinópolis (2008)", en: "IT Planning and Management technical degree, CEFET-MG Divinópolis (2008)" },
  { pt: "Técnico em Instrumentação, SENAI-SP Santos (2015)", en: "Industrial Instrumentation technical degree, SENAI-SP Santos (2015)" },
  { pt: "Jogos Digitais, PUC Minas São Gabriel (4 de 5 períodos)", en: "Digital Games, PUC Minas São Gabriel (4 of 5 semesters)" },
];

export const awards = [
  { pt: "2º lugar no Brazil Game Jam", en: "2nd place, Brazil Game Jam" },
  { pt: "Medalhista da OBMEP", en: "Medalist, Brazilian Math Olympiad (OBMEP)" },
  { pt: "Finalista da Olimpíada de Algoritmos Hostnet (OAH)", en: "Finalist, Hostnet Algorithm Olympiad (OAH)" },
];

type Dict = Record<string, string>;
const pt: Dict = {
  langName: "Português",
  otherLang: "EN",
  otherLangLabel: "Read in English",
  navWork: "Projetos",
  navAbout: "Sobre",
  navContact: "Contato",
  eyebrow: "Marcos Pires · Belo Horizonte",
  headline: "Jogos e experiências em AR e VR para feiras, museus e marcas.",
  lede: "Desenvolvo em Unity desde 2011, quase sempre para um lugar físico: um estande, uma exposição, um telão.",
  ctaWork: "Ver destaques",
  ctaResume: "Currículo",
  factSince: "primeiro projeto profissional",
  factTools: "finger tracking e Spatial Anchors",
  factCount: "projetos neste site",
  newTitle: "Novos",
  newNote: "Os trabalhos mais recentes.",
  image: "Imagem",
  factJam: "Brazil Game Jam",
  featuredTitle: "Destaques",
  featuredNote: "Os seis que eu mostraria primeiro.",
  moreTitle: "Também vale ver",
  indexTitle: "Todos os projetos",
  filterAll: "Todos",
  aboutTitle: "Sobre",
  aboutBody:
    "Faço jogos, apps e interações em Unity. Trabalho com VR no Quest 3 (Spatial Anchors e finger tracking), realidade aumentada com reconhecimento de imagem, WebAR, Leap Motion, reconhecimento facial e jogos em que o celular do visitante vira o controle. Também faço o que fica por trás numa feira: cadastro, ranking, sorteio e controle de estoque de brindes.",
  experienceTitle: "Experiência",
  educationTitle: "Formação",
  awardsTitle: "Prêmios",
  now: "hoje",
  contactTitle: "Contato",
  contactBody: "Para projetos, vagas ou uma conversa rápida.",
  watch: "Assistir",
  play: "Tocar vídeo",
  openYoutube: "Abrir no YouTube",
  sound: "Som",
  tech: "Tecnologia",
  type: "Tipo",
  year: "Ano",
  length: "Duração",
  back: "Todos os projetos",
  next: "Próximo",
  prev: "Anterior",
  footer: "Vídeos editados para esta versão. Código no GitHub.",
};
const en: Dict = {
  langName: "English",
  otherLang: "PT",
  otherLangLabel: "Ler em português",
  navWork: "Work",
  navAbout: "About",
  navContact: "Contact",
  eyebrow: "Marcos Pires · Belo Horizonte, Brazil",
  headline: "Games, AR and VR experiences for trade shows, museums and brands.",
  lede: "Building in Unity since 2011, mostly for physical places: a booth, an exhibition, a big screen.",
  ctaWork: "See highlights",
  ctaResume: "Resume",
  factSince: "first professional project",
  factTools: "hand tracking and Spatial Anchors",
  factCount: "projects on this site",
  newTitle: "New",
  newNote: "The most recent work.",
  image: "Image",
  factJam: "Brazil Game Jam",
  featuredTitle: "Highlights",
  featuredNote: "The six I would show first.",
  moreTitle: "Also worth a look",
  indexTitle: "All projects",
  filterAll: "All",
  aboutTitle: "About",
  aboutBody:
    "I make games, apps and interactive pieces in Unity. I work with Quest 3 VR (Spatial Anchors and hand tracking), image-recognition AR, WebAR, Leap Motion, face recognition, and games where the visitor's phone becomes the controller. I also build what runs behind a trade show game: sign-up, leaderboards, prize draws and giveaway stock control.",
  experienceTitle: "Experience",
  educationTitle: "Education",
  awardsTitle: "Awards",
  now: "now",
  contactTitle: "Contact",
  contactBody: "For projects, roles or a quick chat.",
  watch: "Watch",
  play: "Play video",
  openYoutube: "Open on YouTube",
  sound: "Sound",
  tech: "Tech",
  type: "Type",
  year: "Year",
  length: "Length",
  back: "All projects",
  next: "Next",
  prev: "Previous",
  footer: "Videos re-edited for this version. Code on GitHub.",
};
export const dict: Record<Locale, Dict> = { pt, en };
export const t = (l: Locale, k: string, vars: Record<string, string | number> = {}) =>
  (dict[l][k] ?? k).replace(/\{(\w+)\}/g, (_, v) => String(vars[v] ?? ""));
export const home = (l: Locale) => (l === "pt" ? "/" : "/en");
