import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { careerJourney, experienceSectionCopy } from "./ExperienceSection.content";
import type { ExperienceSectionProps } from "./ExperienceSection.types";
import "./ExperienceSection.css";

export function ExperienceSection({ locale, style }: ExperienceSectionProps) {
  const list = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const selected = careerJourney[current];

  useEffect(() => {
    if (!list.current || !("IntersectionObserver" in window)) return;
    const rows = Array.from(list.current.querySelectorAll("details"));
    let observer: IntersectionObserver | undefined;
    // Only update the year as a row crosses the reading line beside the sticky heading.
    function observe() {
      observer?.disconnect();
      const height = window.innerHeight;
      if (height < 3 || window.innerWidth <= 960) return;
      const y = Math.round(height * .42);
      observer = new IntersectionObserver(entries => {
        const row = entries.find(entry => entry.isIntersecting);
        if (row) setCurrent(rows.findIndex(item => item === row.target));
      }, { rootMargin: `${-y}px 0px ${y + 2 - height}px 0px` });
      for (const row of rows) observer.observe(row);
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      window.removeEventListener("resize", observe);
      observer?.disconnect();
    };
  }, []);

  return (
    <section id="experience" className="DSLEVIS-section DSLEVIS-section--experience" style={style}>
      <div className="DSLEVIS-experience__intro">
        <h2 className="DSLEVIS-section__title">{experienceSectionCopy[locale].careerTitle}</h2>
        <div className="DSLEVIS-experience__milestone" aria-hidden="true" key={current}>
          <strong>{selected.period[locale].match(/\d{4}/)?.[0]}</strong>
          <p>{selected.milestone[locale]}</p>
        </div>
      </div>
      <div className="DSLEVIS-experience__list" ref={list}>
        {careerJourney.map((item, index) => (
          <details className="DSLEVIS-experience__item" key={`${item.company}-${item.title}`}
            open={index === 0} data-active={index === current}
            onToggle={event => { if (event.currentTarget.open) setCurrent(index); }}>
            <summary className="DSLEVIS-experience__summary" onFocus={() => setCurrent(index)}>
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
