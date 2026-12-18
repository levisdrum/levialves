import type { Locale } from "../../types";
import type { CareerEntry, ExperienceSectionCopy } from "./ExperienceSection.types";

export const experienceSectionCopy: Record<Locale, ExperienceSectionCopy> = {
  pt: { careerTitle: "Trajetória" },
  en: { careerTitle: "Experience" }
};

export const careerJourney: CareerEntry[] = [
  {
    company: "Adapta",
    period: { pt: "ago 2026 – hoje", en: "Aug 2026 – present" },
    milestone: {
      pt: "Na Adapta, o próprio chat virou o lugar de criar apresentações e trabalhar com agentes de IA.",
      en: "At Adapta, the chat itself became a place to build presentations and work with AI agents."
    },
    title: "Senior Frontend Engineer",
    role: {
      pt: "No Maestro Web, desenvolvo interfaces para acompanhar agentes de IA em tempo real e interagir com gráficos, tabelas e formulários no chat. No Adapta ONE, criei o motor de apresentações com IA. Também automatizei com IA a criação de componentes a partir do Figma. Com essa automação, nossa equipe desenvolveu o Tourmaline, o design system da Adapta, em um mês.",
      en: "On Maestro Web, I build interfaces that let people track AI agents in real time and interact with charts, tables and forms in chat. I built the AI presentation engine for Adapta ONE. I also automated the process of turning Figma designs into React components with AI. This helped our team build Tourmaline, Adapta’s design system, in one month."
    }
  },
  {
    company: "Grupo Boticário",
    period: { pt: "ago 2022 – jul 2026", en: "Aug 2022 – Jul 2026" },
    milestone: {
      pt: "No Grupo Boticário, precisei pensar no que acontece quando uma mudança chega a centenas de repositórios.",
      en: "At Grupo Boticário, I had to think about what happens when a change reaches hundreds of repositories."
    },
    title: "Specialist Frontend Engineer",
    role: {
      pt: "Liderei a evolução técnica do Flora, usado por mais de 3 mil engenheiros em 26 marcas e produtos. Escrevi codemods para automatizar migrações em centenas de repositórios e criei um assistente de IA com MCP para montar interfaces com os componentes do Flora.",
      en: "I led the technical development of Flora, used by over 3,000 engineers across 26 brands and products. I wrote codemods to automate migrations across hundreds of repositories and built an AI assistant using MCP to help teams build interfaces with Flora components."
    }
  },
  {
    company: "Kenlo",
    period: { pt: "ago 2021 – ago 2022", en: "Aug 2021 – Aug 2022" },
    milestone: {
      pt: "Na Kenlo, o desafio era fazer cinco produtos compartilharem componentes, mesmo usando frameworks diferentes.",
      en: "At Kenlo, five products needed to share components across different frameworks."
    },
    title: "Lead Frontend Engineer",
    role: {
      pt: "Liderei a equipe de engenharia que criou o KDLS para os cinco produtos da Kenlo. Com mais de 20 designers, desenvolvemos uma biblioteca de Web Components para React, Angular e Vue e distribuímos tokens para web, Flutter, iOS e Android.",
      en: "I led the engineering team that built KDLS for Kenlo’s five products. Working with over 20 designers, we built a Web Components library for React, Angular and Vue and distributed design tokens to the web, Flutter, iOS and Android."
    }
  },
  {
    company: "Banco Carrefour",
    period: { pt: "nov 2020 – ago 2021", en: "Nov 2020 – Aug 2021" },
    milestone: {
      pt: "No Banco Carrefour, entregamos os primeiros 30 componentes do Annecy em cerca de seis semanas.",
      en: "At Banco Carrefour, we shipped the first 30 Annecy components in about six weeks."
    },
    title: "Senior Frontend Engineer",
    role: {
      pt: "Liderei a implementação do frontend do Annecy, o design system do Banco Carrefour e de outras marcas do grupo. Em parceria com a Meiuca, entregamos os primeiros 30 componentes para Angular e React em cerca de seis semanas.",
      en: "I led the frontend implementation of Annecy, a design system for Banco Carrefour and other Carrefour brands. In partnership with Meiuca, we shipped the first 30 components for Angular and React in about six weeks."
    }
  },
  {
    company: "Livelo",
    period: { pt: "fev 2020 – nov 2020", en: "Feb 2020 – Nov 2020" },
    milestone: {
      pt: "Depois de trabalhar na loja de pontos como consultor, entrei para o time da Livelo.",
      en: "After working on the rewards store as a consultant, I joined Livelo."
    },
    title: "Senior Frontend Engineer",
    role: {
      pt: "Depois de atuar como consultor, entrei na Livelo para continuar a migração para o Oracle Commerce Cloud. Orientei decisões de frontend em 5 a 10 equipes de checkout, pagamentos, fidelidade e aplicativo e ajudei a criar o design system da empresa.",
      en: "After working as a consultant, I joined Livelo to continue the migration to Oracle Commerce Cloud. I guided frontend decisions for 5 to 10 teams working on checkout, payments, loyalty and the mobile app, and helped build Livelo’s design system."
    }
  },
  {
    company: "Compasso",
    period: { pt: "jul 2019 – fev 2020", en: "Jul 2019 – Feb 2020" },
    milestone: {
      pt: "Na Compasso, fui promovido a especialista e passei a orientar as equipes do marketplace da Livelo.",
      en: "At Compasso, I was promoted to specialist and began guiding teams on Livelo’s marketplace."
    },
    title: "Specialist Frontend Engineer",
    role: {
      pt: "Com a promoção a especialista, passei a orientar a arquitetura do e-commerce de pontos da Livelo em várias equipes. Defini padrões de código, orientei desenvolvedores e contribuí para o primeiro guia de estilos.",
      en: "After my promotion to specialist, I guided frontend architecture across teams expanding Livelo’s points-based store. I set coding standards, mentored developers and contributed to the first style guide."
    }
  },
  {
    company: "Compasso",
    period: { pt: "jul 2018 – jun 2019", en: "Jul 2018 – Jun 2019" },
    milestone: {
      pt: "Entrei na Compasso para migrar a loja da Livelo. Parte das integrações não tinha documentação.",
      en: "I joined Compasso to migrate Livelo’s store. Some integrations had no documentation."
    },
    title: "Senior Frontend Engineer",
    role: {
      pt: "Liderei a migração do frontend do marketplace da Livelo do Oracle ATG para o Oracle Commerce Cloud. Investiguei integrações sem documentação e criei componentes reutilizáveis para as páginas da loja.",
      en: "I led the frontend migration of Livelo’s marketplace from Oracle ATG to Oracle Commerce Cloud. I reverse-engineered undocumented integrations and built reusable storefront components."
    }
  },
  {
    company: "Wunderman Thompson",
    period: { pt: "mar 2018 – mai 2018", en: "Mar 2018 – May 2018" },
    milestone: {
      pt: "Na Wunderman, liderei dez pessoas nas campanhas digitais da Vivo, com vários lançamentos ao mesmo tempo.",
      en: "At Wunderman, I led a team of ten through overlapping launches for Vivo."
    },
    title: "Lead Frontend Engineer",
    role: {
      pt: "Liderei 10 desenvolvedores frontend nas campanhas digitais da Vivo. Coordenei lançamentos simultâneos, implementei o GitFlow e resolvi incidentes de produção e falhas nos pipelines de publicação.",
      en: "I led 10 frontend developers delivering digital campaigns for Vivo. I coordinated concurrent launches, introduced GitFlow and resolved production incidents and deployment pipeline failures."
    }
  },
  {
    company: "MJV Technology & Innovation",
    period: { pt: "out 2015 – fev 2018", en: "Oct 2015 – Feb 2018" },
    milestone: {
      pt: "Na MJV, trabalhei em um fluxo para ativar um chip da Claro antes de ter acesso a dados móveis.",
      en: "At MJV, I worked on a way to activate a Claro SIM before mobile data was available."
    },
    title: "Senior Frontend Engineer",
    role: {
      pt: "Redesenhei a interface dos caixas da Leroy Merlin e trabalhei na ativação de chips pré-pagos da Claro para clientes sem acesso à internet móvel. No Bradesco Seguros, desenvolvi interfaces para o marketplace e ferramentas para corretores.",
      en: "I redesigned Leroy Merlin’s point-of-sale interface and worked on Claro’s prepaid SIM activation flow for customers without mobile data. At Bradesco Seguros, I built interfaces for the insurance marketplace and tools for brokers."
    }
  },
  {
    company: "ID360° New Media",
    period: { pt: "jan 2013 – jun 2015", en: "Jan 2013 – Jun 2015" },
    milestone: {
      pt: "Na ID360°, comecei a transformar padrões que se repetiam nos sites em templates reutilizáveis.",
      en: "At ID360°, I began turning recurring design patterns into reusable templates."
    },
    title: "Senior Frontend Engineer",
    role: {
      pt: "Desenvolvi sites, portais e landing pages responsivos para clientes como Setin, Natural One e Ibis. Criei templates reutilizáveis em WordPress e Joomla e trabalhei com HTML semântico e SEO.",
      en: "I built responsive sites, portals and landing pages for clients including Setin, Natural One and Ibis. I created reusable WordPress and Joomla templates and worked on semantic HTML and SEO."
    }
  },
  {
    company: "M.Thomaz Comunicação",
    period: { pt: "ago 2012 – jan 2013", en: "Aug 2012 – Jan 2013" },
    milestone: {
      pt: "Na M.Thomaz, eu desenhava as telas, escrevia o código e colocava o site no ar.",
      en: "At M.Thomaz, I designed the screens, wrote the code and took each site live."
    },
    title: "Web Designer & Frontend Engineer",
    role: {
      pt: "Criei sites e landing pages para lançamentos imobiliários. Trabalhei diretamente com as equipes de marketing, do desenho das telas à implementação, configuração dos domínios e publicação.",
      en: "I designed and built websites and landing pages for real estate launches. I worked directly with marketing teams, taking projects from the first layouts through development, domain setup and publication."
    }
  }
];
