import type { GalleryItem, GlossaryItem } from "./AboutSection.types";

export const aboutSectionCopy = {
  pt: {
    title: "Sobre mim",
    work: "Gosto de acompanhar uma ideia do primeiro desenho até o momento em que alguém usa a interface. Às vezes isso significa criar uma biblioteca para 26 marcas e produtos, como fiz com o time do Flora. Em outras, é descobrir por que o chat demora a responder quando a conversa fica longa.",
    music: "Toco bateria desde os 13 anos e estudei percussão no Instituto Tom Jobim. Já toquei com John Wayne, Savant Inc, Erik Moraes e Broad and Sharp. Foi nos ensaios que aprendi a escutar o grupo antes de decidir o que tocar.",
    gallery: "Fora do trabalho", glossary: "Glossário de Design Systems"
  },
  en: {
    title: "About me",
    work: "I like following an idea from the first sketch to the moment someone uses it. Sometimes that means building a library for 26 brands and products, as I did with the Flora team. Other times it means figuring out why a chat starts to lag as the conversation grows.",
    music: "I’ve played drums since I was 13 and studied percussion at Instituto Tom Jobim. I’ve played with John Wayne, Savant Inc, Erik Moraes and Broad and Sharp. Rehearsals taught me to listen to the band before deciding what to play.",
    gallery: "Outside work", glossary: "Design systems glossary"
  }
};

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
  { src: "/img/instagram/Cx6aNEdu68J.jpg", alt: { pt: "Levi tocando bateria em apresentação ao vivo", en: "Levi playing drums live" } },
  { src: "/img/instagram/DMO2586sSKH.jpg", alt: { pt: "Levi com amigos em viagem internacional", en: "Levi traveling with friends" } },
  { src: "/img/instagram/CwVzEB6uYTw.jpg", alt: { pt: "Levi com a mãe em momento de lazer", en: "Levi on holiday with his mother" } },
  { src: "/img/instagram/C_IsnOyuJgl.jpg", alt: { pt: "Levi em celebração com amigos", en: "Levi celebrating with friends" } },
  { src: "/img/instagram/DEA9AZohIFV.jpg", alt: { pt: "Levi em celebração de Natal", en: "Levi celebrating Christmas" } },
  { src: "/img/instagram/CmkoWhVOdYs.jpg", alt: { pt: "Levi em celebração de fim de ano", en: "Levi at a year-end gathering" } },
  { src: "/img/gallery/03.webp", alt: { pt: "Levi tocando bateria com banda", en: "Levi on drums with his band" } }
];
