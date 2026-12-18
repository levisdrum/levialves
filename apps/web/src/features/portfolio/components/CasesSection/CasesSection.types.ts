import type { CSSProperties } from "react";
import type { Locale, Localized } from "../../types";

export type CaseCategory = "ai" | "systems";
export type CaseFilter = "all" | CaseCategory;

export type CaseStudy = {
  title: string;
  company: string;
  category: CaseCategory;
  cover: string;
  coverStyle?: "flora" | "kenlo" | "annecy";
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
  filterLabel: string;
  filters: Record<CaseFilter, string>;
  resultsLabel: string;
  workLabel: string;
  resultLabel: string;
  newTab: string;
};

export type CasesSectionProps = {
  locale: Locale;
  style?: CSSProperties;
};
