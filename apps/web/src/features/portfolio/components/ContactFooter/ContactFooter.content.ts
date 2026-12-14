import type { Locale } from "../../types";
import type { ContactFooterCopy } from "./ContactFooter.types";

export const contactFooterCopy: Record<Locale, ContactFooterCopy> = {
  pt: {
    navLabel: "Contato",
    footerTitle: "Vamos conversar",
    footerText: "Para falar de Design System, frontend ou performance, o e-mail é o melhor caminho.",
    emailLabel: "E-mail",
    phoneLabel: "Celular"
  },
  en: {
    navLabel: "Contact",
    footerTitle: "Get in touch",
    footerText: "For Design Systems, frontend or performance, email is the best way to reach me.",
    emailLabel: "E-mail",
    phoneLabel: "Phone"
  }
};

export const contactLinks = {
  email: "levisfront@gmail.com",
  phone: "+55 11 93315-7405"
};
