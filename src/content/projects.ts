// Single source for the v2 site. Each project keeps the id it has in the old
// database (src/app/seed/portfolio-entries.ts), so "#23" means the same thing
// in feedback, in the video edit notes and here.
import media from "./media.json";

export type Locale = "pt" | "en";
export type Tag = "vr" | "ar" | "evento" | "web" | "app";
type L = { pt: string; en: string };

export type Media =
  | { type: "file"; slug: string; w: number; h: number; duration: number; full: boolean; url?: string }
  | { type: "youtube"; id: string; short: boolean };

export interface Project {
  id: number;
  slug: string;
  title: string;
  summary: L;
  details?: L;
  tech: string[];
  tags: Tag[];
  year?: number;
  media: Media;
  /** 1-6: top of the page. 7-12: second row. */
  rank?: number;
}

type Raw = Omit<Project, "media"> & { video?: string; youtube?: string; short?: boolean; url?: string };

const raw: Raw[] = [
  {
    id: 46, slug: "velocidade-maxima-vaccinar", title: "Velocidade Máxima Vaccinar", rank: 1,
    summary: {
      pt: "Corrida estilo F1 em VR. O jogador pilota o carro com as mãos, usando o finger tracking do Quest 3.",
      en: "F1-style race in VR. The player steers the car with their hands, using Quest 3 hand tracking.",
    },
    tech: ["Unity", "C#", "Quest 3", "Finger tracking"], tags: ["vr", "evento"], video: "velocidade-maxima-vaccinar",
  },
  {
    id: 16, slug: "case-ih-agrishow-2024", title: "CASE IH · Agrishow 2024", rank: 2, year: 2024,
    summary: {
      pt: "VR para Quest 3 com Spatial Anchors. Um tablet virtual mostra as características do trator. Funciona com controle ou com finger tracking.",
      en: "Quest 3 VR app using Spatial Anchors. A virtual tablet shows the tractor's features. Works with controllers or hand tracking.",
    },
    tech: ["Unity", "C#", "Quest 3", "Spatial Anchors"], tags: ["vr", "evento"], youtube: "604XOv0ZFiw", short: true,
  },
  {
    id: 23, slug: "desafio-genyx", title: "Desafio Genyx", rank: 3,
    summary: {
      pt: "VR em que o jogador monta placas solares num telhado virtual com as mãos. Mostra a ordem de montagem e os produtos usados.",
      en: "VR task where the player installs solar panels on a virtual roof by hand, learning the assembly order and the parts used.",
    },
    tech: ["Unity", "C#", "Quest 3", "Finger tracking"], tags: ["vr", "evento"], video: "desafio-genyx",
  },
  {
    id: 36, slug: "realidade-mista-glp", title: "Realidade Mista GLP", rank: 4,
    summary: {
      pt: "Realidade mista para uma apresentação interativa em feira.",
      en: "Mixed reality app for an interactive trade show presentation.",
    },
    tech: ["Unity", "C#", "Quest 3", "Finger tracking"], tags: ["vr", "evento"], video: "realidade-mista-glp",
  },
  {
    id: 29, slug: "elos-do-patrimonio-guia-virtual", title: "Elos do Patrimônio · Guia virtual", rank: 5,
    summary: {
      pt: "Guia de exposição em realidade aumentada. O visitante aponta o tablet para uma obra e o app reconhece a imagem e mostra informações sobre ela.",
      en: "AR exhibition guide. Visitors point a tablet at a piece, the app recognizes it and shows information about it.",
    },
    tech: ["Unity", "C#", "EasyAR"], tags: ["ar", "evento"], video: "elos-do-patrimonio-guia-virtual",
  },
  {
    id: 11, slug: "corrida-pecuaria", title: "Corrida Pecuária", rank: 6,
    summary: {
      pt: "Infinite runner com cenários que se alternam, feito para jogar em feira.",
      en: "Infinite runner with alternating scenery, built to be played at trade shows.",
    },
    tech: ["Unity", "C#"], tags: ["web", "evento"], video: "corrida-pecuaria",
  },
  {
    id: 25, slug: "ledman", title: "LEDMAN", rank: 7,
    summary: {
      pt: "Jogo no estilo Pac-Man no telão. O celular do jogador vira o controle.",
      en: "Pac-Man style game on a big screen. The player's own phone is the controller.",
    },
    tech: ["Unity", "C#"], tags: ["web", "evento"], video: "ledman",
  },
  {
    id: 45, slug: "maquete-virtual-usiminas", title: "Maquete Virtual Usiminas", rank: 8,
    summary: {
      pt: "App de AR e VR que apresenta o processo de produção da usina com uma maquete virtual e vídeos 360.",
      en: "AR and VR app that presents the plant's production process with a virtual scale model and 360 videos.",
    },
    tech: ["Unity", "C#"], tags: ["vr", "ar", "app"], video: "maquete-virtual-usiminas",
  },
  {
    id: 35, slug: "colecao-video-em-ra", title: "Coleção · Vídeo em RA", rank: 9,
    summary: {
      pt: "Vídeos em realidade aumentada com chroma key e elementos 3D alinhados ao vídeo.",
      en: "Augmented reality videos with chroma key and 3D elements aligned to the footage.",
    },
    tech: ["Unity", "C#"], tags: ["ar", "web"], video: "colecao-video-em-ra",
  },
  {
    id: 47, slug: "casa-inteligente-vivo", title: "Casa Inteligente Vivo", rank: 10,
    summary: {
      pt: "Uma sala virtual no telão que o público controla pelo próprio celular.",
      en: "A virtual living room on a big screen that visitors control from their own phones.",
    },
    tech: [], tags: ["web", "evento"], video: "casa-inteligente-vivo",
  },
  {
    id: 21, slug: "games-multitelas", title: "Games Multitelas", rank: 11,
    summary: {
      pt: "Compilado de jogos para eventos em que o público joga no telão usando o próprio celular como controle.",
      en: "A reel of event games where the audience plays on a big screen using their own phones as controllers.",
    },
    tech: ["Unity", "C#"], tags: ["web", "evento"], youtube: "L8-8VrLtUiU", short: true,
  },
  {
    id: 31, slug: "noite-dos-duendes", title: "Noite dos Duendes", rank: 12, year: 2011,
    summary: {
      pt: "Meu primeiro projeto profissional, de 2011, para uma campanha de Natal. Além da campanha principal, tinha um editor de fases: o jogador criava níveis e compartilhava nas redes sociais com uma mensagem de Natal.",
      en: "My first professional project, from 2011, for a Christmas campaign. Besides the main campaign it had a level editor: players built levels and shared them on social media with a Christmas message.",
    },
    tech: ["Unity", "C#"], tags: ["web"], video: "noite-dos-duendes",
  },
  // ---- rest, in no particular order (the index sorts them)
  {
    id: 43, slug: "treinamento-vr-vallourec", title: "Treinamento VR Vallourec",
    summary: { pt: "VR para treinar funcionários a reconhecer diferentes tipos de defeito.", en: "VR training that teaches employees to recognize different types of defects." },
    tech: [], tags: ["vr"], video: "treinamento-vr-vallourec",
  },
  {
    id: 41, slug: "sorrisometro", title: "Sorrisômetro",
    summary: { pt: "Reconhecimento facial detecta o sorriso do visitante e gira a roleta de prêmios, com controle de estoque.", en: "Face recognition detects the visitor's smile and spins the prize wheel, with stock control." },
    tech: ["Unity", "C#", "OpenCV"], tags: ["evento"], video: "sorrisometro",
  },
  {
    id: 39, slug: "sebrae-fator-s", title: "Sebrae Fator S",
    summary: { pt: "Jogo de tabuleiro com várias interações, feito para o Sebrae apresentar seu programa de aceleração de empresas.", en: "Board game with several interactions, made for Sebrae to present its business acceleration program." },
    tech: ["Unity", "C#"], tags: ["evento"], video: "sebrae-fator-s",
  },
  {
    id: 40, slug: "liga-da-gestao-solides", title: "Liga da Gestão Sólides",
    summary: { pt: "Jogo rápido para feiras, com cadastro ligado ao sistema de marketing do cliente e ranking para distribuir prêmios.", en: "Quick trade show game with sign-up wired into the client's marketing system and a leaderboard for prizes." },
    tech: ["Unity", "C#"], tags: ["evento"], video: "liga-da-gestao-solides",
  },
  {
    id: 26, slug: "livro-da-verdade", title: "Livro da Verdade",
    summary: { pt: "Realidade aumentada que dá interatividade a livros infantis.", en: "Augmented reality that makes children's books interactive." },
    tech: [], tags: ["ar", "app"], video: "livro-da-verdade",
  },
  {
    id: 44, slug: "tunel-do-tempo", title: "Túnel do Tempo",
    summary: { pt: "Camada interativa em realidade aumentada para um livro infantil.", en: "Interactive augmented reality layer for a children's book." },
    tech: ["Unity", "C#", "EasyAR"], tags: ["ar", "app"], video: "tunel-do-tempo",
  },
  {
    id: 13, slug: "caco-o-palhaco", title: "Caco o Palhaço",
    summary: { pt: "Realidade aumentada que adiciona interatividade a um quebra-cabeça infantil.", en: "Augmented reality that adds interaction to a children's jigsaw puzzle." },
    tech: ["Unity", "C#", "EasyAR"], tags: ["ar", "app"], video: "caco-o-palhaco",
  },
  {
    id: 30, slug: "nina-a-bailarina", title: "Nina a Bailarina",
    summary: { pt: "Realidade aumentada que adiciona interação a um quebra-cabeça.", en: "Augmented reality that adds interaction to a jigsaw puzzle." },
    tech: ["Unity", "C#", "EasyAR"], tags: ["ar", "app"], video: "nina-a-bailarina",
  },
  {
    id: 34, slug: "video-em-ra", title: "Vídeo em RA",
    summary: { pt: "Demo de como a realidade aumentada leva vídeos com efeitos para a casa das pessoas.", en: "Demo of augmented reality bringing videos with effects into people's homes." },
    tech: [], tags: ["ar", "web"], video: "video-em-ra",
  },
  {
    id: 33, slug: "ra-escala-industrial", title: "RA Escala Industrial",
    summary: { pt: "WebAR que mostra um transformador em tamanho real.", en: "WebAR that shows a power transformer at real scale." },
    tech: ["WebAR"], tags: ["ar", "web"], video: "ra-escala-industrial",
  },
  {
    id: 10, slug: "apresentacao-neostrata", title: "Apresentação Neostrata",
    summary: { pt: "Realidade aumentada usada na apresentação dos produtos em feira.", en: "Augmented reality used to present the product line at a trade show." },
    tech: ["Unity", "C#"], tags: ["ar", "evento"], video: "apresentacao-neostrata",
  },
  {
    id: 27, slug: "maos-limpas", title: "Mãos Limpas",
    summary: { pt: "App interativo que ensina o jeito certo de lavar as mãos.", en: "Interactive app that teaches the right way to wash your hands." },
    tech: ["Unity", "C#"], tags: ["app"], video: "maos-limpas",
  },
  {
    id: 42, slug: "tabuleiro-sipat", title: "Tabuleiro Sipat",
    summary: { pt: "Jogo web com minigames e quiz para treinamento de segurança.", en: "Web game with minigames and a quiz for workplace safety training." },
    tech: ["Unity", "C#"], tags: ["web"], video: "tabuleiro-sipat",
  },
  {
    id: 37, slug: "realidade-virtual-finger-tracking", title: "Realidade Virtual com Finger Tracking",
    summary: { pt: "Projeto antigo de apresentação em realidade virtual, com interação por finger tracking (Leap Motion).", en: "An older VR presentation project with hand tracking interaction (Leap Motion)." },
    tech: ["Unity", "C#", "Leap Motion"], tags: ["vr", "evento"], video: "realidade-virtual-finger-tracking",
  },
  {
    id: 24, slug: "interacao-hotmart", title: "Interação Hotmart",
    summary: { pt: "Interação rápida para feira, com sorteio de brindes e controle de estoque.", en: "Quick trade show interaction with a giveaway draw and stock control." },
    tech: ["Unity", "C#"], tags: ["evento"], video: "interacao-hotmart",
  },
  {
    id: 38, slug: "roleta-lab-to-lab", title: "Roleta Lab-to-Lab",
    summary: { pt: "Roleta para distribuir brindes, com controle de estoque.", en: "Prize wheel for giveaways, with stock control." },
    tech: ["Unity", "C#"], tags: ["evento"], video: "roleta-lab-to-lab",
  },
  {
    id: 14, slug: "cafes-de-minas", title: "Cafés de Minas",
    summary: {
      pt: "Duas interações: preparar café com finger tracking e um jogo multiplayer em que cada pessoa controla seu personagem no telão pelo celular.",
      en: "Two interactions: brewing coffee with hand tracking, and a multiplayer game where each person controls a character on the big screen from their phone.",
    },
    tech: ["Unity", "C#", "Leap Motion"], tags: ["evento"], video: "cafes-de-minas", url: "https://badrng.net/Portifolio_v1/Videos/CafesDeMinas.mp4",
  },
  {
    id: 12, slug: "um-bonde-passou-aqui", title: "Um bonde passou aqui",
    summary: { pt: "WebAR feito para o jornal Estado de Minas.", en: "WebAR piece made for the newspaper Estado de Minas." },
    tech: ["PlayCanvas", "WebAR"], tags: ["ar", "web"], video: "um-bonde-passou-aqui", url: "https://badrng.net/Portifolio_v1/Videos/BondeAR_EM.mp4",
  },
  {
    id: 32, slug: "ra-alvaro", title: "RA Alvaro",
    summary: { pt: "Camada de realidade aumentada em tablet para apresentar os serviços do cliente de forma interativa.", en: "Tablet augmented reality layer for an interactive presentation of the client's services." },
    tech: ["Unity", "C#"], tags: ["ar", "evento"], video: "ra-alvaro", url: "https://badrng.net/Portifolio_v1/Videos/RA_Alvaro.mp4",
  },
  {
    id: 19, slug: "easypresence", title: "EasyPresence",
    summary: {
      pt: "Editor de apresentações holográficas: o usuário adiciona elementos a um vídeo, de preferência com chroma key, e ajusta posição e tempo de cada um.",
      en: "Holographic presentation editor: users add elements to a video, ideally shot on chroma key, and set each one's position and timing.",
    },
    details: {
      pt: "Minha parte: fiz a demo da prova de conceito e voltei no fim da primeira versão (a do vídeo) para reimplementar a timeline e a lógica de edição dos assets.",
      en: "My part: I built the proof-of-concept demo, then came back at the end of the first version (the one in the video) to rewrite the timeline and the asset editing logic.",
    },
    tech: ["Unity", "C#"], tags: ["ar", "web"], youtube: "QHl1mul_bqw", short: false,
  },
  {
    id: 20, slug: "arte-embaixo-dagua", title: "Arte Embaixo D'Água",
    summary: { pt: "Em um shopping, crianças coloriam peixes no papel, escaneavam o desenho e o peixe aparecia nadando no aquário do telão.", en: "At a shopping mall, kids colored paper fish, scanned them, and watched their fish swim in a big-screen aquarium." },
    tech: ["Unity", "C#", "EasyAR"], tags: ["ar", "evento"], youtube: "kSRm4cXV_yo", short: true,
  },
  {
    id: 15, slug: "ar-casa-de-juscelino", title: "AR Casa de Juscelino",
    summary: { pt: "Realidade aumentada para os visitantes da Casa de Juscelino tirarem fotos com JK.", en: "Augmented reality that lets visitors at Casa de Juscelino take photos with JK." },
    tech: ["Unity", "C#"], tags: ["ar"], youtube: "MppgHgD71FA", short: true,
  },
  {
    id: 28, slug: "elos-do-patrimonio-finger-tracking", title: "Elos do Patrimônio · Apresentação com finger tracking",
    summary: { pt: "Interação para exposição temporária: o visitante passa a apresentação com movimentos da mão.", en: "Temporary exhibition piece: visitors move through the presentation with hand gestures." },
    tech: ["Unity", "C#", "Leap Motion"], tags: ["evento"], youtube: "4jAEtUIPKe4", short: false,
  },
  {
    id: 18, slug: "demo-leap-motion-cardboard", title: "Demo de finger tracking com Leap Motion",
    summary: { pt: "Demo de interação em VR com finger tracking (Leap Motion) num óculos Cardboard.", en: "VR interaction demo with Leap Motion hand tracking on a Cardboard headset." },
    tech: ["Unity", "C#", "Leap Motion"], tags: ["vr"], youtube: "l4GThrHpw-4", short: true,
  },
  {
    id: 9, slug: "10-erros-3d", title: "10 Erros 3D",
    summary: { pt: "Jogo dos 10 erros em 3D com erros em obras.", en: "3D spot-the-difference game about mistakes on construction sites." },
    tech: ["Unity", "C#"], tags: ["web"], youtube: "gMkZrbAAoaQ", short: true,
  },
  {
    id: 22, slug: "interacoes-sebrae", title: "Interações Sebrae",
    summary: { pt: "Jogos simples criados para uma feira do Sebrae.", en: "Simple games made for a Sebrae fair." },
    tech: [], tags: ["evento"], youtube: "tias0gNDick", short: true,
  },
  {
    id: 17, slug: "ar-congresso-unoi", title: "AR Congresso de Diretores UNOi",
    summary: { pt: "Camada de realidade aumentada sobre itens expostos, com fins educativos.", en: "Augmented reality layer over exhibited items, for education." },
    tech: [], tags: ["ar", "evento"], youtube: "R2XE6TFIw8Q", short: false,
  },
  {
    id: 48, slug: "appian-safety-day-2024", title: "Appian Safety Day 2024", year: 2024,
    summary: { pt: "Quatro minigames inspirados nas Olimpíadas, com tema de segurança.", en: "Four Olympics-inspired minigames about workplace safety." },
    tech: [], tags: ["web"], youtube: "5mcO7osDOtU", short: false,
  },
  {
    id: 49, slug: "samarco-360", title: "Samarco 360",
    summary: { pt: "Tour virtual em 360° que roda no celular, no Cardboard e no Oculus Quest.", en: "360° virtual tour that runs on phones, Cardboard and Oculus Quest." },
    tech: [], tags: ["vr", "web"], youtube: "gSJYT4qecLY", short: false,
  },
];

