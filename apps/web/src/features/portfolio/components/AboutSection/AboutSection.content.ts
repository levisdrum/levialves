import type { Locale } from "../../types";
import type {
  AboutSectionCopy,
  FocusPillar,
  GalleryItem,
  GlossaryItem,
  ThinkingCard
} from "./AboutSection.types";

export const aboutSectionCopy: Record<Locale, AboutSectionCopy> = {
  pt: {
    navLabel: "Sobre",
    aboutTitle: "Sobre mim",
    aboutText:
      "Sou engenheiro frontend. Comecei como web designer e, desde 2020, trabalho principalmente com Design System: tokens, componentes, documentação e a parte difícil, que é fazer os times adotarem.",
    personalityTitle: "Personalidade e forma de trabalhar",
    galleryTitle: "Vida além do código",
    galleryText: "Fora do trabalho: bateria, banda, família e amigos.",
    focusTitle: "Design System: foco atual",
    focusText:
      "Minha atuação prioriza arquitetura de tokens, bibliotecas de componentes, integração com design e adoção transversal por múltiplos produtos.",
    thinkingTitle: "Design System thinking",
    thinkingText: "Princípios para manter consistência, autonomia dos times e evolução contínua do sistema.",
    glossaryTitle: "Glossário rápido de Design System",
    glossaryText:
      "Vocabulário consistente para alinhar design, engenharia e produto com menos ruído e mais velocidade.",
    profileFacts: [
      "Frontend desde 2012, com foco em Design System desde 2020.",
      "Design Systems no Grupo Boticário, na Kenlo e no Banco Carrefour, para web e mobile.",
      "Hoje na Adapta, no Maestro Web: React, TypeScript, performance e acessibilidade.",
      "Trabalho perto de design e meço antes de otimizar."
    ],
    personality: [
      "Baterista desde os 13 anos e formado em percussão pelo Instituto Tom Jobim (ULM).",
      "Projetos musicais com John Wayne, Savant Inc, Erik Moraes e Broad and Sharp.",
      "Tocar em banda me ensinou disciplina e a ouvir os outros, e isso vale para o trabalho em time.",
      "Gosto de liderar escrevendo código junto com o time, de olho em acessibilidade e qualidade."
    ]
  },
  en: {
    navLabel: "About",
    aboutTitle: "About me",
    aboutText:
      "I'm a frontend engineer. I started out as a web designer, and since 2020 most of my work has been Design Systems: tokens, components, docs, and the hard part, getting teams to adopt them.",
    personalityTitle: "Personality and working style",
    galleryTitle: "Life beyond code",
    galleryText: "Outside work: drums, bands, family and friends.",
    focusTitle: "Design Systems: current focus",
    focusText:
      "My work prioritizes token architecture, component libraries, design integration, and cross-product adoption.",
    thinkingTitle: "Design System thinking",
    thinkingText: "Principles to keep consistency, team autonomy, and continuous system evolution.",
    glossaryTitle: "Quick Design System glossary",
    glossaryText:
      "Shared vocabulary to align design, engineering, and product with less friction and faster delivery.",
    profileFacts: [
      "Frontend since 2012, focused on Design Systems since 2020.",
      "Design Systems at Grupo Boticário, Kenlo and Banco Carrefour, for web and mobile.",
      "Now at Adapta, on Maestro Web: React, TypeScript, performance and accessibility.",
      "I work close to design and measure before optimizing."
    ],
    personality: [
      "Drummer since age 13 and formally trained in percussion at Tom Jobim Institute (ULM).",
      "Music projects with John Wayne, Savant Inc, Erik Moraes, and Broad and Sharp.",
      "Playing in bands taught me discipline and how to listen, which carries over to working in a team.",
      "I like to lead hands-on, writing code with the team, with an eye on accessibility and quality."
    ]
  }
};

export const focusPillars: FocusPillar[] = [
  {
    title: { pt: "Arquitetura de Tokens", en: "Token Architecture" },
    description: {
      pt: "Tokens como contrato entre design e código para múltiplos produtos e marcas.",
      en: "Tokens as a contract between design and code across products and brands."
    }
  },
  {
    title: { pt: "Governança de Componentes", en: "Component Governance" },
    description: {
      pt: "Padrões, ownership e versionamento para reduzir divergência visual.",
      en: "Standards, ownership, and versioning to reduce visual drift."
    }
  },
  {
    title: { pt: "Design-to-Code", en: "Design-to-Code" },
    description: {
      pt: "Integração entre Figma, documentação e implementação com foco em adoção.",
      en: "Integration between Figma, documentation, and implementation with adoption focus."
    }
  }
];

