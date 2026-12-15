import type { Locale } from "../../types";
import type { CareerEntry, ExperienceSectionCopy } from "./ExperienceSection.types";

export const experienceSectionCopy: Record<Locale, ExperienceSectionCopy> = {
  pt: {
    navLabel: "Experiência",
    careerTitle: "Empresas e projetos",
    careerText: "Da mais recente para a mais antiga.",
    projectsLabel: "Projetos e contextos",
    technologiesLabel: "Tecnologias e práticas"
  },
  en: {
    navLabel: "Experience",
    careerTitle: "Companies and projects",
    careerText: "Most recent first.",
    projectsLabel: "Projects and contexts",
    technologiesLabel: "Technologies and practices"
  }
};

export const careerJourney: CareerEntry[] = [
  {
    company: "Adapta",
    period: { pt: "2026 – hoje", en: "2026 – present" },
    title: { pt: "Engenheiro Frontend Sênior", en: "Senior Frontend Engineer" },
    role: {
      pt: "Frontend do Maestro Web, a plataforma de agentes de IA da Adapta, e antes do chat do Adapta ONE, onde criei o motor de apresentações que substituiu a API paga do Gamma por geração própria com IA e baixou o custo de cada apresentação. Montei a base do Tourmaline, o Design System, e cuido de performance: num teste local com 400 mensagens, a resposta a cliques e teclas caiu de uns 200 ms para 48 ms.",
      en: "Frontend for Maestro Web, Adapta's AI agents platform, and before that the Adapta ONE chat, where I built the presentation engine that replaced the paid Gamma API with in-house AI generation and lowered the cost of each deck. I laid the foundation of Tourmaline, the Design System, and work a lot on performance: in a local test with 400 messages, response to clicks and key presses dropped from about 200 ms to 48 ms."
    },
    projects: [
      "Maestro Web",
      "Adapta ONE",
      { pt: "Motor de apresentações", en: "Presentation engine" },
      "Tourmaline Design System",
      { pt: "Modo Bot", en: "Bot Mode" },
      { pt: "UI generativa", en: "Generative UI" }
    ],
    technologies: ["React", "TypeScript", "Next.js", "Vite", "Storybook", "Playwright", "Claude Code", "Codex"]
  },
  {
    company: "Grupo Boticário",
    period: { pt: "2022 – 2026", en: "2022 – 2026" },
    title: { pt: "Engenheiro de Design System Especialista", en: "Specialist Design System Engineer" },
    role: {
      pt: "Cuidei do Flora, o Design System usado por 26 marcas e produtos e por mais de 3.000 pessoas de engenharia, na web e no mobile. Escrevi codemods para migrar centenas de repositórios, liderei a troca do Stitches e do Radix por soluções internas e criei um assistente de IA interno (MCP) para os times montarem telas com o Flora.",
      en: "I worked on Flora, the Design System used by 26 brands and products and more than 3,000 engineers, on web and mobile. I wrote codemods to migrate hundreds of repositories, led the move away from Stitches and Radix to in-house solutions, and built an internal AI assistant (MCP) that teams used to build screens with Flora."
    },
    projects: [
      "Flora Design System",
      "Flora Tokens",
      "UX Flora Icons",
      "DSGB AI Assistant",
      { pt: "Codemods de migração", en: "Migration codemods" }
    ],
    technologies: ["React", "TypeScript", "Flutter", "React Native", "Storybook", "Design Tokens", "Figma", "WCAG", "GitHub Actions"]
  },
  {
    company: "Kenlo",
    period: { pt: "2021 – 2022", en: "2021 – 2022" },
    title: { pt: "Líder de Design System", en: "Design System Lead" },
    role: {
      pt: "Criei o KDLS do zero para os cinco produtos da Kenlo (CRM, locação, sites, marketplace e BI) e liderei o time de engenharia do Design System, trabalhando com mais de 20 pessoas de design. Web Components para atender React, Angular e Vue, Flutter no mobile e tokens no Style Dictionary para web, Flutter, iOS e Android.",
      en: "I built KDLS from scratch for Kenlo's five products (CRM, rentals, websites, marketplace and BI) and led the Design System engineering team, working with 20+ designers. Web Components so React, Angular and Vue apps could share it, Flutter on mobile, and Style Dictionary shipping tokens to web, Flutter, iOS and Android."
    },
    projects: ["KDLS Design System", { pt: "Biblioteca Flutter", en: "Flutter library" }, "Style Dictionary", "Guidelines"],
    technologies: ["Web Components", "Lit", "Flutter", "TypeScript", "Sass", "Zeroheight"]
  },
  {
    company: "Banco Carrefour",
    period: { pt: "2020 – 2021", en: "2020 – 2021" },
    title: { pt: "Engenheiro de Design System", en: "Design System Engineer" },
    role: {
      pt: "Fui referência técnica na criação do Annecy, o Design System multimarca do Banco Carrefour e de outros produtos do grupo, como o Atacadão. Com a Meiuca, entregamos os primeiros 30 componentes prontos para produção em cerca de um mês e meio, em Web Components para atender times de Angular e React.",
      en: "I was the technical reference for Annecy, the multi-brand Design System for Banco Carrefour and other Carrefour products such as Atacadão. With Meiuca, we shipped the first 30 production-ready components in about six weeks, built as Web Components so both Angular and React teams could use them."
    },
    projects: [
      "Annecy Design System",
      { pt: "Métricas de adoção", en: "Adoption metrics" },
      { pt: "Documentação no Zeroheight", en: "Zeroheight docs" },
      "WCAG AA"
    ],
    technologies: ["Web Components", "Lit", "Angular", "React", "Sass", "Storybook", "Zeroheight", "Figma"]
  },
  {
    company: "Livelo",
    period: { pt: "2018 – 2020", en: "2018 – 2020" },
    title: { pt: "Desenvolvedor Frontend", en: "Frontend Developer" },
    role: {
      pt: "Primeiro pela Compasso e depois contratado direto pela Livelo, trabalhei no e-commerce de pontos e na migração para o Oracle Commerce Cloud. Participei do começo do Prisma, o Design System da Livelo.",
      en: "First through Compasso, then hired directly by Livelo, I worked on the points e-commerce and its move to Oracle Commerce Cloud. I was part of the early work on Prisma, Livelo's Design System."
    },
    projects: [
      "Prisma Design System",
      { pt: "Compre com pontos", en: "Pay with points" },
      { pt: "Compre com dinheiro", en: "Pay with cash" },
      "Oracle Commerce Cloud"
    ],
    technologies: ["React", "Knockout.js", "Sass", "Design Tokens", "HTML", "JavaScript"]
  },
  {
    company: "Wunderman Thompson",
    period: { pt: "2018", en: "2018" },
    title: { pt: "Tech Lead Frontend", en: "Frontend Tech Lead" },
    role: {
      pt: "Liderança técnica de frontend em projetos digitais de clientes da agência, com atenção a arquitetura e performance.",
      en: "Frontend tech lead on client projects at the agency, with a focus on architecture and performance."
    },
    projects: [
      { pt: "Sites institucionais e campanhas", en: "Corporate sites and campaigns" },
      { pt: "Arquitetura frontend", en: "Frontend architecture" }
    ],
    technologies: ["React", "Angular", "Node.js", "Webpack", "Sass", "JavaScript", "SEO", "Responsive Design"]
  },
  {
    company: "MJV Technology & Innovation",
    period: { pt: "2015 – 2018", en: "2015 – 2018" },
    title: { pt: "Desenvolvedor Frontend", en: "Frontend Developer" },
    role: {
      pt: "Frontend de produtos digitais e protótipos de alta fidelidade nos projetos de inovação da consultoria.",
      en: "Frontend for digital products and high-fidelity prototypes in the consultancy's innovation projects."
    },
    projects: [
      { pt: "Produtos digitais", en: "Digital products" },
      { pt: "Protótipos de alta fidelidade", en: "High-fidelity prototypes" },
      { pt: "Projetos de inovação", en: "Innovation projects" }
    ],
    technologies: ["HTML", "CSS", "JavaScript", "UX", "UI", "Prototyping"]
  }
];
