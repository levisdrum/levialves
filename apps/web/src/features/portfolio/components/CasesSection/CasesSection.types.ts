import type { CSSProperties } from "react";
import type { Locale, Localized } from "../../types";

export type CaseCategory = "ai" | "systems";
export type CaseFilter = "all" | CaseCategory;

export type CaseStudy = {
  id?: string;
  featured?: boolean;
  title: string;
  company: string;
  category: CaseCategory;
  cover: string;
  coverStyle?: "flora" | "kenlo" | "annecy";
  story: Record<Locale, { lead: string; emphasis: string }>;
  context: Localized;
  work: Localized;
  result: Localized;
  benchmark?: {
    caption: Localized;
    before: number;
    after: number;
    approximateBefore?: boolean;
  };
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
  before: string;
  after: string;
  newTab: string;
};

export type CasesSectionProps = {
  locale: Locale;
  style?: CSSProperties;
};
