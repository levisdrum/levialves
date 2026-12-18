import { AboutSection, CasesSection, ContactFooter, ExperienceSection, PortfolioHeader, PortfolioIntro, TechnologySection } from "./features/portfolio/components";
import type { Locale } from "./features/portfolio/types";

export function App({ locale }: { locale: Locale }) {
  return (
    <div className="DSLEVIS-app" id="top">
      <PortfolioHeader locale={locale} />
      <main id="main">
        <PortfolioIntro locale={locale} />
        <CasesSection locale={locale} />
        <ExperienceSection locale={locale} />
        <TechnologySection locale={locale} />
        <AboutSection locale={locale} />
      </main>
      <ContactFooter locale={locale} />
    </div>
  );
}
