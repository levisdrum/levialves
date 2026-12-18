import type { Locale } from "../../types";
import type { CaseFilter, CasesSectionCopy, CaseStudy } from "./CasesSection.types";

export const caseFilters: CaseFilter[] = ["all", "ai", "systems"];

export const casesSectionCopy: Record<Locale, CasesSectionCopy> = {
  pt: {
    casesTitle: "Projetos",
    filterLabel: "Filtrar projetos",
    filters: { all: "Todos", ai: "IA", systems: "Design systems" },
    resultsLabel: "projetos",
    workLabel: "O que fiz",
    resultLabel: "Resultado",
    before: "Antes", after: "Depois",
    newTab: "abre em nova aba"
  },
  en: {
    casesTitle: "Projects",
    filterLabel: "Filter projects",
    filters: { all: "All", ai: "AI", systems: "Design systems" },
    resultsLabel: "projects",
    workLabel: "My role",
    resultLabel: "Outcome",
    before: "Before", after: "After",
    newTab: "opens in a new tab"
  }
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Maestro Web",
    company: "Adapta",
    category: "ai",
    cover: "/img/projects/maestro.svg",
    story: {
      pt: { lead: "Transformei respostas da IA em", emphasis: "gráficos e formulários interativos." },
      en: { lead: "I turned AI replies into", emphasis: "interactive charts and forms." }
    },
    context: {
      pt: "Uma interface para criar agentes de IA e acompanhar em tempo real como eles trabalham juntos no chat.",
      en: "A chat interface for creating AI agents and following their collaboration in real time."
    },
    work: {
      pt: "Desenvolvi a nova interface web, do editor de mensagens ao histórico de conversas. Implementei a criação de bots no chat e usei UI generativa para que os agentes pudessem responder com gráficos, tabelas e formulários interativos.",
      en: "I built the new web interface, from the message composer to conversation history. I added bot creation in chat and implemented generative UI so agents could respond with interactive charts, tables and forms."
    },
    result: {
      pt: "Reduzi de 21 para 17 as chamadas de API necessárias para abrir uma conversa.",
      en: "I reduced the number of API calls needed to open a conversation from 21 to 17."
    },
    benchmark: {
      before: 200, after: 48, approximateBefore: true,
      caption: {
        pt: "Latência de interação no p75. Teste local com 400 mensagens e CPU desacelerada em 4×.",
        en: "Interaction latency at p75. Local test with 400 messages and 4× CPU throttling."
      }
    }
  },
  {
    title: "Adapta ONE",
    company: "Adapta",
    category: "ai",
    cover: "/img/projects/adapta-one.svg",
    story: {
      pt: { lead: "No chat, substituí a API do Gamma por um", emphasis: "gerador próprio de slides." },
      en: { lead: "I replaced Gamma’s API with", emphasis: "a slide generator I built into the chat." }
    },
    context: {
      pt: "Um motor de IA para gerar e editar apresentações no próprio chat e exportar os slides em PDF e PPTX.",
      en: "An AI presentation engine for generating and editing slides directly in chat and exporting them to PDF and PPTX."
    },
    work: {
      pt: "Criei o motor de apresentações que substituiu a API paga do Gamma e separei o novo chat do frontend legado.",
      en: "I built the presentation engine that replaced the paid Gamma API and separated the new chat from the legacy frontend."
    },
    result: {
      pt: "A geração própria reduziu o custo por apresentação. Em um teste local do chat com 800 mensagens, o maior intervalo entre quadros durante o streaming caiu de 50,1 ms para 16,8 ms.",
      en: "In-house generation reduced the cost per presentation. In a local test with 800 messages, the longest gap between frames during streaming fell from 50.1 ms to 16.8 ms."
    },
    benchmark: {
      before: 224, after: 128,
      caption: {
        pt: "Latência de digitação no p75. Teste local com 200 mensagens no chat.",
        en: "Typing latency at p75. Local test with 200 chat messages."
      }
    }
  },
  {
    id: "tourmaline",
    featured: true,
    title: "Tourmaline Design System",
    company: "Adapta",
    category: "systems",
    cover: "/img/projects/tourmaline.svg",
    story: {
      pt: { lead: "Estruturei uma biblioteca independente com", emphasis: "20 componentes React." },
      en: { lead: "I built a standalone library of", emphasis: "20 core React components." }
    },
    context: {
      pt: "O Tourmaline nasceu no Adapta ONE. Cada produto pode definir seu tema sem alterar a lógica dos componentes.",
      en: "Tourmaline started in Adapta ONE. Each product can define its own theme without changing how the components work."
    },
    work: {
      pt: "Implementei botões e modais em TypeScript e documentei suas variantes no Storybook. Criei testes para verificar a interação por teclado e os nomes acessíveis dos botões sem texto.",
      en: "I built buttons and dialogs in TypeScript and documented their variants in Storybook. I wrote tests for keyboard interaction and accessible names on icon-only buttons."
    },
    result: {
      pt: "O mesmo botão muda de cor entre os temas claro e escuro. Se um token de cor faltar em um dos temas, os testes apontam a diferença.",
      en: "The same button changes color between light and dark themes. Automated tests flag any color token missing from either theme."
    }
  },
  {
    title: "Flora Design System",
    company: "Grupo Boticário",
    category: "systems",
    cover: "/img/projects/flora.png",
    coverStyle: "flora",
    story: {
      pt: { lead: "Defini a arquitetura do Flora, usado em", emphasis: "mais de 425 repositórios React." },
      en: { lead: "I designed Flora’s architecture.", emphasis: "Over 425 React repositories used it." }
    },
    context: {
      pt: "Uma biblioteca compartilhada por mais de 3 mil engenheiros e 120 designers em 26 marcas e produtos.",
      en: "A shared library used by more than 3,000 engineers and 120 designers across 26 brands and products."
    },
    work: {
      pt: "Defini a arquitetura para React, Flutter e React Native e liderei a substituição do Stitches e do Radix por soluções internas. Escrevi codemods para automatizar migrações em centenas de repositórios e abri o projeto a contribuições dos times de produto.",
      en: "I defined the architecture for React, Flutter and React Native and led the move from Stitches and Radix to in-house solutions. I wrote codemods to automate migrations across hundreds of repositories and opened the project to contributions from product teams."
    },
    result: {
      pt: "Mais de 425 repositórios React usavam o Flora. Com o assistente de IA e o servidor MCP que desenvolvi, os times passaram a criar dashboards e MVPs em semanas em vez de meses. Apresentei esse trabalho no Web Summit e no TDC.",
      en: "More than 425 React repositories used Flora. With the AI assistant and MCP server I built, teams could create dashboards and MVPs in weeks instead of months. I presented this work at Web Summit and TDC."
    },
    reference: {
      href: "https://medium.com/gbtech/cultivando-design-systems-no-grupo-botic%C3%A1rio-6a6c57dfe137",
      label: { pt: "Ler o artigo sobre o Flora", en: "Read about Flora" }
    }
  },
  {
    title: "KDLS Design System",
    company: "Kenlo",
    category: "systems",
    cover: "/img/projects/kenlo.png",
    coverStyle: "kenlo",
    story: {
      pt: { lead: "Liderei a criação de uma biblioteca para", emphasis: "React, Angular e Vue." },
      en: { lead: "I led the team behind a shared library for", emphasis: "React, Angular and Vue." }
    },
    context: {
      pt: "Componentes e tokens para cinco produtos do mercado imobiliário, do CRM à gestão de locações.",
      en: "Components and design tokens for five real estate products, from CRM to rental management."
    },
    work: {
      pt: "Liderei o time de engenharia e trabalhei com mais de 20 designers na criação do KDLS. Escolhi Web Components para a biblioteca web e usei o Style Dictionary para distribuir tokens para web, Flutter, iOS e Android.",
      en: "I led the engineering team and worked with more than 20 designers to build KDLS. I chose Web Components for the web library and used Style Dictionary to distribute design tokens to web, Flutter, iOS and Android."
    },
    result: {
      pt: "Times de React, Angular e Vue puderam usar a mesma biblioteca. No mobile, a reutilização dos componentes em Flutter acelerou o desenvolvimento do aplicativo da Kenlo.",
      en: "Teams using React, Angular and Vue could share a single library. On mobile, reusable Flutter components sped up development of the Kenlo app."
    },
    reference: {
      href: "https://www.behance.net/gallery/173815939/Kenlo-Design-System",
      label: { pt: "Ver o KDLS no Behance", en: "View KDLS on Behance" }
    }
  },
  {
    title: "Annecy Design System",
    company: "Banco Carrefour",
    category: "systems",
    cover: "/img/projects/annecy.png",
    coverStyle: "annecy",
    story: {
      pt: { lead: "Meu time e eu entregamos", emphasis: "30 componentes em cerca de seis semanas." },
      en: { lead: "My team and I shipped", emphasis: "30 components in about six weeks." }
    },
    context: {
      pt: "Um design system para mais de 20 produtos digitais do Banco Carrefour, do Atacadão e de outras marcas do grupo.",
      en: "A design system for more than 20 digital products across Banco Carrefour, Atacadão and other Carrefour brands."
    },
    work: {
      pt: "Liderei a implementação de frontend em parceria com a Meiuca. Adotamos Web Components para atender Angular e React e definimos o nível AA das WCAG como referência de acessibilidade para cada componente.",
      en: "I led the frontend implementation with Meiuca. We chose Web Components to support Angular and React, with WCAG Level AA as the accessibility baseline for every component."
    },
    result: {
      pt: "Entregamos os primeiros 30 componentes prontos para produção em cerca de seis semanas. Com o time de dados, passei a acompanhar as versões da biblioteca e o uso de cada componente nos repositórios.",
      en: "We shipped the first 30 production-ready components in about six weeks. I worked with the data team to track library versions and component usage across repositories."
    },
    reference: {
      href: "https://www.awards.zeroheight.com/voting/a11y-bc",
      label: { pt: "Ver o Annecy no Zeroheight", en: "View Annecy on Zeroheight" }
    }
  },
  {
    title: "Livelo Design System",
    company: "Livelo",
    category: "systems",
    cover: "/img/projects/livelo2.png",
    story: {
      pt: { lead: "Criei componentes reutilizáveis para os", emphasis: "fluxos de compra e pagamento." },
      en: { lead: "I built components teams could reuse across", emphasis: "checkout and payment flows." }
    },
    context: {
      pt: "Um guia de estilos e componentes reutilizáveis para o e-commerce de pontos durante a migração para o Oracle Commerce Cloud.",
      en: "A style guide and reusable components for a points-based marketplace migrating to Oracle Commerce Cloud."
    },
    work: {
      pt: "Como consultor na Compasso, liderei a migração do frontend do marketplace. Já na Livelo, ajudei a criar as bases do design system e desenvolvi componentes que os times podiam usar fora da aplicação legada em Knockout.js.",
      en: "As a consultant at Compasso, I led the marketplace frontend migration. After joining Livelo, I helped build the foundations of its design system and developed components that teams could use outside the legacy Knockout.js app."
    },
    result: {
      pt: "A documentação e a biblioteca permitiram que os times reaproveitassem padrões de interface nos fluxos de compra e de pagamento, reduzindo o retrabalho.",
      en: "The documentation and component library helped teams reuse interface patterns across shopping and payment flows, reducing duplicate work."
    },
    reference: {
      href: "https://designsystem.livelo.com.br/",
      label: { pt: "Explorar o design system da Livelo", en: "Explore Livelo’s design system" }
    }
  }
];
