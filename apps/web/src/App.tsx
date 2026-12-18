import { AboutSection, CasesSection, Companies, ContactFooter, ExperienceSection, MonitorLight, PortfolioHeader, PortfolioIntro, TechnologySection, useStudioCamera } from "./features/portfolio/components";
import type { Locale } from "./features/portfolio/types";

export function App({ locale }: { locale: Locale }) {
  const tour = useStudioCamera();
  return (
    <div className="DSLEVIS-app" id="top">
      <PortfolioHeader locale={locale} />
      <main id="main">
        <div className="DSLEVIS-tour" ref={tour}>
          <MonitorLight />
          <PortfolioIntro locale={locale} />
          <CasesSection locale={locale} />
        </div>
        <Companies locale={locale} />
        <ExperienceSection locale={locale} />
        <TechnologySection locale={locale} />
        <AboutSection locale={locale} />
      </main>
      <ContactFooter locale={locale} />
    </div>
  );
}
