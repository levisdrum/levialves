import type { CSSProperties } from "react";
import type { Localized, Locale } from "../../types";

export type CareerEntry = {
  company: string;
  period: Localized;
  milestone: Localized;
  title: string;
  role: Localized;
};

export type ExperienceSectionCopy = {
  careerTitle: string;
};

export type ExperienceSectionProps = {
  locale: Locale;
  style?: CSSProperties;
};
