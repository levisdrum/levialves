import type { CSSProperties } from "react";
import type { Locale, Localized } from "../../types";

export type CaseStudy = {
  title: string;
  company: string;
  cover: string;
  coverStyle?: "wordmark" | "monogram";
  context: Localized;
  work: Localized;
  result: Localized;
  reference?: {
    href: string;
    label: Localized;
  };
};

export type CasesSectionCopy = {
  casesTitle: string;
  workLabel: string;
  resultLabel: string;
  newTab: string;
};

export type CasesSectionProps = {
  locale: Locale;
  style?: CSSProperties;
};