export const thinkingCards: ThinkingCard[] = [
  {
    title: { pt: "Sistema antes da tela", en: "System over screens" },
    description: {
      pt: "Decisões guiadas por consistência sistêmica, não por ajustes isolados em páginas.",
      en: "Decisions guided by system consistency, not isolated page-level fixes."
    }
  },
  {
    title: { pt: "A11y como baseline", en: "A11y as baseline" },
    description: {
      pt: "Acessibilidade entra desde a fundação de componentes e tokens.",
      en: "Accessibility starts at the foundation level of components and tokens."
    }
  },
  {
    title: { pt: "Governança com adoção", en: "Governance with adoption" },
    description: {
      pt: "Governança só funciona quando os times conseguem usar e evoluir o sistema com autonomia.",
      en: "Governance works when teams can adopt and evolve the system autonomously."
    }
  }
];

export const glossary: GlossaryItem[] = [
  {
    term: "Design Tokens",
    description: {
      pt: "Variáveis semânticas (cor, espaço, tipografia) que conectam design e código.",
      en: "Semantic variables (color, spacing, typography) connecting design and code."
    }
  },
  {
    term: "Component Library",
    description: {
      pt: "Conjunto de componentes reutilizáveis com API, acessibilidade e documentação.",
      en: "Reusable component set with API, accessibility, and documentation."
    }
  },
  {
    term: { pt: "Governança", en: "Governance" },
    description: {
      pt: "Modelo de decisão para evolução, depreciação e qualidade do sistema.",
      en: "Decision model for evolution, deprecation, and system quality."
    }
  },
  {
    term: { pt: "Adoção", en: "Adoption" },
    description: {
      pt: "Estratégia para facilitar uso real do Design System pelos times de produto.",
      en: "Strategy to drive real Design System usage across product teams."
    }
  },
  {
    term: { pt: "Acessibilidade", en: "Accessibility" },
    description: {
      pt: "Critérios WCAG como base de qualidade, não como etapa final.",
      en: "WCAG criteria as a quality baseline, not a final checklist."
    }
  },
  {
    term: "DX (Developer Experience)",
    description: {
      pt: "Experiência de desenvolvimento com documentação clara e fluxo previsível.",
      en: "Developer experience with clear docs and predictable workflows."
    }
  }
];

export const galleryItems: GalleryItem[] = [
  {
    src: "/img/instagram/Cx6aNEdu68J.jpg",
    alt: "Levi tocando bateria em apresentação ao vivo",
    title: { pt: "Palco e energia", en: "Stage energy" },
    caption: {
      pt: "Tocando ao vivo.",
      en: "Playing live."
    }
  },
  {
    src: "/img/instagram/DMO2586sSKH.jpg",
    alt: "Levi com amigos em viagem internacional",
    title: { pt: "Viagens", en: "Travel" },
    caption: {
      pt: "Viagem com amigos.",
      en: "Traveling with friends."
    }
  },
  {
    src: "/img/instagram/CwVzEB6uYTw.jpg",
    alt: "Levi com a mãe em momento de lazer",
    title: { pt: "Família", en: "Family" },
    caption: {
      pt: "Férias em família.",
      en: "Vacation with family."
    }
  },
  {
    src: "/img/instagram/C_IsnOyuJgl.jpg",
    alt: "Levi em celebração com amigos",
    title: { pt: "Amigos", en: "Friends" },
    caption: {
      pt: "Comemoração com amigos.",
      en: "Celebrating with friends."
    }
  },
  {
    src: "/img/instagram/DEA9AZohIFV.jpg",
    alt: "Levi em celebração de Natal",
    title: { pt: "Datas especiais", en: "Special dates" },
    caption: {
      pt: "Natal.",
      en: "Christmas."
    }
  },
  {
    src: "/img/instagram/CmkoWhVOdYs.jpg",
    alt: "Levi em celebração de fim de ano",
    title: { pt: "Fim de ano", en: "Year-end" },
    caption: {
      pt: "Festa de fim de ano.",
      en: "Year-end celebration."
    }
  },
  {
    src: "/img/gallery/03.jpg",
    alt: "Levi tocando bateria com banda",
    title: { pt: "Bastidores de show", en: "Show backstage" },
    caption: {
      pt: "Fotos antigas de shows e gravações com banda.",
      en: "Old photos from shows and recording sessions."
    }
  }
];
