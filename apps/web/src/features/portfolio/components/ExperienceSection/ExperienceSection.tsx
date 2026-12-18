import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { careerJourney, experienceSectionCopy } from "./ExperienceSection.content";
import type { ExperienceSectionProps } from "./ExperienceSection.types";
import "./ExperienceSection.css";

function RecordSleeve({ track }: { track: number }) {
  return (
    <div className="DSLEVIS-record" aria-hidden="true">
      <div className="DSLEVIS-record__vinyl" key={track} />
      <div className="DSLEVIS-record__cover">
        <span>LA. / {String(track + 1).padStart(2, "0")}</span>
        <svg viewBox="0 0 240 122" fill="none" stroke="currentColor" strokeWidth="2">
          {Array.from({ length: 22 }, (_, i) => (
            <ellipse key={i} cx={43 + i * 7.3} cy="61" rx="23" ry="54" transform={`rotate(${(i - 10) * 5 + track * 8} ${43 + i * 7.3} 61)`} />
          ))}
        </svg>
        <strong>{careerJourney[track].company}</strong>
      </div>
    </div>
  );
}

export function ExperienceSection({ locale, style }: ExperienceSectionProps) {
  const [track, setTrack] = useState(0);
  return (
    <section id="experience" className="DSLEVIS-section DSLEVIS-section--experience" style={style}>
      <div className="DSLEVIS-experience__album">
        <h2 className="DSLEVIS-section__title">{experienceSectionCopy[locale].careerTitle}</h2>
        <RecordSleeve track={track} />
      </div>
      <div className="DSLEVIS-experience__list">
        {careerJourney.map((item, index) => (
          <details className="DSLEVIS-experience__item" key={`${item.company}-${item.title}`}
            open={index === 0} onToggle={event => { if (event.currentTarget.open) setTrack(index); }}>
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