const M = media as Record<string, { w: number; h: number; duration: number; full: boolean }>;

export const projects: Project[] = raw.map(({ video, youtube, short, url, ...p }) => {
  if (video) {
    const m = M[video];
    if (!m) throw new Error(`media.json has no entry for ${video}`);
    return { ...p, media: { type: "file", slug: video, ...m, url } };
  }
  return { ...p, media: { type: "youtube", id: youtube!, short: !!short } };
});

export const ranked = projects.filter((p) => p.rank).sort((a, b) => a.rank! - b.rank!);
export const featured = ranked.slice(0, 6);
export const spotlight = ranked.slice(6, 12);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE ?? "/media").replace(/\/$/, "");

export function poster(p: Project): string {
  return p.media.type === "file"
    ? `${MEDIA_BASE}/${p.media.slug}.jpg`
    : `https://i.ytimg.com/vi/${p.media.id}/hqdefault.jpg`;
}
export function loop(p: Project): string | undefined {
  return p.media.type === "file" ? `${MEDIA_BASE}/${p.media.slug}-loop.mp4` : undefined;
}
export function videoUrl(p: Project): string {
  if (p.media.type === "youtube") return `https://www.youtube.com/watch?v=${p.media.id}`;
  return p.media.url ?? `${MEDIA_BASE}/${p.media.slug}.mp4`;
}
export function aspect(p: Project): number {
  if (p.media.type === "file") return p.media.w / p.media.h;
  return p.media.short ? 9 / 16 : 16 / 9;
}

export const TAGS: Record<Tag, L> = {
  vr: { pt: "VR e realidade mista", en: "VR and mixed reality" },
  ar: { pt: "Realidade aumentada", en: "Augmented reality" },
  evento: { pt: "Feiras e eventos", en: "Trade shows and events" },
  web: { pt: "Web", en: "Web" },
  app: { pt: "Apps", en: "Apps" },
};

export const projectPath = (p: Project, l: Locale) =>
  l === "pt" ? `/projetos/${p.slug}` : `/en/projects/${p.slug}`;
