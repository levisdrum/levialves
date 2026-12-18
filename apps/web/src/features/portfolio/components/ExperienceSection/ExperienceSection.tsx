import { ChevronDown } from "lucide-react";
import { careerJourney, experienceSectionCopy } from "./ExperienceSection.content";
import type { ExperienceSectionProps } from "./ExperienceSection.types";
import "./ExperienceSection.css";

export function ExperienceSection({ locale, style }: ExperienceSectionProps) {
  return (
    <section id="experience" className="DSLEVIS-section DSLEVIS-section--experience" style={style}>
      <h2 className="DSLEVIS-section__title">{experienceSectionCopy[locale].careerTitle}</h2>
      <div className="DSLEVIS-experience__list">
        {careerJourney.map((item, index) => (
          <details className="DSLEVIS-experience__item" key={`${item.company}-${item.title}`} open={index === 0}>
            <summary className="DSLEVIS-experience__summary">
              <h3 className="DSLEVIS-experience__heading">
                <span className="DSLEVIS-experience__period">{item.period[locale]}</span>
                <span className="DSLEVIS-experience__company">{item.company}</span>
                <span className="DSLEVIS-experience__title" lang="en">{item.title}</span>
                <ChevronDown className="DSLEVIS-experience__icon" size={20} aria-hidden="true" />
              </h3>
            </summary>
            <p className="DSLEVIS-experience__description">{item.role[locale]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
