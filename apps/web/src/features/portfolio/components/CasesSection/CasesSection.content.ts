import type { Locale } from "../../types";
import type { CasesSectionCopy, CaseStudy } from "./CasesSection.types";

export const casesSectionCopy: Record<Locale, CasesSectionCopy> = {
  pt: {
    navLabel: "Casos",
    casesTitle: "Casos de uso de Design Systems",
    casesText: "Contexto, decisões e resultado dos Design Systems em que trabalhei. Sem código proprietário.",
    labels: {
      decisions: "Decisões",
      impact: "Impacto"
    },
    ctas: {
      openReference: "Abrir referência"
    }
  },
  en: {
    navLabel: "Use cases",
    casesTitle: "Design System use cases",
    casesText: "Context, decisions and results from the Design Systems I worked on. No proprietary code.",
    labels: {
      decisions: "Decisions",
      impact: "Impact"
    },
    ctas: {
      openReference: "Open reference"
    }
  }
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Flora Design System",
    company: "Grupo Boticário",
    cover: "/img/projects/flora.png",
    link: "https://medium.com/gbtech/cultivando-design-systems-no-grupo-botic%C3%A1rio-6a6c57dfe137",
    highlights: ["Tokens", "Codemods", "MCP", "Web + mobile"],
    context: {
      pt: "26 marcas e produtos, mais de 3.000 pessoas de engenharia e 120 de design usando a mesma base, na web e no mobile.",
      en: "26 brands and products, 3,000+ engineers and 120 designers on the same foundation, across web and mobile."
    },
    decisions: [
      {
        pt: "Arquitetura de longo prazo para React, Flutter e React Native.",
        en: "Long-term architecture for React, Flutter and React Native."
      },
      {
        pt: "Troca do Stitches e do Radix por soluções internas, com codemods para migrar centenas de repositórios.",
        en: "Replaced Stitches and Radix with in-house solutions, with codemods to migrate hundreds of repositories."
      },
      {
        pt: "Modelo de inner source para outros times contribuírem.",
        en: "Inner source model so other teams could contribute."
      }
    ],
    impact: [
      {
        pt: "425+ repositórios React usando o Flora.",
        en: "425+ React repositories using Flora."
      },
      {
        pt: "Assistente de IA interno (MCP) para montar dashboards e MVPs com o Flora em semanas, não meses.",
        en: "An internal AI assistant (MCP) for building dashboards and MVPs with Flora in weeks, not months."
      },
      {
        pt: "Palestras no Web Summit e no TDC sobre estratégia e ROI de Design System.",
        en: "Talks at Web Summit and TDC on Design System strategy and ROI."
      }
    ]
  },
  {
    title: "Prisma Design System",
    company: "Livelo",
    cover: "/img/projects/prisma.png",
    link: "https://designsystem.livelo.com.br/",
    highlights: [
      { pt: "Governança", en: "Governance" },
      { pt: "Documentação", en: "Documentation" },
      "E-commerce",
      { pt: "Adoção", en: "Adoption" }
    ],
    context: {
      pt: "Construção de base única para reduzir redundância de UI em ecossistema de produto complexo.",
      en: "Creation of a shared foundation to reduce UI redundancy in a complex product ecosystem."
    },
    decisions: [
      {
        pt: "Estruturação de pilares técnicos e práticas de governança desde o início.",
        en: "Technical pillars and governance practices structured from day one."
      },
      {
        pt: "Documentação orientada à adoção e onboarding rápido.",
        en: "Documentation designed for adoption and faster onboarding."
      }
    ],
    impact: [
      {
        pt: "Aumento de reuso e redução de retrabalho de interface.",
        en: "Higher reuse and reduced interface rework."
      },
      {
        pt: "Entrega mais consistente entre squads e canais.",
        en: "More consistent delivery across squads and channels."
      }
    ]
  },
  {
    title: "Annecy Design System",
    company: "Banco Carrefour",
    cover: "/img/projects/annecy.png",
    link: "https://www.awards.zeroheight.com/voting/a11y-bc",
    highlights: ["Web Components", "Zeroheight", "WCAG AA", { pt: "Multimarca", en: "Multi-brand" }],
    context: {
      pt: "Design System multimarca para o Banco Carrefour e outros produtos do grupo, como o Atacadão: mais de 20 produtos digitais e cerca de 1.000 pessoas de engenharia.",
      en: "Multi-brand Design System for Banco Carrefour and other Carrefour products such as Atacadão: 20+ digital products and about 1,000 engineers."
    },
    decisions: [
      {
        pt: "Web Components para atender times de Angular e React.",
        en: "Web Components so both Angular and React teams could use it."
      },
      {
        pt: "WCAG AA como requisito de todo componente.",
        en: "WCAG AA as the baseline for every component."
      }
    ],
    impact: [
      {
        pt: "Primeiros 30 componentes prontos para produção em cerca de um mês e meio, com a Meiuca.",
        en: "First 30 production-ready components in about six weeks, with Meiuca."
      },
      {
        pt: "Métricas de adoção, versões em uso e consumo de componentes por repositório.",
        en: "Metrics for adoption, versions in use and component usage per repository."
      }
    ]
  },
  {
    title: "KDLS Design System",
    company: "Kenlo",
    cover: "/img/projects/kenlo.png",
    link: "https://www.behance.net/gallery/173815939/Kenlo-Design-System",
    highlights: ["Web Components", "Style Dictionary", "Flutter", "Zeroheight"],
    context: {
      pt: "Design System criado do zero para os cinco produtos da Kenlo: CRM, locação, sites, marketplace e BI.",
      en: "Design System built from scratch for Kenlo's five products: CRM, rentals, websites, marketplace and BI."
    },
    decisions: [
      {
        pt: "Web Components para atender React, Angular e Vue com a mesma biblioteca.",
        en: "Web Components so React, Angular and Vue apps could share one library."
      },
      {
        pt: "Tokens no Style Dictionary distribuídos para web, Flutter, iOS e Android.",
        en: "Tokens in Style Dictionary, shipped to web, Flutter, iOS and Android."
      }
    ],
    impact: [
      {
        pt: "Biblioteca Flutter que acelerou a entrega do app da Kenlo.",
        en: "A Flutter library that sped up delivery of the Kenlo app."
      },
      {
        pt: "Time de engenharia de Design System trabalhando com mais de 20 pessoas de design.",
        en: "A Design System engineering team working with 20+ designers."
      }
    ]
  }
];
