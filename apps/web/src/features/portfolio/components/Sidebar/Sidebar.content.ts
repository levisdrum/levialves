import type { Locale } from "../../types";
import type { SidebarCopy, SidebarSocialLink } from "./Sidebar.types";

export const sidebarCopy: Record<Locale, SidebarCopy> = {
  pt: {
    role: "Engenheiro Frontend Sênior · Design Systems",
    heroDateLabel: "Atualizado em",
    heroTitle: "Frontend desde 2012. Design System desde 2020.",
    heroLead:
      "Hoje estou na Adapta, no Maestro Web. Antes, cuidei do Flora no Grupo Boticário (26 marcas, mais de 3.000 pessoas de engenharia) e trabalhei na criação dos Design Systems da Kenlo e do Banco Carrefour.",
    nav: {
      about: "Sobre",
      technology: "Tecnologias",
      experience: "Experiência",
      cases: "Casos",
      contact: "Contato"
    },
    ctas: {
      cv: "Currículo"
    }
  },
  en: {
    role: "Senior Frontend Engineer · Design Systems",
    heroDateLabel: "Updated on",
    heroTitle: "Frontend since 2012. Design Systems since 2020.",
    heroLead:
      "Now at Adapta, working on Maestro Web. Before that I worked on Flora at Grupo Boticário (26 brands, 3,000+ engineers) and helped create the Design Systems at Kenlo and Banco Carrefour.",
    nav: {
      about: "About",
      technology: "Technology",
      experience: "Experience",
      cases: "Use cases",
      contact: "Contact"
    },
    ctas: {
      cv: "Resume"
    }
  }
};

export const socialLinks: SidebarSocialLink[] = [
  { key: "LinkedIn", href: "https://www.linkedin.com/in/levioliveira/" },
  { key: "GitHub", href: "https://github.com/levisdrum" },
  { key: "Instagram", href: "https://www.instagram.com/levisdrum/" }
];
