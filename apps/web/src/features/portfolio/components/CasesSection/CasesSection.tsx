import { useId, useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { caseStudies, casesSectionCopy } from "./CasesSection.content";
import type { CasesSectionProps, CaseStudy } from "./CasesSection.types";
import type { Locale } from "../../types";
import { withBasePath } from "../../asset-path";
import "./CasesSection.css";

function Project({ item, locale }: { item: CaseStudy; locale: Locale }) {
  const copy = casesSectionCopy[locale];
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const Icon = expanded ? Minus : Plus;

  return (
    <article className="DSLEVIS-cases__item">
      <div className="DSLEVIS-cases__overview">
        <div className="DSLEVIS-cases__media" data-cover={item.coverStyle}>
          <img src={withBasePath(item.cover)} alt="" loading="lazy" />
        </div>

        <p className="DSLEVIS-cases__company">{item.company}</p>
        <h3 className="DSLEVIS-cases__title">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((open) => !open)}
          >
            {item.title}
            <Icon aria-hidden="true" size={20} />
          </button>
        </h3>
        <p className="DSLEVIS-cases__context">{item.context[locale]}</p>
      </div>

      <div id={detailsId} className="DSLEVIS-cases__details" hidden={!expanded}>
        <dl>
          <dt>{copy.workLabel}</dt>
          <dd>{item.work[locale]}</dd>
          <dt>{copy.resultLabel}</dt>
          <dd>{item.result[locale]}</dd>
        </dl>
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
    </article>
  );
}

export function CasesSection({ locale, style }: CasesSectionProps) {
  const copy = casesSectionCopy[locale];

  return (
    <section id="cases" className="DSLEVIS-section DSLEVIS-section--cases" style={style}>
      <h2 className="DSLEVIS-section__title">{copy.casesTitle}</h2>
      <div className="DSLEVIS-cases__list">
        {caseStudies.map((item) => (
          <Project key={item.title} item={item} locale={locale} />
        ))}
      </div>
    </section>
  );
}
