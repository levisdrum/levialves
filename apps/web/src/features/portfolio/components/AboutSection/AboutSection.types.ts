import type { Locale, Localized, MaybeLocalized } from "../../types";

export type GlossaryItem = { term: MaybeLocalized; description: Localized };
export type GalleryItem = { src: string; alt: Localized };
export type AboutSectionProps = { locale: Locale };
