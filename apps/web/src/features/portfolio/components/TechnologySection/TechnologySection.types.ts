import type { CSSProperties } from "react";
import type { Localized, Locale } from "../../types";

export type TechnologyGroupId = "frontend" | "ai" | "designSystems" | "crossPlatform" | "testing" | "tooling";

export type TechnologyGroup = {
  id: TechnologyGroupId;
  title: Localized;
  items: string[];
};

export type TechnologySectionCopy = {
  title: string;
};

export type TechnologySectionProps = {
  locale: Locale;
  style?: CSSProperties;
};
