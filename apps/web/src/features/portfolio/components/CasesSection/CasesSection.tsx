import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { caseFilters, caseStudies, casesSectionCopy } from "./CasesSection.content";
import type { CaseFilter, CasesSectionProps, CaseStudy } from "./CasesSection.types";
import type { Locale } from "../../types";
import { withBasePath } from "../../asset-path";
import "./CasesSection.css";

function Project({ item, locale }: { item: CaseStudy; locale: Locale }) {
  const copy = casesSectionCopy[locale];
  const story = item.story[locale];
  const benchmark = item.benchmark;
  const cover = (
    <span className="DSLEVIS-cases__media" data-cover={item.coverStyle}>
      <span className="DSLEVIS-cases__art">
        <img src={withBasePath(item.cover)} alt="" loading="lazy" />
      </span>
    </span>
  );

  const details = (
    <details className="DSLEVIS-cases__project" open={item.featured}>
      <summary>
        {!item.featured && cover}
        <span className="DSLEVIS-cases__company">{item.company}</span>
        <h3 className="DSLEVIS-cases__title">{item.title}</h3>
        <span className="DSLEVIS-cases__story">
          {story.lead} <strong>{story.emphasis}</strong>
        </span>
        <Plus className="DSLEVIS-cases__toggle" aria-hidden="true" size={21} />
      </summary>

      <div className="DSLEVIS-cases__details">
        <p>{item.context[locale]}</p>
        <dl>
          <dt>{copy.workLabel}</dt>
          <dd>{item.work[locale]}</dd>
          <dt>{copy.resultLabel}</dt>
          <dd>{item.result[locale]}</dd>
        </dl>
        {benchmark && (
          <figure className="DSLEVIS-cases__benchmark">
            <figcaption>{benchmark.caption[locale]}</figcaption>
            {(["before", "after"] as const).map(phase => (
              <div key={phase}>
                {copy[phase]}
                <span aria-hidden="true" style={{ width: `${100 * benchmark[phase] / benchmark.before}%` }} />
                <strong>{phase === "before" && benchmark.approximateBefore && "≈ "}{benchmark[phase]} ms</strong>
              </div>
            ))}
          </figure>
        )}
        {item.reference && (
          <a
            href={item.reference.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${item.reference.label[locale]} (${copy.newTab})`}
          >
            {item.reference.label[locale]}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        )}
      </div>
    </details>
  );

  return item.featured ? <>{cover}{details}</> : details;
}

export function CasesSection({ locale, style }: CasesSectionProps) {
  const copy = casesSectionCopy[locale];
  const [filter, setFilter] = useState<CaseFilter>("all");
  const matches = (item: CaseStudy) => filter === "all" || item.category === filter;

  return (
    <section id="cases" className="DSLEVIS-section DSLEVIS-section--cases" style={style}>
      <div className="DSLEVIS-cases__bar">
        <h2 className="DSLEVIS-section__title">{copy.casesTitle}</h2>
        <fieldset className="DSLEVIS-cases__filters">
          <legend className="DSLEVIS-sr">{copy.filterLabel}</legend>
          {caseFilters.map((id) => (
            <label key={id}>
              <input
                type="radio"
                name="projects"
                value={id}
                checked={filter === id}
                onChange={() => setFilter(id)}
              />
              <span>{copy.filters[id]}</span>
            </label>
          ))}
        </fieldset>
        <span className="DSLEVIS-sr" role="status">
          {caseStudies.filter(matches).length} {copy.resultsLabel}
        </span>
      </div>
      <div className="DSLEVIS-cases__list" data-filter={filter}>
        {caseStudies.map((item) => (
          <article key={item.title} id={item.id} hidden={!matches(item)} data-featured={item.featured}>
            <Project item={item} locale={locale} />
          </article>
        ))}
      </div>
    </section>
  );
}
