import type { PortfolioSectionId } from "./PortfolioHeader.types";

export const sections: PortfolioSectionId[] = ["cases", "experience", "technology", "about", "contact"];

export const headerCopy = {
  pt: {
    nav: { cases: "Projetos", experience: "Experiência", technology: "Tecnologias", about: "Sobre", contact: "Contato" },
    menu: "Menu principal", light: "Usar tema claro", dark: "Usar tema escuro",
    skip: "Pular para o conteúdo", language: "Idioma", home: "Início"
  },
  en: {
    nav: { cases: "Projects", experience: "Experience", technology: "Tools", about: "About", contact: "Contact" },
    menu: "Main menu", light: "Use light theme", dark: "Use dark theme",
    skip: "Skip to content", language: "Language", home: "Home"
  }
};

export const socialLinks = {
  LinkedIn: "https://www.linkedin.com/in/levioliveira/",
  GitHub: "https://github.com/levisdrum",
  Instagram: "https://www.instagram.com/levisdrum/"
};
