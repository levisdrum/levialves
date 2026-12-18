import type { Locale } from "../../types";
import type { ContactFooterCopy } from "./ContactFooter.types";

export const contactFooterCopy: Record<Locale, ContactFooterCopy> = {
  pt: { footerTitle: "Vamos conversar?", back: "Voltar ao topo" },
  en: { footerTitle: "Let’s talk", back: "Back to top" }
};

export const contactLinks = {
  email: "levisfront@gmail.com",
  phone: "+55 11 93315-7405"
};
