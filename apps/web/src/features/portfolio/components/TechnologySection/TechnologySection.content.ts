import type { Locale } from "../../types";
import type { TechnologyGroup, TechnologySectionCopy } from "./TechnologySection.types";

export const technologySectionCopy: Record<Locale, TechnologySectionCopy> = {
  pt: { title: "Tecnologias e ferramentas" },
  en: { title: "Technologies and tools" }
};

export const technologyGroups: TechnologyGroup[] = [
  {
    id: "frontend",
    title: { pt: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"]
  },
  {
    id: "ai",
    title: { pt: "IA e agentes", en: "AI and agents" },
    items: ["Claude Code", "Codex", "Model Context Protocol (MCP)"]
  },
  {
    id: "designSystems",
    title: { pt: "Design systems", en: "Design systems" },
    items: ["Storybook", "Figma", "Style Dictionary", "Zeroheight"]
  },
  {
    id: "crossPlatform",
    title: { pt: "Web e mobile", en: "Web and mobile" },
    items: ["Web Components", "Lit", "Angular", "Vue", "Flutter", "React Native"]
  },
  {
    id: "testing",
    title: { pt: "Testes e monitoramento", en: "Testing and monitoring" },
    items: ["Playwright", "Vitest", "Jest", "jest-axe", "PostHog"]
  },
  {
    id: "tooling",
    title: { pt: "Build e entrega", en: "Build and delivery" },
    items: ["Vite", "Webpack", "Node.js", "GitHub Actions", "GitLab CI/CD"]
  }
];
