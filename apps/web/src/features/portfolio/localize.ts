import type { Locale, MaybeLocalized } from "./types";

export const localize = (value: MaybeLocalized, locale: Locale): string =>
  typeof value === "string" ? value : value[locale];
