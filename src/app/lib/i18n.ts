export type Locale = "pt" | "en";

type MessageValue = string | MessageTree;
export interface MessageTree {
  [key: string]: MessageValue;
}
export type Messages = MessageTree;

export const SUPPORTED_LOCALES: Locale[] = ["pt", "en"];
export const DEFAULT_LOCALE: Locale = "pt";

const dictionaries: Record<Locale, Messages> = {
  pt: {
    nav: {
      brand: "Portfólio",
      home: "Início",
      projects: "Projetos",
      resume: "Currículo",
      contact: "Contato",
      pt: "PT",
      en: "EN",
      menu: "Menu",
      close: "Fechar",
    },
    hero: {
      badge: "Portfólio",
      name: "Marcos Vinicios Cordeiro Pires Junior",
      tagline: "AR/VR, aplicativos para eventos e minijogos rápidos",
      description:
        "Explore experiências que entreguei em Unity, web e interfaces espaciais; role para ver os destaques.",
      scrollHint: "Role para explorar",
    },
    overview: {
      badge: "Resumo rápido",
      title: "10+ anos criando experiências interativas",
      link: "Ver currículo completo",
    },
    skills: {
      badge: "Habilidades e destaques",
      stack: {
        title: "Stack",
        body: "Unity3D, C#, PHP, JS/HTML, MySQL, AR/VR para PC, mobile e web.",
      },
      education: {
        title: "Formação",
        body: "CEFET-MG (planejamento/gestão de TI); SENAI-SP (Instrumentação); parcial PUC-MG (Jogos Digitais).",
      },
      achievements: {
        title: "Conquistas",
        body: "Medalhista OBMEP; 2º lugar Brazil Game Jam; finalista OAH.",
      },
    },
    cases: {
      badge: "Alguns cases",
      cta: {
        badge: "Ver mais projetos",
        title: "Explore a galeria completa",
        body: "Veja os projetos web, AR/VR e experiências, incluindo protótipos, lançamentos e demos prontas para eventos.",
        projects: "Ver todos os projetos",
        resume: "Ver currículo",
      },
    },
    project: {
      openFull: "Abrir em tela cheia",
      mediaError: "Não foi possível carregar a mídia.",
      close: "Fechar",
      highlight: "Destaque",
    },
    resumePage: {
      badge: "Currículo",
      nationality: "Brasileiro",
      maritalStatus: "Solteiro",
      ageSuffix: "anos",
      summaryHeading: "Resumo",
      summaryBody:
        "10+ anos criando apps, jogos e experiências interativas com Unity3D, passando por AR, VR, geolocalização e fotocabines interativas. Formação técnica em planejamento/gestão de TI (CEFET-MG) e instrumentação industrial (SENAI-SP), mais bacharelado tecnológico em Jogos Digitais (PUC-MG, incompleto). Medalhista OBMEP, 2º lugar no Brazil Game Jam e finalista da Olimpíada de Algoritmos Hostnet (OAH).",
      educationHeading: "Formação",
      skillsHeading: "Resumo de habilidades",
      workHeading: "Experiência profissional",
    },
    contactPage: {
      title: "Vamos conversar",
      subtitle: "Fale sobre projetos, colaborações ou oportunidades.",
      email: "E-mail",
      phone: "Telefone",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      location: "Localização",
      locationValue: "Belo Horizonte, Brasil (GMT-3)",
      response: "Respondo em até 1-2 dias úteis.",
      emailCta: "Enviar e-mail",
      callCta: "Ligar",
      messageCta: "Mandar mensagem",
      connectCta: "Ver perfil",
    },
  },
  en: {
    nav: {
      brand: "Portfolio",
      home: "Home",
      projects: "Projects",
      resume: "Resume",
      contact: "Contact",
      pt: "PT",
      en: "EN",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      badge: "Portfolio",
      name: "Marcos Vinicios Cordeiro Pires Junior",
      tagline: "AR/VR, event applications, and quick minigames",
      description:
        "Explore live experiences I've shipped across Unity, web, and spatial interfaces; scroll to step through the highlights.",
      scrollHint: "Scroll to explore",
    },
    overview: {
      badge: "Quick resume",
      title: "10+ years crafting interactive experiences",
      link: "View full resume",
    },
    skills: {
      badge: "Skills and highlights",
      stack: {
        title: "Stack",
        body: "Unity3D, C#, PHP, JS/HTML, MySQL, AR/VR for PC, mobile, web.",
      },
      education: {
        title: "Education",
        body: "CEFET-MG (IT planning/management); SENAI-SP (Instrumentation); partial PUC-MG (Digital Games).",
      },
      achievements: {
        title: "Achievements",
        body: "OBMEP medalist; Brazil Game Jam 2nd place; OAH finalist.",
      },
    },
    cases: {
      badge: "A few work cases",
      cta: {
        badge: "View more projects",
        title: "Explore the full gallery",
        body: "Browse all web, AR/VR, and experiential builds, including prototypes, launches, and event-ready demos with real-world constraints.",
        projects: "View all projects",
        resume: "View resume",
      },
    },
    project: {
      openFull: "Open full screen",
      mediaError: "Media could not be loaded.",
      close: "Close",
      highlight: "Highlight",
    },
    resumePage: {
      badge: "Resume",
      nationality: "Brazilian",
      maritalStatus: "Single",
      ageSuffix: "years old",
      summaryHeading: "Summary",
      summaryBody:
        "10+ years crafting apps, games, and interactive experiences with Unity3D, spanning AR, VR, geolocation, and experiential photobooths. Technical background in IT planning/management (CEFET-MG) and industrial instrumentation (SENAI-SP), plus partial Bachelor of Technology in Digital Games (PUC-MG). OBMEP medalist, 2nd place at Brazil Game Jam, and finalist in the Hostnet Algorithm Olympiad (OAH).",
      educationHeading: "Education",
      skillsHeading: "Skills Summary",
      workHeading: "Work Experience",
    },
    contactPage: {
      title: "Let’s talk",
      subtitle: "Reach out about projects, collaborations, or opportunities.",
      email: "Email",
      phone: "Phone",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      location: "Location",
      locationValue: "Belo Horizonte, Brazil (GMT-3)",
      response: "I usually reply within 1-2 business days.",
      emailCta: "Send email",
      callCta: "Call",
      messageCta: "Message",
      connectCta: "View profile",
    },
  },
};

function resolveKey(source: Messages, path: string[]): string | undefined {
  return path.reduce<string | Messages | undefined>((current, key) => {
    if (!current || typeof current === "string") return undefined;
    return current[key];
  }, source) as string | undefined;
}

export function translate(
  locale: Locale,
  key: string,
  fallback?: string,
): string {
  const path = key.split(".");
  const localized = resolveKey(
    dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE],
    path,
  );
  if (typeof localized === "string") return localized;

  const fallbackValue = resolveKey(dictionaries[DEFAULT_LOCALE], path);
  if (typeof fallbackValue === "string") return fallbackValue;

  return fallback ?? key;
}

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "pt" || value === "en";
}

export function normalizeLocale(value?: string | null): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}
