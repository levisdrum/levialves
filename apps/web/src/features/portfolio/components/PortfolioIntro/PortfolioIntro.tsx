import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@levi/ui";
import { withBasePath } from "../../asset-path";
import { GlassSurface } from "../LiquidGlass";
import { Studio } from "./Studio";
import { companies, introCopy } from "./PortfolioIntro.content";
import type { PortfolioIntroProps } from "./PortfolioIntro.types";
import "./PortfolioIntro.css";

export function PortfolioIntro({ locale }: PortfolioIntroProps) {
  const copy = introCopy[locale];
  return (
    <section className="DSLEVIS-intro" aria-labelledby="intro-title">
      <div className="DSLEVIS-intro__journey">
        <div className="DSLEVIS-intro__stage">
          <div className="DSLEVIS-intro__welcome">
            <h1 id="intro-title" className="DSLEVIS-intro__heading">{copy.welcome}</h1>
          </div>
          <Studio locale={locale} />
          <div className="DSLEVIS-intro__story">
            <h2 className="DSLEVIS-intro__heading">{copy.experience}</h2>
            <p>{copy.story}</p>
          </div>
          <div className="DSLEVIS-intro__actions">
            <a href={withBasePath(locale === "pt" ? "/cv.html" : "/cv.html#en-title")}>
              {copy.resume} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Button asChild size="lg">
              <a href="#cases" data-glass-host="">
                <GlassSurface />
                {copy.projects} <ArrowDown size={18} aria-hidden="true" />
              </a>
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
