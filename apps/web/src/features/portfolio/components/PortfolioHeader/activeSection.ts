import type { PortfolioSectionId } from "./PortfolioHeader.types";

export type SectionAnchor = { id: PortfolioSectionId; start: number };

export function activeSection(anchors: SectionAnchor[], scroll: number, end: number, hash: string) {
  // A short footer cannot reach the header. On tall displays multiple links
  // can land at that same scroll position, so honour the one just visited.
  if (end > 0 && scroll >= end - 2) {
    return anchors.find(({ id, start }) => start >= end - 2 && hash === `#${id}`)?.id ?? "contact";
  }
  let current: PortfolioSectionId | undefined;
  for (const { id, start } of anchors) {
    if (scroll + 2 < start) break;
    current = id;
  }
  return current;
}
