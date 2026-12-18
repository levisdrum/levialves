import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@levi/ui";
import { withBasePath } from "../../asset-path";
import { Studio } from "./Studio";
import { companies, introCopy } from "./PortfolioIntro.content";
import type { PortfolioIntroProps } from "./PortfolioIntro.types";
import "./PortfolioIntro.css";

export function PortfolioIntro({ locale }: PortfolioIntroProps) {
  const copy = introCopy[locale];
  return (
    <section className="DSLEVIS-intro" aria-labelledby="intro-name">
      <div className="DSLEVIS-intro__journey">
        <div className="DSLEVIS-intro__stage">
          <div className="DSLEVIS-intro__identity">
            <h1 id="intro-name">Levi <em>Alves</em></h1>
            <p lang="en">Senior Frontend Engineer</p>
          </div>
          <Studio locale={locale} />
          <div className="DSLEVIS-intro__story">
            <p>{copy.experience}</p>
            <p>{copy.story}</p>
          </div>
          <div className="DSLEVIS-intro__actions">
            <a href={withBasePath(locale === "pt" ? "/cv.html" : "/cv.html#en-title")}>
              {copy.resume} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Button asChild size="lg">
              <a href="#cases">{copy.projects} <ArrowDown size={18} aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Companies({ locale }: PortfolioIntroProps) {
  return (
    <ul className="DSLEVIS-companies" aria-label={introCopy[locale].companies}>
      {companies.map(company => <li key={company}>{company}</li>)}
    </ul>
  );
}
