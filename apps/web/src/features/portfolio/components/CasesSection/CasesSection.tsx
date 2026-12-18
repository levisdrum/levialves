import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { caseFilters, caseStudies, casesSectionCopy } from "./CasesSection.content";
import type { CaseFilter, CasesSectionProps, CaseStudy } from "./CasesSection.types";
import type { Locale } from "../../types";
import { withBasePath } from "../../asset-path";
import { SelectionLens } from "../LiquidGlass";
import "./CasesSection.css";

function projectId(item: CaseStudy) {
  return item.id ?? item.title.toLowerCase().replaceAll(" ", "-");
}

function ProjectCover({ item, active }: { item: CaseStudy; active?: boolean }) {
  return (
    <span className="DSLEVIS-cases__media" data-cover={item.coverStyle} data-active={active}>
      <span className="DSLEVIS-cases__art">
        <img src={withBasePath(item.cover)} alt="" loading="lazy" />
      </span>
    </span>
  );
}

function ProjectStory({ item, locale }: { item: CaseStudy; locale: Locale }) {
  const story = item.story[locale];
  return (
    <span className="DSLEVIS-cases__story">
      {story.lead} <strong>{story.emphasis}</strong>
    </span>
  );
}

function Project({ item, locale }: { item: CaseStudy; locale: Locale }) {
  const copy = casesSectionCopy[locale];
  const benchmark = item.benchmark;
  return (
    <details className="DSLEVIS-cases__project" open={item.featured}>
      <summary>
        <ProjectCover item={item} />
        <span className="DSLEVIS-cases__company">{item.company}</span>
        <h3 className="DSLEVIS-cases__title">{item.title}</h3>
        <ProjectStory item={item} locale={locale} />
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
}

export function CasesSection({ locale, style }: CasesSectionProps) {
  const copy = casesSectionCopy[locale];
  const previewRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<CaseFilter>("all");
  const [preview, setPreview] = useState<CaseStudy>();
  const visible = caseStudies.filter(item => filter === "all" || item.category === filter);
  const position = Math.max(0, visible.findIndex(item => item === preview));
  const current = visible[position];

  useEffect(() => {
    let frame = 0;
    function selectLinkedProject() {
      cancelAnimationFrame(frame);
      const linked = caseStudies.find(item => `#${projectId(item)}` === location.hash);
      if (!linked) return;
      const article = document.getElementById(projectId(linked));
      const details = article?.querySelector("details");
      if (details) details.open = true;
      if (article?.hidden) {
        // Native hash navigation ran while the target was filtered out.
        setFilter("all");
        frame = requestAnimationFrame(() => article.scrollIntoView());
      }
      setPreview(linked);
    }
    selectLinkedProject();
    window.addEventListener("hashchange", selectLinkedProject);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", selectLinkedProject);
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    let observer: IntersectionObserver | undefined;

    function observeReadingPosition() {
      observer?.disconnect();
      if (!previewRef.current?.offsetWidth) return;

      // One horizontal scan line works for both collapsed and expanded projects.
      const height = window.innerHeight;
      const line = Math.round(Math.min(height * .46, 460));
      observer = new IntersectionObserver(entries => {
        const entry = entries.find(entry => entry.isIntersecting);
        if (!entry) return;
        const selected = caseStudies.find(item => projectId(item) === entry.target.id);
        if (selected) setPreview(selected);
      }, { rootMargin: `-${line}px 0px ${line + 1 - height}px 0px` });

      for (const item of caseStudies) {
        const article = document.getElementById(projectId(item));
        if (article) observer.observe(article);
      }
    }

    observeReadingPosition();
    window.addEventListener("resize", observeReadingPosition);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeReadingPosition);
    };
  }, []);

  return (
    <section id="cases" className="DSLEVIS-section--cases" style={style}>
      <div className="DSLEVIS-cases__projection">
        <div className="DSLEVIS-section DSLEVIS-cases__page">
          <div className="DSLEVIS-cases__bar">
            <h2 className="DSLEVIS-section__title">{copy.casesTitle}</h2>
            <fieldset className="DSLEVIS-cases__filters DSLEVIS-glass-group" data-glass-host="">
              <legend className="DSLEVIS-sr" data-glass-skip="">{copy.filterLabel}</legend>
              <SelectionLens value={filter} />
              {caseFilters.map((id) => (
                <label key={id} data-glass-option="" data-glass-skip="">
                  <input
                    type="radio"
                    name="projects"
                    value={id}
                    checked={filter === id}
                    onChange={() => {
                      setFilter(id);
                      setPreview(undefined);
                    }}
                  />
                  {filter === id && <span data-glass-highlight="" aria-hidden="true" />}
                  <span>{copy.filters[id]}</span>
                </label>
              ))}
            </fieldset>
            <span className="DSLEVIS-sr" role="status">
              {visible.length} {copy.resultsLabel}
            </span>
          </div>
          <div className="DSLEVIS-cases__gallery">
            <div className="DSLEVIS-cases__preview" aria-hidden="true" ref={previewRef}>
              <div className="DSLEVIS-cases__stack">
                {caseStudies.map(item => (
                  <ProjectCover key={item.cover} item={item} active={item === current} />
                ))}
              </div>
              <div className="DSLEVIS-cases__caption">
                <span>{String(position + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}</span>
                <span className="DSLEVIS-cases__track">
                  <span style={{ transform: `scaleX(${(position + 1) / visible.length})` }} />
                </span>
                <span>{current.title}</span>
              </div>
            </div>
            <div className="DSLEVIS-cases__list">
              {caseStudies.map(item => (
                <article
                  key={item.title}
                  id={projectId(item)}
                  hidden={!visible.includes(item)}
                  data-current={item === current}
                  onFocus={() => setPreview(item)}
                  onPointerMove={event => {
                    if (event.pointerType === "mouse" && current !== item) setPreview(item);
                  }}
                  onPointerDown={() => setPreview(item)}
                >
                  <Project item={item} locale={locale} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
